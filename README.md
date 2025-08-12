# 📝 iNotebook

**iNotebook** is a secure and cloud-based full-stack note-taking web application built with the MERN stack (MongoDB, Express.js, React, Node.js). It allows users to register, log in, and manage personal notes securely across devices.

---

## 📚 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [API Endpoints](#-api-endpoints-backend)

---

## 🚀 Features

- 🔐 User authentication with JWT
- ✍️ Create, edit, and delete personal notes
- 📁 Persistent storage using MongoDB
- 🧩 Form validation with `express-validator`
- ⚛️ React UI with responsive design (Bootstrap 5)

---

## 🛠 Tech Stack

- **Frontend**: React, React Router, Bootstrap 5
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT)
- **Other Tools**: Nodemon, Concurrently, CORS, Bcrypt.js

---

## 🧰 Installation

### Prerequisites

- Node.js and npm installed
- MongoDB installed and running

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/inotebook.git
cd inotebook
```
### 2. Setup Backend

```bash
cd backend
npm install
```
### 3. Setup Frontend

```bash
cd ../iNotebook
npm install
```
### 4. Run Both Servers
From the frontend folder, run:
```bash
npm run both
```
This will concurrently start:

React app on http://localhost:3000

Express server on http://localhost:5000

---

## 🔗 API Endpoints (Backend)

| Method | Endpoint           | Description        |
| ------ | ------------------ | ------------------ |
| POST   | `/api/auth/login`  | Login user         |
| POST   | `/api/auth/signup` | Register user      |
| GET    | `/api/notes`       | Get all user notes |
| POST   | `/api/notes`       | Create a new note  |
| PUT    | `/api/notes/:id`   | Update a note      |
| DELETE | `/api/notes/:id`   | Delete a note      |