(ns ticket-system.tickets.repo
  (:require [ticket-system.db.core :as db]
            [honey.sql.helpers :as h]
            [clojure.string :as str]))

;; ---------- Tags ----------

(defn ensure-tags!
  "Ensure tags exist and return their IDs."
  [ds tag-names]
  (when (seq tag-names)
    (doseq [tag-name tag-names]
      (try
        (db/execute-one! ds {:insert-into :tags :values [{:name tag-name}]})
        (catch Exception _e
          ;; Tag already exists, ignore duplicate key error
          nil)))
    (db/execute! ds
      {:select [:id :name]
       :from [:tags]
       :where [:in :name tag-names]})))

(defn set-ticket-tags!
  "Replace all tags for a ticket."
  [ds ticket-id tag-names]
  (db/execute! ds {:delete-from :ticket-tags :where [:= :ticket-id ticket-id]})
  (when (seq tag-names)
    (let [tags (ensure-tags! ds tag-names)]
      (db/execute! ds
        {:insert-into :ticket-tags
         :values (mapv (fn [t] {:ticket-id ticket-id :tag-id (:id t)}) tags)}))))

(defn get-ticket-tags
  "Get tags for a ticket."
  [ds ticket-id]
  (db/execute! ds
    {:select [:t.id :t.name]
     :from [[:tags :t]]
     :join [[:ticket-tags :tt] [:= :t.id :tt.tag-id]]
     :where [:= :tt.ticket-id ticket-id]}))

;; ---------- Audit Log ----------

(defn audit!
  "Write an audit log entry."
  [ds ticket-id user-id action field-name old-value new-value]
  (db/execute-one! ds
    {:insert-into :ticket-audit-log
     :values [{:ticket-id ticket-id
               :user-id user-id
               :action action
               :field-name field-name
               :old-value (some-> old-value str)
               :new-value (some-> new-value str)}]}))

(defn audit-changes!
  "Audit all changed fields between old and new ticket maps."
  [ds ticket-id user-id old-ticket new-attrs]
  (doseq [[field new-val] new-attrs
           :when (and (contains? old-ticket field)
                      (not= (get old-ticket field) new-val))]
    (audit! ds ticket-id user-id "update"
            (name field) (get old-ticket field) new-val)))

;; ---------- Tickets CRUD ----------

(defn find-by-id
  ([id] (find-by-id (db/get-datasource) id))
  ([ds id]
   (db/execute-one! ds
     {:select :*
      :from [:tickets]
      :where [:= :id id]})))

(defn- build-ticket-query
  "Build a ticket list query with filters."
  [{:keys [status priority assigned-to contact-id category tag search
           sort-by sort-dir unassigned page per-page]}]
  (let [offset (* (dec (or page 1)) (or per-page 20))
        base {:select [:t.*]
              :from [[:tickets :t]]
              :limit (or per-page 20)
              :offset offset}
        ;; Build where clauses
        wheres (cond-> []
                 status (conj [:= :t.status status])
                 priority (conj [:= :t.priority priority])
                 assigned-to (conj [:= :t.assigned-to (parse-long assigned-to)])
                 unassigned (conj [:= :t.assigned-to nil])
                 contact-id (conj [:= :t.contact-id (parse-long contact-id)])
                 category (conj [:= :t.category category])
                 search (conj [:raw (str "MATCH(t.subject, t.description) AGAINST('"
                                         (str/replace search "'" "''")
                                         "' IN BOOLEAN MODE)")]))
        ;; Tag join
        has-tag (some? tag)
        base (if has-tag
               (-> base
                   (assoc :join [[:ticket-tags :tg] [:= :t.id :tg.ticket-id]
                                 [:tags :tag] [:= :tg.tag-id :tag.id]])
                   (update :select (fn [_] [:t.*])))
               base)
        wheres (if has-tag
                 (conj wheres [:= :tag.name tag])
                 wheres)
        ;; Apply wheres
        base (if (seq wheres)
               (assoc base :where (if (= 1 (count wheres))
                                    (first wheres)
                                    (into [:and] wheres)))
               base)
        ;; Sorting
        order-col (case (or sort-by "newest")
                    "newest" :t.created-at
                    "oldest" :t.created-at
                    "priority" :t.priority
                    "sla-due" :t.resolution-due
                    "updated" :t.updated-at
                    :t.created-at)
        order-dir (case (or sort-by "newest")
                    "oldest" :asc
                    "newest" :desc
                    "sla-due" :asc
                    (keyword (or sort-dir "desc")))]
    (assoc base :order-by [[order-col order-dir]])))

(defn list-tickets
  "List tickets with filters and pagination."
  ([params] (list-tickets (db/get-datasource) params))
  ([ds params]
   (let [query (build-ticket-query params)
         ;; Count query (remove limit/offset/order-by/select for count)
         count-query (-> query
                         (assoc :select [[:%count.* :count]])
                         (dissoc :limit :offset :order-by))
         total (:count (db/execute-one! ds count-query))
         rows (db/execute! ds query)]
     {:rows rows :total total})))

(defn create-ticket!
  "Create a new ticket. Returns the created ticket."
  ([attrs user-id] (create-ticket! (db/get-datasource) attrs user-id))
  ([ds attrs user-id]
   (db/execute-one! ds
     {:insert-into :tickets
      :values [{:subject (:subject attrs)
                :description (:description attrs)
                :priority (or (:priority attrs) "medium")
                :status "new"
                :category (:category attrs)
                :contact-id (:contact-id attrs)
                :created-by user-id
                :assigned-to (:assigned-to attrs)
                :first-response-due (:first-response-due attrs)
                :resolution-due (:resolution-due attrs)}]})
   (let [ticket (db/execute-one! ds
                  {:select :*
                   :from [:tickets]
                   :where [:= :created-by user-id]
                   :order-by [[:id :desc]]
                   :limit 1})]
     ;; Set tags
     (when (:tags attrs)
       (set-ticket-tags! ds (:id ticket) (:tags attrs)))
     ;; Audit
     (audit! ds (:id ticket) user-id "create" nil nil nil)
     (when (:assigned-to attrs)
       (audit! ds (:id ticket) user-id "assign" "assigned_to" nil (:assigned-to attrs)))
     ticket)))

(defn update-ticket!
  "Update a ticket with optimistic locking."
  ([id attrs user-id] (update-ticket! (db/get-datasource) id attrs user-id))
  ([ds id attrs user-id]
   (let [current (find-by-id ds id)]
     (when (nil? current)
       (throw (ex-info "Ticket not found" {:type :not-found})))
     (when (and (:version attrs) (not= (:version current) (:version attrs)))
       (throw (ex-info "Ticket has been modified by another user. Please refresh and try again."
                       {:type :conflict})))
     (let [update-fields (cond-> {}
                           (:subject attrs) (assoc :subject (:subject attrs))
                           (:description attrs) (assoc :description (:description attrs))
                           (:priority attrs) (assoc :priority (:priority attrs))
                           (:status attrs) (assoc :status (:status attrs))
                           (contains? attrs :category) (assoc :category (:category attrs))
                           (contains? attrs :assigned-to) (assoc :assigned-to (:assigned-to attrs))
                           (contains? attrs :first-response-due) (assoc :first-response-due (:first-response-due attrs))
                           (contains? attrs :resolution-due) (assoc :resolution-due (:resolution-due attrs)))
           ;; Track resolved/closed timestamps
           update-fields (cond-> update-fields
                           (= "resolved" (:status attrs))
                           (assoc :resolved-at [:raw "CURRENT_TIMESTAMP"])
                           (= "closed" (:status attrs))
                           (assoc :closed-at [:raw "CURRENT_TIMESTAMP"]))]
       (when (seq update-fields)
         ;; Optimistic lock: version must match
         (let [result (db/execute-one! ds
                        {:update :tickets
                         :set (assoc update-fields :version [:+ :version 1])
                         :where [:and
                                 [:= :id id]
                                 [:= :version (:version current)]]})]
           (when (zero? (or (:next.jdbc/update-count result) 0))
             (throw (ex-info "Concurrent modification detected" {:type :conflict}))))
         ;; Audit changes
         (audit-changes! ds id user-id current update-fields))
       ;; Handle tags
       (when (contains? attrs :tags)
         (set-ticket-tags! ds id (:tags attrs)))
       (find-by-id ds id)))))

(defn bulk-assign!
  "Assign multiple tickets to an agent."
  [ds ticket-ids assigned-to user-id]
  (doseq [tid ticket-ids]
    (let [ticket (find-by-id ds tid)]
      (when ticket
        (db/execute! ds
          {:update :tickets
           :set {:assigned-to assigned-to :version [:+ :version 1]}
           :where [:= :id tid]})
        (audit! ds tid user-id "assign" "assigned_to" (:assigned-to ticket) assigned-to)))))

(defn bulk-status!
  "Change status for multiple tickets."
  [ds ticket-ids status user-id]
  (doseq [tid ticket-ids]
    (let [ticket (find-by-id ds tid)]
      (when ticket
        (let [updates (cond-> {:status status :version [:+ :version 1]}
                        (= "resolved" status) (assoc :resolved-at [:raw "CURRENT_TIMESTAMP"])
                        (= "closed" status) (assoc :closed-at [:raw "CURRENT_TIMESTAMP"]))]
          (db/execute! ds
            {:update :tickets
             :set updates
             :where [:= :id tid]})
          (audit! ds tid user-id "status-change" "status" (:status ticket) status))))))

(defn get-audit-log
  "Get audit log for a ticket."
  ([ticket-id] (get-audit-log (db/get-datasource) ticket-id))
  ([ds ticket-id]
   (db/execute! ds
     {:select [:al.* :u.full-name]
      :from [[:ticket-audit-log :al]]
      :join [[:users :u] [:= :al.user-id :u.id]]
      :where [:= :al.ticket-id ticket-id]
      :order-by [[:al.created-at :desc]]})))

(defn get-related-tickets
  "Get other tickets for the same contact."
  ([ticket-id contact-id] (get-related-tickets (db/get-datasource) ticket-id contact-id))
  ([ds ticket-id contact-id]
   (db/execute! ds
     {:select [:id :subject :status :priority :created-at]
      :from [:tickets]
      :where [:and
              [:= :contact-id contact-id]
              [:not= :id ticket-id]]
      :order-by [[:created-at :desc]]
      :limit 10})))
