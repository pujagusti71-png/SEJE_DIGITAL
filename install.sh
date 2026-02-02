#!/bin/bash
# Installation and startup script for Task Manager BFF Application

echo "================================"
echo "Task Manager - BFF Application"
echo "Installation & Setup Script"
echo "================================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print status
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

echo "Checking prerequisites..."
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    print_status "Node.js installed: $NODE_VERSION"
else
    print_error "Node.js not found. Please install Node.js v14+"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    print_status "npm installed: $NPM_VERSION"
else
    print_error "npm not found"
    exit 1
fi

# Check PostgreSQL (optional)
if command -v psql &> /dev/null; then
    PG_VERSION=$(psql --version)
    print_status "PostgreSQL installed: $PG_VERSION"
else
    print_warning "PostgreSQL not found. Make sure it's installed separately."
fi

echo ""
echo "================================"
echo "Setting up Backend"
echo "================================"
echo ""

cd backend || exit 1

# Create .env if not exists
if [ ! -f .env ]; then
    print_status "Creating .env from .env.example"
    cp .env.example .env
    print_warning "Please edit backend/.env with your PostgreSQL credentials"
else
    print_status ".env file already exists"
fi

# Install backend dependencies
print_status "Installing backend dependencies..."
npm install

echo ""
echo "================================"
echo "Setting up Frontend"
echo "================================"
echo ""

cd ../frontend || exit 1

# Install frontend dependencies
print_status "Installing frontend dependencies..."
npm install

cd .. || exit 1

echo ""
echo "================================"
echo "Setup Complete!"
echo "================================"
echo ""

echo "Next steps:"
echo ""
echo "1. Configure your .env file:"
echo "   - Edit backend/.env"
echo "   - Set PostgreSQL credentials"
echo ""
echo "2. Initialize database:"
echo "   - createdb task_manager"
echo "   - psql -U postgres -d task_manager -f backend/db/schema.sql"
echo ""
echo "3. Start the application:"
echo ""
echo "   Terminal 1 - Backend:"
echo "   $ cd backend && npm start"
echo ""
echo "   Terminal 2 - Frontend:"
echo "   $ cd frontend && npm start"
echo ""
echo "4. Open your browser:"
echo "   http://localhost:3000"
echo ""
echo "================================"
echo "Documentation"
echo "================================"
echo ""
echo "- README.md              - Project overview"
echo "- API_DOCUMENTATION.md   - API reference"
echo "- SETUP.md              - Installation guide"
echo "- QUICK_REFERENCE.md    - Quick start guide"
echo ""
echo "================================"
