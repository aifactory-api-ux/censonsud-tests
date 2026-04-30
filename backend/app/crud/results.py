from sqlalchemy.orm import Session
from app.db.models import TestResult, Question


def submit_test_result(db: Session, test_id: int, user_id: int, answers: list[int]) -> TestResult:
    questions = db.query(Question).filter(Question.test_id == test_id).all()
    score = 0
    for i, question in enumerate(questions):
        if i < len(answers) and answers[i] == question.correct_option:
            score += 1
    total = len(questions) if questions else 1
    percentage = (score / total) * 100 if total > 0 else 0

    result = TestResult(
        test_id=test_id,
        user_id=user_id,
        score=percentage
    )
    db.add(result)
    db.commit()
    db.refresh(result)
    return result


def get_results_by_test(db: Session, test_id: int) -> list[TestResult]:
    return db.query(TestResult).filter(TestResult.test_id == test_id).all()


def get_result_by_id(db: Session, result_id: int) -> TestResult | None:
    return db.query(TestResult).filter(TestResult.id == result_id).first()
