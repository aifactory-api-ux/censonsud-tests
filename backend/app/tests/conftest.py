import os
from unittest.mock import patch, MagicMock

os.environ['POSTGRES_HOST'] = 'localhost'
os.environ['POSTGRES_DB'] = 'test_db'
os.environ['POSTGRES_USER'] = 'test_user'
os.environ['POSTGRES_PASSWORD'] = 'test_pass'
os.environ['DATABASE_URL'] = 'sqlite:///./test.db'

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

engine = create_engine('sqlite://', connect_args={'check_same_thread': False}, poolclass=StaticPool)
TestingSession = sessionmaker(bind=engine)

import pytest
from fastapi.testclient import TestClient

_original_create_engine = None

def _mock_create_engine(*args, **kwargs):
    return engine

def _mock_sessionmaker(*args, **kwargs):
    return TestingSession

with patch('sqlalchemy.create_engine', side_effect=_mock_create_engine):
    with patch('sqlalchemy.orm.sessionmaker', side_effect=_mock_sessionmaker):
        from app.main import app
        from app.db.session import get_db
        from app.db.base import Base
        from app.db.models import User, UserRole

@pytest.fixture(autouse=True)
def setup_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

@pytest.fixture
def client():
    def override_db():
        db = TestingSession()
        try:
            yield db
        finally:
            db.close()
    app.dependency_overrides[get_db] = override_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()

@pytest.fixture
def test_user(client):
    response = client.post("/api/auth/register", json={
        "email": "test@example.com",
        "full_name": "Test User",
        "password": "testpass123"
    })
    return response.json()

@pytest.fixture
def auth_token(client, test_user):
    response = client.post("/api/auth/login", json={
        "email": "test@example.com",
        "password": "testpass123"
    })
    return response.json()["access_token"]

@pytest.fixture
def auth_headers(auth_token):
    return {"Authorization": f"Bearer {auth_token}"}
