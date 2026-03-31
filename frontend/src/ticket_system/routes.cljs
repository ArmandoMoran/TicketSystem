(ns ticket-system.routes
  (:require [bidi.bidi :as bidi]
            [pushy.core :as pushy]
            [re-frame.core :as rf]))

(def routes
  ["/" {"" :dashboard
        "login" :login
        "dashboard" :dashboard
        "tickets" {"" :tickets
                   "/new" :ticket-create
                   ["/" :id] :ticket-detail}
        "contacts" {"" :contacts
                    "/new" :contact-create}
        "admin" {"" :admin
                 "/users" :admin-users}}])

(defn- parse-url [url]
  (bidi/match-route routes url))

(defn- dispatch-route [matched]
  (when matched
    (rf/dispatch [:set-page (:handler matched) (:route-params matched)])))

(rf/reg-event-db
 :set-page
 (fn [db [_ page params]]
   (-> db
       (assoc :current-page page)
       (assoc :route-params (or params {})))))

(rf/reg-event-fx
 :navigate
 (fn [_ [_ page & [params]]]
   (let [path (bidi/path-for routes page (or params {}))]
     (when path
       (.pushState js/history nil "" path)
       {:dispatch [:set-page page params]}))))

(defonce history
  (pushy/pushy dispatch-route parse-url))

(defn start! []
  (pushy/start! history))
