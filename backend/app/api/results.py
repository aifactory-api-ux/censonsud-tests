from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.schemas.results import TestResultCreate, TestResultOut
from app.crud.results import submit_test_result, get_results_by_test, get_result_by_id
from app.crud.tests import get_test_by_id
from app.db.session import get_db
from app.dependencies import get_current_user, get_test_owner_or_admin
from app.db.models import User

router = APIRouter(prefix="/api", tags=["results"])


@router.post("/tests/{test_id}/submit", response_model=TestResultOut, status_code=status.HTTP_201_CREATED)
def submit_result(
    test_id: int,
    result_data: TestResultCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    test = get_test_by_id(db, test_id)
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    result = submit_test_result(db, test_id, current_user.id, result_data.answers)
    return result


@router.get("/tests/{test_id}/results", response_model=List[TestResultOut])
def list_test_results(test_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    test = get_test_by_id(db, test_id)
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    if not get_test_owner_or_admin(test, current_user):
        raise HTTPException(status_code=403, detail="Not authorized to view results for this test")
    return get_results_by_test(db, test_id)


@router.get("/results/{result_id}", response_model=TestResultOut)
def get_result(result_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    result = get_result_by_id(db, result_id)
    if not result:
        raise HTTPException(status_code=404, detail="Result not found")
    if result.user_id != current_user.id and current_user.role.value != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to view this result")
    return result
