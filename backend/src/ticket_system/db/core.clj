(ns ticket-system.db.core
  (:require [next.jdbc :as jdbc]
            [next.jdbc.result-set :as rs]
            [honey.sql :as sql]
            [taoensso.timbre :as log])
  (:import [com.zaxxer.hikari HikariDataSource HikariConfig]))

(defonce ^:private datasource (atom nil))

(defn- make-hikari-config
  [{:keys [host port name user password]}]
  (doto (HikariConfig.)
    (.setJdbcUrl (str "jdbc:mysql://" host ":" port "/" name
                      "?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"))
    (.setUsername user)
    (.setPassword password)
    (.setMaximumPoolSize 10)
    (.setMinimumIdle 2)
    (.setIdleTimeout 300000)
    (.setMaxLifetime 600000)
    (.setConnectionTimeout 10000)
    (.setPoolName "ticket-system-pool")
    (.addDataSourceProperty "cachePrepStmts" "true")
    (.addDataSourceProperty "prepStmtCacheSize" "250")
    (.addDataSourceProperty "prepStmtCacheSqlLimit" "2048")))

(defn init-pool!
  "Initialize the HikariCP connection pool."
  [db-config]
  (log/info "Initializing database connection pool")
  (let [ds (HikariDataSource. (make-hikari-config db-config))]
    (reset! datasource ds)
    ds))

(defn stop-pool!
  "Close the connection pool."
  []
  (when-let [ds @datasource]
    (log/info "Closing database connection pool")
    (.close ^HikariDataSource ds)
    (reset! datasource nil)))

(defn get-datasource
  "Returns the current datasource."
  []
  (or @datasource
      (throw (ex-info "Database pool not initialized" {:type :db/not-initialized}))))

(def ^:private default-opts
  {:builder-fn rs/as-unqualified-kebab-maps})

(defn execute!
  "Execute a HoneySQL query map and return results."
  ([query-map]
   (execute! (get-datasource) query-map))
  ([ds query-map]
   (let [sql-params (sql/format query-map)]
     (jdbc/execute! ds sql-params default-opts))))

(defn execute-one!
  "Execute a HoneySQL query map and return a single result."
  ([query-map]
   (execute-one! (get-datasource) query-map))
  ([ds query-map]
   (let [sql-params (sql/format query-map)]
     (jdbc/execute-one! ds sql-params default-opts))))

(defn execute-raw!
  "Execute raw SQL params vector [sql & params]."
  ([sql-params]
   (execute-raw! (get-datasource) sql-params))
  ([ds sql-params]
   (jdbc/execute! ds sql-params default-opts)))

(defn execute-one-raw!
  "Execute raw SQL params and return single result."
  ([sql-params]
   (execute-one-raw! (get-datasource) sql-params))
  ([ds sql-params]
   (jdbc/execute-one! ds sql-params default-opts)))

(defn with-transaction
  "Execute f within a transaction. f receives the transaction connection."
  [f]
  (jdbc/with-transaction [tx (get-datasource)]
    (f tx)))

(defn healthy?
  "Check if the database connection is healthy."
  []
  (try
    (let [result (execute-one-raw! ["SELECT 1 AS health"])]
      (= 1 (:health result)))
    (catch Exception e
      (log/error e "Database health check failed")
      false)))
