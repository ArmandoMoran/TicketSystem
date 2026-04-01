(ns ticket-system.auth-test
  (:require [clojure.test :refer :all]
            [ticket-system.test-helpers :as h]
            [ticket-system.auth.core :as auth]))

(use-fixtures :once
  (fn [f]
    (h/setup-db!)
    (f)
    (h/teardown-db!)))

(use-fixtures :each
  (fn [f]
    (h/clean-tables!)
    (f)))

(deftest password-hashing-test
  (let [password "mysecretpass"
        hash (auth/hash-password password)]
    (is (auth/check-password password hash))
    (is (not (auth/check-password "wrongpassword" hash)))))

(deftest authentication-flow-test
  (let [app (h/create-test-app)]
    ;; Create a user
    (h/seed-user! :email "auth@test.com" :role "agent")

    ;; Login with correct credentials
    (let [response (app (h/json-request :post "/api/v1/auth/login"
                                         {:email "auth@test.com" :password "test123!"}))]
      (is (= 200 (:status response))))

    ;; Login with wrong password
    (let [response (app (h/json-request :post "/api/v1/auth/login"
                                         {:email "auth@test.com" :password "wrongpass!"}))]
      (is (= 401 (:status response))))

    ;; Login with non-existent email
    (let [response (app (h/json-request :post "/api/v1/auth/login"
                                         {:email "nope@test.com" :password "test123!"}))]
      (is (= 401 (:status response))))))

(deftest token-verification-test
  (let [secret (get-in h/test-config [:app :secret])
        user {:id 1 :email "test@test.com" :role "agent" :full-name "Test"}
        token (str "fake.token.invalid")]
    (is (nil? (auth/verify-token token secret)))))
