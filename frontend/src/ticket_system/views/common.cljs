(ns ticket-system.views.common
  (:require [re-frame.core :as rf]))

(defn notification []
  (let [n @(rf/subscribe [:notification])]
    (when n
      [:div.alert {:class (case (:type n) :error "alert-error" :success "alert-success" "")}
       (:message n)
       [:span {:style {:float "right" :cursor "pointer"}
               :on-click #(rf/dispatch [:notification/clear])} "×"]])))

(defn sidebar []
  (let [user @(rf/subscribe [:auth/user])
        page @(rf/subscribe [:current-page])
        role (:role user)]
    [:div.sidebar
     [:div.sidebar-brand "🎫 Ticket System"]
     [:nav.sidebar-nav
      [:a.sidebar-link {:class (when (= page :dashboard) "active")
                        :href "/dashboard"} "📊 Dashboard"]
      [:a.sidebar-link {:class (when (#{:tickets :ticket-detail :ticket-create} page) "active")
                        :href "/tickets"} "🎟️ Tickets"]
      [:a.sidebar-link {:class (when (#{:contacts :contact-create} page) "active")
                        :href "/contacts"} "👥 Contacts"]
      (when (#{"admin" "supervisor"} role)
        [:a.sidebar-link {:class (when (#{:admin :admin-users} page) "active")
                          :href "/admin/users"} "⚙️ Admin"])]
     [:div.sidebar-user
      [:div {:style {:font-weight "600"}} (:full-name user)]
      [:div {:style {:color "#9ca3af"}} (:role user)]
      [:button.btn.btn-sm.btn-secondary
       {:style {:margin-top "0.5rem" :width "100%"}
        :on-click #(rf/dispatch [:auth/logout])}
       "Logout"]]]))

(defn layout [& children]
  [:div.app-layout
   [sidebar]
   [:div.main-content
    [notification]
    (into [:<>] children)]])

(defn loading []
  [:div.loading "Loading..."])

(defn empty-state [message]
  [:div.empty-state message])

(defn status-badge [status]
  [:span.badge {:class (str "badge-" status)} status])

(defn priority-badge [priority]
  [:span.badge {:class (str "badge-" priority)} priority])

(defn tag-list [tags]
  (when (seq tags)
    [:div {:style {:display "flex" :flex-wrap "wrap" :gap "0.25rem"}}
     (for [t tags]
       ^{:key t} [:span.tag t])]))

(defn pagination [meta on-page-change]
  (let [{:keys [page total-pages]} meta]
    (when (> total-pages 1)
      [:div.pagination
       [:button.btn.btn-sm.btn-secondary
        {:disabled (= page 1)
         :on-click #(on-page-change (dec page))}
        "← Prev"]
       [:span (str "Page " page " of " total-pages)]
       [:button.btn.btn-sm.btn-secondary
        {:disabled (= page total-pages)
         :on-click #(on-page-change (inc page))}
        "Next →"]])))

(defn form-group
  [{:keys [label error]} & children]
  [:div.form-group
   (when label [:label.form-label label])
   (into [:<>] children)
   (when error [:div.form-error error])])
