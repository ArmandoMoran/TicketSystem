(ns ticket-system.shared.schemas
  (:require [malli.core :as m]
            [ticket-system.shared.enums :as enums]))

;; ---------- Primitives ----------

(def NonBlankString
  [:string {:min 1, :max 1000}])

(def Email
  [:re #"^[^\s@]+@[^\s@]+\.[^\s@]+$"])

(def Password
  [:string {:min 8, :max 128}])

(def PosInt
  [:int {:min 1}])

(def NonNegInt
  [:int {:min 0}])

(def Priority
  (into [:enum] (map name enums/priorities)))

(def Status
  (into [:enum] (map name enums/statuses)))

(def Role
  (into [:enum] (map name enums/roles)))

;; ---------- Pagination ----------

(def PaginationParams
  [:map
   [:page {:optional true} [:int {:min 1, :default 1}]]
   [:per-page {:optional true} [:int {:min 1, :max 100, :default 20}]]])

(def PaginationMeta
  [:map
   [:page :int]
   [:per-page :int]
   [:total :int]
   [:total-pages :int]])

;; ---------- Auth ----------

(def LoginRequest
  [:map
   [:email Email]
   [:password Password]])

(def LoginResponse
  [:map
   [:token :string]
   [:refresh-token :string]
   [:user [:map
           [:id :int]
           [:email :string]
           [:full-name :string]
           [:role :string]]]])

;; ---------- Users ----------

(def CreateUserRequest
  [:map
   [:email Email]
   [:password Password]
   [:full-name NonBlankString]
   [:role Role]])

(def UserResponse
  [:map
   [:id :int]
   [:email :string]
   [:full-name :string]
   [:role :string]
   [:active :boolean]
   [:created-at :string]
   [:updated-at :string]])

;; ---------- Contacts ----------

(def CreateContactRequest
  [:map
   [:name NonBlankString]
   [:email Email]
   [:phone {:optional true} [:maybe [:string {:max 50}]]]
   [:company {:optional true} [:maybe [:string {:max 255}]]]])

(def UpdateContactRequest
  [:map
   [:name {:optional true} NonBlankString]
   [:email {:optional true} Email]
   [:phone {:optional true} [:maybe [:string {:max 50}]]]
   [:company {:optional true} [:maybe [:string {:max 255}]]]])

(def ContactResponse
  [:map
   [:id :int]
   [:name :string]
   [:email :string]
   [:phone [:maybe :string]]
   [:company [:maybe :string]]
   [:created-at :string]
   [:updated-at :string]])

;; ---------- Tickets ----------

(def CreateTicketRequest
  [:map
   [:subject NonBlankString]
   [:description [:string {:min 1, :max 10000}]]
   [:priority Priority]
   [:contact-id PosInt]
   [:category {:optional true} [:maybe [:string {:max 100}]]]
   [:tags {:optional true} [:maybe [:vector [:string {:min 1, :max 50}]]]]
   [:assigned-to {:optional true} [:maybe PosInt]]
   [:first-response-due {:optional true} [:maybe :string]]
   [:resolution-due {:optional true} [:maybe :string]]])

(def UpdateTicketRequest
  [:map
   [:subject {:optional true} NonBlankString]
   [:description {:optional true} [:string {:min 1, :max 10000}]]
   [:priority {:optional true} Priority]
   [:status {:optional true} Status]
   [:category {:optional true} [:maybe [:string {:max 100}]]]
   [:assigned-to {:optional true} [:maybe PosInt]]
   [:first-response-due {:optional true} [:maybe :string]]
   [:resolution-due {:optional true} [:maybe :string]]
   [:version PosInt]])

(def TicketResponse
  [:map
   [:id :int]
   [:subject :string]
   [:description :string]
   [:priority :string]
   [:status :string]
   [:category [:maybe :string]]
   [:contact-id :int]
   [:created-by :int]
   [:assigned-to [:maybe :int]]
   [:first-response-due [:maybe :string]]
   [:resolution-due [:maybe :string]]
   [:version :int]
   [:created-at :string]
   [:updated-at :string]])

;; ---------- Comments ----------

(def CreateCommentRequest
  [:map
   [:body [:string {:min 1, :max 10000}]]
   [:internal :boolean]])

(def CommentResponse
  [:map
   [:id :int]
   [:ticket-id :int]
   [:author-id :int]
   [:author-name :string]
   [:body :string]
   [:internal :boolean]
   [:created-at :string]])

;; ---------- Tags ----------

(def TagResponse
  [:map
   [:id :int]
   [:name :string]])

;; ---------- Dashboard ----------

(def DashboardResponse
  [:map
   [:tickets-by-status [:map-of :string :int]]
   [:tickets-by-priority [:map-of :string :int]]
   [:tickets-by-agent [:vector [:map [:agent-name :string] [:count :int]]]]
   [:overdue-sla-count :int]
   [:avg-resolution-hours [:maybe :double]]])

;; ---------- API Envelope ----------

(def ApiResponse
  [:map
   [:success :boolean]
   [:data {:optional true} :any]
   [:error {:optional true} [:map
                              [:message :string]
                              [:code {:optional true} :string]
                              [:details {:optional true} :any]]]
   [:meta {:optional true} :any]])
