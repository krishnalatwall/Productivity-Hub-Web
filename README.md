# 📋 Tracker - Productivity Hub

A full-stack dashboard app with notes, to-dos, and authentication.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **Auth:** JWT

## Setup

### 1. MongoDB Setup
Create a free MongoDB Atlas cluster at https://cloud.mongodb.com

### 2. Backend Setup
```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

### 4. Access
Open http://localhost:5173

## Environment Variables (server/.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
```

## Features
- ✅ User authentication (register/login)
- 📝 Notes CRUD
- ✅ Todos with completion tracking
- 📊 Dashboard overview

