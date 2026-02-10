# Task Management System

A full-stack REST API and React frontend application for task management with user authentication and role-based access control.

## Quick Start

### Prerequisites
- Node.js v20+
- MongoDB

### 1. Start Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on `http://localhost:5000`

### 2. Start Frontend

In a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173`

### 3. Open Application

Visit `http://localhost:5173` and login with:

```
Email: user@example.com
Password: password123
```

## Documentation

- **[backend/README.md](backend/README.md)** - REST API setup and endpoints
- **[frontend/README.md](frontend/README.md)** - React app setup and features

## Import Postman Collection

1. Open Postman
2. Click **Import**
3. Select `backend/task-management.postman_collection.json`
4. Set environment variable: `base_url = http://localhost:5000/api/v1`
5. Start testing API endpoints

## Project Features

✅ **User Authentication** - JWT-based login and registration
✅ **Role-Based Access** - USER and ADMIN roles
✅ **Task Management** - Full CRUD operations
✅ **Security** - Password hashing, CORS, rate limiting
✅ **API Documentation** - Postman collection
✅ **Responsive UI** - React with Vite
✅ **Error Handling** - Comprehensive error middleware
✅ **Database** - MongoDB with Mongoose

## Technology Stack

**Backend:** Express.js, MongoDB, Mongoose, JWT
**Frontend:** React 18, Vite, Axios, React Router
**Tools:** Postman, Docker (optional)

## File Structure

```
├── backend/                    # Node.js Express API
│   ├── src/
│   ├── scripts/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── README.md
│   ├── Dockerfile
│   └── task-management.postman_collection.json
├── frontend/                   # React Vite app
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── .env.example
│   ├── vite.config.js
│   ├── README.md
│   └── Dockerfile
├── docker-compose.yml          # (Optional) Docker setup
├── SCALABILITY.md              # Scaling strategies
└── README.md                   # This file
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login user |
| POST | `/api/v1/tasks` | Create task |
| GET | `/api/v1/tasks` | Get all tasks |
| GET | `/api/v1/tasks/:id` | Get single task |
| PUT | `/api/v1/tasks/:id` | Update task |
| DELETE | `/api/v1/tasks/:id` | Delete task |

See [backend/README.md](backend/README.md) for complete API documentation.

## Sample Credentials

**User:**
- Email: `user@example.com`
- Password: `password123`

**Admin:**
- Email: `admin@example.com`
- Password: `password123`

## For More Information

- **API Details** → [backend/README.md](backend/README.md)
- **Frontend Setup** → [frontend/README.md](frontend/README.md)
- **Scaling & Deployment** → [SCALABILITY.md](SCALABILITY.md)
