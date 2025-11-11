from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class ProfileBase(BaseModel):
    username: Optional[str] = None
    full_name: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None
    experience_level: Optional[str] = None  # beginner, intermediate, advanced
    availability_status: Optional[str] = None  # available, busy, not_looking
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None

class ProfileCreate(ProfileBase):
    username: str
    full_name: str

class ProfileUpdate(ProfileBase):
    pass

class ProfileResponse(ProfileBase):
    id: str
    username: str
    full_name: str
    avatar_url: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class ProfilePublic(BaseModel):
    id: str
    username: str
    full_name: str
    bio: Optional[str] = None
    location: Optional[str] = None
    experience_level: Optional[str] = None
    availability_status: Optional[str] = None
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    avatar_url: Optional[str] = None
    
    class Config:
        from_attributes = True