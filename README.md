# Portfolio

Vue 3 frontend + FastAPI backend + headless WordPress, deployed with Docker Compose and Nginx.

## Structure
- `frontend/` – Vue 3 app (Vite)
- `backend/` – Python FastAPI service
- `infra/` – Docker Compose, Nginx config, env template

## Local development
    cd frontend
    npm install
    npm run dev

## Server
    cd infra
    cp .env.example .env   # then set real passwords
    docker compose up -d --build