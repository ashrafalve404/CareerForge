from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth_router, quiz_router, career_router, dashboard_router, admin_router
from app.database import engine, Base

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Career AI Backend",
    description="AI Career Navigation Platform API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(quiz_router)
app.include_router(career_router)
app.include_router(dashboard_router)
app.include_router(admin_router)


@app.get("/")
async def root():
    return {"message": "Career AI Backend API", "status": "running"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
