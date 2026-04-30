from sqlalchemy.orm import Session
from app.db.models import Test


def get_tests(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Test).offset(skip).limit(limit).all()


def get_test_by_id(db: Session, test_id: int) -> Test | None:
    return db.query(Test).filter(Test.id == test_id).first()


def create_test(db: Session, title: str, description: str | None, created_by: int) -> Test:
    test = Test(title=title, description=description, created_by=created_by)
    db.add(test)
    db.commit()
    db.refresh(test)
    return test


def delete_test(db: Session, test_id: int) -> bool:
    test = get_test_by_id(db, test_id)
    if test:
        db.delete(test)
        db.commit()
        return True
    return False
