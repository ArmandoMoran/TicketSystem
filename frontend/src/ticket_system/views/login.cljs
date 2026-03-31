(ns ticket-system.views.login
  (:require [re-frame.core :as rf]
            [reagent.core :as r]))

(defn login-page []
  (let [form (r/atom {:email "" :password ""})
        loading? @(rf/subscribe [:auth/loading?])
        error @(rf/subscribe [:auth/error])]
    (fn []
      (let [loading? @(rf/subscribe [:auth/loading?])
            error @(rf/subscribe [:auth/error])]
        [:div.login-page
         [:div.card.login-card
          [:div.login-title "🎫 Ticket System"]
          (when error
            [:div.alert.alert-error error])
          [:div.form-group
           [:label.form-label "Email"]
           [:input.form-input {:type "email"
                               :placeholder "your@email.com"
                               :value (:email @form)
                               :on-change #(swap! form assoc :email (.. % -target -value))}]]
          [:div.form-group
           [:label.form-label "Password"]
           [:input.form-input {:type "password"
                               :placeholder "••••••••"
                               :value (:password @form)
                               :on-change #(swap! form assoc :password (.. % -target -value))
                               :on-key-down #(when (= 13 (.-keyCode %))
                                               (rf/dispatch [:auth/login @form]))}]]
          [:button.btn.btn-primary
           {:style {:width "100%"}
            :disabled loading?
            :on-click #(rf/dispatch [:auth/login @form])}
           (if loading? "Signing in..." "Sign In")]
          [:div {:style {:margin-top "1rem" :text-align "center" :color "#6b7280" :font-size "0.8125rem"}}
           "Demo: agent1@tickets.local / agent123!"]]]))))
