# Expense Tracker

## Overview
A minimal full-stack expense tracker for recording, filtering, sorting, and totaling expenses.

## Tech Stack
- Backend: Node.js, Express, SQLite
- Frontend: React, Vite, TypeScript

## Features
- Add expenses with amount, category, description, and date
- View all expenses
- Filter expenses by category
- Filter expenses by date
- Sort expenses by date with `sort=date_desc` or `sort=date_asc`
- Show the total for the current expense list

## Key Design Decisions
- SQLite persistence with a dedicated database module
- Money is stored as integer paise to avoid floating point errors
- `Idempotency-Key` prevents duplicate expense creation during retries
- Backend code is split into server, database, models, and routes

## How to Run Locally

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The API runs on `http://localhost:3000`.
Swagger docs are available at `http://localhost:3000/docs`.

### Frontend
```bash
cd frontend/expense-tracker
npm install
cp .env.example .env
npm run dev
```

The frontend uses `http://localhost:3000` by default. Set `VITE_API_URL` to use a different backend URL.

## API

### POST /expenses
Creates an expense. Send an `Idempotency-Key` header so retries do not create duplicate rows.

```json
{
  "amount": "250.50",
  "category": "Food",
  "description": "Lunch",
  "date": "2026-04-24"
}
```

### GET /expenses
Returns expenses and the total for the current list.

Optional query parameters:
- `category`
- `date`
- `sort=date_desc`
- `sort=date_asc`

Example response:
```json
{
  "expenses": [],
  "totalAmountPaise": 0,
  "totalAmount": 0
}
```

## Trade-offs
- No authentication
- No pagination
- Small UI focused on the assignment workflow
