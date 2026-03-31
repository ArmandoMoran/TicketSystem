(ns ticket-system.core
  (:require [ring.adapter.jetty :as jetty]
            [ring.middleware.params :refer [wrap-params]]
            [ring.middleware.multipart-params :refer [wrap-multipart-params]]
            [reitit.ring :as ring]
            [muuntaja.core :as m]
            [muuntaja.middleware :as muuntaja-mw]
            [ticket-system.config :as config]
            [ticket-system.db.core :as db]
            [ticket-system.db.migrate :as migrate]
            [ticket-system.middleware :as mw]
            [ticket-system.routes :as routes]
            [ticket-system.attachments.storage :as storage]
            [taoensso.timbre :as log])
  (:gen-class))

(defonce ^:private server (atom nil))

(defn create-app
  "Build the Ring handler."
  [config]
  (let [secret (get-in config [:app :secret])
        storage-backend (storage/make-storage (:storage config))
        route-data (routes/api-routes {:secret secret :storage storage-backend})]
    (ring/ring-handler
      (ring/router
        [route-data]
        {:conflicts nil
         :data {:muuntaja m/instance}})
      (ring/routes
        (ring/redirect-trailing-slash-handler)
        (ring/create-default-handler
          {:not-found (constantly {:status 404
                                   :body {:success false
                                          :error {:message "Not found"
                                                  :code "not-found"}}})}))
      {:middleware [[mw/wrap-cors]
                    [mw/wrap-security-headers]
                    [mw/wrap-exception-handler]
                    [mw/wrap-request-logging]
                    [mw/wrap-auth secret]
                    [muuntaja-mw/wrap-format m/instance]
                    [wrap-params]
                    [wrap-multipart-params]]})))

(defn start-server!
  "Start the HTTP server."
  [config]
  (let [port (get-in config [:app :port])
        app (create-app config)]
    (log/info "Starting server on port" port)
    (let [s (jetty/run-jetty app {:port port :join? false})]
      (reset! server s)
      (log/info "Server started on port" port)
      s)))

(defn stop-server!
  "Stop the HTTP server."
  []
  (when-let [s @server]
    (log/info "Stopping server")
    (.stop s)
    (reset! server nil)))

(defn -main
  "Application entry point."
  [& _args]
  (let [config (config/load-config)]
    (log/info "Starting Ticket System" {:env (get-in config [:app :env])})
    ;; Initialize database pool
    (db/init-pool! (:db config))
    ;; Run migrations
    (migrate/migrate! (:db config))
    ;; Start server
    (start-server! config)
    ;; Shutdown hook
    (.addShutdownHook (Runtime/getRuntime)
      (Thread. ^Runnable (fn []
                           (log/info "Shutting down...")
                           (stop-server!)
                           (db/stop-pool!))))))
