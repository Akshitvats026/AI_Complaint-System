# AI-Based Smart Complaint Management System

A robust MERN stack application integrating OpenRouter AI to intelligently manage and classify complaints.

## Tech Stack
- Frontend: React.js, Vite, Axios, React Router, CSS Modules
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- External APIs: OpenRouter AI (Llama-3, Deepseek, Mistral)

## Setup & Running

### Backend
1. `cd backend`
2. `npm install`
3. Configure `.env` based on `.env.example`
4. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. Create `.env` in frontend with `VITE_API_URL=http://localhost:5000/api`
4. `npm run dev`

## Deployment

### Render Deployment
- Define environment variables exactly as in `.env`.
- Ensure correct build commands (e.g. `npm run build` for frontend).
