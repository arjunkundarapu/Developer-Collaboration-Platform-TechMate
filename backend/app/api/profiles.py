from fastapi import APIRouter, HTTPException, status, Depends, UploadFile, File
from typing import Dict, Any, Optional, List
from ..core.auth import get_current_user
from ..schemas.profile import ProfileCreate, ProfileUpdate, ProfileResponse, ProfilePublic
from ..services.profile import ProfileService

router = APIRouter(prefix="/profiles", tags=["profiles"])

@router.get("/me", response_model=ProfileResponse)
async def get_my_profile(current_user: Dict[str, Any] = Depends(get_current_user)):
    """Get current user's profile"""
    profile = ProfileService.get_profile(current_user["id"])
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )
    
    return profile

@router.post("/", response_model=ProfileResponse)
async def create_profile(
    profile_data: ProfileCreate,
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Create user profile"""
    # Check if profile already exists
    existing_profile = ProfileService.get_profile(current_user["id"])
    if existing_profile:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Profile already exists"
        )
    
    # Create profile
    profile = ProfileService.create_profile(
        current_user["id"],
        profile_data.dict()
    )
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to create profile"
        )
    
    return profile

@router.put("/", response_model=ProfileResponse)
async def update_profile(
    profile_data: ProfileUpdate,
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Update user profile"""
    profile = ProfileService.update_profile(
        current_user["id"],
        profile_data.dict(exclude_unset=True)
    )
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to update profile"
        )
    
    return profile

@router.get("/{user_id}", response_model=ProfilePublic)
async def get_profile(user_id: str):
    """Get public profile by user ID"""
    profile = ProfileService.get_profile(user_id)
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )
    
    return profile

@router.get("/", response_model=List[ProfilePublic])
async def search_profiles(
    experience_level: Optional[str] = None,
    location: Optional[str] = None,
    availability_status: Optional[str] = None,
    limit: int = 20,
    offset: int = 0
):
    """Search profiles with filters"""
    profiles = ProfileService.search_profiles(
        experience_level=experience_level,
        location=location,
        availability_status=availability_status,
        limit=limit,
        offset=offset
    )
    
    return profiles

@router.post("/avatar")
async def upload_avatar(
    file: UploadFile = File(...),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Upload user avatar"""
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File must be an image"
        )
    
    # Read file data
    file_data = await file.read()
    
    # Upload to storage
    avatar_url = ProfileService.upload_avatar(
        current_user["id"],
        file_data,
        file.filename
    )
    
    if not avatar_url:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to upload avatar"
        )
    
    # Update profile with avatar URL
    ProfileService.update_profile(
        current_user["id"],
        {"avatar_url": avatar_url}
    )
    
    return {"avatar_url": avatar_url}