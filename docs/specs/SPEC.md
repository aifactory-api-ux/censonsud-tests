# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Python 3.11
  - FastAPI 0.110.0
  - Pydantic 2.6.4
  - SQLAlchemy 2.0.29
  - psycopg2-binary 2.9.9
- **Database**
  - PostgreSQL 15
- **Frontend**
  - React 18.2.0
  - TypeScript 5.4.2
  - Vite 5.2.0
  - Axios 1.6.7
- **Containerization & Orchestration**
  - Docker 24.0.7
  - docker-compose 1.29.2
- **Other**
  - Node.js 20.x (for frontend build)
  - Yarn 3.7.0

---

## 2. DATA CONTRACTS

### Python (Pydantic Models)

```python
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    is_active: bool

class UserCreate(BaseModel):
    email: EmailStr
    full_name: str
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(UserBase):
    pass

class TestBase(BaseModel):
    id: int
    title: str
    description: Optional[str]
    created_by: int
    created_at: datetime

class TestCreate(BaseModel):
    title: str
    description: Optional[str]

class TestOut(TestBase):
    pass

class QuestionBase(BaseModel):
    id: int
    test_id: int
    text: str
    options: List[str]
    correct_option: int

class QuestionCreate(BaseModel):
    test_id: int
    text: str
    options: List[str]
    correct_option: int

class QuestionOut(QuestionBase):
    pass

class TestResultBase(BaseModel):
    id: int
    test_id: int
    user_id: int
    score: float
    submitted_at: datetime

class TestResultCreate(BaseModel):
    test_id: int
    answers: List[int]  # index of selected option per question

class TestResultOut(TestResultBase):
    pass

class Token(BaseModel):
    access_token: str
    token_type: str
```

---

### TypeScript (Frontend Interfaces)

```typescript
export interface UserBase {
  id: number;
  email: string;
  full_name: string;
  is_active: boolean;
}

export interface UserCreate {
  email: string;
  full_name: string;
  password: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export type UserOut = UserBase;

export interface TestBase {
  id: number;
  title: string;
  description?: string;
  created_by: number;
  created_at: string; // ISO datetime
}

export interface TestCreate {
  title: string;
  description?: string;
}

export type TestOut = TestBase;

export interface QuestionBase {
  id: number;
  test_id: number;
  text: string;
  options: string[];
  correct_option: number;
}

export interface QuestionCreate {
  test_id: number;
  text: string;
  options: string[];
  correct_option: number;
}

export type QuestionOut = QuestionBase;

export interface TestResultBase {
  id: number;
  test_id: number;
  user_id: number;
  score: number;
  submitted_at: string; // ISO datetime
}

export interface TestResultCreate {
  test_id: number;
  answers: number[]; // index of selected option per question
}

export type TestResultOut = TestResultBase;

export interface Token {
  access_token: string;
  token_type: string;
}
```

---

## 3. API ENDPOINTS

### Auth

- **POST /api/auth/register**
  - Request: `UserCreate`
  - Response: `UserOut`

- **POST /api/auth/login**
  - Request: `UserLogin`
  - Response: `Token`

- **GET /api/auth/me**
  - Auth: Bearer token
  - Response: `UserOut`

---

### Users

- **GET /api/users**
  - Auth: Bearer token (admin only)
  - Response: `UserOut[]`

- **GET /api/users/{user_id}**
  - Auth: Bearer token
  - Response: `UserOut`

---

### Tests

- **GET /api/tests**
  - Auth: Bearer token
  - Response: `TestOut[]`

- **POST /api/tests**
  - Auth: Bearer token
  - Request: `TestCreate`
  - Response: `TestOut`

- **GET /api/tests/{test_id}**
  - Auth: Bearer token
  - Response: `TestOut`

- **DELETE /api/tests/{test_id}**
  - Auth: Bearer token (owner or admin)
  - Response: `{ "detail": "Test deleted" }`

---

### Questions

- **GET /api/tests/{test_id}/questions**
  - Auth: Bearer token
  - Response: `QuestionOut[]`

- **POST /api/tests/{test_id}/questions**
  - Auth: Bearer token (test owner)
  - Request: `QuestionCreate`
  - Response: `QuestionOut`

- **GET /api/questions/{question_id}**
  - Auth: Bearer token
  - Response: `QuestionOut`

- **DELETE /api/questions/{question_id}**
  - Auth: Bearer token (test owner or admin)
  - Response: `{ "detail": "Question deleted" }`

---

### Test Results

- **POST /api/tests/{test_id}/submit**
  - Auth: Bearer token
  - Request: `TestResultCreate`
  - Response: `TestResultOut`

- **GET /api/tests/{test_id}/results**
  - Auth: Bearer token (test owner or admin)
  - Response: `TestResultOut[]`

- **GET /api/results/{result_id}**
  - Auth: Bearer token (owner or admin)
  - Response: `TestResultOut`

---

## 4. FILE STRUCTURE

```
.
├── backend/                         # Backend source code (FastAPI)
│   ├── app/
│   │   ├── __init__.py              # App package init
│   │   ├── main.py                  # FastAPI entrypoint
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py              # Auth endpoints
│   │   │   ├── users.py             # User endpoints
│   │   │   ├── tests.py             # Test endpoints
│   │   │   ├── questions.py         # Question endpoints
│   │   │   └── results.py           # Test result endpoints
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py            # Settings, env loading
│   │   │   └── security.py          # JWT, password hashing
│   │   ├── crud/
│   │   │   ├── __init__.py
│   │   │   ├── users.py
│   │   │   ├── tests.py
│   │   │   ├── questions.py
│   │   │   └── results.py
│   │   ├── db/
│   │   │   ├── __init__.py
│   │   │   ├── base.py              # SQLAlchemy base
│   │   │   ├── models.py            # ORM models
│   │   │   └── session.py           # DB session
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── users.py
│   │   │   ├── tests.py
│   │   │   ├── questions.py
│   │   │   └── results.py
│   │   └── dependencies.py          # FastAPI dependencies
│   ├── Dockerfile                   # Backend Docker build
│   └── start.sh                     # Backend startup script
├── frontend/                        # Frontend source code (React)
│   ├── src/
│   │   ├── main.tsx                 # React entry point
│   │   ├── App.tsx                  # Root component
│   │   ├── api/
│   │   │   ├── client.ts            # Axios instance
│   │   │   ├── auth.ts              # Auth API functions
│   │   │   ├── users.ts             # User API functions
│   │   │   ├── tests.ts             # Test API functions
│   │   │   ├── questions.ts         # Question API functions
│   │   │   └── results.ts           # Result API functions
│   │   ├── hooks/
│   │   │   ├── useAuth.ts           # Auth state hook
│   │   │   ├── useTests.ts          # Tests state hook
│   │   │   ├── useQuestions.ts      # Questions state hook
│   │   │   └── useResults.ts        # Results state hook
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
│   ├── Dockerfile                   # Frontend Docker build
│   └── start.sh                     # Frontend startup script
├── docker-compose.yml               # Multi-service orchestration
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore file
├── README.md                        # Project documentation
```

---

## 5. ENVIRONMENT VARIABLES

| Name                | Type   | Description                                         | Example Value                |
|---------------------|--------|-----------------------------------------------------|------------------------------|
| POSTGRES_HOST       | string | PostgreSQL hostname                                 | db                           |
| POSTGRES_PORT       | int    | PostgreSQL port                                     | 5432                         |
| POSTGRES_DB         | string | PostgreSQL database name                            | censonsud_tests              |
| POSTGRES_USER       | string | PostgreSQL username                                 | censonsud_user               |
| POSTGRES_PASSWORD   | string | PostgreSQL password                                 | censonsud_pass               |
| SECRET_KEY          | string | JWT secret key                                      | supersecretkey               |
| ACCESS_TOKEN_EXPIRE | int    | JWT access token expiration (minutes)               | 60                           |
| BACKEND_CORS_ORIGINS| string | Comma-separated list of allowed CORS origins        | http://localhost:5173        |
| FRONTEND_URL        | string | Public URL for frontend (for CORS, redirects)       | http://localhost:5173        |
| API_URL             | string | Backend API base URL (frontend config)              | http://localhost:8000/api    |
| NODE_ENV            | string | Frontend build environment                          | development                  |

---

## 6. IMPORT CONTRACTS

### Backend

- `from app.schemas.users import UserCreate, UserLogin, UserOut, UserBase`
- `from app.schemas.tests import TestCreate, TestOut, TestBase`
- `from app.schemas.questions import QuestionCreate, QuestionOut, QuestionBase`
- `from app.schemas.results import TestResultCreate, TestResultOut, TestResultBase`
- `from app.schemas.auth import Token`
- `from app.core.config import settings`
- `from app.core.security import create_access_token, verify_password, get_password_hash`
- `from app.db.session import get_db`
- `from app.crud.users import get_user_by_email, create_user, authenticate_user`
- `from app.crud.tests import create_test, get_tests, get_test_by_id, delete_test`
- `from app.crud.questions import create_question, get_questions_by_test, get_question_by_id, delete_question`
- `from app.crud.results import submit_test_result, get_results_by_test, get_result_by_id`

### Frontend

- `import { UserBase, UserCreate, UserLogin, UserOut } from '../types/user'`
- `import { TestBase, TestCreate, TestOut } from '../types/test'`
- `import { QuestionBase, QuestionCreate, QuestionOut } from '../types/question'`
- `import { TestResultBase, TestResultCreate, TestResultOut } from '../types/result'`
- `import { Token } from '../types/user'`
- `import { useAuth } from '../hooks/useAuth'`
- `import { useTests } from '../hooks/useTests'`
- `import { useQuestions } from '../hooks/useQuestions'`
- `import { useResults } from '../hooks/useResults'`
- `import { login, register, getMe } from '../api/auth'`
- `import { getTests, createTest, getTest, deleteTest } from '../api/tests'`
- `import { getQuestions, createQuestion, getQuestion, deleteQuestion } from '../api/questions'`
- `import { submitTestResult, getTestResults, getResult } from '../api/results'`

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Hooks

- **useAuth() →**
  - `{ user, token, loading, error, login, register, logout, getMe }`
    - `user: UserOut | null`
    - `token: string | null`
    - `loading: boolean`
    - `error: string | null`
    - `login: (data: UserLogin) => Promise<void>`
    - `register: (data: UserCreate) => Promise<void>`
    - `logout: () => void`
    - `getMe: () => Promise<void>`

- **useTests() →**
  - `{ tests, loading, error, getTests, createTest, getTest, deleteTest }`
    - `tests: TestOut[]`
    - `loading: boolean`
    - `error: string | null`
    - `getTests: () => Promise<void>`
    - `createTest: (data: TestCreate) => Promise<void>`
    - `getTest: (id: number) => Promise<TestOut | undefined>`
    - `deleteTest: (id: number) => Promise<void>`

- **useQuestions() →**
  - `{ questions, loading, error, getQuestions, createQuestion, getQuestion, deleteQuestion }`
    - `questions: QuestionOut[]`
    - `loading: boolean`
    - `error: string | null`
    - `getQuestions: (testId: number) => Promise<void>`
    - `createQuestion: (data: QuestionCreate) => Promise<void>`
    - `getQuestion: (id: number) => Promise<QuestionOut | undefined>`
    - `deleteQuestion: (id: number) => Promise<void>`

- **useResults() →**
  - `{ results, loading, error, submitTestResult, getTestResults, getResult }`
    - `results: TestResultOut[]`
    - `loading: boolean`
    - `error: string | null`
    - `submitTestResult: (testId: number, data: TestResultCreate) => Promise<void>`
    - `getTestResults: (testId: number) => Promise<void>`
    - `getResult: (id: number) => Promise<TestResultOut | undefined>`

---

### Reusable Component Props

- **LoginForm** props: `{ onSubmit: (data: UserLogin) => void, loading: boolean, error: string | null }`
- **RegisterForm** props: `{ onSubmit: (data: UserCreate) => void, loading: boolean, error: string | null }`
- **TestList** props: `{ tests: TestOut[], onDelete: (id: number) => void, loading: boolean }`
- **TestForm** props: `{ onSubmit: (data: TestCreate) => void, loading: boolean }`
- **TestDetail** props: `{ test: TestOut, questions: QuestionOut[], onDelete: (id: number) => void }`
- **QuestionList** props: `{ questions: QuestionOut[], onDelete: (id: number) => void, loading: boolean }`
- **QuestionForm** props: `{ onSubmit: (data: QuestionCreate) => void, loading: boolean }`
- **ResultList** props: `{ results: TestResultOut[], loading: boolean }`
- **ResultDetail** props: `{ result: TestResultOut }`
- **Navbar** props: `{ user: UserOut | null, onLogout: () => void }`
- **ProtectedRoute** props: `{ children: React.ReactNode }`

---

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Project language:** TypeScript (frontend), Python (backend)
- **Entry point:** `/src/main.tsx` (as referenced in `index.html`)
- **All frontend files use `.tsx` or `.ts` extensions exclusively.**
- **No `.jsx` or `.js` files are permitted in the frontend.**
- **Backend Python files use `.py` exclusively.**