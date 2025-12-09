#!/bin/bash

# Script to start both Django and Vite dev servers
# Usage: bash dev-server-startup.sh

set -e

echo "╔════════════════════════════════════════════╗"
echo "║  Saúde Digital 360 - Development Server   ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# Check if Django dependencies are installed
echo "🔍 Checking dependencies..."
if ! python -c "import django" 2>/dev/null; then
    echo "❌ Django not installed. Running:"
    echo "   pip install -r requirements.txt"
    pip install -r requirements.txt
fi

# Check if Node dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "❌ Node modules not installed. Running:"
    echo "   pnpm install"
    pnpm install
fi

echo ""
echo "✅ All dependencies installed"
echo ""

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
DEBUG=True
SECRET_KEY=django-insecure-sd360-dev-key-change-in-production
ALLOWED_HOSTS=localhost,127.0.0.1,0.0.0.0
DB_ENGINE=django.db.backends.sqlite3
DB_NAME=db.sqlite3
CORS_ALLOWED_ORIGINS=http://localhost:8080,http://127.0.0.1:8080
VITE_API_URL=http://localhost:8080/api
EOF
    echo "   Created .env"
fi

# Run migrations
echo ""
echo "📦 Running Django migrations..."
python manage.py migrate --noinput 2>/dev/null || true

# Create superuser if it doesn't exist
echo "👤 Setting up test users..."
python setup_dev.py 2>/dev/null || true

echo ""
echo "🚀 Starting servers..."
echo ""
echo "   Django (http://localhost:8000) - Backend API"
echo "   Vite   (http://localhost:8080) - Frontend"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both servers in background
python manage.py runserver 0.0.0.0:8000 &
DJANGO_PID=$!

pnpm dev -- --host 0.0.0.0 --port 8080 &
VITE_PID=$!

# Handle Ctrl+C to kill both processes
trap "kill $DJANGO_PID $VITE_PID 2>/dev/null; exit" INT TERM

# Wait for both processes
wait $DJANGO_PID $VITE_PID
