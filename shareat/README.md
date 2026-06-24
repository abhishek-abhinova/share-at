# ShareAt – Donation & Reuse Platform

Startup-quality full-stack scaffold for a donation platform connecting donors and NGOs.

This repository contains a production-ready starter scaffold for ShareAt with:
- Backend: Node.js + Express + MongoDB + JWT
- Frontend: React + Vite + Tailwind CSS + Framer Motion + React Query

See each folder for quick start instructions.

## Quick start

1. Copy environment examples and set secrets:

```powershell
cd shareat/backend
copy .env.example .env
cd ..\frontend
copy .env.example .env
```

2. Install and run backend (in one terminal):

```powershell
cd shareat/backend
npm install
npm run dev
```

3. Install and run frontend (another terminal):

```powershell
cd shareat/frontend
npm install
npm run dev
```

## Architecture

- `backend/` — Express API, Mongoose models, JWT auth, donation APIs
- `frontend/` — Vite React app with Tailwind and Framer Motion

## Next steps
- Add payment/receipt generation, Google Maps, real-time with WebSocket.
