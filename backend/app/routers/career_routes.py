from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, QuizResponse, CareerMatch
from app.schemas import CareerMatchResponse, QuizSubmit
from app.services import generate_career_match, get_career_recommendations
from app.auth import get_optional_user

router = APIRouter(prefix="/api/ai", tags=["ai"])


@router.post("/career-match", response_model=CareerMatchResponse)
async def create_career_match(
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
    
    career_response = await get_career_recommendations(quiz.answers)
    
    if user_id:
        career_match = CareerMatch(
            user_id=user_id,
            results=career_response.model_dump()
        )
        db.add(career_match)
        db.commit()
    
    return career_response


@router.post("/career-match-from-quiz/{quiz_id}", response_model=CareerMatchResponse)
async def create_career_match_from_quiz(
    quiz_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_optional_user)
):
    if not current_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    
    quiz_response = db.query(QuizResponse).filter(
        QuizResponse.id == quiz_id,
        QuizResponse.user_id == current_user.id
    ).first()
    
    if not quiz_response:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quiz response not found"
        )
    
    career_match = await generate_career_match(quiz_response.answers, current_user.id, db)
    return CareerMatchResponse(**career_match.results)
