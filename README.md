# Hospital Management Analytics System

Production-style full-stack system for hospital operations + analytics using MongoDB, Express, React, and Tailwind CSS.

## Features

- Modular backend (`controllers`, `models`, `routes`, `services`) with REST APIs
- Full CRUD for patients, doctors, appointments, and treatments
- Advanced MongoDB aggregation analytics:
  - Patients per department
  - Doctor performance and ranking
  - Disease prevalence
  - Revenue analytics (total + department breakdown)
  - Recovery and critical rate
  - Monthly patient growth
- Dashboard UI with cards, charts, and tables
- Date range filter for department analytics
- Search/filter on management pages
- Critical patient highlighting on treatments
- JWT admin login endpoint
- CSV report export endpoint
- Seed script with realistic sample data
- Dark mode toggle

## Tech Stack

- Backend: Node.js, Express, Mongoose
- Database: MongoDB
- Frontend: React (Vite), Tailwind CSS
- Charts: Recharts

## Project Structure

```txt
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    seed/
frontend/
  src/
    api/
    components/
    hooks/
    layouts/
    pages/
```

## Setup

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
```

Update `MONGO_URI` and `JWT_SECRET` in `.env`.

Seed database:

```bash
npm run seed
```

Run API:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 2) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Documentation

Base URL: `http://localhost:5000/api`

### Auth

- `POST /auth/login`

```json
{
  "username": "admin",
  "password": "admin123"
}
```

### CRUD Endpoints

- `GET/POST /patients`
- `GET/PUT/DELETE /patients/:id`
- `GET/POST /doctors`
- `GET/PUT/DELETE /doctors/:id`
- `GET/POST /appointments`
- `GET/PUT/DELETE /appointments/:id`
- `GET/POST /treatments`
- `GET/PUT/DELETE /treatments/:id`

### Analytics Endpoints

- `GET /analytics/dashboard-summary`
- `GET /analytics/patients-per-department?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`
- `GET /analytics/doctor-performance`
- `GET /analytics/revenue`
- `GET /analytics/top-doctors?limit=5`
- `GET /analytics/disease-stats`
- `GET /analytics/recovery-rate`
- `GET /analytics/monthly-growth`
- `GET /analytics/export/revenue-csv`

## Notes

- The analytics service uses `\$lookup`, `\$unwind`, `\$group`, `\$project`, `\$match`, and `\$sort`.
- This repository is ready for extension with role-based auth, WebSocket updates, and PDF report generation.
