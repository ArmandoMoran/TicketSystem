(ns ticket-system.api.validation
  (:require [malli.core :as m]
            [malli.error :as me]))

(defn validate!
  "Validate data against a Malli schema. Throws ExceptionInfo on failure."
  [schema data]
  (when-not (m/validate schema data)
    (throw (ex-info "Validation failed"
                    {:type :validation
                     :details (me/humanize (m/explain schema data))})))
  data)

(defn coerce-pagination
  "Extract and coerce pagination params from query-params."
  [query-params]
  (let [page (or (some-> (get query-params "page") parse-long) 1)
        per-page (or (some-> (get query-params "per-page") parse-long) 20)]
    {:page (max 1 page)
     :per-page (min 100 (max 1 per-page))}))
