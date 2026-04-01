(ns ticket-system.views.contacts
  (:require [re-frame.core :as rf]
            [reagent.core :as r]
            [ticket-system.views.common :as c]))

(defn contact-create-modal [{:keys [open?]}]
  (let [empty-form {:name "" :email "" :phone "" :company ""}
        form (r/atom empty-form)
        close! #(do
                  (reset! form empty-form)
                  (rf/dispatch [:navigate :contacts]))]
    (fn [{:keys [open?]}]
      (when open?
        [:div {:style {:position "fixed"
                       :inset 0
                       :background "rgba(0,0,0,0.4)"
                       :display "flex"
                       :align-items "center"
                       :justify-content "center"
                       :z-index 100}
               :on-click close!}
         [:div.card {:style {:width "500px" :max-width "90vw"}
                     :on-click #(.stopPropagation %)}
          [:div.card-header [:h3.card-title "New Contact"]]
          [:div.form-row
           [c/form-group {:label "Name"}
            [:input.form-input {:value (:name @form)
                                :on-change #(swap! form assoc :name (.. % -target -value))}]]
           [c/form-group {:label "Email"}
            [:input.form-input {:type "email"
                                :value (:email @form)
                                :on-change #(swap! form assoc :email (.. % -target -value))}]]]
          [:div.form-row
           [c/form-group {:label "Phone"}
            [:input.form-input {:value (:phone @form)
                                :on-change #(swap! form assoc :phone (.. % -target -value))}]]
           [c/form-group {:label "Company"}
            [:input.form-input {:value (:company @form)
                                :on-change #(swap! form assoc :company (.. % -target -value))}]]]
          [:div {:style {:display "flex" :gap "0.75rem" :margin-top "0.5rem"}}
           [:button.btn.btn-primary
            {:on-click #(rf/dispatch [:contact/create @form])}
            "Create"]
           [:button.btn.btn-secondary {:on-click close!} "Cancel"]]]]))))

(defn contacts-page [{:keys [create-open?]}]
  (rf/dispatch [:contacts/fetch])
  (fn [{:keys [create-open?]}]
    (let [contacts @(rf/subscribe [:contacts/items])
          loading? @(rf/subscribe [:contacts/loading?])
          meta @(rf/subscribe [:contacts/meta])]
      [c/layout
       [:div.card-header
        [:h1 "Contacts"]
        [:button.btn.btn-primary
         {:on-click #(rf/dispatch [:navigate :contact-create])}
         "+ New Contact"]]
       [contact-create-modal {:open? create-open?}]
       (cond
         loading? [c/loading]
         (empty? contacts) [c/empty-state "No contacts found"]
         :else
         [:<>
          [:div.table-wrap
           [:table
            [:thead [:tr [:th "Name"] [:th "Email"] [:th "Phone"] [:th "Company"] [:th "Created"]]]
            [:tbody
             (for [contact contacts]
               ^{:key (:id contact)}
               [:tr
                [:td {:style {:font-weight "500"}} (:name contact)]
                [:td (:email contact)]
                [:td (or (:phone contact) "-")]
                [:td (or (:company contact) "-")]
                [:td (some-> (:created-at contact) (.substring 0 10))]])]]]
          [c/pagination meta #(rf/dispatch [:contacts/set-page %])]])])))
