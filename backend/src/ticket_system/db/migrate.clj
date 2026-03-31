(ns ticket-system.db.migrate
  (:require [migratus.core :as migratus]
            [ticket-system.config :as config]
            [taoensso.timbre :as log]))

(defn- migration-config
  [db-cfg]
  {:store :database
   :migration-dir "migrations"
   :migration-table-name "schema_migrations"
   :db {:dbtype "mysql"
        :host (:host db-cfg)
        :port (:port db-cfg)
        :dbname (:name db-cfg)
        :user (:user db-cfg)
        :password (:password db-cfg)
        :serverTimezone "UTC"}})

(defn migrate!
  "Run all pending migrations."
  ([]
   (migrate! (:db (config/load-config))))
  ([db-cfg]
   (let [cfg (migration-config db-cfg)]
     (log/info "Running database migrations")
     (migratus/migrate cfg)
     (log/info "Migrations complete"))))

(defn rollback!
  "Rollback the last migration."
  ([]
   (rollback! (:db (config/load-config))))
  ([db-cfg]
   (let [cfg (migration-config db-cfg)]
     (log/info "Rolling back last migration")
     (migratus/rollback cfg))))

(defn -main
  "Entry point for running migrations from CLI."
  [& _args]
  (migrate!)
  (System/exit 0))
