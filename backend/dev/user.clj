(ns user
  (:require [ticket-system.core :as core]
            [ticket-system.config :as config]
            [ticket-system.db.core :as db]
            [ticket-system.db.migrate :as migrate]
            [ticket-system.db.seed :as seed]))

(defn start!
  "Start the system for REPL development."
  []
  (let [cfg (config/load-config)]
    (db/init-pool! (:db cfg))
    (migrate/migrate! (:db cfg))
    (core/start-server! cfg)))

(defn stop!
  "Stop the system."
  []
  (core/stop-server!)
  (db/stop-pool!))

(defn restart!
  "Restart the system."
  []
  (stop!)
  (start!))

(defn seed!
  "Run seed data."
  []
  (seed/seed!))

(comment
  (start!)
  (stop!)
  (restart!)
  (seed!))
