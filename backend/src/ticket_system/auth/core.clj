(ns ticket-system.auth.core
  (:require [buddy.hashers :as hashers]
            [buddy.sign.jwt :as jwt]
            [ticket-system.db.core :as db]
            [taoensso.timbre :as log])
  (:import [java.time Instant Duration]
           [java.util UUID]))

(def ^:private token-expiry-minutes 60)
(def ^:private refresh-expiry-days 7)

(defn hash-password
  "Hash a password using bcrypt+sha512."
  [password]
  (hashers/derive password {:alg :bcrypt+sha512}))

(defn check-password
  "Verify a password against a hash."
  [password hash]
  (:valid (hashers/verify password hash)))

(defn- generate-token
  [user secret]
  (let [now (Instant/now)
        exp (.plus now (Duration/ofMinutes token-expiry-minutes))
        claims {:sub (:id user)
                :email (:email user)
                :role (:role user)
                :full-name (:full-name user)
                :iat (.getEpochSecond now)
                :exp (.getEpochSecond exp)}]
    (jwt/sign claims secret {:alg :hs256})))

(defn- generate-refresh-token
  []
  (str (UUID/randomUUID)))

(defn- store-refresh-token!
  [ds user-id token-raw]
  (let [token-hash (hashers/derive token-raw {:alg :bcrypt+sha512})
        expires-at (java.sql.Timestamp/from
                     (.plus (Instant/now) (Duration/ofDays refresh-expiry-days)))]
    (db/execute-one! ds
      {:insert-into :refresh-tokens
       :values [{:user-id user-id
                 :token-hash token-hash
                 :expires-at expires-at}]})))

(defn authenticate
  "Authenticate a user by email and password. Returns token pair or nil."
  [email password secret]
  (let [user (db/execute-one!
               {:select [:id :email :password-hash :full-name :role :active]
                :from [:users]
                :where [:= :email email]})]
    (cond
      (nil? user)
      (do (log/warn "Login attempt for unknown email" {:email email})
          nil)

      (not (:active user))
      (do (log/warn "Login attempt for inactive user" {:email email})
          nil)

      (not (check-password password (:password-hash user)))
      (do (log/warn "Failed password check" {:email email})
          nil)

      :else
      (let [token (generate-token user secret)
            refresh-raw (generate-refresh-token)]
        (db/with-transaction
          (fn [tx]
            (store-refresh-token! tx (:id user) refresh-raw)))
        {:token token
         :refresh-token refresh-raw
         :user {:id (:id user)
                :email (:email user)
                :full-name (:full-name user)
                :role (:role user)}}))))

(defn verify-token
  "Verify and decode a JWT token. Returns claims or nil."
  [token secret]
  (try
    (jwt/unsign token secret {:alg :hs256})
    (catch Exception e
      (log/debug "Token verification failed" {:error (.getMessage e)})
      nil)))

(defn refresh-authentication
  "Issue new tokens using a refresh token. Returns new token pair or nil."
  [refresh-token-raw secret]
  ;; Find all non-expired refresh tokens, check against hash
  (let [now (java.sql.Timestamp/from (Instant/now))
        tokens (db/execute!
                 {:select [:rt.id :rt.user-id :rt.token-hash
                           :u.email :u.full-name :u.role :u.active]
                  :from [[:refresh-tokens :rt]]
                  :join [[:users :u] [:= :rt.user-id :u.id]]
                  :where [:> :rt.expires-at now]})]
    (when-let [match (first (filter #(check-password refresh-token-raw (:token-hash %)) tokens))]
      (when (:active match)
        ;; Delete old refresh token
        (db/execute! {:delete-from :refresh-tokens
                      :where [:= :id (:id match)]})
        ;; Generate new pair
        (let [user {:id (:user-id match)
                    :email (:email match)
                    :full-name (:full-name match)
                    :role (:role match)}
              new-token (generate-token user secret)
              new-refresh (generate-refresh-token)]
          (db/with-transaction
            (fn [tx]
              (store-refresh-token! tx (:user-id match) new-refresh)))
          {:token new-token
           :refresh-token new-refresh
           :user user})))))

(defn invalidate-refresh-tokens!
  "Remove all refresh tokens for a user (logout)."
  [user-id]
  (db/execute! {:delete-from :refresh-tokens
                :where [:= :user-id user-id]}))
