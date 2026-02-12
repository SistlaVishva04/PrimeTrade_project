# 🚀 Scalable REST API with Authentication & Role-Based Access

A full-stack web application demonstrating a secure, scalable backend built with FastAPI and a connected frontend built using React + Vite.

This project implements JWT authentication, role-based access control (Admin/User), and full CRUD functionality for tasks.

---

## 📌 Project Overview

This application allows users to:

- Register and login securely
- Access protected routes using JWT authentication
- Perform CRUD operations on tasks
- Enforce role-based access (Admin vs User)
- View admin-level insights (total users, task ownership)

The system is designed following REST principles and scalable backend architecture practices.

---

## 🏗️ Tech Stack

### Backend
- FastAPI
- PostgreSQL
- SQLAlchemy
- Pydantic
- JWT (python-jose)
- Passlib (bcrypt)
- Uvicorn

### Frontend
- React (Vite)
- Axios
- React Router

---

## 🔐 Authentication Flow

1. User registers with email & password
2. Password is hashed using bcrypt
3. User logs in via OAuth2PasswordRequestForm
4. Backend generates a JWT containing:
   - `sub` (user ID)
   - `role`
   - expiration time
5. Frontend stores JWT in localStorage
6. Axios interceptor attaches:
Authorization: Bearer <token>

7. Protected routes validate token before granting access

---

## 👥 Role-Based Access

### User
- Can create tasks
- Can update/delete own tasks
- Can view only own tasks

### Admin
- Can view all tasks
- Can view all users
- Can see task ownership information
- Can view total user count

Role enforcement is handled on the backend using dependency injection.

---

## 📂 Project Structure
```
project-root/
│
├── backend/
│ ├── app/
│ │ ├── core/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── schemas/
│ │ ├── database.py
│ │ └── main.py
│ ├── requirements.txt
│ └── .env
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── api.js
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── package.json
│
└── README.md
```

---

## ⚙️ Backend Setup

### 1️⃣ Create Virtual Environment

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
```

**2️⃣ Install Dependencies**
```
pip install -r requirements.txt
```
**3️⃣ Configure Environment Variables**
Create .env file inside backend/:
```
DATABASE_URL=postgresql://username:password@localhost/dbname
SECRET_KEY=your_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=admin123
```
**4️⃣ Run Backend**
```
uvicorn app.main:app --reload
```
Backend runs at:
```
http://127.0.0.1:8000
```
Swagger Docs:
```
http://127.0.0.1:8000/docs
```
## 💻 Frontend Setup
**1️⃣ Install Dependencies**
cd frontend
```
npm install
```
**2️⃣ Run Frontend**
```
npm run dev
```

Frontend runs at:
```
http://localhost:5173
```

---

## 📌 API Endpoints
**Auth**
```
POST /api/v1/auth/register
```

```
POST /api/v1/auth/login
```
**Tasks**
```
GET /api/v1/tasks/
```
```
POST /api/v1/tasks/
```
```
PUT /api/v1/tasks/{id}
```
```
DELETE /api/v1/tasks/{id}
```

**Users (Admin Only)**
```
GET /api/v1/users/
```
---


## 🛡️ Security Features
- Password hashing using bcrypt

- JWT authentication with expiration

- Role-based access control

- Protected routes via OAuth2 scheme

- Input validation using Pydantic

- CORS middleware configured

- No plaintext password storage

---


## 📊 Admin Dashboard Features
- When logged in as admin:

- View all users

- View total user count

- View all tasks

- See owner of each task

---


## 🧪 Testing Checklist
- Register new user

- Login

- Create task

- Update task

- Delete task

- Logout

- Login as admin

- Verify admin-level access

---


## 📌 Future Improvements
- Add refresh tokens

- Add pagination for tasks

- Add search & filtering

- Add task status (completed/pending)

- Add rate limiting

- Add CI/CD pipeline

- Deploy to cloud (AWS / Render / Railway)

---
## 👨‍💻 Author

Vishnu Vamsi


Email: vishvasistla04@gmail.com
