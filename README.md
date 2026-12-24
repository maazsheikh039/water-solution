# Paani Alert (Step 1)

Simple, mobile-first water problem reporting app for Karachi citizens, built for **CodeStorm Karachi 2026**.

## Stack
- **Frontend**: React (Vite) + Tailwind CSS v4 + Lucide icons
- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose

## Step 1 Scope
- Citizen report flow (Home + 6-step bilingual Urdu RTL / English LTR wizard)
- Persistent header (`Paani Alert`, Urdu/English toggle, `Listen` speech button)
- Footer (`CodeStorm Karachi 2026` + `Admin login` placeholder link)
- `Check my complaint` placeholder screen for Step 2
- Backend API:
  - `GET /api/health`
  - `GET /api/areas`
  - `POST /api/complaints` (enforces `"Pending"` status, unique 4-digit complaint code, and one open complaint per house per problem type)
- Demo data: 1 area (`Gulshan-e-Iqbal, Block 4`), 3 streets

## Setup

1. Copy `.env.example` to `server/.env` and set `MONGODB_URI` (defaults to local MongoDB):
   ```bash
   cp server/.env.example server/.env
   ```
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Start MongoDB (if using Docker):
   ```bash
   npm run db:up
   ```
4. Seed demo area and streets (idempotent):
   ```bash
   npm run seed
   ```
5. Start backend and frontend in separate terminals:
   ```bash
   npm run dev:server
   npm run dev:client
   ```
   Open `http://localhost:5173`.
