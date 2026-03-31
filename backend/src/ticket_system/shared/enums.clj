(ns ticket-system.shared.enums)

(def priorities #{:low :medium :high :urgent})
(def statuses #{:new :open :pending :resolved :closed})
(def roles #{:admin :supervisor :agent})

(def priority-order {:low 0 :medium 1 :high 2 :urgent 3})
(def status-order {:new 0 :open 1 :pending 2 :resolved 3 :closed 4})

(def priority-values (set (map name priorities)))
(def status-values (set (map name statuses)))
(def role-values (set (map name roles)))
