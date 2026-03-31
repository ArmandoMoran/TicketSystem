(ns ticket-system.routes
  (:require [ticket-system.auth.handler :as auth-h]
            [ticket-system.users.handler :as users-h]
            [ticket-system.contacts.handler :as contacts-h]
            [ticket-system.tickets.handler :as tickets-h]
            [ticket-system.comments.handler :as comments-h]
            [ticket-system.attachments.handler :as attachments-h]
            [ticket-system.dashboard.handler :as dashboard-h]
            [ticket-system.middleware :as mw]
            [ticket-system.db.core :as db]))

(defn api-routes
  "Define all API routes. Takes config map with :secret and :storage."
  [{:keys [secret storage]}]
  ["/api/v1"
   ;; --- Health ---
   ["/health"
    {:get {:handler (fn [_]
                      {:status 200
                       :body {:success true
                              :data {:status "ok"
                                     :db (if (db/healthy?) "connected" "disconnected")}}})}}]

   ;; --- Auth (public) ---
   ["/auth"
    ["/login"
     {:post {:handler (auth-h/login secret)}}]
    ["/refresh"
     {:post {:handler (auth-h/refresh secret)}}]]

   ;; --- Auth (authenticated) ---
   ["/auth"
    {:middleware [[mw/require-auth]]}
    ["/logout"
     {:post {:handler auth-h/logout}}]
    ["/me"
     {:get {:handler auth-h/me}}]]

   ;; --- Users (admin only for create/update, authenticated for list/get) ---
   ["/users"
    {:middleware [[mw/require-auth]]}
    [""
     {:get {:handler users-h/list-users}
      :post {:middleware [#(mw/require-role % :admin)]
             :handler users-h/create-user}}]
    ["/:id"
     {:get {:handler users-h/get-user}
      :put {:middleware [#(mw/require-role % :admin)]
            :handler users-h/update-user}}]]

   ;; --- Contacts ---
   ["/contacts"
    {:middleware [[mw/require-auth]]}
    [""
     {:get {:handler contacts-h/list-contacts}
      :post {:handler contacts-h/create-contact}}]
    ["/:id"
     {:get {:handler contacts-h/get-contact}
      :put {:handler contacts-h/update-contact}
      :delete {:handler contacts-h/delete-contact}}]]

   ;; --- Tickets ---
   ["/tickets"
    {:middleware [[mw/require-auth]]}
    [""
     {:get {:handler tickets-h/list-tickets}
      :post {:handler tickets-h/create-ticket}}]
    ["/bulk"
     {:post {:middleware [#(mw/require-role % :admin :supervisor)]
             :handler tickets-h/bulk-action}}]
    ["/:id"
     {:get {:handler tickets-h/get-ticket}
      :put {:handler tickets-h/update-ticket}}]
    ["/:id/audit"
     {:get {:handler tickets-h/get-audit-log}}]
    ["/:id/comments"
     {:get {:handler comments-h/list-comments}
      :post {:handler comments-h/create-comment}}]
    ["/:id/attachments"
     {:get {:handler attachments-h/list-attachments}
      :post {:handler (attachments-h/upload-attachment storage)}}]]

   ;; --- Attachments (direct access) ---
   ["/attachments"
    {:middleware [[mw/require-auth]]}
    ["/:id/download"
     {:get {:handler (attachments-h/download-attachment storage)}}]
    ["/:id"
     {:delete {:handler (attachments-h/delete-attachment-handler storage)}}]]

   ;; --- Dashboard ---
   ["/dashboard"
    {:middleware [[mw/require-auth]]}
    [""
     {:get {:handler dashboard-h/get-dashboard}}]]])
