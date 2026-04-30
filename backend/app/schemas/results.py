from pydantic import BaseModel, ConfigDict
from datetime import datetime


class TestResultBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    test_id: int
    user_id: int
    score: float
    submitted_at: datetime


class TestResultCreate(BaseModel):
    test_id: int
    answers: list[int]


class TestResultOut(TestResultBase):
    pass
