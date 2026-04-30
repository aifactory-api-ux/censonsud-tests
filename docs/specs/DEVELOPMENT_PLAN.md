# DEVELOPMENT PLAN: censonsud tests

## 1. ARCHITECTURE OVERVIEW

**System Components:**
- **Backend (FastAPI, Python 3.11):** REST API for user management, test creation/execution, question management, results, authentication (JWT), and RBAC. Uses SQLAlchemy ORM and Pydantic models. Connects to PostgreSQL 15.
- **Frontend (React 18, TypeScript):** SPA for user interaction, test taking, admin/instructor dashboards, and result visualization. Uses Axios for API calls, Vite for build.
- **Database (PostgreSQL 15):** Stores users, tests, questions, results, and all related entities.
- **Containerization (Docker):** Backend and frontend each have their own Dockerfile. Orchestrated with docker-compose.
- **Infrastructure:** docker-compose for local orchestration, .env.example for config, run.sh for startup, healthchecks, and documentation.

**Folder Structure:**
```
project-root/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   ├── auth.py
│   │   │   ├── users.py
│   │   │   ├── tests.py
│   │   │   ├── questions.py
│   │   │   └── results.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   ├── crud/
│   │   │   ├── users.py
│   │   │   ├── tests.py
│   │   │   ├── questions.py
│   │   │   └── results.py
│   │   ├── db/
│   │   │   ├── base.py
│   │   │   ├── models.py
│   │   │   └── session.py
│   │   ├── schemas/
│   │   │   ├── users.py
│   │   │   ├── tests.py
│   │   │   ├── questions.py
│   │   │   └── results.py
│   │   └── dependencies.py
│   ├── Dockerfile
│   └── start.sh
├── frontend/
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   ├── users.ts
│   │   │   ├── tests.ts
│   │   │   ├── questions.ts
│   │   │   └── results.ts
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useTests.ts
│   │   │   ├── useQuestions.ts
│   │   │   └── useResults.ts
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   └── RegisterForm.tsx
│   │   │   ├── Tests/
│   │   │   │   ├── TestList.tsx
│   │   │   │   ├── TestForm.tsx
│   │   │   │   └── TestDetail.tsx
│   │   │   ├── Questions/
│   │   │   │   ├── QuestionList.tsx
│   │   │   │   └── QuestionForm.tsx
│   │   │   ├── Results/
│   │   │   │   ├── ResultList.tsx
│   │   │   │   └── ResultDetail.tsx
│   │   │   └── Layout/
│   │   │       ├── Navbar.tsx
│   │   │       └── ProtectedRoute.tsx
│   │   ├── types/
│   │   │   ├── user.ts
│   │   │   ├── test.ts
│   │   │   ├── question.ts
│   │   │   └── result.ts
│   │   └── index.css
│   ├── Dockerfile
│   └── start.sh
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── run.sh
├── README.md
└── docs/
    └── architecture.md
```

## 2. ACCEPTANCE CRITERIA

1. The platform allows users to register, log in, and manage their own tests, questions, and results via a secure, JWT-authenticated REST API.
2. The frontend React SPA enables users to create, take, and review tests, including question management and result visualization, with all API calls authenticated and authorized.
3. The system can be started locally with `./run.sh`, with all services healthy, environment variables validated, and all endpoints and UI accessible as documented.

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)
- **Role:** role-tl (technical_lead)
- **Role:** role-be (backend_developer)
- **Role:** role-fe (frontend_developer)
- **Role:** role-devops (devops_support)

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — shared types, interfaces, DB schemas, config

**Goal:**  
Create all shared code and contracts for backend and frontend, including all Pydantic/SQLAlchemy models, TypeScript interfaces, shared config, and DB schema. This enables all other items to import models, types, and config without duplication.

**Files to create:**
- backend/app/db/models.py — All SQLAlchemy ORM models (User, Test, Question, TestResult, etc.) and enums.
- backend/app/schemas/users.py — Pydantic models for users (UserBase, UserCreate, UserLogin, UserOut).
- backend/app/schemas/tests.py — Pydantic models for tests (TestBase, TestCreate, TestOut).
- backend/app/schemas/questions.py — Pydantic models for questions (QuestionBase, QuestionCreate, QuestionOut).
- backend/app/schemas/results.py — Pydantic models for results (TestResultBase, TestResultCreate, TestResultOut).
- backend/app/schemas/auth.py — Pydantic model for Token.
- backend/app/core/config.py — Environment variable validation and settings (using pydantic-settings).
- backend/app/db/base.py — SQLAlchemy declarative base.
- backend/app/db/session.py — SQLAlchemy session factory.
- backend/app/core/security.py — Password hashing, JWT encode/decode utilities.
- frontend/src/types/user.ts — TypeScript interfaces for user models.
- frontend/src/types/test.ts — TypeScript interfaces for test models.
- frontend/src/types/question.ts — TypeScript interfaces for question models.
- frontend/src/types/result.ts — TypeScript interfaces for result models.

**Tests required:**
- backend/app/tests/test_models.py: Test all ORM models for correct relationships and constraints.
- backend/app/tests/test_schemas.py: Test Pydantic models for validation and serialization.
- frontend/src/types/__tests__/user.test.ts: Type checks for user interfaces.
- frontend/src/types/__tests__/test.test.ts: Type checks for test interfaces.

**Dependencies:** None

**Validation:**  
- Run `pytest backend/app/tests/` to verify all models and schemas are correct.
- Run `tsc --noEmit` in frontend to verify all types/interfaces compile.

**Role:** role-tl (technical_lead)

---

### ITEM 2: Backend — FastAPI REST API (auth, users, tests, questions, results)

**Goal:**  
Implement the complete REST API as specified in SPEC.md, including all endpoints for authentication (register, login, me), user management, test CRUD, question CRUD, result submission and retrieval. Enforce RBAC, JWT authentication, structured logging, error handling, and environment validation. Healthcheck endpoint included.

**Files to create:**
- backend/app/main.py — FastAPI entrypoint, includes all routers and healthcheck.
- backend/app/api/auth.py — Auth endpoints: POST /api/auth/register, POST /api/auth/login, GET /api/auth/me.
- backend/app/api/users.py — User endpoints: GET /api/users, GET /api/users/{user_id}.
- backend/app/api/tests.py — Test endpoints: GET/POST/GET/DELETE /api/tests, /api/tests/{test_id}.
- backend/app/api/questions.py — Question endpoints: GET/POST/GET/DELETE for questions.
- backend/app/api/results.py — Result endpoints: POST /api/tests/{test_id}/submit, GET /api/tests/{test_id}/results, GET /api/results/{result_id}.
- backend/app/crud/users.py — User CRUD logic.
- backend/app/crud/tests.py — Test CRUD logic.
- backend/app/crud/questions.py — Question CRUD logic.
- backend/app/crud/results.py — Result CRUD logic.
- backend/app/dependencies.py — FastAPI dependencies for DB/session, current user, RBAC.
- backend/app/core/security.py — (already created in Item 1, imported here).
- backend/Dockerfile — Multi-stage build, non-root user, exposes 8000, CMD: `uvicorn app.main:app --host 0.0.0.0 --port 8000`.
- backend/start.sh — Startup script for backend service.
- backend/app/tests/test_api_auth.py — Tests for auth endpoints (happy/error paths).
- backend/app/tests/test_api_users.py — Tests for user endpoints.
- backend/app/tests/test_api_tests.py — Tests for test endpoints.
- backend/app/tests/test_api_questions.py — Tests for question endpoints.
- backend/app/tests/test_api_results.py — Tests for result endpoints.

**Dependencies:** Item 1

**Validation:**  
- Run `pytest backend/app/tests/` — all tests pass.
- Run `docker build -t censonsud-backend ./backend` — build succeeds.
- Run `curl http://localhost:8000/health` — returns healthy status.

**Role:** role-be (backend_developer)

---

### ITEM 3: Frontend — React SPA (auth, tests, questions, results, layout)

**Goal:**  
Implement the complete React SPA for user registration/login, test creation and management, question management, test taking, and result visualization. Includes all hooks, API clients, and components as per SPEC.md. Uses Axios for API calls, Vite for build, strict TypeScript types. Healthcheck endpoint via `/health` route.

**Files to create:**
- frontend/src/main.tsx — React entry point.
- frontend/src/App.tsx — Root component, routing.
- frontend/src/api/client.ts — Axios instance with JWT support.
- frontend/src/api/auth.ts — Auth API functions.
- frontend/src/api/users.ts — User API functions.
- frontend/src/api/tests.ts — Test API functions.
- frontend/src/api/questions.ts — Question API functions.
- frontend/src/api/results.ts — Result API functions.
- frontend/src/hooks/useAuth.ts — Auth state hook.
- frontend/src/hooks/useTests.ts — Tests state hook.
- frontend/src/hooks/useQuestions.ts — Questions state hook.
- frontend/src/hooks/useResults.ts — Results state hook.
- frontend/src/components/Auth/LoginForm.tsx — Login form.
- frontend/src/components/Auth/RegisterForm.tsx — Register form.
- frontend/src/components/Tests/TestList.tsx — List of tests.
- frontend/src/components/Tests/TestForm.tsx — Test creation/edit form.
- frontend/src/components/Tests/TestDetail.tsx — Test detail view.
- frontend/src/components/Questions/QuestionList.tsx — List of questions.
- frontend/src/components/Questions/QuestionForm.tsx — Question creation/edit form.
- frontend/src/components/Results/ResultList.tsx — List of results.
- frontend/src/components/Results/ResultDetail.tsx — Result detail view.
- frontend/src/components/Layout/Navbar.tsx — Navigation bar.
- frontend/src/components/Layout/ProtectedRoute.tsx — Route protection.
- frontend/src/index.css — Global styles.
- frontend/Dockerfile — Multi-stage build, non-root user, exposes 5173, Vite build, Nginx serve.
- frontend/start.sh — Startup script for frontend.
- frontend/src/__tests__/App.test.tsx — Tests for routing and auth.
- frontend/src/__tests__/TestList.test.tsx — Tests for test listing.
- frontend/src/__tests__/LoginForm.test.tsx — Tests for login form.

**Dependencies:** Item 1

**Validation:**  
- Run `yarn build` and `yarn test` in frontend — all tests pass, build succeeds.
- Run `docker build -t censonsud-frontend ./frontend` — build succeeds.
- Access `http://localhost:5173` — app loads, login/register/test flows work.

**Role:** role-fe (frontend_developer)

---

### ITEM 4: Infrastructure & Deployment

**Goal:**  
Provide complete orchestration and documentation for local development and deployment. Includes docker-compose for all services, environment variable template, healthchecks, startup script, ignore files, and architecture documentation.

**Files to create:**
- docker-compose.yml — Orchestrates backend, frontend, and PostgreSQL with healthchecks and depends_on.
- .env.example — Documents all required environment variables with descriptions and example values.
- .gitignore — Excludes node_modules, dist, .env, __pycache__, *.pyc, .DS_Store, etc.
- .dockerignore — Excludes node_modules, .git, *.log, dist, __pycache__, .pytest_cache.
- run.sh — Validates Docker, builds images, starts services, waits for health, prints access URLs.
- README.md — Prerequisites, setup, run instructions, endpoints, and troubleshooting.
- docs/architecture.md — System diagram and component descriptions.

**Dependencies:** Items 1, 2, 3

**Validation:**  
- Run `./run.sh` — all services start, healthchecks pass, app accessible at documented URLs.
- All endpoints and UI flows work as described in README.

**Role:** role-devops (devops_support)

---