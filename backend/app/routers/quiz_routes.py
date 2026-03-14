from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, QuizResponse
from app.schemas import QuizSubmit, QuizResponse as QuizResponseSchema
from app.auth import get_optional_user

router = APIRouter(prefix="/api/quiz", tags=["quiz"])


@router.post("/submit", response_model=QuizResponseSchema)
async def submit_quiz(
    quiz: QuizSubmit,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_optional_user)
):
    required_fields = [
        "work_environment", "work_style", "physical_activity", "problem_solving",
        "technical_skills", "tools_equipment", "education_preference", "work_hours",
        "salary_expectation", "job_stability", "career_growth", "work_stress"
    ]
    for field in required_fields:
        if field not in quiz.answers:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Missing required field: {field}"
            )
    
    user_id = current_user.id if current_user else None
    
    quiz_response = QuizResponse(
        user_id=user_id,
        answers=quiz.answers
    )
    db.add(quiz_response)
    db.commit()
    db.refresh(quiz_response)
    return quiz_response
