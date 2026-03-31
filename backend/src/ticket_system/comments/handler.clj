(ns ticket-system.comments.handler
  (:require [ticket-system.comments.repo :as repo]
            [ticket-system.tickets.repo :as tickets]
            [ticket-system.api.response :as res]
            [ticket-system.api.validation :as v]
            [ticket-system.shared.schemas :as schemas]
            [ticket-system.db.core :as db]))

(defn- comment->response [c]
  (when c
    (-> c
        (update :created-at str)
        (select-keys [:id :ticket-id :author-id :full-name :body :internal :created-at])
        (clojure.set/rename-keys {:full-name :author-name}))))

(defn list-comments
  "GET /api/v1/tickets/:id/comments"
  [request]
  (let [ticket-id (parse-long (get-in request [:path-params :id]))]
    (if-let [_ticket (tickets/find-by-id ticket-id)]
      (let [comments (repo/list-by-ticket ticket-id)]
        (res/ok (mapv comment->response comments)))
      (res/not-found "Ticket not found"))))

(defn create-comment
  "POST /api/v1/tickets/:id/comments"
  [request]
  (let [ticket-id (parse-long (get-in request [:path-params :id]))
        body (:body-params request)
        _ (v/validate! schemas/CreateCommentRequest body)
        user-id (get-in request [:identity :sub])]
    (if-let [_ticket (tickets/find-by-id ticket-id)]
      (let [comment (db/with-transaction
                      (fn [tx]
                        (let [c (repo/create-comment! tx
                                  {:ticket-id ticket-id
                                   :author-id user-id
                                   :body (:body body)
                                   :internal (:internal body)})]
                          ;; Audit the comment
                          (tickets/audit! tx ticket-id user-id
                                          (if (:internal body) "internal-note" "comment")
                                          nil nil (:body body))
                          c)))]
        (res/created (comment->response comment)))
      (res/not-found "Ticket not found"))))
