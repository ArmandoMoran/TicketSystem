# Ticket System

A production-grade internal support ticketing system for agents, built with Clojure (backend) and ClojureScript (frontend).

## Architecture Summary

```
┌──────────────┐     ┌──────────────────┐     ┌─────────────┐
│  ClojureScript │────▶│  Clojure REST API  │────▶│  MySQL 8.4   │
│  SPA (Re-frame)│◀────│  (Ring + Reitit)   │◀────│  (Docker)    │
│  :8280         │     │  :3000             │     │  :3306       │
└──────────────┘     └──────────────────┘     └─────────────┘
```

**Backend**: Clojure 1.12 · Ring + Jetty · Reitit routing · Malli validation · Muuntaja content negotiation · next.jdbc + HikariCP · HoneySQL · Migratus migrations · Buddy auth · Timbre logging

**Frontend**: ClojureScript · shadow-cljs · Reagent · Re-frame · Bidi routing · cljs-ajax

**Database**: MySQL 8.4 LTS (Docker)

## Tech Stack & Versions

| Component | Version |
|-----------|---------|
| Clojure | 1.12.0 |
| ClojureScript | via shadow-cljs 2.28.20 |
| Java | 25 (Temurin LTS) |
| MySQL | 8.4 LTS |
| Node.js | 24.x |

## Quick Start

### Prerequisites

- Java 25+ (`java -version`)
- Clojure CLI (`clj --version`)
- Node.js 18+ (`node --version`)
- Docker & Docker Compose (`docker --version`)

### 1. Clone & configure

```bash
git clone <repo-url> && cd TicketSystem
cp .env.example .env
```

### 2. Start MySQL

```bash
docker compose up -d mysql
```

Wait for MySQL to be ready (~15s):
```bash
docker compose exec mysql mysqladmin ping -h localhost -u root -proot_secret_dev
```

### 3. Run migrations & seed

```bash
cd backend
clj -M:migrate
clj -M:seed
```

### 4. Start the backend

```bash
cd backend
clj -M:run
```

Server starts on http://localhost:3000

### 5. Start the frontend

```bash
cd frontend
npm install
npx shadow-cljs watch app
```

Frontend available at http://localhost:8280

### 6. Login

Open http://localhost:8280 and use one of the seed accounts:

| Email | Password | Role |
|-------|----------|------|
| admin@tickets.local | admin123! | Admin |
| supervisor@tickets.local | super123! | Supervisor |
| agent1@tickets.local | agent123! | Agent |
| agent2@tickets.local | agent123! | Agent |
| agent3@tickets.local | agent123! | Agent |

## Project Structure

```
TicketSystem/
├── backend/
│   ├── deps.edn                           # Clojure dependencies
│   ├── resources/
│   │   ├── config.edn                     # Application config (Aero)
│   │   └── migrations/                    # Migratus SQL migrations
│   ├── src/ticket_system/
│   │   ├── core.clj                       # App entry point, Ring handler
│   │   ├── config.clj                     # Config loader
│   │   ├── middleware.clj                 # Ring middleware (CORS, auth, logging)
│   │   ├── routes.clj                     # API route definitions
│   │   ├── shared/
│   │   │   ├── enums.clj                 # Priority, status, role enums
│   │   │   └── schemas.clj              # Malli request/response schemas
│   │   ├── api/
│   │   │   ├── response.clj             # Response envelope helpers
│   │   │   └── validation.clj           # Validation & pagination helpers
│   │   ├── auth/
│   │   │   ├── core.clj                 # JWT, password hashing, auth logic
│   │   │   └── handler.clj              # Auth API handlers
│   │   ├── users/
│   │   │   ├── repo.clj                 # User database queries
│   │   │   └── handler.clj              # User API handlers
│   │   ├── contacts/
│   │   │   ├── repo.clj                 # Contact database queries
│   │   │   └── handler.clj              # Contact API handlers
│   │   ├── tickets/
│   │   │   ├── repo.clj                 # Ticket queries, tags, audit
│   │   │   └── handler.clj              # Ticket API handlers
│   │   ├── comments/
│   │   │   ├── repo.clj                 # Comment database queries
│   │   │   └── handler.clj              # Comment API handlers
│   │   ├── attachments/
│   │   │   ├── storage.clj              # Pluggable storage (local/S3)
│   │   │   ├── repo.clj                # Attachment metadata queries
│   │   │   └── handler.clj              # Attachment API handlers
│   │   ├── dashboard/
│   │   │   ├── repo.clj                 # Dashboard aggregate queries
│   │   │   └── handler.clj              # Dashboard API handler
│   │   └── db/
│   │       ├── core.clj                  # HikariCP pool, query helpers
│   │       ├── migrate.clj               # Migration runner
│   │       ├── migrate_create.clj        # Migration file creator
│   │       └── seed.clj                  # Seed data
│   ├── dev/user.clj                       # REPL development helpers
│   └── test/ticket_system/
│       ├── test_helpers.clj              # Test fixtures & helpers
│       ├── auth_test.clj                 # Auth unit tests
│       └── integration_test.clj          # API integration tests
├── frontend/
│   ├── package.json
│   ├── shadow-cljs.edn                   # ClojureScript build config
│   ├── resources/public/
│   │   └── index.html                    # SPA shell with CSS
│   └── src/ticket_system/
│       ├── core.cljs                      # App init & page router
│       ├── config.cljs                    # API base URL config
│       ├── db.cljs                        # Re-frame initial state
│       ├── api.cljs                       # API events & effects
│       ├── subs.cljs                      # Re-frame subscriptions
│       ├── routes.cljs                    # Client-side routing (Bidi+Pushy)
│       └── views/
│           ├── common.cljs               # Shared components (sidebar, badges)
│           ├── login.cljs                # Login page
│           ├── dashboard.cljs            # Dashboard page
│           ├── tickets.cljs              # Ticket list, create, detail
│           ├── contacts.cljs             # Contacts list & create
│           └── admin.cljs                # User management (admin)
├── docker-compose.yml                     # MySQL container
├── Makefile                               # Dev task runner
├── .env.example                           # Environment template
└── .gitignore
```

## API Endpoints

All endpoints under `/api/v1`. JSON request/response with consistent envelope:

```json
{"success": true, "data": {...}, "meta": {...}}
{"success": false, "error": {"message": "...", "code": "...", "details": {...}}}
```

### Auth
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | /auth/login | Login | No |
| POST | /auth/refresh | Refresh token | No |
| POST | /auth/logout | Logout | Yes |
| GET | /auth/me | Current user | Yes |

### Users
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | /users | List users | Yes |
| GET | /users/:id | Get user | Yes |
| POST | /users | Create user | Admin |
| PUT | /users/:id | Update user | Admin |

### Contacts
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | /contacts | List contacts | Yes |
| GET | /contacts/:id | Get contact | Yes |
| POST | /contacts | Create contact | Yes |
| PUT | /contacts/:id | Update contact | Yes |
| DELETE | /contacts/:id | Delete contact | Yes |

### Tickets
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | /tickets | List tickets (filtered, paginated) | Yes |
| GET | /tickets/:id | Get ticket with tags, audit, related | Yes |
| POST | /tickets | Create ticket | Yes |
| PUT | /tickets/:id | Update ticket (optimistic locking) | Yes |
| POST | /tickets/bulk | Bulk assign/status change | Supervisor+ |
| GET | /tickets/:id/audit | Audit log | Yes |
| GET | /tickets/:id/comments | List comments | Yes |
| POST | /tickets/:id/comments | Add comment/note | Yes |
| GET | /tickets/:id/attachments | List attachments | Yes |
| POST | /tickets/:id/attachments | Upload attachment | Yes |

### Attachments
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | /attachments/:id/download | Download file | Yes |
| DELETE | /attachments/:id | Delete attachment | Yes |

### Dashboard
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | /dashboard | Aggregate metrics | Yes |

### Health
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | /health | Health + DB check | No |

## Database Schema

**10 tables** with proper foreign keys, indexes, and constraints:

- `users` — agents with roles (admin/supervisor/agent), team membership
- `teams` — organizational grouping
- `contacts` — customer/requester information
- `tickets` — core entity with priority, status, SLA fields, optimistic locking (version column)
- `tags` / `ticket_tags` — many-to-many tagging
- `ticket_comments` — public comments and internal notes (distinguished by `internal` flag)
- `ticket_audit_log` — full audit trail of all ticket changes
- `attachments` — file metadata (storage key references pluggable backend)
- `refresh_tokens` — JWT refresh token tracking

Key features: FULLTEXT index on tickets for search, UTC timestamps, foreign key cascades.

## Running Tests

```bash
cd backend
clj -M:test
```

Tests include:
- Password hashing unit tests
- Auth flow tests (login, wrong password, missing user)
- Health check integration test
- Contacts CRUD integration test
- Full ticket lifecycle: create → assign → comment → resolve → close
- Unauthorized access test

## Tradeoffs & Design Decisions

1. **No soft delete**: Hard delete for contacts and attachments. Tickets are never deleted (natural lifecycle: new → closed). Audit log preserves history. Soft delete adds complexity with marginal benefit for v1.

2. **JWT over sessions**: Token-based auth chosen for stateless API design. Refresh tokens stored in DB allow server-side invalidation. Tradeoff: slightly more complex than cookie sessions but better for API-first architecture.

3. **MySQL FULLTEXT for search**: Pragmatic choice using built-in MySQL FULLTEXT indexing. Sufficient for internal tooling. Elasticsearch/Meilisearch can be added later by implementing a search indexer that reads from the audit log.

4. **Local filesystem for attachments**: `StorageBackend` protocol allows swapping to S3 by implementing `store-file`, `retrieve-file`, `delete-file`. Local storage is fine for development.

5. **Optimistic locking via version column**: Prevents silent overwrites in concurrent editing. Frontend must send `version` on updates; server rejects stale versions.

6. **Simplified SLA**: First-response-due and resolution-due as timestamp fields on tickets. A full SLA policy engine (priority-based auto-assignment of SLA targets) is deferred.

7. **Muuntaja middleware at handler level**: Used `muuntaja.middleware/wrap-format` directly rather than Reitit's middleware integration to keep the dependency tree simple.

8. **Re-frame for frontend state**: Predictable, well-tested state management. All API calls go through re-frame effects.

## Future Enhancements

- **WebSocket/SSE** for real-time ticket updates
- **SLA policy engine** with auto-escalation rules
- **Email integration** (inbound ticket creation, outbound notifications)
- **S3 storage backend** for attachments in production
- **Elasticsearch** for advanced search with faceting
- **OpenAPI spec generation** from Malli schemas
- **E2E tests** with Playwright or Cypress
- **Docker multi-stage build** for production container
- **Rate limiting** and request throttling
- **Audit log streaming** for analytics
