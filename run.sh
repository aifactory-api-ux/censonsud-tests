#!/bin/bash
set -e

echo "Starting CensonSud Tests platform..."

if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "Error: docker-compose is not installed"
    exit 1
fi

docker-compose up --build -d

echo "Waiting for services to be healthy..."
sleep 5

BACKEND_HEALTH=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/health || echo "000")
if [ "$BACKEND_HEALTH" = "200" ]; then
    echo "Backend is healthy"
else
    echo "Warning: Backend health check returned $BACKEND_HEALTH"
fi

echo ""
echo "Platform is ready!"
echo "  - Frontend: http://localhost:5173"
echo "  - Backend API: http://localhost:8000"
echo "  - API Docs: http://localhost:8000/docs"
echo ""
echo "Run 'docker-compose down' to stop all services"
