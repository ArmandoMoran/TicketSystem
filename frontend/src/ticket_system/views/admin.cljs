(ns ticket-system.views.admin
  (:require [re-frame.core :as rf]
            [reagent.core :as r]
            [ticket-system.views.common :as c]
            [ticket-system.api :as api]
            [ticket-system.config :as config]))

(defn create-user-form []
  (let [form (r/atom {:email "" :password "" :full-name "" :role "agent"})
        show? (r/atom false)]
    (fn []
      [:<>
       [:button.btn.btn-primary {:on-click #(reset! show? true)} "+ New User"]
       (when @show?
         [:div {:style {:position "fixed" :inset 0 :background "rgba(0,0,0,0.4)"
                        :display "flex" :align-items "center" :justify-content "center" :z-index 100}
                :on-click #(reset! show? false)}
          [:div.card {:style {:width "500px" :max-width "90vw"}
                      :on-click #(.stopPropagation %)}
           [:div.card-header [:h3.card-title "Create User"]]
           [c/form-group {:label "Full Name"}
            [:input.form-input {:value (:full-name @form)
                                :on-change #(swap! form assoc :full-name (.. % -target -value))}]]
           [c/form-group {:label "Email"}
            [:input.form-input {:type "email" :value (:email @form)
                                :on-change #(swap! form assoc :email (.. % -target -value))}]]
           [c/form-group {:label "Password"}
            [:input.form-input {:type "password" :value (:password @form)
                                :on-change #(swap! form assoc :password (.. % -target -value))}]]
           [c/form-group {:label "Role"}
            [:select.form-select {:value (:role @form)
                                  :on-change #(swap! form assoc :role (.. % -target -value))}
             [:option {:value "agent"} "Agent"]
             [:option {:value "supervisor"} "Supervisor"]
             [:option {:value "admin"} "Admin"]]]
           [:div {:style {:display "flex" :gap "0.75rem" :margin-top "0.5rem"}}
            [:button.btn.btn-primary
             {:on-click (fn []
                          (let [token @(rf/subscribe [:auth/token])]
                            (ajax.core/POST (str config/api-base "/api/v1/users")
                              {:params @form
                               :format (ajax.core/json-request-format)
                               :response-format (ajax.core/json-response-format {:keywords? true})
                               :headers {"Authorization" (str "Bearer " token)}
                               :handler (fn [_]
                                          (reset! show? false)
                                          (reset! form {:email "" :password "" :full-name "" :role "agent"})
                                          (rf/dispatch [:users/fetch])
                                          (rf/dispatch [:notification/show {:type :success :message "User created"}]))
                               :error-handler (fn [err]
                                                (rf/dispatch [:notification/show {:type :error :message "Failed to create user"}]))})))}
             "Create"]
            [:button.btn.btn-secondary {:on-click #(reset! show? false)} "Cancel"]]]])])))

(defn admin-page []
  (rf/dispatch [:users/fetch])
  (fn []
    (let [users @(rf/subscribe [:users/items])
          loading? @(rf/subscribe [:users/loading?])
          role @(rf/subscribe [:auth/role])]
      [c/layout
       [:div.card-header
        [:h1 "User Management"]
        (when (= "admin" role) [create-user-form])]
       (cond
         loading? [c/loading]
         (empty? users) [c/empty-state "No users found"]
         :else
         [:div.table-wrap
          [:table
           [:thead [:tr [:th "Name"] [:th "Email"] [:th "Role"] [:th "Active"] [:th "Created"]]]
           [:tbody
            (for [user users]
              ^{:key (:id user)}
              [:tr
               [:td {:style {:font-weight "500"}} (:full-name user)]
               [:td (:email user)]
               [:td [:span.badge {:class (case (:role user)
                                           "admin" "badge-urgent"
                                           "supervisor" "badge-high"
                                           "badge-open")}
                     (:role user)]]
               [:td (if (:active user) "✓" "✗")]
               [:td (some-> (:created-at user) (.substring 0 10))]])]]])])))
