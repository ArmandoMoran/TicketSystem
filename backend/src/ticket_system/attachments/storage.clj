(ns ticket-system.attachments.storage
  (:require [clojure.java.io :as io]
            [taoensso.timbre :as log])
  (:import [java.util UUID]))

(defprotocol StorageBackend
  (store-file [this key input-stream] "Store a file and return the storage key.")
  (retrieve-file [this key] "Retrieve a file as InputStream.")
  (delete-file [this key] "Delete a file."))

(defrecord LocalStorage [base-path]
  StorageBackend
  (store-file [_ key input-stream]
    (let [dest (io/file base-path key)]
      (io/make-parents dest)
      (io/copy input-stream dest)
      (log/info "Stored file locally" {:key key :path (.getAbsolutePath dest)})
      key))
  (retrieve-file [_ key]
    (let [f (io/file base-path key)]
      (when (.exists f)
        (io/input-stream f))))
  (delete-file [_ key]
    (let [f (io/file base-path key)]
      (when (.exists f)
        (.delete f)
        (log/info "Deleted file" {:key key})))))

(defn make-storage
  "Create a storage backend based on config."
  [{:keys [type path]}]
  (case type
    "local" (->LocalStorage (or path "./uploads"))
    ;; Future: "s3" -> (->S3Storage ...)
    (throw (ex-info (str "Unknown storage type: " type) {:type :config}))))

(defn generate-storage-key
  "Generate a unique storage key for a file."
  [filename]
  (let [ext (last (clojure.string/split filename #"\."))]
    (str (UUID/randomUUID) (when ext (str "." ext)))))
