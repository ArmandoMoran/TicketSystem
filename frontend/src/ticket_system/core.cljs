(ns ticket-system.core
  (:require [reagent.dom :as rdom]
            [re-frame.core :as rf]
            [ticket-system.db :as db]
            [ticket-system.api]
            [ticket-system.subs]
            [ticket-system.routes :as routes]
            [ticket-system.views.login :as login]
            [ticket-system.views.dashboard :as dashboard]
            [ticket-system.views.tickets :as tickets]
            [ticket-system.views.contacts :as contacts]
            [ticket-system.views.admin :as admin]
            [ticket-system.views.common :as common]))

;; --- DB set event for simple form updates ---

(rf/reg-event-db
 :db/set
 (fn [db [_ path value]]
   (assoc-in db path value)))

;; --- Initialize DB ---

(rf/reg-event-fx
 :initialize-db
 (fn [_ _]
   {:db db/default-db}))

;; --- Page Router ---

(defn current-page []
  (let [page @(rf/subscribe [:current-page])
        logged-in? @(rf/subscribe [:auth/logged-in?])]
    (if (and (not logged-in?) (not= page :login))
      [login/login-page]
      (case page
        :login [login/login-page]
        :dashboard [dashboard/dashboard-page]
        :tickets [tickets/tickets-list-page]
        :ticket-create [tickets/ticket-create-page]
        :ticket-detail [tickets/ticket-detail-page]
        :contacts [contacts/contacts-page {:create-open? false}]
        :contact-create [contacts/contacts-page {:create-open? true}]
        :admin [admin/admin-page]
        :admin-users [admin/admin-page]
        [dashboard/dashboard-page]))))

(defn app []
  [current-page])

;; --- Init ---

(defn ^:dev/after-load mount-root []
  (rf/clear-subscription-cache!)
  (rdom/render [app] (.getElementById js/document "app")))

(defn init! []
  (rf/dispatch-sync [:initialize-db])
  ;; Restore auth from localStorage
  (when-let [auth-str (.getItem js/localStorage "auth")]
    (try
      (let [auth-data (js->clj (js/JSON.parse auth-str) :keywordize-keys true)]
        (rf/dispatch [:auth/restore auth-data]))
      (catch :default _e nil)))
  ;; Start router
  (routes/start!)
  ;; Mount
  (mount-root))
