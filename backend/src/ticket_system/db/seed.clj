(ns ticket-system.db.seed
  (:require [ticket-system.config :as config]
            [ticket-system.db.core :as db]
            [ticket-system.db.migrate :as migrate]
            [ticket-system.auth.core :as auth]
            [taoensso.timbre :as log]))

(defn seed!
  "Seed the database with sample data."
  []
  (let [ds (db/get-datasource)]
    (log/info "Seeding database...")

    ;; Teams
    (db/execute! ds {:insert-into :teams
                     :values [{:name "Support Team A" :description "Primary support team"}
                              {:name "Support Team B" :description "Secondary support team"}]})
    (log/info "Seeded teams")

    ;; Users
    (let [admin-hash (auth/hash-password "admin123!")
          super-hash (auth/hash-password "super123!")
          agent1-hash (auth/hash-password "agent123!")
          agent2-hash (auth/hash-password "agent123!")
          agent3-hash (auth/hash-password "agent123!")]
      (db/execute! ds
        {:insert-into :users
         :values [{:email "admin@tickets.local"
                   :password-hash admin-hash
                   :full-name "Alice Admin"
                   :role "admin"
                   :team-id 1}
                  {:email "supervisor@tickets.local"
                   :password-hash super-hash
                   :full-name "Sam Supervisor"
                   :role "supervisor"
                   :team-id 1}
                  {:email "agent1@tickets.local"
                   :password-hash agent1-hash
                   :full-name "Bob Agent"
                   :role "agent"
                   :team-id 1}
                  {:email "agent2@tickets.local"
                   :password-hash agent2-hash
                   :full-name "Carol Agent"
                   :role "agent"
                   :team-id 2}
                  {:email "agent3@tickets.local"
                   :password-hash agent3-hash
                   :full-name "Dave Agent"
                   :role "agent"
                   :team-id 2}]}))
    (log/info "Seeded users")

    ;; Contacts
    (db/execute! ds
      {:insert-into :contacts
       :values [{:name "John Customer" :email "john@example.com" :phone "+1-555-0101" :company "Acme Corp"}
                {:name "Jane Client" :email "jane@example.com" :phone "+1-555-0102" :company "Acme Corp"}
                {:name "Mike Requestor" :email "mike@widgets.io" :phone "+1-555-0103" :company "Widgets Inc"}
                {:name "Sarah Support" :email "sarah@bigco.com" :phone nil :company "BigCo Ltd"}
                {:name "Tom Tester" :email "tom@startup.dev" :phone "+1-555-0105" :company "Startup Dev"}]})
    (log/info "Seeded contacts")

    ;; Tags
    (db/execute! ds
      {:insert-into :tags
       :values [{:name "billing"}
                {:name "bug"}
                {:name "feature-request"}
                {:name "urgent"}
                {:name "onboarding"}
                {:name "escalation"}]})
    (log/info "Seeded tags")

    ;; Tickets
    (db/execute! ds
      {:insert-into :tickets
       :values [{:subject "Cannot login to portal"
                 :description "Customer reports they cannot login. Getting 'invalid credentials' error even after password reset."
                 :priority "high"
                 :status "open"
                 :category "technical"
                 :contact-id 1
                 :created-by 3
                 :assigned-to 3
                 :resolution-due "2026-04-02 18:00:00"}
                {:subject "Billing discrepancy on March invoice"
                 :description "Invoice shows $500 but contract says $450. Customer requesting correction."
                 :priority "medium"
                 :status "pending"
                 :category "billing"
                 :contact-id 2
                 :created-by 3
                 :assigned-to 4
                 :resolution-due "2026-04-05 18:00:00"}
                {:subject "Feature request: dark mode"
                 :description "Customer would like a dark mode option for the dashboard."
                 :priority "low"
                 :status "new"
                 :category "feature-request"
                 :contact-id 3
                 :created-by 4
                 :assigned-to nil}
                {:subject "Service outage affecting API"
                 :description "Customer reports intermittent 503 errors on all API endpoints since 2:00 PM UTC."
                 :priority "urgent"
                 :status "open"
                 :category "technical"
                 :contact-id 4
                 :created-by 3
                 :assigned-to 3
                 :first-response-due "2026-03-31 16:00:00"
                 :resolution-due "2026-03-31 20:00:00"}
                {:subject "Onboarding assistance needed"
                 :description "New customer needs help setting up their account and importing data."
                 :priority "medium"
                 :status "open"
                 :category "onboarding"
                 :contact-id 5
                 :created-by 5
                 :assigned-to 5}
                {:subject "Password reset not working"
                 :description "Password reset emails are not being delivered. Customer has checked spam."
                 :priority "high"
                 :status "new"
                 :category "technical"
                 :contact-id 1
                 :created-by 3
                 :assigned-to nil
                 :resolution-due "2026-04-01 18:00:00"}
                {:subject "Export to CSV broken"
                 :description "Clicking export button results in a blank CSV file. Worked last week."
                 :priority "medium"
                 :status "resolved"
                 :category "bug"
                 :contact-id 3
                 :created-by 4
                 :assigned-to 4
                 :resolved-at "2026-03-30 14:00:00"}
                {:subject "Account upgrade request"
                 :description "Customer wants to upgrade from Basic to Enterprise plan."
                 :priority "low"
                 :status "closed"
                 :category "billing"
                 :contact-id 2
                 :created-by 3
                 :assigned-to 3
                 :resolved-at "2026-03-28 10:00:00"
                 :closed-at "2026-03-29 09:00:00"}]})
    (log/info "Seeded tickets")

    ;; Ticket tags
    (db/execute! ds
      {:insert-into :ticket-tags
       :values [{:ticket-id 1 :tag-id 2}    ; bug
                {:ticket-id 2 :tag-id 1}    ; billing
                {:ticket-id 3 :tag-id 3}    ; feature-request
                {:ticket-id 4 :tag-id 4}    ; urgent
                {:ticket-id 4 :tag-id 6}    ; escalation
                {:ticket-id 5 :tag-id 5}    ; onboarding
                {:ticket-id 6 :tag-id 2}    ; bug
                {:ticket-id 7 :tag-id 2}    ; bug
                {:ticket-id 8 :tag-id 1}]}) ; billing
    (log/info "Seeded ticket tags")

    ;; Comments
    (db/execute! ds
      {:insert-into :ticket-comments
       :values [{:ticket-id 1 :author-id 3 :body "Customer tried clearing cookies, same issue." :internal false}
                {:ticket-id 1 :author-id 3 :body "Checking auth service logs for this user." :internal true}
                {:ticket-id 2 :author-id 4 :body "Looking into the billing system records." :internal true}
                {:ticket-id 2 :author-id 4 :body "Hi Jane, we've found the discrepancy and are processing a correction." :internal false}
                {:ticket-id 4 :author-id 3 :body "Escalated to infrastructure team. Multiple customers affected." :internal true}
                {:ticket-id 4 :author-id 2 :body "Infrastructure team confirmed a load balancer issue. Fix deploying." :internal true}]})
    (log/info "Seeded comments")

    ;; Audit log
    (db/execute! ds
      {:insert-into :ticket-audit-log
       :values [{:ticket-id 1 :user-id 3 :action "create" :field-name nil :old-value nil :new-value nil}
                {:ticket-id 1 :user-id 3 :action "assign" :field-name "assigned_to" :old-value nil :new-value "3"}
                {:ticket-id 1 :user-id 3 :action "status-change" :field-name "status" :old-value "new" :new-value "open"}
                {:ticket-id 2 :user-id 3 :action "create" :field-name nil :old-value nil :new-value nil}
                {:ticket-id 2 :user-id 3 :action "assign" :field-name "assigned_to" :old-value nil :new-value "4"}
                {:ticket-id 4 :user-id 3 :action "create" :field-name nil :old-value nil :new-value nil}
                {:ticket-id 4 :user-id 2 :action "update" :field-name "priority" :old-value "high" :new-value "urgent"}
                {:ticket-id 7 :user-id 4 :action "status-change" :field-name "status" :old-value "open" :new-value "resolved"}]})
    (log/info "Seeded audit log")

    (log/info "Database seeding complete!")))

(defn -main
  [& _args]
  (let [config (config/load-config)]
    (db/init-pool! (:db config))
    (migrate/migrate! (:db config))
    (seed!)
    (db/stop-pool!)
    (System/exit 0)))
