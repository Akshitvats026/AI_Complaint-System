# 🚀 AI-Based Smart Complaint Management System

<div align="center">

![MERN](https://img.shields.io/badge/MERN-Stack-green)
![React](https://img.shields.io/badge/React-Frontend-blue)
![Node](https://img.shields.io/badge/Node.js-Backend-success)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)
![OpenRouter](https://img.shields.io/badge/OpenRouter-AI-orange)
![JWT](https://img.shields.io/badge/JWT-Authentication-red)
![License](https://img.shields.io/badge/License-MIT-yellow)

### AI-Powered Complaint Management Platform using MERN Stack + OpenRouter AI

</div>

---

# 📌 Project Overview

The **AI-Based Smart Complaint Management System** is a MERN Stack web application designed to simplify complaint registration and management with AI-powered analysis.

Users can:

✅ Register complaints online  
✅ Track complaint status  
✅ Search and filter complaints  
✅ Receive AI-generated complaint analysis  
✅ Get automatic department recommendations  
✅ Detect complaint urgency using AI  
✅ Generate complaint summaries  

---

# 🌟 Key Features

## 🔐 Authentication & Security

- User Signup
- User Login
- JWT Authentication
- Protected Routes
- Password Hashing using bcrypt
- Secure API access

---

## 📋 Complaint Management

- Register Complaint
- View Complaint List
- Update Complaint Status
- Delete Complaint
- Complaint Tracking
- Complaint Search by Location
- Complaint Filtering by Category

---

## 🤖 AI-Based Features

Using OpenRouter AI API:

- Complaint Priority Detection
- Complaint Summary Generation
- Responsible Department Recommendation
- Auto-generated Response Messages
- Intelligent Complaint Classification

Examples:

| Complaint | AI Response |
|---|---|
| Water leakage | Water Department |
| Electricity issue | High Priority |
| Garbage complaint | Sanitation Department |

---

# 🧠 AI Models Used

```js
const MODELS = [
 "deepseek/deepseek-v4-flash:free",

 "meta-llama/llama-3.3-70b-instruct:free",

 "google/gemma-3-27b-it:free",

 "mistralai/mistral-7b-instruct:free"
];
```

### AI Features Included

- Fallback Model Switching
- Retry Logic
- JSON Safety Parsing
- Timeout Handling
- Production Ready AI Service

---

# 🛠 Tech Stack

## Frontend

- React.js (Vite)
- Axios
- React Router DOM
- CSS Modules
- Responsive UI

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

---

## Authentication

- JWT
- bcryptjs

---

## External APIs

- OpenRouter AI

---

## Deployment

- Render
- MongoDB Atlas

---

# 📂 Folder Structure

```txt
root/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   │
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   ├── config/
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json
```

---

# 🌐 API Endpoints

## 🔐 Authentication APIs

### Signup

```http
POST /api/auth/signup
```

### Login

```http
POST /api/auth/login
```

---

## 📋 Complaint APIs

### Add Complaint

```http
POST /api/complaints
```

### Get Complaints

```http
GET /api/complaints
```

### Update Complaint

```http
PUT /api/complaints/:id
```

### Delete Complaint

```http
DELETE /api/complaints/:id
```

### Search Complaint

```http
GET /api/complaints/search?location=Ghaziabad
```

---

## 🤖 AI APIs

### Analyze Complaint

```http
POST /api/ai/analyze
```

---

# 🔐 Environment Variables

Create `.env` inside backend:

```env
PORT=5000
OPEN_API=YOUR_OPENROUTER_API_KEY
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=YOUR_SECRET_KEY
```

---

# 🚀 Installation & Setup

## Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
```

---

## Install Backend Dependencies

```bash
cd backend
npm install
```

---

## Run Backend

```bash
npm run dev
```

---

## Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## Run Frontend

```bash
npm run dev
```

---

# 🔥 Local URLs

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

---

# 🌍 Deployment

## Frontend

```txt
https://ai-complaint-system-1-onvb.onrender.com
```

## Backend

```txt
https://ai-complaint-system-688y.onrender.com
```

## Database

MongoDB Atlas

---

# 🔒 Security Features

- JWT Authentication
- Password Hashing
- Protected APIs
- Environment Variables
- Secure API Access

---


# 💡 Challenges Faced

- AI API Rate Limits
- Deployment Issues
- Frontend-Backend Integration
- CORS Issues
- AI JSON Parsing

---

# ✅ Solutions Implemented

- Multiple AI Fallback Models
- Retry Logic
- Error Handling Middleware
- Secure Authentication
- Deployment Optimization

---

# 🚀 Future Improvements

- Role-Based Access
- Real-time Notifications
- Complaint Analytics Dashboard
- Charts and Graphs
- Email Notifications
- AI Chat Assistant

---

# 👨‍💻 Author

## Akshit Vats

AI Driven Full Stack Development Project 🚀
