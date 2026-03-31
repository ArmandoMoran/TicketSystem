(ns ticket-system.users.handler
  (:require [ticket-system.users.repo :as repo]
            [ticket-system.api.response :as res]
            [ticket-system.api.validation :as v]
            [ticket-system.shared.schemas :as schemas]))

(defn- user->response [user]
  (when user
    (-> user
        (dissoc :team-id)
        (update :created-at str)
        (update :updated-at str)
        (update :role keyword)
        (update :role name))))

(defn list-users
  "GET /api/v1/users"
  [request]
  (let [{:keys [page per-page]} (v/coerce-pagination (:query-params request))
        {:keys [rows total]} (repo/list-users page per-page)]
    (res/ok (mapv user->response rows)
            (res/pagination-meta page per-page total))))

(defn get-user
  "GET /api/v1/users/:id"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))]
    (if-let [user (repo/find-by-id id)]
      (res/ok (user->response user))
      (res/not-found "User not found"))))

(defn create-user
  "POST /api/v1/users"
  [request]
  (let [body (:body-params request)
        _ (v/validate! schemas/CreateUserRequest body)]
    (if (repo/find-by-email (:email body))
      (res/conflict "Email already in use")
      (let [user (repo/create-user! body)]
        (res/created (user->response user))))))

(defn update-user
  "PUT /api/v1/users/:id"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))
        body (:body-params request)]
    (if-let [_existing (repo/find-by-id id)]
      (let [updated (repo/update-user! id body)]
        (res/ok (user->response updated)))
      (res/not-found "User not found"))))
