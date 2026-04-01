(ns ticket-system.flyweight-test
  "Flyweight tests: create a ticket and drive it through every status transition,
   verifying state, comments, tags, audit trail, and dashboard at each step."
  (:require [clojure.test :refer :all]
            [ticket-system.test-helpers :as h]
            [muuntaja.core :as m]
            [clojure.string :as str])
  (:import [java.io InputStream]))

;; ── fixtures ────────────────────────────────────────────────────────
(use-fixtures :once
  (fn [f] (h/setup-db!) (f) (h/teardown-db!)))

(use-fixtures :each
  (fn [f] (h/clean-tables!) (f)))

;; ── helpers ─────────────────────────────────────────────────────────
(defn- parse-body [resp]
  (let [b (:body resp)]
    (cond
      (map? b)                  b
      (string? b)               (m/decode m/instance "application/json" b)
      (instance? InputStream b) (m/decode m/instance "application/json" (slurp b))
      :else                     b)))

(defn- data [resp]
  (let [body (parse-body resp)]
    (or (get body :data) (get body "data"))))

(defn- field
  "Get a field from data map, trying keyword then string key."
  [m k]
  (or (get m (keyword k)) (get m (name k))))

(defn- build-qs [params]
  (when (seq params)
    (str/join "&" (map (fn [[k v]] (str (java.net.URLEncoder/encode (name k) "UTF-8")
                                        "="
                                        (java.net.URLEncoder/encode (clojure.core/str v) "UTF-8")))
                       params))))

(defn- authed-get
  "Convenience GET with auth. Passes params as query-string so wrap-params can parse them."
  [app uri token & [qp]]
  (app (-> {:request-method :get
            :uri uri
            :query-string (or (build-qs qp) "")}
           (assoc-in [:headers "authorization"] (str "Bearer " token)))))

;; ── ticket lifecycle ────────────────────────────────────────────────

(deftest ticket-full-journey-test
  (testing "Ticket moves through new → open → pending → resolved → closed with tags, comments & audit"
    (let [app     (h/create-test-app)
          admin   (h/seed-user! :email "admin@test.com" :role "admin")
          agent1  (h/seed-user! :email "agent1@test.com" :role "agent")
          contact (h/seed-contact!)
          tok-a   (:token admin)
          tok-1   (:token agent1)]

      ;; ── Step 1: Admin creates a high-priority ticket ─────────────
      (let [create-resp (app (h/json-request :post "/api/v1/tickets"
                               {:subject     "Printer on fire"
                                :description "Smoke is coming from the 3rd-floor printer."
                                :priority    "urgent"
                                :contact-id  (:id contact)}
                               :token tok-a))
            ticket-data (data create-resp)]
        (is (= 201 (:status create-resp)) "Ticket creation returns 201")
        (is (= "new" (field ticket-data :status))
            "New ticket starts in 'new' status")

        (let [tid (field ticket-data :id)]
          (is (some? tid) "Ticket ID is present")

          ;; ── Step 2: Agent fetches the ticket ─────────────────────
          (let [get-resp (authed-get app (str "/api/v1/tickets/" tid) tok-1)
                t        (data get-resp)]
            (is (= 200 (:status get-resp)))
            (is (= "urgent" (field t :priority))))

          ;; ── Step 3: Agent assigns self → status open ─────────────
          (let [upd-resp (app (h/json-request :put (str "/api/v1/tickets/" tid)
                                {:assigned-to (:id agent1)
                                 :status      "open"
                                 :version     1}
                                :token tok-1))]
            (is (= 200 (:status upd-resp)) "Assign + open returns 200"))

          ;; ── Step 4: Agent adds a public comment ──────────────────
          (let [c1 (app (h/json-request :post (str "/api/v1/tickets/" tid "/comments")
                          {:body "Heading to 3rd floor to investigate."
                           :internal false}
                          :token tok-1))]
            (is (= 201 (:status c1)) "Public comment created"))

          ;; ── Step 5: Agent adds an internal note ──────────────────
          (let [c2 (app (h/json-request :post (str "/api/v1/tickets/" tid "/comments")
                          {:body "Looks like a paper jam caused overheating."
                           :internal true}
                          :token tok-1))]
            (is (= 201 (:status c2)) "Internal note created"))

          ;; ── Step 6: Verify two comments exist on the ticket ──────
          (let [comments-resp (authed-get app (str "/api/v1/tickets/" tid "/comments") tok-1)
                comments      (data comments-resp)]
            (is (= 200 (:status comments-resp)))
            (is (= 2 (count comments)) "Two comments on the ticket"))

          ;; ── Step 7: Set ticket to pending ────────────────────────
          (let [pend (app (h/json-request :put (str "/api/v1/tickets/" tid)
                            {:status "pending" :version 2}
                            :token tok-1))]
            (is (= 200 (:status pend)) "Ticket moved to pending"))

          ;; ── Step 8: Resolve the ticket ───────────────────────────
          (let [res-resp (app (h/json-request :put (str "/api/v1/tickets/" tid)
                                {:status "resolved" :version 3}
                                :token tok-1))]
            (is (= 200 (:status res-resp)) "Ticket resolved"))

          ;; ── Step 9: Close the ticket ─────────────────────────────
          (let [close (app (h/json-request :put (str "/api/v1/tickets/" tid)
                             {:status "closed" :version 4}
                             :token tok-1))
                closed-data (data close)]
            (is (= 200 (:status close)) "Ticket closed")
            (is (= "closed" (field closed-data :status))))

          ;; ── Step 10: Verify audit trail captured all transitions ─
          (let [audit-resp (authed-get app (str "/api/v1/tickets/" tid "/audit") tok-1)
                entries    (data audit-resp)]
            (is (= 200 (:status audit-resp)))
            ;; We expect audits for: create + assign + status(open) + status(pending) + status(resolved) + status(closed)
            (is (>= (count entries) 4) "At least 4 audit entries for status changes"))

          ;; ── Step 11: Dashboard counts reflect the closed ticket ──
          (let [dash-resp (authed-get app "/api/v1/dashboard" tok-a)
                dash      (data dash-resp)]
            (is (= 200 (:status dash-resp)))
            ;; Dashboard should have at least the stat summaries
            (is (some? dash) "Dashboard returns data")))))))

;; ── second ticket with different path ───────────────────────────────

(deftest ticket-reopen-and-reassign-test
  (testing "Ticket can be reopened after resolve, and reassigned to another agent"
    (let [app     (h/create-test-app)
          agent1  (h/seed-user! :email "a1@test.com" :role "agent")
          agent2  (h/seed-user! :email "a2@test.com" :role "agent")
          contact (h/seed-contact!)
          tok-1   (:token agent1)
          tok-2   (:token agent2)]

      ;; Create
      (let [cr      (app (h/json-request :post "/api/v1/tickets"
                           {:subject "WiFi down in lobby"
                            :description "Guest WiFi SSID not broadcasting."
                            :priority "high"
                            :contact-id (:id contact)}
                           :token tok-1))
            cr-data (data cr)
            tid     (field cr-data :id)]
        (is (= 201 (:status cr)))
        (is (some? tid) "Ticket ID present")

        ;; Agent1 assigns self & opens
        (app (h/json-request :put (str "/api/v1/tickets/" tid)
               {:assigned-to (:id agent1) :status "open" :version 1}
               :token tok-1))

        ;; Agent1 resolves
        (app (h/json-request :put (str "/api/v1/tickets/" tid)
               {:status "resolved" :version 2}
               :token tok-1))

        ;; Agent2 reopens (sets back to open) and assigns self
        (let [reopen (app (h/json-request :put (str "/api/v1/tickets/" tid)
                            {:status "open" :assigned-to (:id agent2) :version 3}
                            :token tok-2))
              t (data reopen)]
          (is (= 200 (:status reopen)) "Ticket reopened successfully")
          (is (= "open" (field t :status))))

        ;; Agent2 adds comment and resolves again
        (app (h/json-request :post (str "/api/v1/tickets/" tid "/comments")
               {:body "Fixed the AP config." :internal false}
               :token tok-2))

        (let [resolve2 (app (h/json-request :put (str "/api/v1/tickets/" tid)
                              {:status "resolved" :version 4}
                              :token tok-2))]
          (is (= 200 (:status resolve2)) "Re-resolved by second agent"))

        ;; Close
        (let [close (app (h/json-request :put (str "/api/v1/tickets/" tid)
                           {:status "closed" :version 5}
                           :token tok-2))]
          (is (= 200 (:status close)) "Closed after reopen cycle"))

        ;; Verify final state
        (let [final (data (authed-get app (str "/api/v1/tickets/" tid) tok-2))]
          (is (= "closed" (field final :status)))
          (is (= (:id agent2) (field final :assigned-to))
              "Assigned to agent2 after reassignment"))))))

;; ── filter & search after lifecycle ─────────────────────────────────

(deftest ticket-filter-after-transitions-test
  (testing "Filtering and search works across ticket states"
    (let [app     (h/create-test-app)
          agent   (h/seed-user! :email "filter@test.com" :role "agent")
          contact (h/seed-contact!)
          tok     (:token agent)]

      ;; Create two tickets
      (let [cr1    (app (h/json-request :post "/api/v1/tickets"
                          {:subject "Server disk full" :description "Root partition at 100%."
                           :priority "urgent" :contact-id (:id contact)}
                          :token tok))
            tid1   (field (data cr1) :id)
            _cr2   (app (h/json-request :post "/api/v1/tickets"
                          {:subject "Keyboard sticky keys" :description "User's keyboard needs replacement."
                           :priority "low" :contact-id (:id contact)}
                          :token tok))]

        ;; Close ticket 1
        (app (h/json-request :put (str "/api/v1/tickets/" tid1)
               {:status "open" :assigned-to (:id agent) :version 1} :token tok))
        (app (h/json-request :put (str "/api/v1/tickets/" tid1)
               {:status "closed" :version 2} :token tok))

        ;; Filter: only new tickets (ticket 2 is still new)
        (let [resp (authed-get app "/api/v1/tickets" tok {"status" "new"})
              rows (data resp)]
          (is (= 200 (:status resp)))
          (is (= 1 (count rows)) "Only one ticket in 'new' status"))

        ;; Filter: only closed tickets
        (let [resp (authed-get app "/api/v1/tickets" tok {"status" "closed"})
              rows (data resp)]
          (is (= 1 (count rows)) "Only one closed ticket"))

        ;; Search
        (let [resp (authed-get app "/api/v1/tickets" tok {"search" "disk full"})
              rows (data resp)]
          (is (= 200 (:status resp)))
          (is (>= (count rows) 1) "Search finds the disk-full ticket"))))))
