from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from collections import Counter
from typing import List
from app.database import get_db
from app.models import User, QuizResponse, CareerMatch
from app.schemas import AdminAnalytics
from app.auth import get_current_admin_user
from app.auth.password_hash import hash_password

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/users", response_model=List[dict])
async def get_all_users(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    users = db.query(User).all()
    result = []
    for user in users:
        quiz_count = db.query(QuizResponse).filter(QuizResponse.user_id == user.id).count()
        result.append({
            "id": user.id,
            "email": user.email,
            "is_admin": user.is_admin,
            "created_at": user.created_at.isoformat() if user.created_at else None,
            "quiz_count": quiz_count
        })
    return result


@router.delete("/users/{user_id}")
async def delete_user(
    user_id: int,
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    if user_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot delete yourself")
    
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    db.query(QuizResponse).filter(QuizResponse.user_id == user_id).delete()
    db.query(CareerMatch).filter(CareerMatch.user_id == user_id).delete()
    db.delete(user)
    db.commit()
    
    return {"message": "User deleted successfully"}


@router.post("/users")
async def create_user(
    email: str,
    password: str,
    is_admin: bool = False,
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(User.email == email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = hash_password(password)
    new_user = User(email=email, password=hashed_password, is_admin=is_admin)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {
        "id": new_user.id,
        "email": new_user.email,
        "is_admin": new_user.is_admin,
        "message": "User created successfully"
    }


@router.delete("/quiz/{quiz_id}")
async def delete_quiz(
    quiz_id: int,
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    quiz = db.query(QuizResponse).filter(QuizResponse.id == quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    db.query(CareerMatch).filter(CareerMatch.user_id == quiz.user_id).delete()
    db.delete(quiz)
    db.commit()
    
    return {"message": "Quiz deleted successfully"}


@router.delete("/career-match/{match_id}")
async def delete_career_match(
    match_id: int,
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    match = db.query(CareerMatch).filter(CareerMatch.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Career match not found")
    
    db.delete(match)
    db.commit()
    
    return {"message": "Career match deleted successfully"}


@router.get("/quizzes")
async def get_all_quizzes(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    quizzes = db.query(QuizResponse).order_by(QuizResponse.created_at.desc()).all()
    result = []
    for quiz in quizzes:
        user = db.query(User).filter(User.id == quiz.user_id).first()
        result.append({
            "id": quiz.id,
            "user_id": quiz.user_id,
            "user_email": user.email if user else "Unknown",
            "answers": quiz.answers,
            "created_at": quiz.created_at.isoformat() if quiz.created_at else None
        })
    return result


@router.get("/career-matches")
async def get_all_career_matches(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    matches = db.query(CareerMatch).order_by(CareerMatch.created_at.desc()).all()
    result = []
    for match in matches:
        user = db.query(User).filter(User.id == match.user_id).first()
        result.append({
            "id": match.id,
            "user_id": match.user_id,
            "user_email": user.email if user else "Unknown",
            "results": match.results,
            "created_at": match.created_at.isoformat() if match.created_at else None
        })
    return result


@router.get("/analytics", response_model=AdminAnalytics)
async def get_analytics(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    total_users = db.query(User).count()
    quiz_completions = db.query(QuizResponse).count()
    
    career_matches = db.query(CareerMatch).all()
    career_counter = Counter()
    
    for match in career_matches:
        if "careers" in match.results:
            for career in match.results["careers"]:
                career_title = career.get("title", "Unknown")
                career_counter[career_title] += 1
    
    popular_careers = [
        {"career": career, "count": count}
        for career, count in career_counter.most_common(10)
    ]
    
    return AdminAnalytics(
        total_users=total_users,
        quiz_completions=quiz_completions,
        popular_careers=popular_careers
    )
