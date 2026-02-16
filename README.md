# 🚀 Task Collaboration Platform

A full-stack task collaboration platform built with **Next.js, Express, MongoDB, and Socket.io**.

This application allows users to create boards, manage lists, and perform real-time task operations including drag-and-drop functionality.

---

## 🏗 Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Zustand (State Management)
- TailwindCSS
- Axios
- @hello-pangea/dnd (Drag & Drop)

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- Socket.io

---

## ✨ Features Implemented

- Create Boards
- Create Lists inside Boards
- Create, Update, Delete Tasks
- Drag & Drop Tasks between Lists
- Persistent Storage (MongoDB)
- Real-time Socket Setup (infrastructure ready)
- Optimistic UI Updates
- RESTful API Architecture

---

## 📁 Project Structure

task-collab-project/
│
├── frontend/ # Next.js frontend
│ ├── app/
│ ├── components/
│ ├── store/
│ ├── services/
│
├── backend/ # Express backend
│ ├── src/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── server.js
│
└── README.md


---

## 🗄 Database Schema

### Board
{
title: String
}


### List
{
title: String,
boardId: String
}


### Task
{
title: String,
description: String,
listId: String,
boardId: String
}


---

## 🔌 API Endpoints

### Boards
- GET /api/boards
- GET /api/boards/:id
- POST /api/boards

### Lists
- POST /api/lists

### Tasks
- POST /api/tasks
- DELETE /api/tasks/:id
- PUT /api/tasks/move

---

## 🧠 Architecture Overview

The application follows a **backend-driven state architecture**:

- MongoDB is the source of truth.
- Zustand acts as a frontend cache layer.
- REST APIs handle data persistence.
- Socket.io layer is prepared for real-time synchronization.

---

## 🔄 Real-Time Strategy

Socket.io connection is established on client mount.
Future enhancement will include:

- Broadcasting task creation
- Broadcasting task movement
- Broadcasting task deletion

---

## 🛠 Setup Instructions

### Backend

```bash
cd backend
npm install
npm run dev
Create .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
Frontend
cd frontend
npm install
npm run dev
Create .env.local file:

NEXT_PUBLIC_API_URL=http://localhost:5000/api
🚧 Planned Improvements (In Progress)
User Authentication (JWT-based)

Assign Users to Tasks

Activity Log Tracking

Real-Time Event Broadcasting

Search & Filtering

Pagination

Test Coverage

Deployment Optimization

📦 Deployment Plan
Frontend: Vercel
Backend: Render / Railway
Database: MongoDB Atlas