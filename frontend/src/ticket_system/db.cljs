(ns ticket-system.db
  "Re-frame app-db initial state.")

(def default-db
  {:auth {:token nil
          :refresh-token nil
          :user nil
          :loading? false
          :error nil}
   :current-page :login
   :route-params {}

   ;; Dashboard
   :dashboard {:data nil :loading? false :error nil}

   ;; Tickets
   :tickets {:items [] :loading? false :error nil
             :meta {:page 1 :per-page 20 :total 0 :total-pages 0}
             :filters {:status nil :priority nil :assigned-to nil
                       :search nil :sort-by "newest" :unassigned nil}}
   :current-ticket {:data nil :loading? false :error nil}
   :ticket-form {:data {} :errors {} :submitting? false}

   ;; Comments
   :comments {:items [] :loading? false}
   :comment-form {:body "" :internal false :submitting? false}

   ;; Contacts
   :contacts {:items [] :loading? false :error nil
              :meta {:page 1 :per-page 20 :total 0 :total-pages 0}}
   :contact-form {:data {} :errors {} :submitting? false}

   ;; Users
   :users {:items [] :loading? false}
   :user-form {:data {} :errors {} :submitting? false}

   ;; Bulk actions
   :selected-tickets #{}

   ;; Notifications
   :notification nil})
