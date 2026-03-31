(ns ticket-system.auth.handler
  (:require [ticket-system.auth.core :as auth]
            [ticket-system.api.response :as res]
            [ticket-system.api.validation :as v]
            [ticket-system.shared.schemas :as schemas]))

(defn login
  "POST /api/v1/auth/login"
  [secret]
  (fn [request]
    (let [body (:body-params request)
          _ (v/validate! schemas/LoginRequest body)
          result (auth/authenticate (:email body) (:password body) secret)]
      (if result
        (res/ok result)
        (res/unauthorized "Invalid email or password")))))

(defn refresh
  "POST /api/v1/auth/refresh"
  [secret]
  (fn [request]
    (let [refresh-token (get-in request [:body-params :refresh-token])]
      (if (clojure.string/blank? refresh-token)
        (res/bad-request "refresh-token is required")
        (if-let [result (auth/refresh-authentication refresh-token secret)]
          (res/ok result)
          (res/unauthorized "Invalid or expired refresh token"))))))

(defn logout
  "POST /api/v1/auth/logout"
  [request]
  (let [user-id (get-in request [:identity :sub])]
    (auth/invalidate-refresh-tokens! user-id)
    (res/ok {:message "Logged out successfully"})))

(defn me
  "GET /api/v1/auth/me"
  [request]
  (let [identity (:identity request)]
    (res/ok {:id (:sub identity)
             :email (:email identity)
             :full-name (:full-name identity)
             :role (:role identity)})))
