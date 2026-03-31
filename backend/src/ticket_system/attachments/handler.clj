(ns ticket-system.attachments.handler
  (:require [ticket-system.attachments.repo :as repo]
            [ticket-system.attachments.storage :as storage]
            [ticket-system.tickets.repo :as tickets]
            [ticket-system.api.response :as res]
            [ticket-system.db.core :as db]
            [taoensso.timbre :as log])
  (:import [java.io InputStream]))

(defn- attachment->response [a]
  (when a
    (-> a
        (update :created-at str)
        (dissoc :storage-key)
        (assoc :download-url (str "/api/v1/attachments/" (:id a) "/download")))))

(defn list-attachments
  "GET /api/v1/tickets/:id/attachments"
  [request]
  (let [ticket-id (parse-long (get-in request [:path-params :id]))]
    (if-let [_ticket (tickets/find-by-id ticket-id)]
      (let [attachments (repo/list-by-ticket ticket-id)]
        (res/ok (mapv attachment->response attachments)))
      (res/not-found "Ticket not found"))))

(defn upload-attachment
  "POST /api/v1/tickets/:id/attachments"
  [storage-backend]
  (fn [request]
    (let [ticket-id (parse-long (get-in request [:path-params :id]))
          user-id (get-in request [:identity :sub])
          file (get-in request [:multipart-params "file"])]
      (when-not file
        (throw (ex-info "No file provided" {:type :validation})))
      (if-let [_ticket (tickets/find-by-id ticket-id)]
        (let [filename (:filename file)
              content-type (:content-type file)
              size (:size file)
              temp-file (:tempfile file)
              storage-key (storage/generate-storage-key filename)]
          ;; Store file
          (storage/store-file storage-backend storage-key (clojure.java.io/input-stream temp-file))
          ;; Save metadata
          (let [attachment (repo/create-attachment!
                             {:ticket-id ticket-id
                              :uploaded-by user-id
                              :filename filename
                              :content-type content-type
                              :size-bytes size
                              :storage-key storage-key})]
            ;; Audit
            (tickets/audit! (db/get-datasource) ticket-id user-id
                            "attachment" "filename" nil filename)
            (res/created (attachment->response attachment))))
        (res/not-found "Ticket not found")))))

(defn download-attachment
  "GET /api/v1/attachments/:id/download"
  [storage-backend]
  (fn [request]
    (let [id (parse-long (get-in request [:path-params :id]))]
      (if-let [attachment (repo/find-by-id id)]
        (if-let [^InputStream stream (storage/retrieve-file storage-backend (:storage-key attachment))]
          {:status 200
           :headers {"Content-Type" (:content-type attachment)
                     "Content-Disposition" (str "attachment; filename=\"" (:filename attachment) "\"")}
           :body stream}
          (res/not-found "File not found in storage"))
        (res/not-found "Attachment not found")))))

(defn delete-attachment-handler
  "DELETE /api/v1/attachments/:id"
  [storage-backend]
  (fn [request]
    (let [id (parse-long (get-in request [:path-params :id]))]
      (if-let [attachment (repo/find-by-id id)]
        (do
          (storage/delete-file storage-backend (:storage-key attachment))
          (repo/delete-attachment! id)
          (res/no-content))
        (res/not-found "Attachment not found")))))
