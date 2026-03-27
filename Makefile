# Civio Project Makefile

.PHONY: setup start test clean migrate seed

setup:
	composer install
	npm install
	cp .env.example .env
	php artisan key:generate
	php artisan migrate

start:
	@echo "Starting servers..."
	(php artisan serve) & (npm run dev)

migrate:
	php artisan migrate

seed:
	php artisan db:seed

test:
	php artisan test

clean:
	php artisan config:clear
	php artisan cache:clear
	php artisan view:clear
	php artisan route:clear
	rm -rf vendor
	rm -rf node_modules

fresh:
	php artisan migrate:fresh --seed

help:
	@echo "Civio Makefile Commands:"
	@echo "  make setup   - Install dependencies and setup environment"
	@echo "  make start   - Start both Laravel and Vite development servers"
	@echo "  make migrate - Run database migrations"
	@echo "  make seed    - Populate database with seed data"
	@echo "  make fresh   - Wipe database and re-run all migrations with seeds"
	@echo "  make test    - Run Laravel tests"
	@echo "  make clean   - Clear all Laravel caches and remove dependencies"
