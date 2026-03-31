(ns ticket-system.contacts.handler
  (:require [ticket-system.contacts.repo :as repo]
            [ticket-system.api.response :as res]
            [ticket-system.api.validation :as v]
            [ticket-system.shared.schemas :as schemas]))

(defn- contact->response [c]
  (when c
    (-> c
        (update :created-at str)
        (update :updated-at str))))

(defn list-contacts
  "GET /api/v1/contacts"
  [request]
  (let [{:keys [page per-page]} (v/coerce-pagination (:query-params request))
        search (get (:query-params request) "search")
        {:keys [rows total]} (repo/list-contacts (ticket-system.db.core/get-datasource)
                                                  page per-page search)]
    (res/ok (mapv contact->response rows)
            (res/pagination-meta page per-page total))))

(defn get-contact
  "GET /api/v1/contacts/:id"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))]
    (if-let [contact (repo/find-by-id id)]
      (res/ok (contact->response contact))
      (res/not-found "Contact not found"))))

(defn create-contact
  "POST /api/v1/contacts"
  [request]
  (let [body (:body-params request)
        _ (v/validate! schemas/CreateContactRequest body)
        contact (repo/create-contact! body)]
    (res/created (contact->response contact))))

(defn update-contact
  "PUT /api/v1/contacts/:id"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))
        body (:body-params request)
        _ (v/validate! schemas/UpdateContactRequest body)]
    (if-let [_existing (repo/find-by-id id)]
      (let [updated (repo/update-contact! id body)]
        (res/ok (contact->response updated)))
      (res/not-found "Contact not found"))))

(defn delete-contact
  "DELETE /api/v1/contacts/:id"
  [request]
  (let [id (parse-long (get-in request [:path-params :id]))]
    (if-let [_existing (repo/find-by-id id)]
      (do (repo/delete-contact! id)
          (res/no-content))
      (res/not-found "Contact not found"))))
