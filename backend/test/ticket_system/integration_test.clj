(ns ticket-system.integration-test
  (:require [clojure.test :refer :all]
            [ticket-system.test-helpers :as h]
            [muuntaja.core :as m]))

(use-fixtures :once
  (fn [f]
    (h/setup-db!)
    (f)
    (h/teardown-db!)))

(use-fixtures :each
  (fn [f]
    (h/clean-tables!)
    (f)))

(defn- parse-json-body [response]
  (when-let [body (:body response)]
    (if (string? body)
      (m/decode m/instance "application/json" body)
      body)))

(deftest health-check-test
  (let [app (h/create-test-app)
        response (app {:request-method :get :uri "/api/v1/health"})]
    (is (= 200 (:status response)))))

(deftest contacts-crud-test
  (let [app (h/create-test-app)
        user (h/seed-user! :email "agent@test.com" :role "agent")
        token (:token user)]

    ;; Create contact
    (let [response (app (h/json-request :post "/api/v1/contacts"
                                         {:name "John Doe"
                                          :email "john@example.com"
                                          :phone "+1-555-0001"
                                          :company "Test Corp"}
                                         :token token))]
      (is (= 201 (:status response))))

    ;; List contacts
    (let [response (app (-> {:request-method :get
                             :uri "/api/v1/contacts"
                             :query-params {}}
                            (assoc-in [:headers "authorization"] (str "Bearer " token))))]
      (is (= 200 (:status response))))))

(deftest full-ticket-lifecycle-test
  (testing "Create ticket -> assign -> comment -> resolve -> close"
    (let [app (h/create-test-app)
          user (h/seed-user! :email "agent@test.com" :role "agent")
          token (:token user)
          contact (h/seed-contact!)]

      ;; 1. Create ticket
      (let [create-resp (app (h/json-request :post "/api/v1/tickets"
                                              {:subject "Test ticket"
                                               :description "This is a test ticket for the lifecycle flow."
                                               :priority "high"
                                               :contact-id (:id contact)}
                                              :token token))]
        (is (= 201 (:status create-resp)))

        ;; 2. Get the ticket (we need the version for updates)
        (let [get-resp (app (-> {:request-method :get
                                  :uri "/api/v1/tickets/1"
                                  :query-params {}}
                                (assoc-in [:headers "authorization"] (str "Bearer " token))))
              _ (is (= 200 (:status get-resp)))]

          ;; 3. Assign ticket (to self)
          (let [assign-resp (app (h/json-request :put "/api/v1/tickets/1"
                                                  {:assigned-to (:id user)
                                                   :status "open"
                                                   :version 1}
                                                  :token token))]
            (is (= 200 (:status assign-resp)))

            ;; 4. Add a comment
            (let [comment-resp (app (h/json-request :post "/api/v1/tickets/1/comments"
                                                     {:body "Working on this now."
                                                      :internal false}
                                                     :token token))]
              (is (= 201 (:status comment-resp)))

              ;; 5. Add internal note
              (let [note-resp (app (h/json-request :post "/api/v1/tickets/1/comments"
                                                    {:body "Checking logs for root cause."
                                                     :internal true}
                                                    :token token))]
                (is (= 201 (:status note-resp)))

                ;; 6. Resolve ticket
                (let [resolve-resp (app (h/json-request :put "/api/v1/tickets/1"
                                                         {:status "resolved"
                                                          :version 2}
                                                         :token token))]
                  (is (= 200 (:status resolve-resp)))

                  ;; 7. Close ticket
                  (let [close-resp (app (h/json-request :put "/api/v1/tickets/1"
                                                         {:status "closed"
                                                          :version 3}
                                                         :token token))]
                    (is (= 200 (:status close-resp)))))))))))))

(deftest unauthorized-access-test
  (let [app (h/create-test-app)]
    ;; Accessing protected endpoint without token
    (let [response (app {:request-method :get :uri "/api/v1/tickets" :query-params {}})]
      (is (= 401 (:status response))))))
