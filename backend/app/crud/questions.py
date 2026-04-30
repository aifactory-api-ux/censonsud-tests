from sqlalchemy.orm import Session
from app.db.models import Question
import json


def get_questions_by_test(db: Session, test_id: int) -> list[Question]:
    return db.query(Question).filter(Question.test_id == test_id).all()


def get_question_by_id(db: Session, question_id: int) -> Question | None:
    return db.query(Question).filter(Question.id == question_id).first()


def create_question(db: Session, test_id: int, text: str, options: list[str], correct_option: int) -> Question:
    question = Question(
        test_id=test_id,
        text=text,
        options=json.dumps(options),
        correct_option=correct_option
    )
    db.add(question)
    db.commit()
    db.refresh(question)
    return question


def delete_question(db: Session, question_id: int) -> bool:
    question = get_question_by_id(db, question_id)
    if question:
        db.delete(question)
        db.commit()
        return True
    return False
