from app.services.ai_service import get_career_recommendations
from app.schemas.career_schema import CareerMatchResponse
from app.models import CareerMatch
from sqlalchemy.orm import Session


async def generate_career_match(quiz_answers: dict, user_id: int, db: Session) -> CareerMatch:
    career_response = await get_career_recommendations(quiz_answers)
    
    career_match = CareerMatch(
        user_id=user_id,
        results=career_response.model_dump()
    )
    db.add(career_match)
    db.commit()
    db.refresh(career_match)
    
    return career_match
