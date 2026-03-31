(ns ticket-system.attachments.repo
  (:require [ticket-system.db.core :as db]))

(defn list-by-ticket
  "List attachments for a ticket."
  ([ticket-id] (list-by-ticket (db/get-datasource) ticket-id))
  ([ds ticket-id]
   (db/execute! ds
     {:select [:a.* :u.full-name]
      :from [[:attachments :a]]
      :join [[:users :u] [:= :a.uploaded-by :u.id]]
      :where [:= :a.ticket-id ticket-id]
      :order-by [[:a.created-at :desc]]})))

(defn find-by-id
  ([id] (find-by-id (db/get-datasource) id))
  ([ds id]
   (db/execute-one! ds
     {:select :*
      :from [:attachments]
      :where [:= :id id]})))

(defn create-attachment!
  ([attrs] (create-attachment! (db/get-datasource) attrs))
  ([ds {:keys [ticket-id uploaded-by filename content-type size-bytes storage-key]}]
   (db/execute-one! ds
     {:insert-into :attachments
      :values [{:ticket-id ticket-id
                :uploaded-by uploaded-by
                :filename filename
                :content-type content-type
                :size-bytes size-bytes
                :storage-key storage-key}]})
   (db/execute-one! ds
     {:select :*
      :from [:attachments]
      :where [:= :storage-key storage-key]})))

(defn delete-attachment!
  ([id] (delete-attachment! (db/get-datasource) id))
  ([ds id]
   (db/execute-one! ds
     {:delete-from :attachments
      :where [:= :id id]})))
