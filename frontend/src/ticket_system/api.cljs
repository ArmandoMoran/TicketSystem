(ns ticket-system.api
  (:require [ajax.core :as ajax]
            [re-frame.core :as rf]
            [ticket-system.config :as config]))

(defn auth-header [db]
  (when-let [token (get-in db [:auth :token])]
    {"Authorization" (str "Bearer " token)}))

(defn api-url [path]
  (str config/api-base path))

;; ---------- Generic API Effects ----------

(rf/reg-fx
 :http
 (fn [{:keys [method url body on-success on-failure token]}]
   (let [opts (cond-> {:uri url
                       :response-format (ajax/json-response-format {:keywords? true})
                       :on-success on-success
                       :on-failure on-failure}
                (#{:post :put :patch} method)
                (assoc :format (ajax/json-request-format))
                body (assoc :params body)
                token (assoc :headers {"Authorization" (str "Bearer " token)}))]
     (case method
       :get (ajax/GET (:uri opts) opts)
       :post (ajax/POST (:uri opts) opts)
       :put (ajax/PUT (:uri opts) opts)
       :patch (ajax/PATCH (:uri opts) opts)
       :delete (ajax/DELETE (:uri opts) opts)))))

;; ---------- Auth Events ----------

(rf/reg-event-fx
 :auth/login
 (fn [{:keys [db]} [_ {:keys [email password]}]]
   {:db (-> db
            (assoc-in [:auth :loading?] true)
            (assoc-in [:auth :error] nil))
    :http {:method :post
           :url (api-url "/api/v1/auth/login")
           :body {:email email :password password}
           :on-success [:auth/login-success]
           :on-failure [:auth/login-failure]}}))

(rf/reg-event-fx
 :auth/login-success
 (fn [{:keys [db]} [_ response]]
   (let [data (:data response)]
     {:db (-> db
              (assoc-in [:auth :token] (:token data))
              (assoc-in [:auth :refresh-token] (:refresh-token data))
              (assoc-in [:auth :user] (:user data))
              (assoc-in [:auth :loading?] false)
              (assoc-in [:auth :error] nil))
      :fx [[:dispatch [:navigate :dashboard]]
           [:local-storage/set {:key "auth" :value data}]]})))

(rf/reg-event-db
 :auth/login-failure
 (fn [db [_ response]]
   (-> db
       (assoc-in [:auth :loading?] false)
       (assoc-in [:auth :error] (or (get-in response [:response :error :message])
                                     "Login failed")))))

(rf/reg-event-fx
 :auth/logout
 (fn [{:keys [db]} _]
   (let [token (get-in db [:auth :token])]
     {:db (-> db
              (assoc-in [:auth :token] nil)
              (assoc-in [:auth :refresh-token] nil)
              (assoc-in [:auth :user] nil))
      :fx [[:dispatch [:navigate :login]]
           [:local-storage/remove {:key "auth"}]]
      :http {:method :post
             :url (api-url "/api/v1/auth/logout")
             :token token
             :on-success [:noop]
             :on-failure [:noop]}})))

(rf/reg-event-fx
 :auth/restore
 (fn [{:keys [db]} [_ auth-data]]
   (when auth-data
     {:db (-> db
              (assoc-in [:auth :token] (:token auth-data))
              (assoc-in [:auth :refresh-token] (:refresh-token auth-data))
              (assoc-in [:auth :user] (:user auth-data)))
      :dispatch [:navigate :dashboard]})))

(rf/reg-event-db :noop (fn [db _] db))

;; ---------- Local Storage FX ----------

(rf/reg-fx
 :local-storage/set
 (fn [{:keys [key value]}]
   (.setItem js/localStorage key (js/JSON.stringify (clj->js value)))))

(rf/reg-fx
 :local-storage/remove
 (fn [{:keys [key]}]
   (.removeItem js/localStorage key)))

;; ---------- Dashboard Events ----------

(rf/reg-event-fx
 :dashboard/fetch
 (fn [{:keys [db]} _]
   {:db (assoc-in db [:dashboard :loading?] true)
    :http {:method :get
           :url (api-url "/api/v1/dashboard")
           :token (get-in db [:auth :token])
           :on-success [:dashboard/fetch-success]
           :on-failure [:dashboard/fetch-failure]}}))

(rf/reg-event-db
 :dashboard/fetch-success
 (fn [db [_ response]]
   (-> db
       (assoc-in [:dashboard :data] (:data response))
       (assoc-in [:dashboard :loading?] false))))

(rf/reg-event-db
 :dashboard/fetch-failure
 (fn [db [_ response]]
   (-> db
       (assoc-in [:dashboard :loading?] false)
       (assoc-in [:dashboard :error] "Failed to load dashboard"))))

;; ---------- Tickets Events ----------

(rf/reg-event-fx
 :tickets/fetch
 (fn [{:keys [db]} _]
   (let [filters (get-in db [:tickets :filters])
         meta (get-in db [:tickets :meta])
         params (cond-> {:page (:page meta) :per-page (:per-page meta)}
                  (:status filters) (assoc :status (:status filters))
                  (:priority filters) (assoc :priority (:priority filters))
                  (:assigned-to filters) (assoc :assigned-to (:assigned-to filters))
                  (:search filters) (assoc :search (:search filters))
                  (:sort-by filters) (assoc :sort-by (:sort-by filters))
                  (:unassigned filters) (assoc :unassigned "true"))
         query-str (->> params
                        (map (fn [[k v]] (str (name k) "=" (js/encodeURIComponent v))))
                        (clojure.string/join "&"))]
     {:db (assoc-in db [:tickets :loading?] true)
      :http {:method :get
             :url (str (api-url "/api/v1/tickets") "?" query-str)
             :token (get-in db [:auth :token])
             :on-success [:tickets/fetch-success]
             :on-failure [:tickets/fetch-failure]}})))

(rf/reg-event-db
 :tickets/fetch-success
 (fn [db [_ response]]
   (-> db
       (assoc-in [:tickets :items] (:data response))
       (assoc-in [:tickets :meta] (:meta response))
       (assoc-in [:tickets :loading?] false)
       (assoc :selected-tickets #{}))))

(rf/reg-event-db
 :tickets/fetch-failure
 (fn [db _]
   (-> db
       (assoc-in [:tickets :loading?] false)
       (assoc-in [:tickets :error] "Failed to load tickets"))))

(rf/reg-event-fx
 :tickets/set-filter
 (fn [{:keys [db]} [_ key value]]
   {:db (-> db
            (assoc-in [:tickets :filters key] value)
            (assoc-in [:tickets :meta :page] 1))
    :dispatch [:tickets/fetch]}))

(rf/reg-event-fx
 :tickets/set-page
 (fn [{:keys [db]} [_ page]]
   {:db (assoc-in db [:tickets :meta :page] page)
    :dispatch [:tickets/fetch]}))

(rf/reg-event-fx
 :ticket/fetch
 (fn [{:keys [db]} [_ id]]
   {:db (assoc-in db [:current-ticket :loading?] true)
    :http {:method :get
           :url (api-url (str "/api/v1/tickets/" id))
           :token (get-in db [:auth :token])
           :on-success [:ticket/fetch-success]
           :on-failure [:ticket/fetch-failure]}}))

(rf/reg-event-db
 :ticket/fetch-success
 (fn [db [_ response]]
   (-> db
       (assoc-in [:current-ticket :data] (:data response))
       (assoc-in [:current-ticket :loading?] false))))

(rf/reg-event-db
 :ticket/fetch-failure
 (fn [db _]
   (-> db
       (assoc-in [:current-ticket :loading?] false)
       (assoc-in [:current-ticket :error] "Failed to load ticket"))))

(rf/reg-event-fx
 :ticket/create
 (fn [{:keys [db]} [_ data]]
   {:db (assoc-in db [:ticket-form :submitting?] true)
    :http {:method :post
           :url (api-url "/api/v1/tickets")
           :body data
           :token (get-in db [:auth :token])
           :on-success [:ticket/create-success]
           :on-failure [:ticket/save-failure]}}))

(rf/reg-event-fx
 :ticket/create-success
 (fn [{:keys [db]} [_ response]]
   (let [ticket-id (get-in response [:data :id])]
     {:db (-> db
              (assoc-in [:ticket-form :submitting?] false)
              (assoc-in [:ticket-form :data] {})
              (assoc :notification {:type :success :message "Ticket created successfully"}))
      :dispatch [:navigate :ticket-detail {:id ticket-id}]})))

(rf/reg-event-fx
 :ticket/update
 (fn [{:keys [db]} [_ id data]]
   {:db (assoc-in db [:ticket-form :submitting?] true)
    :http {:method :put
           :url (api-url (str "/api/v1/tickets/" id))
           :body data
           :token (get-in db [:auth :token])
           :on-success [:ticket/update-success]
           :on-failure [:ticket/save-failure]}}))

(rf/reg-event-fx
 :ticket/update-success
 (fn [{:keys [db]} [_ response]]
   {:db (-> db
            (assoc-in [:ticket-form :submitting?] false)
            (assoc-in [:current-ticket :data] (:data response))
            (assoc :notification {:type :success :message "Ticket updated"}))
    :dispatch [:ticket/fetch (get-in response [:data :id])]}))

(rf/reg-event-db
 :ticket/save-failure
 (fn [db [_ response]]
   (-> db
       (assoc-in [:ticket-form :submitting?] false)
       (assoc-in [:ticket-form :errors] {:general (or (get-in response [:response :error :message])
                                                       "Save failed")})
       (assoc :notification {:type :error :message "Failed to save ticket"}))))

;; ---------- Bulk Actions ----------

(rf/reg-event-db
 :tickets/toggle-select
 (fn [db [_ id]]
   (update db :selected-tickets
           (fn [s] (if (contains? s id) (disj s id) (conj s id))))))

(rf/reg-event-db
 :tickets/select-all
 (fn [db _]
   (let [ids (set (map :id (get-in db [:tickets :items])))]
     (assoc db :selected-tickets ids))))

(rf/reg-event-db
 :tickets/deselect-all
 (fn [db _]
   (assoc db :selected-tickets #{})))

(rf/reg-event-fx
 :tickets/bulk-action
 (fn [{:keys [db]} [_ action extra]]
   {:http {:method :post
           :url (api-url "/api/v1/tickets/bulk")
           :body (merge {:action action
                         :ticket-ids (vec (:selected-tickets db))}
                        extra)
           :token (get-in db [:auth :token])
           :on-success [:tickets/bulk-success]
           :on-failure [:tickets/bulk-failure]}}))

(rf/reg-event-fx
 :tickets/bulk-success
 (fn [{:keys [db]} _]
   {:db (-> db
            (assoc :selected-tickets #{})
            (assoc :notification {:type :success :message "Bulk action completed"}))
    :dispatch [:tickets/fetch]}))

(rf/reg-event-db
 :tickets/bulk-failure
 (fn [db _]
   (assoc db :notification {:type :error :message "Bulk action failed"})))

;; ---------- Comments Events ----------

(rf/reg-event-fx
 :comments/fetch
 (fn [{:keys [db]} [_ ticket-id]]
   {:db (assoc-in db [:comments :loading?] true)
    :http {:method :get
           :url (api-url (str "/api/v1/tickets/" ticket-id "/comments"))
           :token (get-in db [:auth :token])
           :on-success [:comments/fetch-success]
           :on-failure [:comments/fetch-failure]}}))

(rf/reg-event-db
 :comments/fetch-success
 (fn [db [_ response]]
   (-> db
       (assoc-in [:comments :items] (:data response))
       (assoc-in [:comments :loading?] false))))

(rf/reg-event-db
 :comments/fetch-failure
 (fn [db _]
   (assoc-in db [:comments :loading?] false)))

(rf/reg-event-fx
 :comment/create
 (fn [{:keys [db]} [_ ticket-id data]]
   {:db (assoc-in db [:comment-form :submitting?] true)
    :http {:method :post
           :url (api-url (str "/api/v1/tickets/" ticket-id "/comments"))
           :body data
           :token (get-in db [:auth :token])
           :on-success [:comment/create-success ticket-id]
           :on-failure [:comment/create-failure]}}))

(rf/reg-event-fx
 :comment/create-success
 (fn [{:keys [db]} [_ ticket-id _response]]
   {:db (-> db
            (assoc-in [:comment-form :submitting?] false)
            (assoc-in [:comment-form :body] "")
            (assoc-in [:comment-form :internal] false))
    :dispatch [:comments/fetch ticket-id]}))

(rf/reg-event-db
 :comment/create-failure
 (fn [db _]
   (-> db
       (assoc-in [:comment-form :submitting?] false)
       (assoc :notification {:type :error :message "Failed to add comment"}))))

;; ---------- Contacts Events ----------

(rf/reg-event-fx
 :contacts/fetch
 (fn [{:keys [db]} _]
   (let [meta (get-in db [:contacts :meta])
         search (get-in db [:contacts :search])]
     {:db (assoc-in db [:contacts :loading?] true)
      :http {:method :get
             :url (str (api-url "/api/v1/contacts")
                       "?page=" (:page meta)
                       "&per-page=" (:per-page meta)
                       (when search (str "&search=" (js/encodeURIComponent search))))
             :token (get-in db [:auth :token])
             :on-success [:contacts/fetch-success]
             :on-failure [:contacts/fetch-failure]}})))

(rf/reg-event-db
 :contacts/fetch-success
 (fn [db [_ response]]
   (-> db
       (assoc-in [:contacts :items] (:data response))
       (assoc-in [:contacts :meta] (:meta response))
       (assoc-in [:contacts :loading?] false))))

(rf/reg-event-db
 :contacts/fetch-failure
 (fn [db _]
   (-> db
       (assoc-in [:contacts :loading?] false)
       (assoc-in [:contacts :error] "Failed to load contacts"))))

(rf/reg-event-fx
 :contact/create
 (fn [{:keys [db]} [_ data]]
   {:db (assoc-in db [:contact-form :submitting?] true)
    :http {:method :post
           :url (api-url "/api/v1/contacts")
           :body data
           :token (get-in db [:auth :token])
           :on-success [:contact/save-success]
           :on-failure [:contact/save-failure]}}))

(rf/reg-event-fx
 :contact/save-success
 (fn [{:keys [db]} _]
   {:db (-> db
            (assoc-in [:contact-form :submitting?] false)
            (assoc-in [:contact-form :data] {})
            (assoc :notification {:type :success :message "Contact saved"}))
    :fx [[:dispatch [:contacts/fetch]]
         [:dispatch [:navigate :contacts]]]}))

(rf/reg-event-db
 :contact/save-failure
 (fn [db [_ response]]
   (-> db
       (assoc-in [:contact-form :submitting?] false)
       (assoc :notification {:type :error :message "Failed to save contact"}))))

;; ---------- Users Events ----------

(rf/reg-event-fx
 :users/fetch
 (fn [{:keys [db]} _]
   {:db (assoc-in db [:users :loading?] true)
    :http {:method :get
           :url (api-url "/api/v1/users")
           :token (get-in db [:auth :token])
           :on-success [:users/fetch-success]
           :on-failure [:users/fetch-failure]}}))

(rf/reg-event-db
 :users/fetch-success
 (fn [db [_ response]]
   (-> db
       (assoc-in [:users :items] (:data response))
       (assoc-in [:users :loading?] false))))

(rf/reg-event-db
 :users/fetch-failure
 (fn [db _]
   (assoc-in db [:users :loading?] false)))

;; ---------- Notification ----------

(rf/reg-event-db
 :notification/clear
 (fn [db _]
   (assoc db :notification nil)))

(rf/reg-event-fx
 :notification/show
 (fn [{:keys [db]} [_ notification]]
   {:db (assoc db :notification notification)
    :dispatch-later [{:ms 4000 :dispatch [:notification/clear]}]}))
