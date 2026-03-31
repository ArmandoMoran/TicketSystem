(ns ticket-system.subs
  (:require [re-frame.core :as rf]))

;; --- Auth ---
(rf/reg-sub :auth/user (fn [db _] (get-in db [:auth :user])))
(rf/reg-sub :auth/token (fn [db _] (get-in db [:auth :token])))
(rf/reg-sub :auth/loading? (fn [db _] (get-in db [:auth :loading?])))
(rf/reg-sub :auth/error (fn [db _] (get-in db [:auth :error])))
(rf/reg-sub :auth/logged-in? (fn [db _] (some? (get-in db [:auth :token]))))
(rf/reg-sub :auth/role (fn [db _] (get-in db [:auth :user :role])))

;; --- Navigation ---
(rf/reg-sub :current-page (fn [db _] (:current-page db)))
(rf/reg-sub :route-params (fn [db _] (:route-params db)))

;; --- Dashboard ---
(rf/reg-sub :dashboard/data (fn [db _] (get-in db [:dashboard :data])))
(rf/reg-sub :dashboard/loading? (fn [db _] (get-in db [:dashboard :loading?])))

;; --- Tickets ---
(rf/reg-sub :tickets/items (fn [db _] (get-in db [:tickets :items])))
(rf/reg-sub :tickets/loading? (fn [db _] (get-in db [:tickets :loading?])))
(rf/reg-sub :tickets/meta (fn [db _] (get-in db [:tickets :meta])))
(rf/reg-sub :tickets/filters (fn [db _] (get-in db [:tickets :filters])))
(rf/reg-sub :selected-tickets (fn [db _] (:selected-tickets db)))

;; --- Current Ticket ---
(rf/reg-sub :ticket/data (fn [db _] (get-in db [:current-ticket :data])))
(rf/reg-sub :ticket/loading? (fn [db _] (get-in db [:current-ticket :loading?])))

;; --- Ticket Form ---
(rf/reg-sub :ticket-form/data (fn [db _] (get-in db [:ticket-form :data])))
(rf/reg-sub :ticket-form/errors (fn [db _] (get-in db [:ticket-form :errors])))
(rf/reg-sub :ticket-form/submitting? (fn [db _] (get-in db [:ticket-form :submitting?])))

;; --- Comments ---
(rf/reg-sub :comments/items (fn [db _] (get-in db [:comments :items])))
(rf/reg-sub :comments/loading? (fn [db _] (get-in db [:comments :loading?])))
(rf/reg-sub :comment-form (fn [db _] (:comment-form db)))

;; --- Contacts ---
(rf/reg-sub :contacts/items (fn [db _] (get-in db [:contacts :items])))
(rf/reg-sub :contacts/loading? (fn [db _] (get-in db [:contacts :loading?])))
(rf/reg-sub :contacts/meta (fn [db _] (get-in db [:contacts :meta])))
(rf/reg-sub :contact-form/data (fn [db _] (get-in db [:contact-form :data])))
(rf/reg-sub :contact-form/submitting? (fn [db _] (get-in db [:contact-form :submitting?])))

;; --- Users ---
(rf/reg-sub :users/items (fn [db _] (get-in db [:users :items])))
(rf/reg-sub :users/loading? (fn [db _] (get-in db [:users :loading?])))

;; --- Notification ---
(rf/reg-sub :notification (fn [db _] (:notification db)))
