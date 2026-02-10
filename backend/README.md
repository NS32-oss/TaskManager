# Task Management API - Backend

REST API built with Express.js, MongoDB, and JWT authentication featuring role-based access control and task management.

## Project Overview

- **User Authentication**: JWT-based secure authentication with password hashing
- **Role-Based Access Control**: USER and ADMIN roles with different permissions
- **Task Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Security**: Helmet, CORS, rate limiting, input validation
- **Database**: MongoDB with Mongoose ODM
- **Logging**: Request logging with Morgan
- **Error Handling**: Global error middleware with structured responses

## Prerequisites

- Node.js v20+
- MongoDB (local or Atlas cloud)

## Setup Instructions

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env`:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/task-management
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=1h
   CORS_ORIGIN=http://localhost:5173
   ```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` or `production` |
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | Database connection | `mongodb://localhost:27017/task-management` |
| `JWT_SECRET` | JWT signing key | `your_secret_key_here` |
| `JWT_EXPIRE` | Token expiration | `1h` |
| `CORS_ORIGIN` | Frontend URL for CORS | `http://localhost:5173` |

## How to Run Backend

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Tasks (All require authentication)
- `POST /tasks` - Create task
- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get single task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

### Users (Admin only)
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `DELETE /users/:id` - Delete user

## Import Postman Collection

1. Open Postman
2. Click "Import" → Select `task-management.postman_collection.json`
3. Set environment variable:
   - `base_url` = `http://localhost:5000/api/v1`
4. Use "Demo Credentials" request to get token
5. Token automatically saved to `token` variable

## Sample Credentials

**User Account:**
- Email: `user@example.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@example.com`
- Password: `password123`

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Auth endpoints
│   │   ├── taskController.js    # Task CRUD
│   │   └── userController.js    # User management
│   ├── middlewares/
│   │   ├── auth.js              # JWT & RBAC
│   │   └── errorHandler.js      # Error handling
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Task.js              # Task schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   └── utils/
│       ├── ApiError.js
│       ├── apiResponse.js
│       ├── jwt.js
│       └── password.js
├── scripts/
│   └── seed.js                  # Database seeding
├── server.js                    # Entry point
├── package.json
├── .env.example
└── Dockerfile
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Ensure MongoDB is running. Check connection string in `.env` |
| JWT token expired | Tokens expire after 1 hour. Login again to get new token |
| CORS errors | Update `CORS_ORIGIN` in `.env` to match frontend URL |
| Cannot connect to backend from frontend | Verify backend is running on port 5000 |

## Response Format

All API responses follow a consistent JSON format:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description",
  "error": {}
}
```

## Key Technologies

- Express.js - Web framework
- MongoDB + Mongoose - Database
- JWT - Authentication
- Bcrypt - Password hashing
- Helmet - Security headers
- Morgan - Request logging
- Express-validator - Input validation
