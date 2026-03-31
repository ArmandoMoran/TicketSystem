.PHONY: help dev-db dev-backend dev-frontend dev migrate seed test clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

dev-db: ## Start MySQL in Docker
	docker compose up -d mysql
	@echo "Waiting for MySQL to be ready..."
	@docker compose exec mysql sh -c 'until mysqladmin ping -h localhost -u root -p$$MYSQL_ROOT_PASSWORD --silent; do sleep 2; done'
	@echo "MySQL is ready."

dev-backend: ## Start backend REPL
	cd backend && clj -M:dev

dev-frontend: ## Start frontend dev server
	cd frontend && npx shadow-cljs watch app

dev: dev-db ## Start all services for development
	@echo "MySQL started. Run 'make dev-backend' and 'make dev-frontend' in separate terminals."

migrate: ## Run database migrations
	cd backend && clj -M:migrate

migrate-create: ## Create a new migration (usage: make migrate-create NAME=create-foo)
	cd backend && clj -M:migrate-create $(NAME)

seed: ## Seed database with sample data
	cd backend && clj -M:seed

test: ## Run all tests
	cd backend && clj -M:test

test-frontend: ## Run frontend tests
	cd frontend && npx shadow-cljs compile test

clean: ## Clean build artifacts
	rm -rf backend/target backend/.cpcache frontend/.shadow-cljs frontend/node_modules frontend/resources/public/js

docker-down: ## Stop and remove Docker containers
	docker compose down

docker-clean: ## Stop containers and remove volumes
	docker compose down -v
