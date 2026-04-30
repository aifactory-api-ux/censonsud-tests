from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.schemas.tests import TestCreate, TestOut
from app.crud.tests import get_tests, get_test_by_id, create_test, delete_test
from app.db.session import get_db
from app.dependencies import get_current_user
from app.db.models import User

router = APIRouter(prefix="/api/tests", tags=["tests"])


@router.get("", response_model=List[TestOut])
def list_tests(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_tests(db)


@router.post("", response_model=TestOut, status_code=status.HTTP_201_CREATED)
def create_new_test(
    test_data: TestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    test = create_test(db, test_data.title, test_data.description, current_user.id)
    return test


@router.get("/{test_id}", response_model=TestOut)
def get_test(test_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    test = get_test_by_id(db, test_id)
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    return test


@router.delete("/{test_id}")
def remove_test(test_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    test = get_test_by_id(db, test_id)
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    if test.created_by != current_user.id and current_user.role.value != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to delete this test")
    delete_test(db, test_id)
    return {"detail": "Test deleted"}
