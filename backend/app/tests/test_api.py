import os
os.environ['POSTGRES_HOST'] = 'localhost'
os.environ['POSTGRES_DB'] = 'test_db'
os.environ['POSTGRES_USER'] = 'test_user'
os.environ['POSTGRES_PASSWORD'] = 'test_pass'
os.environ['DATABASE_URL'] = 'sqlite:///./test.db'

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app.main import app
from app.db.base import Base
from app.db.session import get_db
from app.db.models import User, UserRole

engine = create_engine('sqlite://', connect_args={'check_same_thread': False}, poolclass=StaticPool)
TestingSession = sessionmaker(bind=engine)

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


class TestHealthEndpoints:
    def test_health_check(self, client):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "healthy"}

    def test_root(self, client):
        response = client.get("/")
        assert response.status_code == 200
        assert response.json() == {"message": "CensonSud Tests API"}


class TestAuthEndpoints:
    def test_register_success(self, client):
        response = client.post("/api/auth/register", json={
            "email": "newuser@example.com",
            "full_name": "New User",
            "password": "password123"
        })
        assert response.status_code == 201
        assert response.json()["email"] == "newuser@example.com"
        assert "id" in response.json()

    def test_register_duplicate_email(self, client, test_user):
        response = client.post("/api/auth/register", json={
            "email": "test@example.com",
            "full_name": "Another User",
            "password": "password123"
        })
        assert response.status_code == 400
        assert response.json()["detail"] == "Email already registered"

    def test_register_invalid_email(self, client):
        response = client.post("/api/auth/register", json={
            "email": "notanemail",
            "full_name": "Test User",
            "password": "password123"
        })
        assert response.status_code == 422

    def test_login_success(self, client, test_user):
        response = client.post("/api/auth/login", json={
            "email": "test@example.com",
            "password": "testpass123"
        })
        assert response.status_code == 200
        assert "access_token" in response.json()
        assert response.json()["token_type"] == "bearer"

    def test_login_wrong_password(self, client, test_user):
        response = client.post("/api/auth/login", json={
            "email": "test@example.com",
            "password": "wrongpassword"
        })
        assert response.status_code == 401
        assert response.json()["detail"] == "Incorrect email or password"

    def test_login_nonexistent_user(self, client):
        response = client.post("/api/auth/login", json={
            "email": "nonexistent@example.com",
            "password": "password123"
        })
        assert response.status_code == 401

    def test_get_me_authenticated(self, client, auth_headers, test_user):
        response = client.get("/api/auth/me", headers=auth_headers)
        assert response.status_code == 200
        assert response.json()["email"] == "test@example.com"

    def test_get_me_unauthenticated(self, client):
        response = client.get("/api/auth/me")
        assert response.status_code == 403


class TestTestsEndpoints:
    def test_create_test(self, client, auth_headers):
        response = client.post("/api/tests", headers=auth_headers, json={
            "title": "Math Test",
            "description": "A test about math"
        })
        assert response.status_code == 201
        assert response.json()["title"] == "Math Test"

    def test_list_tests(self, client, auth_headers):
        client.post("/api/tests", headers=auth_headers, json={
            "title": "Test 1",
            "description": "Description"
        })
        response = client.get("/api/tests", headers=auth_headers)
        assert response.status_code == 200
        assert len(response.json()) >= 1

    def test_get_test(self, client, auth_headers):
        create_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "My Test",
            "description": "Desc"
        })
        test_id = create_resp.json()["id"]
        response = client.get(f"/api/tests/{test_id}", headers=auth_headers)
        assert response.status_code == 200
        assert response.json()["title"] == "My Test"

    def test_get_test_not_found(self, client, auth_headers):
        response = client.get("/api/tests/9999", headers=auth_headers)
        assert response.status_code == 404

    def test_delete_test(self, client, auth_headers):
        create_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "To Delete",
            "description": "Will be deleted"
        })
        test_id = create_resp.json()["id"]
        response = client.delete(f"/api/tests/{test_id}", headers=auth_headers)
        assert response.status_code == 200

    def test_delete_test_not_found(self, client, auth_headers):
        response = client.delete("/api/tests/9999", headers=auth_headers)
        assert response.status_code == 404

    def test_list_tests_unauthenticated(self, client):
        response = client.get("/api/tests")
        assert response.status_code == 403


class TestQuestionsEndpoints:
    def test_add_question(self, client, auth_headers):
        test_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "Quiz",
            "description": "A quiz"
        })
        test_id = test_resp.json()["id"]
        response = client.post(f"/api/tests/{test_id}/questions", headers=auth_headers, json={
            "test_id": test_id,
            "text": "What is 2+2?",
            "options": ["3", "4", "5", "6"],
            "correct_option": 1
        })
        assert response.status_code == 201
        assert response.json()["text"] == "What is 2+2?"

    def test_list_questions(self, client, auth_headers):
        test_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "Quiz",
            "description": "A quiz"
        })
        test_id = test_resp.json()["id"]
        client.post(f"/api/tests/{test_id}/questions", headers=auth_headers, json={
            "test_id": test_id,
            "text": "What is 2+2?",
            "options": ["3", "4", "5", "6"],
            "correct_option": 1
        })
        response = client.get(f"/api/tests/{test_id}/questions", headers=auth_headers)
        assert response.status_code == 200
        assert len(response.json()) >= 1

    def test_get_question(self, client, auth_headers):
        test_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "Quiz",
            "description": "A quiz"
        })
        test_id = test_resp.json()["id"]
        q_resp = client.post(f"/api/tests/{test_id}/questions", headers=auth_headers, json={
            "test_id": test_id,
            "text": "Capital of France?",
            "options": ["London", "Paris", "Berlin", "Madrid"],
            "correct_option": 1
        })
        question_id = q_resp.json()["id"]
        response = client.get(f"/api/questions/{question_id}", headers=auth_headers)
        assert response.status_code == 200

    def test_delete_question(self, client, auth_headers):
        test_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "Quiz",
            "description": "A quiz"
        })
        test_id = test_resp.json()["id"]
        q_resp = client.post(f"/api/tests/{test_id}/questions", headers=auth_headers, json={
            "test_id": test_id,
            "text": "To be deleted",
            "options": ["A", "B", "C", "D"],
            "correct_option": 0
        })
        question_id = q_resp.json()["id"]
        response = client.delete(f"/api/questions/{question_id}", headers=auth_headers)
        assert response.status_code == 200

    def test_add_question_test_not_found(self, client, auth_headers):
        response = client.post("/api/tests/9999/questions", headers=auth_headers, json={
            "test_id": 9999,
            "text": "Question",
            "options": ["A", "B"],
            "correct_option": 0
        })
        assert response.status_code == 404


class TestResultsEndpoints:
    def test_submit_result(self, client, auth_headers):
        test_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "Exam",
            "description": "An exam"
        })
        test_id = test_resp.json()["id"]
        client.post(f"/api/tests/{test_id}/questions", headers=auth_headers, json={
            "test_id": test_id,
            "text": "Q1",
            "options": ["A", "B"],
            "correct_option": 0
        })
        response = client.post(f"/api/tests/{test_id}/submit", headers=auth_headers, json={
            "test_id": test_id,
            "answers": [0]
        })
        assert response.status_code == 201
        assert "score" in response.json()

    def test_list_test_results(self, client, auth_headers):
        test_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "Exam",
            "description": "An exam"
        })
        test_id = test_resp.json()["id"]
        client.post(f"/api/tests/{test_id}/submit", headers=auth_headers, json={
            "test_id": test_id,
            "answers": [0]
        })
        response = client.get(f"/api/tests/{test_id}/results", headers=auth_headers)
        assert response.status_code == 200

    def test_get_result(self, client, auth_headers):
        test_resp = client.post("/api/tests", headers=auth_headers, json={
            "title": "Exam",
            "description": "An exam"
        })
        test_id = test_resp.json()["id"]
        sub_resp = client.post(f"/api/tests/{test_id}/submit", headers=auth_headers, json={
            "test_id": test_id,
            "answers": [0]
        })
        result_id = sub_resp.json()["id"]
        response = client.get(f"/api/results/{result_id}", headers=auth_headers)
        assert response.status_code == 200

    def test_submit_result_test_not_found(self, client, auth_headers):
        response = client.post("/api/tests/9999/submit", headers=auth_headers, json={
            "test_id": 9999,
            "answers": []
        })
        assert response.status_code == 404


class TestUsersEndpoints:
    def test_get_user(self, client, auth_headers, test_user):
        response = client.get(f"/api/users/{test_user['id']}", headers=auth_headers)
        assert response.status_code == 200
        assert response.json()["email"] == "test@example.com"

    def test_get_user_not_found(self, client, auth_headers):
        response = client.get("/api/users/9999", headers=auth_headers)
        assert response.status_code == 404
