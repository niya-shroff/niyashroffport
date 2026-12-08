.PHONY: start_app start-app build install

install:
	cd frontend && npm install

start_app:
	cd frontend && npm run dev

start-app: start_app

build:
	cd frontend && npm run build
