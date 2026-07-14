# Cosmic Chat - Real-Time Chat Application

A highly responsive, real-time chat application built with a modern React frontend and a robust Node.js backend. The application features a premium "glassmorphic" dark-mode UI with micro-animations.

## Features

- **Real-Time Communication**: Instant message delivery using Socket.io without page refreshes.
- **Message History**: Persistent chat history loaded from a SQLite database via REST API.
- **Bonus Features Implemented**:
  - Username-based dummy login.
  - Live typing indicators ("User is typing...").
  - Persistent storage in SQLite database.
- **Premium UI/UX**: Custom responsive design using Vanilla CSS featuring gradients, glassmorphism, smooth scrolling, and micro-animations.

## Architecture & Design Decisions

### Frontend
- **Framework**: React via Vite for extremely fast HMR (Hot Module Replacement) and optimized builds.
- **Styling**: Vanilla CSS. I opted for a custom "glassmorphism" aesthetic with deep cosmic gradients. This provides maximum flexibility and avoids dependency on heavy utility frameworks for a highly curated premium look.
- **State Management**: React `useState` and `useEffect` hooks efficiently manage the local connection state and message arrays without needing external libraries like Redux.

### Backend
- **Framework**: Node.js with Express for handling REST API routing.
- **Real-time Engine**: Socket.io for managing WebSocket connections, broadcasting messages, and handling typing indicators.
- **Database**: SQLite. I chose SQLite to keep the setup zero-configuration. The database (`chat.db`) is automatically created in the backend folder upon first run.

### Assumptions
- A user remains logged in only during their current session (stored in local state). Refreshing returns them to the login screen.
- A single global chat room is used for all connected users as a baseline for the application.

---

## Setup & Running Instructions

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn

### 1. Running the Backend

The backend server runs on `http://localhost:5000`.

```bash
cd backend
npm install
npm start
```
*(If `npm start` is not configured, run `node server.js`)*

### 2. Running the Frontend

The frontend will run on a development server (typically `http://localhost:5173`).

```bash
cd frontend
npm install
npm run dev
```

### Environment Variables
Currently, no `.env` file is strictly required as the application uses default local ports:
- Backend Port: `5000` (Can be overridden by setting `PORT` in the backend environment).
- Frontend Socket URL: Hardcoded to `http://localhost:5000` in `Chat.jsx` for easy local testing.

## Deployment Notes
- For deployment on platforms like Render or Railway, you would need to:
  1. Set the `SOCKET_URL` in the frontend to the live backend URL.
  2. Use a persistent volume for the SQLite database or switch to PostgreSQL/MongoDB (recommended for serverless platforms as local files reset on redeploy).
