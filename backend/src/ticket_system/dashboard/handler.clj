(ns ticket-system.dashboard.handler
  (:require [ticket-system.dashboard.repo :as repo]
            [ticket-system.api.response :as res]))

(defn get-dashboard
  "GET /api/v1/dashboard"
  [_request]
  (res/ok (repo/get-dashboard-data)))
