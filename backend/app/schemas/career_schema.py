from pydantic import BaseModel
from datetime import datetime
from typing import List, Dict, Any, Optional


class Career(BaseModel):
    title: str
    salary_range: str
    reason: str
    certifications: List[str]
    action_plan: List[str]


class CareerMatchResponse(BaseModel):
    careers: List[Career]


class CareerMatchCreate(BaseModel):
    results: Dict[str, Any]


class CareerMatch(BaseModel):
    id: int
    user_id: int
    results: Dict[str, Any]
    created_at: datetime

    class Config:
        from_attributes = True


class DashboardResponse(BaseModel):
    quiz_responses: List[Dict[str, Any]]
    career_matches: List[Dict[str, Any]]


class AdminAnalytics(BaseModel):
    total_users: int
    quiz_completions: int
    popular_careers: List[Dict[str, Any]]
