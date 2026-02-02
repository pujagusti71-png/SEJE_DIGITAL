# Quick Start Guide

## Prerequisites
- **Node.js** v14 or higher ([download](https://nodejs.org/))
- **PostgreSQL** 10 or higher ([download](https://www.postgresql.org/download/))
- **Git** ([download](https://git-scm.com/))

## Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd task-manager
```

## Step 2: Setup PostgreSQL Database

### Create Database

**On Windows (PowerShell):**
```powershell
# Connect to PostgreSQL
psql -U postgres

# In psql console:
CREATE DATABASE task_manager;
\q
```

**On macOS/Linux:**
```bash
createdb task_manager
```

### Initialize Schema

**On Windows:**
```powershell
psql -U postgres -d task_manager -f backend/db/schema.sql
```

**On macOS/Linux:**
```bash
psql -U postgres -d task_manager -f backend/db/schema.sql
```

## Step 3: Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your PostgreSQL credentials
# PORT=3000
# JWT_SECRET=your_secret_key_here
# DB_HOST=localhost
# DB_PORT=5432
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=task_manager
# NODE_ENV=development

# Start backend server
npm start
```

Backend will be available at `http://localhost:3000`

## Step 4: Setup Frontend

```bash
# Navigate to frontend directory (in new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will open at `http://localhost:3000` (proxied to backend)

## Step 5: First Time Login

### Option A: Create a User via API

**Using cURL (Windows):**
```powershell
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "test123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/users" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

**Using cURL (macOS/Linux):**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123"
  }'
```

### Option B: Direct Database Insert

```bash
psql -U postgres -d task_manager
```

Then execute:
```sql
INSERT INTO users (name, email, password) 
VALUES ('Test User', 'test@example.com', '$2a$10$3vGaYWjhAqWjhWajhWajWuKdN4Vq7qvqvqvqvqvq');
```

Note: For testing, you can use plain text passwords. The backend will support both hashed and plain passwords temporarily.

## Step 6: Login to Application

1. Open browser to `http://localhost:3000`
2. Enter your credentials:
   - Email: `test@example.com`
   - Password: `test123`
3. Click "Login"

## Troubleshooting

### Issue: "ECONNREFUSED" - Database Connection Error

**Solution:**
```bash
# Check if PostgreSQL is running
psql -U postgres -c "SELECT version();"

# If not running:
# Windows: Start PostgreSQL from Services
# macOS: brew services start postgresql
# Linux: sudo service postgresql start
```

### Issue: Port 3000 Already in Use

**Solution (Windows):**
```powershell
# Find and kill process on port 3000
$Process = Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess
$Process | Stop-Process -Force
```

**Solution (macOS/Linux):**
```bash
sudo lsof -ti:3000 | xargs kill -9
```

### Issue: CORS Errors

**Solution:**
1. Ensure backend is running on `http://localhost:3000`
2. Check that frontend `.env` has correct proxy setting
3. Restart frontend development server

### Issue: "Cannot find module" Error

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

### Running Both Services (Recommended)

**Terminal 1:**
```bash
cd backend
npm start
```

**Terminal 2:**
```bash
cd frontend
npm start
```

Both services should be running simultaneously.

### Environment Variables

**Backend (.env):**
```
PORT=3000
JWT_SECRET=dev_secret_key_change_in_production
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=task_manager
NODE_ENV=development
```

**Frontend (optional - .env in frontend folder):**
```
REACT_APP_API_URL=http://localhost:3000/api
```

## Next Steps

1. **Create Users**: Use Users tab to create test users
2. **Create Tasks**: Go to Tasks tab and assign tasks to users
3. **Manage Tasks**: Update task status and details
4. **Review API**: Check `API_DOCUMENTATION.md` for full API reference

## Useful Commands

### Backend
```bash
cd backend
npm install      # Install dependencies
npm start        # Start development server
```

### Frontend
```bash
cd frontend
npm install      # Install dependencies
npm start        # Start development server
npm build        # Create production build
```

### Database
```bash
# Backup database
pg_dump -U postgres task_manager > backup.sql

# Restore database
psql -U postgres task_manager < backup.sql

# Connect to database
psql -U postgres -d task_manager

# Drop database
dropdb -U postgres task_manager
```

## Testing the API

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

Response will include a JWT token - copy it for authenticated requests.

### Get All Users
```bash
curl http://localhost:3000/api/users
```

### Get Your Tasks (requires token)
Replace `YOUR_TOKEN` with the token from login:
```bash
curl http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Production Deployment

Before deploying:

1. Update `.env` with production values
2. Set `NODE_ENV=production`
3. Use strong `JWT_SECRET`
4. Enable HTTPS
5. Setup environment variables on server
6. Build frontend: `npm run build`
7. Serve from `frontend/build` directory

See `README.md` for more information.

---

**Need help?** Check the full documentation in `README.md` and `API_DOCUMENTATION.md`
