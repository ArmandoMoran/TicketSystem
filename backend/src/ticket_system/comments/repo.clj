(ns ticket-system.comments.repo
  (:require [ticket-system.db.core :as db]))

(defn list-by-ticket
  "List comments for a ticket, newest first."
  ([ticket-id] (list-by-ticket (db/get-datasource) ticket-id))
  ([ds ticket-id]
   (db/execute! ds
     {:select [:c.* :u.full-name]
      :from [[:ticket-comments :c]]
      :join [[:users :u] [:= :c.author-id :u.id]]
      :where [:= :c.ticket-id ticket-id]
      :order-by [[:c.created-at :asc]]})))

(defn find-by-id
  ([id] (find-by-id (db/get-datasource) id))
  ([ds id]
   (db/execute-one! ds
     {:select [:c.* :u.full-name]
      :from [[:ticket-comments :c]]
      :join [[:users :u] [:= :c.author-id :u.id]]
      :where [:= :c.id id]})))

(defn create-comment!
  ([attrs] (create-comment! (db/get-datasource) attrs))
  ([ds {:keys [ticket-id author-id body internal]}]
   (db/execute-one! ds
     {:insert-into :ticket-comments
      :values [{:ticket-id ticket-id
                :author-id author-id
                :body body
                :internal (boolean internal)}]})
   (db/execute-one! ds
     {:select [:c.* :u.full-name]
      :from [[:ticket-comments :c]]
      :join [[:users :u] [:= :c.author-id :u.id]]
      :where [:= :c.ticket-id ticket-id]
      :order-by [[:c.id :desc]]
      :limit 1})))
