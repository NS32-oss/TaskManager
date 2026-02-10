# Task Management Frontend - React

Modern, responsive React application built with Vite for managing tasks with JWT authentication.

## Project Overview

- **Authentication**: Secure login and registration with JWT
- **Task Management**: Create, read, update, and delete tasks
- **Status Tracking**: Monitor task status (Pending, In Progress, Completed)
- **Responsive Design**: Mobile-friendly UI with consistent styling
- **Protected Routes**: Private route protection for authenticated users
- **API Integration**: Axios with interceptors for seamless backend communication
- **State Management**: React Context API for authentication

## Prerequisites

- Node.js v18+
- Backend server running on `http://localhost:5000`

## Setup Instructions

1. **Navigate to frontend directory**
   ```bash
   cd frontend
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
   VITE_API_URL=http://localhost:5000/api/v1
   ```

## How to Connect to Backend

The frontend automatically connects to the backend through environment variables and Axios interceptors:

1. **API Configuration** (in `src/services/apiClient.js`):
   - Base URL from `.env` (`VITE_API_URL`)
   - Automatic JWT token injection in request headers
   - Error handling with token refresh logic

2. **Authentication Flow**:
   - Login/Register calls backend auth endpoints
   - JWT token stored in localStorage
   - Token sent with every API request
   - Automatic logout on 401 responses

## How to Run Frontend

**Development mode:**
```bash
npm run dev
```

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

Development server runs on `http://localhost:5173`

## Pages and Features

| Page | URL | Description |
|------|-----|-------------|
| **Login** | `/login` | User login with demo credentials |
| **Register** | `/register` | New user registration |
| **Dashboard** | `/dashboard` | Main task management interface |

### Dashboard Features
- View all user tasks
- Create new tasks
- Edit existing tasks
- Delete tasks
- Update task status inline
- User information display

## Sample Credentials

Use these to test the application:

**User Account:**
- Email: `user@example.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@example.com`
- Password: `password123`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Navigation header
│   │   ├── TaskForm.jsx         # Task creation/edit form
│   │   ├── TaskCard.jsx         # Task display card
│   │   └── StyleProvider.jsx    # Global styles
│   ├── pages/
│   │   ├── LoginPage.jsx        # Login page
│   │   ├── RegisterPage.jsx     # Registration page
│   │   └── DashboardPage.jsx    # Main dashboard
│   ├── context/
│   │   ├── AuthContext.jsx      # Authentication state
│   │   └── PrivateRoute.jsx     # Protected route wrapper
│   ├── services/
│   │   ├── apiClient.js         # Axios configuration
│   │   └── api.js               # API endpoint functions
│   ├── main.jsx                 # React entry point
│   └── App.jsx                  # Main app component
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── package.json
├── .env.example
├── tsconfig.json
├── .gitignore
└── Dockerfile
```

## API Integration

The frontend uses Axios for HTTP requests with automatic features:

- **Base URL**: Configured from environment variables
- **JWT Token**: Automatically injected in `Authorization: Bearer` header
- **Interceptors**: 
  - Request: Adds authentication token
  - Response: Handles errors and token expiration
- **Error Handling**: User-friendly error messages

## Authentication Flow

1. User enters credentials on Login/Register page
2. Frontend sends request to backend
3. Backend returns JWT token
4. Token stored in localStorage via AuthContext
5. Token automatically added to all subsequent requests
6. On token expiration (401), user redirected to login

## Key Technologies

- React 18.2+ - UI library
- Vite - Fast build tool
- React Router v6 - Routing
- Axios - HTTP client
- Context API - State management
- CSS - Responsive styling

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Cannot connect to backend | Ensure backend is running on port 5000 and `VITE_API_URL` is correct |
| Login/Register fails | Check backend is responding and `CORS_ORIGIN` in backend `.env` is set to `http://localhost:5173` |
| Tasks not loading | Verify JWT token is valid and not expired. Try logging out and in again |
| 401 Unauthorized errors | Token may have expired. Logout and login again to get a new token |
| CORS errors | Backend `CORS_ORIGIN` must be set to `http://localhost:5173` |

## Running Both Frontend and Backend

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Then open http://localhost:5173 in your browser.

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api/v1` |

