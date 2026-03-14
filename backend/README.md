# CareerForge - AI Career Navigation Platform

AI-powered career discovery platform that helps users find their perfect career path through personalized quiz-based recommendations.

## Tech Stack

**Backend:**
- FastAPI
- SQLAlchemy ORM
- JWT Authentication
- OpenAI API
- SQLite/PostgreSQL

**Frontend:**
- React 19 + Vite
- TailwindCSS
- Framer Motion
- React Router

## Quick Start

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Configure .env file with OPENAI_API_KEY
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Features

- User authentication (register/login)
- 12-question career quiz
- AI-powered career recommendations
- Personalized action plans
- User dashboard
- Admin panel
- Profile management

## API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/quiz/submit` - Submit quiz
- `POST /api/ai/career-match` - Get AI recommendations
- `GET /api/dashboard` - User dashboard

## Admin Endpoints

- `GET /api/admin/users` - List users
- `DELETE /api/admin/users/{id}` - Delete user
- `GET /api/admin/quizzes` - List quizzes
- `DELETE /api/admin/quiz/{id}` - Delete quiz
- `GET /api/admin/career-matches` - List career matches
- `DELETE /api/admin/career-match/{id}` - Delete match
- `GET /api/admin/analytics` - Platform analytics

## Demo Accounts

- Admin: `admin@test.com` / `admin123`

## Frontend URL
http://localhost:5173

## Backend URL
http://localhost:8000
