from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db.base import Base
from app.db.models import User, Test, Question, TestResult
from app.db.session import engine
from app.api import auth, users, tests, questions, results

Base.metadata.create_all(bind=engine)

app = FastAPI(title="CensonSud Tests API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS_LIST,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(tests.router)
app.include_router(questions.router)
app.include_router(results.router)


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/")
def root():
    return {"message": "CensonSud Tests API"}
