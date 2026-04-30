# CensonSud Tests

A platform for creating, taking, and reviewing tests with JWT authentication and role-based access control.

## Prerequisites

- Docker 24.0.7+
- docker-compose 1.29.2+
- Node.js 20.x (for local frontend development)

## Quick Start

```bash
./run.sh
```

This will build and start all services. Access the platform at http://localhost:5173

## Services

- **Frontend**: React SPA on port 5173
- **Backend**: FastAPI REST API on port 8000
- **Database**: PostgreSQL 15 on port 5432

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user

### Tests
- `GET /api/tests` - List all tests
- `POST /api/tests` - Create new test
- `GET /api/tests/{test_id}` - Get test details
- `DELETE /api/tests/{test_id}` - Delete test

### Questions
- `GET /api/tests/{test_id}/questions` - List questions for a test
- `POST /api/tests/{test_id}/questions` - Add question to test
- `GET /api/questions/{question_id}` - Get question details
- `DELETE /api/questions/{question_id}` - Delete question

### Results
- `POST /api/tests/{test_id}/submit` - Submit test answers
- `GET /api/tests/{test_id}/results` - Get test results
- `GET /api/results/{result_id}` - Get result details

## Environment Variables

See `.env.example` for all configuration options.

## Development

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
yarn install
yarn dev
```
