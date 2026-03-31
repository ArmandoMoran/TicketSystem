(ns ticket-system.contacts.repo
  (:require [ticket-system.db.core :as db]))

(defn find-by-id
  ([id] (find-by-id (db/get-datasource) id))
  ([ds id]
   (db/execute-one! ds
     {:select :*
      :from [:contacts]
      :where [:= :id id]})))

(defn find-by-email
  ([email] (find-by-email (db/get-datasource) email))
  ([ds email]
   (db/execute-one! ds
     {:select :*
      :from [:contacts]
      :where [:= :email email]})))

(defn list-contacts
  ([page per-page] (list-contacts (db/get-datasource) page per-page nil))
  ([ds page per-page search]
   (let [offset (* (dec page) per-page)
         base-where (when search
                      [:or
                       [:like :name (str "%" search "%")]
                       [:like :email (str "%" search "%")]
                       [:like :company (str "%" search "%")]])
         count-q (cond-> {:select [[:%count.* :count]] :from [:contacts]}
                   base-where (assoc :where base-where))
         total (:count (db/execute-one! ds count-q))
         list-q (cond-> {:select :*
                         :from [:contacts]
                         :order-by [[:created-at :desc]]
                         :limit per-page
                         :offset offset}
                  base-where (assoc :where base-where))
         rows (db/execute! ds list-q)]
     {:rows rows :total total})))

(defn create-contact!
  ([attrs] (create-contact! (db/get-datasource) attrs))
  ([ds {:keys [name email phone company]}]
   (db/execute-one! ds
     {:insert-into :contacts
      :values [{:name name
                :email email
                :phone phone
                :company company}]})
   ;; Return the created contact
   (db/execute-one! ds
     {:select :*
      :from [:contacts]
      :where [:= :email email]
      :order-by [[:id :desc]]
      :limit 1})))

(defn update-contact!
  ([id attrs] (update-contact! (db/get-datasource) id attrs))
  ([ds id attrs]
   (let [update-map (select-keys attrs [:name :email :phone :company])]
     (when (seq update-map)
       (db/execute-one! ds
         {:update :contacts
          :set update-map
          :where [:= :id id]})))
   (find-by-id ds id)))

(defn delete-contact!
  ([id] (delete-contact! (db/get-datasource) id))
  ([ds id]
   (db/execute-one! ds
     {:delete-from :contacts
      :where [:= :id id]})))
