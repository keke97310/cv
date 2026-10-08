.DEFAULT_GOAL := help
.PHONY: help install start build build-pages test clean

help: ## Affiche les commandes disponibles
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install: ## Installe les dépendances (npm ci)
	npm ci

start: node_modules ## Lance le serveur de dev sur http://localhost:4200
	npm start

build: node_modules ## Construit le site dans dist/
	npm run build

build-pages: node_modules ## Construit le site pour GitHub Pages (/cv/)
	npm run build:pages

test: node_modules ## Lance les tests unitaires
	npm test -- --watch=false

clean: ## Supprime node_modules, dist et le cache Angular
	rm -rf node_modules dist .angular

node_modules: package-lock.json
	npm ci
	@touch node_modules
