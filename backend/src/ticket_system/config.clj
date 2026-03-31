(ns ticket-system.config
  (:require [aero.core :as aero]
            [clojure.java.io :as io]))

(defn load-config
  "Loads configuration from resources/config.edn.
   Profile can be :development, :test, or :production."
  ([]
   (load-config :development))
  ([profile]
   (aero/read-config (io/resource "config.edn") {:profile profile})))
