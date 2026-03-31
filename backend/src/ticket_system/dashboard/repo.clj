(ns ticket-system.dashboard.repo
  (:require [ticket-system.db.core :as db]))

(defn tickets-by-status
  ([] (tickets-by-status (db/get-datasource)))
  ([ds]
   (let [rows (db/execute! ds
                {:select [:status [:%count.* :count]]
                 :from [:tickets]
                 :group-by [:status]})]
     (into {} (map (fn [r] [(:status r) (:count r)])) rows))))

(defn tickets-by-priority
  ([] (tickets-by-priority (db/get-datasource)))
  ([ds]
   (let [rows (db/execute! ds
                {:select [:priority [:%count.* :count]]
                 :from [:tickets]
                 :group-by [:priority]})]
     (into {} (map (fn [r] [(:priority r) (:count r)])) rows))))

(defn tickets-by-agent
  ([] (tickets-by-agent (db/get-datasource)))
  ([ds]
   (db/execute! ds
     {:select [:u.full-name [:%count.* :count]]
      :from [[:tickets :t]]
      :join [[:users :u] [:= :t.assigned-to :u.id]]
      :where [:not= :t.status "closed"]
      :group-by [:u.id :u.full-name]
      :order-by [[:%count.* :desc]]})))

(defn overdue-sla-count
  ([] (overdue-sla-count (db/get-datasource)))
  ([ds]
   (:count
    (db/execute-one! ds
      {:select [[:%count.* :count]]
       :from [:tickets]
       :where [:and
               [:not= :status "closed"]
               [:not= :status "resolved"]
               [:not= :resolution-due nil]
               [:< :resolution-due [:raw "CURRENT_TIMESTAMP"]]]}))))

(defn avg-resolution-hours
  ([] (avg-resolution-hours (db/get-datasource)))
  ([ds]
   (:avg-hours
    (db/execute-one! ds
      {:select [[[[:raw "AVG(TIMESTAMPDIFF(HOUR, created_at, resolved_at))"]] :avg-hours]]
       :from [:tickets]
       :where [:not= :resolved-at nil]}))))

(defn get-dashboard-data
  "Aggregate all dashboard metrics."
  []
  (let [ds (db/get-datasource)]
    {:tickets-by-status (tickets-by-status ds)
     :tickets-by-priority (tickets-by-priority ds)
     :tickets-by-agent (mapv (fn [r] {:agent-name (:full-name r) :count (:count r)})
                             (tickets-by-agent ds))
     :overdue-sla-count (or (overdue-sla-count ds) 0)
     :avg-resolution-hours (avg-resolution-hours ds)}))
