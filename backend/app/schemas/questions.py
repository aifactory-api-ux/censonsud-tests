from pydantic import BaseModel, ConfigDict, field_validator
from typing import List
import json


class QuestionBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    test_id: int
    text: str
    options: List[str]
    correct_option: int

    @field_validator('options', mode='before')
    @classmethod
    def parse_options(cls, v):
        if isinstance(v, str):
            return json.loads(v)
        return v


class QuestionCreate(BaseModel):
    test_id: int
    text: str
    options: List[str]
    correct_option: int


class QuestionOut(QuestionBase):
    pass
