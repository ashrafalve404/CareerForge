from pydantic import BaseModel
from datetime import datetime
from typing import Dict, Any


class QuizAnswers(BaseModel):
    work_style: str
    indoor_outdoor: str
    problem_solving: str
    physical_work: str
    education_preference: str
    salary_expectation: str


class QuizSubmit(BaseModel):
    answers: Dict[str, str]


class QuizResponse(BaseModel):
    id: int
    user_id: int
    answers: Dict[str, Any]
    created_at: datetime

    class Config:
        from_attributes = True
