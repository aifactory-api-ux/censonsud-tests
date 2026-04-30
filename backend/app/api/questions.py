from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.schemas.questions import QuestionCreate, QuestionOut
from app.crud.questions import get_questions_by_test, get_question_by_id, create_question, delete_question
from app.crud.tests import get_test_by_id
from app.db.session import get_db
from app.dependencies import get_current_user, get_test_owner_or_admin
from app.db.models import User

router = APIRouter(prefix="/api", tags=["questions"])


@router.get("/tests/{test_id}/questions", response_model=List[QuestionOut])
def list_questions(test_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_questions_by_test(db, test_id)


@router.post("/tests/{test_id}/questions", response_model=QuestionOut, status_code=status.HTTP_201_CREATED)
def add_question(
    test_id: int,
    question_data: QuestionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    test = get_test_by_id(db, test_id)
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    if not get_test_owner_or_admin(test, current_user):
        raise HTTPException(status_code=403, detail="Not authorized to add questions to this test")
    question = create_question(db, question_data.test_id, question_data.text, question_data.options, question_data.correct_option)
    return question


@router.get("/questions/{question_id}", response_model=QuestionOut)
def get_question(question_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    question = get_question_by_id(db, question_id)
    if not question:
        raise HTTPException(status_code=404, detail="Question not found")
    return question


@router.delete("/questions/{question_id}")
def remove_question(question_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    question = get_question_by_id(db, question_id)
    if not question:
        raise HTTPException(status_code=404, detail="Question not found")
    test = get_test_by_id(db, question.test_id)
    if not get_test_owner_or_admin(test, current_user):
        raise HTTPException(status_code=403, detail="Not authorized to delete this question")
    delete_question(db, question_id)
    return {"detail": "Question deleted"}
