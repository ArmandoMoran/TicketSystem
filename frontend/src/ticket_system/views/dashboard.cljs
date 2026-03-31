(ns ticket-system.views.dashboard
  (:require [re-frame.core :as rf]
            [ticket-system.views.common :as c]))

(defn stat-card [label value & [color]]
  [:div.stat-card
   [:div.stat-value {:style (when color {:color color})} (or value "—")]
   [:div.stat-label label]])

(defn dashboard-page []
  (rf/dispatch [:dashboard/fetch])
  (fn []
    (let [data @(rf/subscribe [:dashboard/data])
          loading? @(rf/subscribe [:dashboard/loading?])]
      [c/layout
       [:h1 {:style {:margin-bottom "1.5rem"}} "Dashboard"]
       (if loading?
         [c/loading]
         (when data
           [:<>
            [:div.stats-grid
             [stat-card "New" (get-in data [:tickets-by-status "new"]) "#2563eb"]
             [stat-card "Open" (get-in data [:tickets-by-status "open"]) "#d97706"]
             [stat-card "Pending" (get-in data [:tickets-by-status "pending"]) "#9d174d"]
             [stat-card "Resolved" (get-in data [:tickets-by-status "resolved"]) "#16a34a"]
             [stat-card "Closed" (get-in data [:tickets-by-status "closed"]) "#6b7280"]
             [stat-card "Overdue SLA" (:overdue-sla-count data) "#dc2626"]
             [stat-card "Avg Resolution (hrs)"
              (when-let [h (:avg-resolution-hours data)]
                (.toFixed h 1))]]

            ;; Priority breakdown
            [:div.card
             [:div.card-header [:h3.card-title "By Priority"]]
             [:div.stats-grid
              [stat-card "Low" (get-in data [:tickets-by-priority "low"]) "#16a34a"]
              [stat-card "Medium" (get-in data [:tickets-by-priority "medium"]) "#d97706"]
              [stat-card "High" (get-in data [:tickets-by-priority "high"]) "#ea580c"]
              [stat-card "Urgent" (get-in data [:tickets-by-priority "urgent"]) "#dc2626"]]]

            ;; Agent workload
            (when (seq (:tickets-by-agent data))
              [:div.card
               [:div.card-header [:h3.card-title "Agent Workload"]]
               [:div.table-wrap
                [:table
                 [:thead [:tr [:th "Agent"] [:th "Open Tickets"]]]
                 [:tbody
                  (for [agent (:tickets-by-agent data)]
                    ^{:key (:agent-name agent)}
                    [:tr
                     [:td (:agent-name agent)]
                     [:td (:count agent)]])]]]])]))])))
