(ns ticket-system.users.repo
  (:require [ticket-system.db.core :as db]
            [ticket-system.auth.core :as auth]))

(defn find-by-id
  "Find a user by ID."
  ([id] (find-by-id (db/get-datasource) id))
  ([ds id]
   (db/execute-one! ds
     {:select [:id :email :full-name :role :active :team-id :created-at :updated-at]
      :from [:users]
      :where [:= :id id]})))

(defn find-by-email
  "Find a user by email."
  ([email] (find-by-email (db/get-datasource) email))
  ([ds email]
   (db/execute-one! ds
     {:select [:id :email :full-name :role :active :team-id :created-at :updated-at]
      :from [:users]
      :where [:= :email email]})))

(defn list-users
  "List users with pagination."
  ([page per-page] (list-users (db/get-datasource) page per-page))
  ([ds page per-page]
   (let [offset (* (dec page) per-page)
         total (:count (db/execute-one! ds {:select [[:%count.* :count]] :from [:users]}))
         rows (db/execute! ds
                {:select [:id :email :full-name :role :active :team-id :created-at :updated-at]
                 :from [:users]
                 :order-by [[:created-at :desc]]
                 :limit per-page
                 :offset offset})]
     {:rows rows :total total})))

(defn create-user!
  "Create a new user. Returns the created user."
  ([attrs] (create-user! (db/get-datasource) attrs))
  ([ds {:keys [email password full-name role]}]
   (let [password-hash (auth/hash-password password)]
     (db/execute-one! ds
       {:insert-into :users
        :values [{:email email
                  :password-hash password-hash
                  :full-name full-name
                  :role (name role)}]})
     (find-by-email ds email))))

(defn update-user!
  "Update a user. Only updates provided fields."
  ([id attrs] (update-user! (db/get-datasource) id attrs))
  ([ds id attrs]
   (let [update-map (cond-> {}
                      (:full-name attrs) (assoc :full-name (:full-name attrs))
                      (:role attrs) (assoc :role (name (:role attrs)))
                      (contains? attrs :active) (assoc :active (:active attrs))
                      (contains? attrs :team-id) (assoc :team-id (:team-id attrs))
                      (:password attrs) (assoc :password-hash (auth/hash-password (:password attrs))))]
     (when (seq update-map)
       (db/execute-one! ds
         {:update :users
          :set update-map
          :where [:= :id id]}))
     (find-by-id ds id))))
