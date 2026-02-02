# Task Manager - Backend for Frontend (BFF) Architecture

A complete Task Management application implementing the Backend for Frontend (BFF) pattern with Express.js backend and React.js frontend.

## Architecture Overview

This project follows the **Backend for Frontend (BFF)** pattern where:
- **Frontend (React.js)**: Handles UI/UX, user interactions, and presentation logic
- **Backend (Express.js)**: Serves as a single entry point for frontend requests with:
  - Authentication & Authorization (JWT)
  - User Management API
  - Task Management API
  - Database abstraction

## Tech Stack

- **Frontend**: React.js 18, Axios
- **Backend**: Express.js 5, Node.js
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Token), bcryptjs
- **Others**: CORS, dotenv

## Project Structure

```
task-manager/
├── backend/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── task.controller.js
│   │   └── user.controller.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── task.routes.js
│   │   └── user.routes.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── db/
│   │   ├── pool.js
│   │   └── schema.sql
│   ├── app.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── LoginPage.js
    │   │   ├── LoginPage.css
    │   │   ├── UserManagement.js
    │   │   ├── UserManagement.css
    │   │   ├── TaskManagement.js
    │   │   └── TaskManagement.css
    │   ├── services/
    │   │   ├── api.js
    │   │   └── index.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   ├── index.css
    │   └── .env.example
    ├── public/
    │   └── index.html
    └── package.json
```

## Features

### ✅ Authentication
- User login with JWT token
- Token-based authorization for protected routes
- Automatic token refresh on 401 responses

### ✅ User Management
- List all users
- Create new user with email validation
- Update user information
- Delete user (cascades to tasks)
- Email uniqueness validation

### ✅ Task Management
- List user's tasks
- Create task with user assignment
- Update task details (title, description)
- Update task status (pending, in_progress, completed)
- Delete task
- Filter tasks by status

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Users
- `GET /api/users` - List all users
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Tasks
- `GET /api/tasks` - List user's tasks (protected)
- `GET /api/tasks/users/list` - Get available users for dropdown
- `POST /api/tasks` - Create task (protected)
- `PUT /api/tasks/:id` - Update task details (protected)
- `PATCH /api/tasks/:id/status` - Update task status (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## Setup & Installation

### Prerequisites
- Node.js v14+ 
- PostgreSQL 10+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create PostgreSQL database:
```bash
createdb task_manager
```

4. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

5. Configure `.env` with your PostgreSQL credentials:
```
PORT=3000
JWT_SECRET=your_jwt_secret_key_here
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=task_manager
NODE_ENV=development
```

6. Initialize database schema:
```bash
psql -U postgres -d task_manager -f db/schema.sql
```

7. (Optional) Seed sample data:
```bash
psql -U postgres -d task_manager
```

Insert sample users:
```sql
INSERT INTO users (name, email, password) VALUES 
('John Doe', 'john@example.com', '$2a$10$...'),
('Jane Smith', 'jane@example.com', '$2a$10$...');
```

8. Start the backend server:
```bash
npm start
```

Server will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

App will open at `http://localhost:3000` (proxy to backend)

## API Request/Response Examples

### Login
**Request:**
```json
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Create Task
**Request:**
```json
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the BFF task manager project",
  "user_id": 1
}
```

**Response:**
```json
{
  "id": 5,
  "title": "Complete project",
  "description": "Finish the BFF task manager project",
  "status": "pending",
  "user_id": 1,
  "created_at": "2024-01-29T10:30:00Z",
  "updated_at": "2024-01-29T10:30:00Z"
}
```

### Update Task Status
**Request:**
```json
PATCH /api/tasks/5/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "in_progress"
}
```

**Response:**
```json
{
  "id": 5,
  "title": "Complete project",
  "description": "Finish the BFF task manager project",
  "status": "in_progress",
  "user_id": 1,
  "created_at": "2024-01-29T10:30:00Z",
  "updated_at": "2024-01-29T10:35:00Z"
}
```

## BFF Pattern Implementation

This project implements the BFF pattern by:

1. **Single Entry Point**: Frontend communicates only with the Express backend
2. **API Aggregation**: Backend handles all business logic and data processing
3. **Authentication Layer**: JWT tokens managed server-side
4. **Data Transformation**: Backend shapes responses for frontend consumption
5. **Error Handling**: Consistent error response format
6. **CORS Configuration**: Handles frontend-backend communication safely

### Benefits of BFF Pattern:
- ✅ Decoupling: Frontend and backend can evolve independently
- ✅ Security: All API calls go through controlled gateway
- ✅ Performance: Backend can cache and optimize responses
- ✅ Consistency: Single source of truth for business logic
- ✅ Scalability: Easy to scale backend independently

## Development Workflow

### Running Both Services

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Server runs on port 3000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# Proxy requests to http://localhost:3000
```

### Environment Variables

**Backend (.env):**
```
PORT=3000
JWT_SECRET=dev_secret_key_change_in_production
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=task_manager
NODE_ENV=development
```

**Frontend (.env - optional):**
```
REACT_APP_API_URL=http://localhost:3000/api
```

## Testing

### Manual Testing Steps:

1. **Register/Login**:
   - Open app in browser
   - Enter test credentials
   - Should redirect to task dashboard

2. **User Management**:
   - Click "Users" tab
   - Create new user
   - Edit existing user
   - Delete user (cascades to tasks)

3. **Task Management**:
   - Click "Tasks" tab
   - Create task by selecting user
   - Update task details
   - Change task status via dropdown
   - Filter tasks by status

## Error Handling

The application handles errors gracefully:

### Backend Error Responses:
```json
{
  "message": "Error description"
}
```

Status codes:
- `200`: Success
- `201`: Created
- `400`: Bad request (validation error)
- `401`: Unauthorized (invalid/missing token)
- `404`: Not found
- `500`: Server error

### Frontend Error Handling:
- Shows user-friendly error messages
- Automatically redirects to login on 401
- Logs errors to console in development

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Security Considerations

1. **Password Hashing**: All passwords hashed with bcryptjs
2. **JWT Tokens**: Secure token-based authentication
3. **CORS**: Configured to prevent unauthorized cross-origin requests
4. **Input Validation**: Server-side validation for all inputs
5. **Environment Variables**: Sensitive data kept in .env
6. **SQL Injection**: Protected via parameterized queries

## Future Enhancements

- [ ] Unit & Integration tests
- [ ] Docker containerization
- [ ] Role-based access control (RBAC)
- [ ] Task comments/notes
- [ ] Due dates and reminders
- [ ] Task categories/tags
- [ ] Pagination for large datasets
- [ ] Refresh token rotation
- [ ] Rate limiting
- [ ] File uploads for tasks

## Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
- Ensure PostgreSQL is running
- Check DB_HOST, DB_USER, DB_PASSWORD in .env

### Port 3000 Already in Use
```bash
# Kill process on port 3000
npx fkill :3000
```

### CORS Error
- Ensure backend is running
- Check CORS configuration in app.js

### Invalid Token
- Clear localStorage: `localStorage.clear()`
- Logout and login again
- Check JWT_SECRET in .env

## License

MIT

## Author

Developed for Task Manager Mini Project - BFF Pattern Implementation

---

**Last Updated**: January 29, 2024
