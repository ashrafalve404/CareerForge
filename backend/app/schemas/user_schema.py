from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional


class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    bio: Optional[str] = None
    skills: Optional[str] = None
    education: Optional[str] = None
    linkedin: Optional[str] = None
    website: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    email: str
    is_admin: bool = False
    created_at: datetime
    full_name: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    bio: Optional[str] = None
    skills: Optional[str] = None
    education: Optional[str] = None
    linkedin: Optional[str] = None
    website: Optional[str] = None

    class Config:
        from_attributes = True
