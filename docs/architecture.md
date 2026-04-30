# Architecture

## System Overview

The CensonSud Tests platform consists of three main components:

### Backend (FastAPI)
- **Framework**: FastAPI 0.110.0 with Python 3.11
- **Database**: PostgreSQL 15 with SQLAlchemy ORM
- **Authentication**: JWT tokens with bcrypt password hashing
- **API**: RESTful endpoints with Pydantic validation

### Frontend (React)
- **Framework**: React 18.2.0 with TypeScript
- **Build Tool**: Vite 5.2.0
- **HTTP Client**: Axios 1.6.7
- **Routing**: React Router 6

### Database (PostgreSQL)
- **Version**: PostgreSQL 15
- **Host**: db (via Docker service name)

## Component Interactions

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Frontend   │────▶│   Backend   │────▶│  PostgreSQL │
│  (React)     │◀────│  (FastAPI)   │◀────│    (DB)      │
└─────────────┘     └─────────────┘     └─────────────┘
```

## Data Models

- **User**: id, email, full_name, hashed_password, is_active, role, created_at
- **Test**: id, title, description, created_by, created_at
- **Question**: id, test_id, text, options (JSON), correct_option, created_at
- **TestResult**: id, test_id, user_id, score, submitted_at

## Security

- JWT-based authentication
- bcrypt password hashing
- CORS protection
- Role-based access control (USER, INSTRUCTOR, ADMIN)
