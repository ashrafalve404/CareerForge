from app.routers.auth_routes import router as auth_router
from app.routers.quiz_routes import router as quiz_router
from app.routers.career_routes import router as career_router
from app.routers.dashboard_routes import router as dashboard_router
from app.routers.admin_routes import router as admin_router

__all__ = ["auth_router", "quiz_router", "career_router", "dashboard_router", "admin_router"]
