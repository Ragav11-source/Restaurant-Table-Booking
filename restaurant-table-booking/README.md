# Restaurant Table Booking - MERN Starter

This repository is a minimal MERN starter for a Restaurant Table Booking system.
It includes:
- backend/: Node.js + Express + Mongoose API
- frontend/: React app with booking form and admin view

## How to run locally

### 1) Backend
```
cd backend
cp .env.example .env
# edit .env and add MONGO_URI and JWT_SECRET
npm install
npm run dev
```

### 2) Frontend
```
cd frontend
npm install
npm start
```

Frontend runs on http://localhost:3000 and backend on http://localhost:5000 by default.

## What next (suggestions)
- Add authentication middleware and protected admin routes.
- Add table management (create tables, capacity).
- Add validation, input sanitization and rate limits.
- Add email confirmation (nodemailer) and payment if needed.
