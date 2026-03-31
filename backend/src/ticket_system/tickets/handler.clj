(ns ticket-system.tickets.handler
  (:require [ticket-system.tickets.repo :as repo]
            [ticket-system.contacts.repo :as contacts]
            [ticket-system.api.response :as res]
            [ticket-system.api.validation :as v]
            [ticket-system.shared.schemas :as schemas]
            [ticket-system.db.core :as db]))

(defn- ticket->response [t]
  (when t
    (-> t
        (update :created-at str)
        (update :updated-at str)
        (update :resolved-at #(some-> % str))
        (update :closed-at #(some-> % str))
        (update :first-response-due #(some-> % str))
        (update :resolution-due #(some-> % str)))))

(defn- enrich-ticket
  "Add tags, audit log, and related tickets to a ticket response."
  [ds ticket]
  (let [tags (repo/get-ticket-tags ds (:id ticket))
        audit (repo/get-audit-log ds (:id ticket))
        related (repo/get-related-tickets ds (:id ticket) (:contact-id ticket))
        contact (contacts/find-by-id ds (:contact-id ticket))]
    (-> (ticket->response ticket)
        (assoc :tags (mapv :name tags))
        (assoc :audit-log (mapv #(-> %
                                     (update :created-at str)
                                     (select-keys [:id :action :field-name :old-value :new-value :full-name :created-at]))
                                audit))
        (assoc :related-tickets (mapv #(-> %
                                           (update :created-at str))
                                      related))
        (assoc :contact (when contact
                          (-> contact
                              (update :created-at str)
                              (update :updated-at str)))))))

(defn list-tickets
  "GET /api/v1/tickets"
  [request]
  (let [{:keys [page per-page]} (v/coerce-pagination (:query-params request))
        qp (:query-params request)
        params {:page page
                :per-page per-page
                :status (get qp "status")
                :priority (get qp "priority")
                :assigned-to (get qp "assigned-to")
                :contact-id (get qp "contact-id")
                :category (get qp "category")
                :tag (get qp "tag")
                :search (get qp "search")
                :sort-by (get qp "sort-by")
                :sort-dir (get qp "sort-dir")
                :unassigned (= "true" (get qp "unassigned"))}
        {:keys [rows total]} (repo/list-tickets params)]
    (res/ok (mapv ticket->response rows)
            (res/pagination-meta page per-page total))))

(defn get-ticket
  "GET /api/v1/tickets/:id"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))
        ds (db/get-datasource)]
    (if-let [ticket (repo/find-by-id ds id)]
      (res/ok (enrich-ticket ds ticket))
      (res/not-found "Ticket not found"))))

(defn create-ticket
  "POST /api/v1/tickets"
  [request]
  (let [body (:body-params request)
        _ (v/validate! schemas/CreateTicketRequest body)
        user-id (get-in request [:identity :sub])]
    ;; Verify contact exists
    (when-not (contacts/find-by-id (:contact-id body))
      (throw (ex-info "Contact not found" {:type :not-found})))
    (let [ticket (db/with-transaction
                   (fn [tx]
                     (repo/create-ticket! tx body user-id)))]
      (res/created (ticket->response ticket)))))

(defn update-ticket
  "PUT /api/v1/tickets/:id"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))
        body (:body-params request)
        _ (v/validate! schemas/UpdateTicketRequest body)
        user-id (get-in request [:identity :sub])]
    (let [ticket (db/with-transaction
                   (fn [tx]
                     (repo/update-ticket! tx id body user-id)))]
      (res/ok (ticket->response ticket)))))

(defn bulk-action
  "POST /api/v1/tickets/bulk"
  [request]
  (let [body (:body-params request)
        action (:action body)
        ticket-ids (:ticket-ids body)
        user-id (get-in request [:identity :sub])]
    (when (or (nil? action) (empty? ticket-ids))
      (throw (ex-info "action and ticket-ids are required" {:type :validation})))
    (db/with-transaction
      (fn [tx]
        (case action
          "assign" (repo/bulk-assign! tx ticket-ids (:assigned-to body) user-id)
          "status" (repo/bulk-status! tx ticket-ids (:status body) user-id)
          (throw (ex-info (str "Unknown bulk action: " action) {:type :validation})))))
    (res/ok {:message "Bulk action completed" :count (count ticket-ids)})))

(defn get-audit-log
  "GET /api/v1/tickets/:id/audit"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))]
    (if-let [_ticket (repo/find-by-id id)]
      (let [logs (repo/get-audit-log id)]
        (res/ok (mapv #(-> %
                           (update :created-at str))
                      logs)))
      (res/not-found "Ticket not found"))))
