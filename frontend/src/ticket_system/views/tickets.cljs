(ns ticket-system.views.tickets
  (:require [re-frame.core :as rf]
            [reagent.core :as r]
            [ticket-system.views.common :as c]))

;; ---------- Ticket List Page ----------

(defn filters-bar []
  (let [filters @(rf/subscribe [:tickets/filters])]
    [:div.filters-bar
     [:select.form-select
      {:value (or (:status filters) "")
       :on-change #(rf/dispatch [:tickets/set-filter :status
                                 (let [v (.. % -target -value)]
                                   (when-not (= v "") v))])}
      [:option {:value ""} "All Statuses"]
      (for [s ["new" "open" "pending" "resolved" "closed"]]
        ^{:key s} [:option {:value s} s])]
     [:select.form-select
      {:value (or (:priority filters) "")
       :on-change #(rf/dispatch [:tickets/set-filter :priority
                                 (let [v (.. % -target -value)]
                                   (when-not (= v "") v))])}
      [:option {:value ""} "All Priorities"]
      (for [p ["low" "medium" "high" "urgent"]]
        ^{:key p} [:option {:value p} p])]
     [:select.form-select
      {:value (or (:sort-by filters) "newest")
       :on-change #(rf/dispatch [:tickets/set-filter :sort-by (.. % -target -value)])}
      [:option {:value "newest"} "Newest"]
      [:option {:value "oldest"} "Oldest"]
      [:option {:value "priority"} "Priority"]
      [:option {:value "sla-due"} "SLA Due"]
      [:option {:value "updated"} "Last Updated"]]
     [:input.form-input
      {:type "text"
       :placeholder "Search tickets..."
       :style {:min-width "200px"}
       :value (or (:search filters) "")
       :on-change #(rf/dispatch [:tickets/set-filter :search
                                 (let [v (.. % -target -value)]
                                   (when-not (= v "") v))])}]
     [:label {:style {:display "flex" :align-items "center" :gap "0.25rem"}}
      [:input {:type "checkbox"
               :checked (boolean (:unassigned filters))
               :on-change #(rf/dispatch [:tickets/set-filter :unassigned
                                         (when-not (:unassigned filters) true)])}]
      "Unassigned only"]]))

(defn bulk-actions-bar []
  (let [selected @(rf/subscribe [:selected-tickets])
        count (count selected)]
    (when (pos? count)
      [:div {:style {:display "flex" :gap "0.5rem" :align-items "center"
                     :padding "0.75rem" :background "#eff6ff" :border-radius "6px" :margin-bottom "0.75rem"}}
       [:span {:style {:font-weight "600"}} (str count " selected")]
       [:select.form-select {:style {:width "auto"}
                             :on-change #(let [v (.. % -target -value)]
                                           (when-not (= v "")
                                             (rf/dispatch [:tickets/bulk-action "status" {:status v}])
                                             (set! (.. % -target -value) "")))}
        [:option {:value ""} "Change Status..."]
        (for [s ["open" "pending" "resolved" "closed"]]
          ^{:key s} [:option {:value s} s])]
       [:button.btn.btn-sm.btn-secondary
        {:on-click #(rf/dispatch [:tickets/deselect-all])}
        "Clear Selection"]])))

(defn ticket-row [ticket]
  (let [selected @(rf/subscribe [:selected-tickets])]
    [:tr.clickable
     [:td.checkbox-cell
      [:input {:type "checkbox"
               :checked (contains? selected (:id ticket))
               :on-change #(rf/dispatch [:tickets/toggle-select (:id ticket)])}]]
     [:td {:on-click #(rf/dispatch [:navigate :ticket-detail {:id (:id ticket)}])}
      [:div {:style {:font-weight "500"}} (:subject ticket)]
      [:div {:style {:font-size "0.75rem" :color "#6b7280"}} (str "#" (:id ticket))]]
     [:td {:on-click #(rf/dispatch [:navigate :ticket-detail {:id (:id ticket)}])}
      [c/status-badge (:status ticket)]]
     [:td {:on-click #(rf/dispatch [:navigate :ticket-detail {:id (:id ticket)}])}
      [c/priority-badge (:priority ticket)]]
     [:td {:on-click #(rf/dispatch [:navigate :ticket-detail {:id (:id ticket)}])}
      (or (:assigned-to ticket) "—")]
     [:td {:on-click #(rf/dispatch [:navigate :ticket-detail {:id (:id ticket)}])}
      (some-> (:created-at ticket) (.substring 0 10))]]))

(defn tickets-list-page []
  (rf/dispatch [:tickets/fetch])
  (fn []
    (let [tickets @(rf/subscribe [:tickets/items])
          loading? @(rf/subscribe [:tickets/loading?])
          meta @(rf/subscribe [:tickets/meta])]
      [c/layout
       [:div.card-header
        [:h1 "Tickets"]
        [:a.btn.btn-primary {:href "/tickets/new"} "+ New Ticket"]]
       [filters-bar]
       [bulk-actions-bar]
       (cond
         loading? [c/loading]
         (empty? tickets) [c/empty-state "No tickets found"]
         :else
         [:<>
          [:div.table-wrap
           [:table
            [:thead
             [:tr
              [:th.checkbox-cell
               [:input {:type "checkbox"
                        :on-change #(if (.. % -target -checked)
                                      (rf/dispatch [:tickets/select-all])
                                      (rf/dispatch [:tickets/deselect-all]))}]]
              [:th "Subject"]
              [:th "Status"]
              [:th "Priority"]
              [:th "Assigned"]
              [:th "Created"]]]
            [:tbody
             (for [t tickets]
               ^{:key (:id t)} [ticket-row t])]]]
          [c/pagination meta #(rf/dispatch [:tickets/set-page %])]])])))

;; ---------- Ticket Create Page ----------

(defn ticket-create-page []
  (let [form (r/atom {:subject "" :description "" :priority "medium"
                      :contact-id "" :category "" :tags ""})]
    (fn []
      (let [submitting? @(rf/subscribe [:ticket-form/submitting?])
            errors @(rf/subscribe [:ticket-form/errors])]
        [c/layout
         [:div.card
          [:div.card-header [:h2.card-title "Create Ticket"]]
          (when (:general errors)
            [:div.alert.alert-error (:general errors)])
          [:div.form-row
           [c/form-group {:label "Subject"}
            [:input.form-input {:value (:subject @form)
                                :on-change #(swap! form assoc :subject (.. % -target -value))}]]
           [c/form-group {:label "Priority"}
            [:select.form-select {:value (:priority @form)
                                  :on-change #(swap! form assoc :priority (.. % -target -value))}
             [:option {:value "low"} "Low"]
             [:option {:value "medium"} "Medium"]
             [:option {:value "high"} "High"]
             [:option {:value "urgent"} "Urgent"]]]]
          [c/form-group {:label "Description"}
           [:textarea.form-textarea {:value (:description @form)
                                     :on-change #(swap! form assoc :description (.. % -target -value))}]]
          [:div.form-row
           [c/form-group {:label "Contact ID"}
            [:input.form-input {:type "number" :value (:contact-id @form)
                                :on-change #(swap! form assoc :contact-id (.. % -target -value))}]]
           [c/form-group {:label "Category"}
            [:input.form-input {:value (:category @form)
                                :on-change #(swap! form assoc :category (.. % -target -value))}]]]
          [c/form-group {:label "Tags (comma-separated)"}
           [:input.form-input {:value (:tags @form)
                               :on-change #(swap! form assoc :tags (.. % -target -value))}]]
          [:div {:style {:display "flex" :gap "0.75rem" :margin-top "1rem"}}
           [:button.btn.btn-primary
            {:disabled submitting?
             :on-click #(let [data (cond-> {:subject (:subject @form)
                                            :description (:description @form)
                                            :priority (:priority @form)
                                            :contact-id (js/parseInt (:contact-id @form))}
                               (seq (:category @form)) (assoc :category (:category @form))
                               (seq (:tags @form)) (assoc :tags (mapv clojure.string/trim
                                                                       (clojure.string/split (:tags @form) #","))))]
                          (rf/dispatch [:ticket/create data]))}
            (if submitting? "Creating..." "Create Ticket")]
           [:a.btn.btn-secondary {:href "/tickets"} "Cancel"]]]]))))

;; ---------- Ticket Detail Page ----------

(defn comment-section [ticket-id]
  (let [comments @(rf/subscribe [:comments/items])
        loading? @(rf/subscribe [:comments/loading?])
        form @(rf/subscribe [:comment-form])]
    [:div.card
     [:div.card-header [:h3.card-title "Comments & Notes"]]
     ;; Comment input
     [:div {:style {:margin-bottom "1rem"}}
      [:textarea.form-textarea
       {:placeholder "Add a comment..."
        :value (:body form)
        :on-change #(rf/dispatch [:db/set [:comment-form :body] (.. % -target -value)])}]
      [:div {:style {:display "flex" :gap "0.75rem" :align-items "center" :margin-top "0.5rem"}}
       [:label {:style {:display "flex" :align-items "center" :gap "0.25rem"}}
        [:input {:type "checkbox"
                 :checked (:internal form)
                 :on-change #(rf/dispatch [:db/set [:comment-form :internal] (not (:internal form))])}]
        "Internal note"]
       [:button.btn.btn-primary.btn-sm
        {:disabled (:submitting? form)
         :on-click #(rf/dispatch [:comment/create ticket-id
                                   {:body (:body form) :internal (:internal form)}])}
        (if (:submitting? form) "Posting..." "Add Comment")]]]
     ;; Comment list
     (if loading?
       [c/loading]
       (if (empty? comments)
         [:div {:style {:color "#6b7280" :padding "1rem 0"}} "No comments yet."]
         (for [cm comments]
           ^{:key (:id cm)}
           [:div.comment {:class (when (:internal cm) "internal")}
            [:div.comment-header
             [:span.comment-author (:author-name cm)
              (when (:internal cm) " (internal note)")]
             [:span (some-> (:created-at cm) (.substring 0 16) (.replace "T" " "))]]
            [:div.comment-body (:body cm)]])))]))

(defn audit-log-section [audit-log]
  [:div.card
   [:div.card-header [:h3.card-title "Audit History"]]
   (if (empty? audit-log)
     [:div {:style {:color "#6b7280"}} "No audit entries."]
     (for [entry audit-log]
       ^{:key (:id entry)}
       [:div.audit-entry
        [:span {:style {:font-weight "500"}} (:full-name entry)]
        " "
        [:span (:action entry)]
        (when (:field-name entry)
          [:span " " (:field-name entry)
           (when (:old-value entry) (str ": " (:old-value entry)))
           (when (:new-value entry) (str " → " (:new-value entry)))])
        [:span {:style {:float "right" :color "#6b7280"}}
         (some-> (:created-at entry) (.substring 0 16) (.replace "T" " "))]]))])

(defn ticket-detail-page []
  (let [params @(rf/subscribe [:route-params])
        id (:id params)]
    (rf/dispatch [:ticket/fetch id])
    (rf/dispatch [:comments/fetch id])
    (fn []
      (let [ticket @(rf/subscribe [:ticket/data])
            loading? @(rf/subscribe [:ticket/loading?])
            submitting? @(rf/subscribe [:ticket-form/submitting?])]
        [c/layout
         (cond
           loading? [c/loading]
           (nil? ticket) [c/empty-state "Ticket not found"]
           :else
           [:<>
            ;; Header
            [:div {:style {:display "flex" :justify-content "space-between" :align-items "flex-start" :margin-bottom "1rem"}}
             [:div
              [:h1 {:style {:margin-bottom "0.25rem"}} (:subject ticket)]
              [:div {:style {:color "#6b7280"}}
               (str "#" (:id ticket) " · Created " (some-> (:created-at ticket) (.substring 0 10)))]]
             [:div {:style {:display "flex" :gap "0.5rem"}}
              [c/status-badge (:status ticket)]
              [c/priority-badge (:priority ticket)]]]

            ;; Main content grid
            [:div {:style {:display "grid" :grid-template-columns "1fr 300px" :gap "1rem"}}
             ;; Left column
             [:div
              ;; Description
              [:div.card
               [:div.card-header [:h3.card-title "Description"]]
               [:div {:style {:white-space "pre-wrap"}} (:description ticket)]]

              ;; Quick actions
              [:div.card
               [:div.card-header [:h3.card-title "Quick Actions"]]
               [:div {:style {:display "flex" :gap "0.5rem" :flex-wrap "wrap"}}
                (for [status ["open" "pending" "resolved" "closed"]]
                  ^{:key status}
                  [:button.btn.btn-sm
                   {:class (if (= status (:status ticket)) "btn-primary" "btn-secondary")
                    :disabled (or submitting? (= status (:status ticket)))
                    :on-click #(rf/dispatch [:ticket/update (:id ticket)
                                             {:status status :version (:version ticket)}])}
                   status])]]

              ;; Comments
              [comment-section (:id ticket)]

              ;; Audit log
              (when (seq (:audit-log ticket))
                [audit-log-section (:audit-log ticket)])]

             ;; Right column - sidebar info
             [:div
              [:div.card
               [:h3.card-title {:style {:margin-bottom "0.75rem"}} "Details"]
               [:div.form-group
                [:div.form-label "Category"]
                [:div (or (:category ticket) "—")]]
               [:div.form-group
                [:div.form-label "Assigned To"]
                [:div (or (:assigned-to ticket) "Unassigned")]]
               [:div.form-group
                [:div.form-label "Contact"]
                (when-let [contact (:contact ticket)]
                  [:div
                   [:div {:style {:font-weight "500"}} (:name contact)]
                   [:div {:style {:font-size "0.8125rem" :color "#6b7280"}} (:email contact)]
                   (when (:company contact)
                     [:div {:style {:font-size "0.8125rem" :color "#6b7280"}} (:company contact)])])]
               [:div.form-group
                [:div.form-label "Tags"]
                (if (seq (:tags ticket))
                  [c/tag-list (:tags ticket)]
                  [:div "—"])]
               [:div.form-group
                [:div.form-label "SLA - Resolution Due"]
                [:div (or (:resolution-due ticket) "—")]]
               [:div.form-group
                [:div.form-label "Version"]
                [:div (:version ticket)]]]

              ;; Related tickets
              (when (seq (:related-tickets ticket))
                [:div.card
                 [:h3.card-title {:style {:margin-bottom "0.75rem"}} "Related Tickets"]
                 (for [rt (:related-tickets ticket)]
                   ^{:key (:id rt)}
                   [:div {:style {:padding "0.5rem 0" :border-bottom "1px solid #f3f4f6" :cursor "pointer"}
                          :on-click #(rf/dispatch [:navigate :ticket-detail {:id (:id rt)}])}
                    [:div {:style {:font-weight "500"}} (:subject rt)]
                    [:div {:style {:display "flex" :gap "0.5rem" :font-size "0.75rem"}}
                     [c/status-badge (:status rt)]
                     [c/priority-badge (:priority rt)]]])])]]])]))))
