from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime


class TestBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: Optional[str]
    created_by: int
    created_at: datetime


class TestCreate(BaseModel):
    title: str
    description: Optional[str]


class TestOut(TestBase):
    pass
