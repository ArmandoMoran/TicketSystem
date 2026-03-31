(ns ticket-system.db.migrate-create
  (:require [clojure.string :as str])
  (:import [java.time LocalDateTime]
           [java.time.format DateTimeFormatter]))

(defn -main
  "Create a new migration file pair. Usage: clj -M:migrate-create create-users"
  [& args]
  (let [name (first args)]
    (when (str/blank? name)
      (println "Usage: clj -M:migrate-create <migration-name>")
      (System/exit 1))
    (let [timestamp (.format (LocalDateTime/now) (DateTimeFormatter/ofPattern "yyyyMMddHHmmss"))
          base-path "resources/migrations"
          up-file (str base-path "/" timestamp "-" name ".up.sql")
          down-file (str base-path "/" timestamp "-" name ".down.sql")]
      (spit up-file (str "-- " name " UP\n"))
      (spit down-file (str "-- " name " DOWN\n"))
      (println "Created:" up-file)
      (println "Created:" down-file)
      (System/exit 0))))
