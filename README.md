# Rev Voice Gemini - Server-to-Server Example (Minimal)

This repository contains a minimal, runnable skeleton for the assignment:
a server (Node.js/Express) and a client (React + Vite). It is **text-based**
by default and includes placeholders for integrating the Gemini Live API and real-time audio.

## Structure
- server/: Backend (Node.js/Express)
- client/: Frontend (React + Vite)

## Quick start (local)

### Backend
1. Open terminal and go to `server/`
```bash
cd server
npm install
cp .env.example .env
# edit .env and add your GEMINI_API_KEY
npm run dev
```
Server runs on http://localhost:5000

### Frontend
1. Open a new terminal and go to `client/`
```bash
cd client
npm install
npm run dev
```
Frontend runs on the port shown by Vite (usually http://localhost:5173)

## Notes
- The backend geminiService uses a simple HTTP POST to a hypothetical endpoint and expects
  an API key in the environment. Replace with proper Gemini Live API logic (including auth).
- This project is intentionally minimal so you can focus on integrating real audio streaming.
