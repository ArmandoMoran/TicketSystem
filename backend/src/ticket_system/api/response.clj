(ns ticket-system.api.response)

(defn ok
  "200 OK response."
  ([data]
   {:status 200
    :body {:success true :data data}})
  ([data meta]
   {:status 200
    :body {:success true :data data :meta meta}}))

(defn created
  "201 Created response."
  [data]
  {:status 201
   :body {:success true :data data}})

(defn no-content
  "204 No Content response."
  []
  {:status 204
   :body nil})

(defn bad-request
  "400 Bad Request response."
  [message & {:keys [details code]}]
  {:status 400
   :body {:success false
          :error {:message message
                  :code (or code "bad-request")
                  :details details}}})

(defn unauthorized
  "401 Unauthorized response."
  [message]
  {:status 401
   :body {:success false
          :error {:message message :code "unauthorized"}}})

(defn forbidden
  "403 Forbidden response."
  [message]
  {:status 403
   :body {:success false
          :error {:message message :code "forbidden"}}})

(defn not-found
  "404 Not Found response."
  [message]
  {:status 404
   :body {:success false
          :error {:message message :code "not-found"}}})

(defn conflict
  "409 Conflict response."
  [message]
  {:status 409
   :body {:success false
          :error {:message message :code "conflict"}}})

(defn unprocessable
  "422 Unprocessable Entity response."
  [message & {:keys [details]}]
  {:status 422
   :body {:success false
          :error {:message message
                  :code "validation-error"
                  :details details}}})

(defn pagination-meta
  "Build pagination metadata."
  [page per-page total]
  {:page page
   :per-page per-page
   :total total
   :total-pages (if (zero? total) 0 (int (Math/ceil (/ (double total) per-page))))})
