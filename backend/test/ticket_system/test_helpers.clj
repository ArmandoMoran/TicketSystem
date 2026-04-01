(ns ticket-system.test-helpers
  (:require [ticket-system.config :as config]
            [ticket-system.db.core :as db]
            [ticket-system.db.migrate :as migrate]
            [ticket-system.core :as core]
            [ticket-system.auth.core :as auth]
            [ring.mock.request :as mock]
            [muuntaja.core :as m]))

(def test-config
  (-> (config/load-config :test)
      (assoc-in [:db :name] "ticket_system")
      (assoc-in [:app :port] 3001)))

(defn setup-db!
  "Initialize DB for tests."
  []
  (db/init-pool! (:db test-config))
  (migrate/migrate! (:db test-config)))

(defn teardown-db!
  "Close DB after tests."
  []
  (db/stop-pool!))

(defn clean-tables!
  "Truncate all tables for a clean test state."
  []
  (let [ds (db/get-datasource)]
    (db/execute-raw! ds ["SET FOREIGN_KEY_CHECKS = 0"])
    (doseq [table ["ticket_audit_log" "ticket_comments" "ticket_tags"
                    "attachments" "tickets" "tags" "contacts"
                    "refresh_tokens" "users" "teams"]]
      (db/execute-raw! ds [(str "TRUNCATE TABLE " table)]))
    (db/execute-raw! ds ["SET FOREIGN_KEY_CHECKS = 1"])))

(defn create-test-app
  "Create the Ring handler for tests."
  []
  (core/create-app test-config))

(defn json-request
  "Create a JSON request."
  [method uri body & {:keys [token]}]
  (let [json-str (slurp (m/encode m/instance "application/json" body))
        req (-> (mock/request method uri)
                (mock/content-type "application/json")
                (mock/body json-str))]
    (if token
      (mock/header req "Authorization" (str "Bearer " token))
      req)))

(defn seed-user!
  "Create a test user and return it with a token."
  [& {:keys [email role] :or {email "test@test.com" role "agent"}}]
  (let [ds (db/get-datasource)
        pw-hash (auth/hash-password "test123!")]
    (db/execute-one! ds
      {:insert-into :users
       :values [{:email email
                 :password-hash pw-hash
                 :full-name "Test User"
                 :role role}]})
    (let [user (db/execute-one! ds
                 {:select :* :from [:users] :where [:= :email email]})
          token-result (auth/authenticate email "test123!" (get-in test-config [:app :secret]))]
      (assoc user :token (:token token-result)))))

(defn seed-contact!
  "Create a test contact."
  []
  (let [ds (db/get-datasource)]
    (db/execute-one! ds
      {:insert-into :contacts
       :values [{:name "Test Contact"
                 :email "contact@test.com"
                 :phone "+1-555-0100"
                 :company "Test Corp"}]})
    (db/execute-one! ds
      {:select :* :from [:contacts] :where [:= :email "contact@test.com"]})))

(defn parse-body
  "Parse JSON response body."
  [response]
  (when (:body response)
    (m/decode m/instance "application/json" (:body response))))
