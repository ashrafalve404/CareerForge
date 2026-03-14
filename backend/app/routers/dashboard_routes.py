from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, QuizResponse, CareerMatch
from app.schemas import DashboardResponse
from app.auth import get_current_user

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("", response_model=DashboardResponse)
async def get_dashboard(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    quiz_responses = db.query(QuizResponse).filter(
        QuizResponse.user_id == current_user.id
    ).all()
    
    career_matches = db.query(CareerMatch).filter(
        CareerMatch.user_id == current_user.id
    ).all()
    
    return DashboardResponse(
        quiz_responses=[qr.answers for qr in quiz_responses],
        career_matches=[cm.results for cm in career_matches]
    )
