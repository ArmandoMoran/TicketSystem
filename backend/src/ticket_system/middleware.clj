(ns ticket-system.middleware
  (:require [ticket-system.auth.core :as auth]
            [taoensso.timbre :as log]
            [clojure.string :as str]))

(defn wrap-cors
  "CORS middleware for development. In production, restrict origins."
  [handler]
  (fn [request]
    (let [response (if (= :options (:request-method request))
                     {:status 204 :body nil}
                     (handler request))]
      (-> response
          (assoc-in [:headers "Access-Control-Allow-Origin"] "*")
          (assoc-in [:headers "Access-Control-Allow-Methods"] "GET, POST, PUT, PATCH, DELETE, OPTIONS")
          (assoc-in [:headers "Access-Control-Allow-Headers"] "Content-Type, Authorization")
          (assoc-in [:headers "Access-Control-Max-Age"] "86400")))))

(defn wrap-security-headers
  "Add security headers."
  [handler]
  (fn [request]
    (let [response (handler request)]
      (-> response
          (assoc-in [:headers "X-Content-Type-Options"] "nosniff")
          (assoc-in [:headers "X-Frame-Options"] "DENY")
          (assoc-in [:headers "X-XSS-Protection"] "1; mode=block")
          (assoc-in [:headers "Strict-Transport-Security"] "max-age=31536000; includeSubDomains")
          (assoc-in [:headers "Cache-Control"] "no-store")))))

(defn wrap-auth
  "Extract and verify JWT from Authorization header, inject :identity into request."
  [handler secret]
  (fn [request]
    (let [auth-header (get-in request [:headers "authorization"])
          token (when (and auth-header (str/starts-with? auth-header "Bearer "))
                  (subs auth-header 7))
          claims (when token (auth/verify-token token secret))]
      (handler (cond-> request
                 claims (assoc :identity claims))))))

(defn require-auth
  "Ring middleware that rejects unauthenticated requests."
  [handler]
  (fn [request]
    (if (:identity request)
      (handler request)
      {:status 401
       :body {:success false
              :error {:message "Authentication required"
                      :code "unauthorized"}}})))

(defn require-role
  "Ring middleware that requires specific roles."
  [handler & roles]
  (let [allowed (set (map name roles))]
    (fn [request]
      (if (and (:identity request)
               (contains? allowed (:role (:identity request))))
        (handler request)
        {:status 403
         :body {:success false
                :error {:message "Insufficient permissions"
                        :code "forbidden"}}}))))

(defn wrap-exception-handler
  "Catch unhandled exceptions and return structured error responses."
  [handler]
  (fn [request]
    (try
      (handler request)
      (catch clojure.lang.ExceptionInfo e
        (let [data (ex-data e)
              status (case (:type data)
                       :validation 422
                       :not-found 404
                       :conflict 409
                       :forbidden 403
                       :unauthorized 401
                       500)]
          (when (= 500 status)
            (log/error e "Unhandled exception info"))
          {:status status
           :body {:success false
                  :error {:message (.getMessage e)
                          :code (name (or (:type data) :internal-error))
                          :details (:details data)}}}))
      (catch Exception e
        (log/error e "Unhandled exception")
        {:status 500
         :body {:success false
                :error {:message "Internal server error"
                        :code "internal-error"}}}))))

(defn wrap-request-logging
  "Log incoming requests."
  [handler]
  (fn [request]
    (let [start (System/nanoTime)
          response (handler request)
          elapsed-ms (/ (- (System/nanoTime) start) 1e6)]
      (log/info "HTTP request"
                {:method (:request-method request)
                 :uri (:uri request)
                 :status (:status response)
                 :elapsed-ms (Math/round elapsed-ms)})
      response)))
