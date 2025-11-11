from typing import Dict, Any, Optional, List
from ..core.supabase import get_supabase_client

class ProfileService:
    
    @staticmethod
    def get_profile(user_id: str) -> Optional[Dict[str, Any]]:
        """Get user profile by user ID"""
        try:
            supabase = get_supabase_client()
            response = supabase.table("profiles").select("*").eq("id", user_id).execute()
            
            if response.data:
                return response.data[0]
            return None
            
        except Exception as e:
            print(f"Error getting profile: {e}")
            return None
    
    @staticmethod
    def create_profile(user_id: str, profile_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new user profile"""
        try:
            supabase = get_supabase_client()
            
            # Add user_id to profile data
            profile_data["id"] = user_id
            
            response = supabase.table("profiles").insert(profile_data).execute()
            
            if response.data:
                return response.data[0]
            return None
            
        except Exception as e:
            print(f"Error creating profile: {e}")
            return None
    
    @staticmethod
    def update_profile(user_id: str, profile_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update user profile"""
        try:
            supabase = get_supabase_client()
            
            # Remove None values
            clean_data = {k: v for k, v in profile_data.items() if v is not None}
            
            response = supabase.table("profiles").update(clean_data).eq("id", user_id).execute()
            
            if response.data:
                return response.data[0]
            return None
            
        except Exception as e:
            print(f"Error updating profile: {e}")
            return None
    
    @staticmethod
    def search_profiles(
        skills: Optional[List[str]] = None,
        experience_level: Optional[str] = None,
        location: Optional[str] = None,
        availability_status: Optional[str] = None,
        limit: int = 20,
        offset: int = 0
    ) -> List[Dict[str, Any]]:
        """Search profiles with filters"""
        try:
            supabase = get_supabase_client()
            
            query = supabase.table("profiles").select(
                "id,username,full_name,bio,location,experience_level,availability_status,avatar_url"
            )
            
            # Add filters
            if experience_level:
                query = query.eq("experience_level", experience_level)
            if location:
                query = query.ilike("location", f"%{location}%")
            if availability_status:
                query = query.eq("availability_status", availability_status)
            
            response = query.range(offset, offset + limit - 1).execute()
            
            return response.data or []
            
        except Exception as e:
            print(f"Error searching profiles: {e}")
            return []
    
    @staticmethod
    def upload_avatar(user_id: str, file_data: bytes, file_name: str) -> Optional[str]:
        """Upload avatar image to Supabase Storage"""
        try:
            supabase = get_supabase_client()
            
            # Upload to Supabase Storage
            file_path = f"{user_id}/{file_name}"
            response = supabase.storage.from_("avatars").upload(file_path, file_data)
            
            if response:
                # Get public URL
                public_url = supabase.storage.from_("avatars").get_public_url(file_path)
                return public_url
            return None
            
        except Exception as e:
            print(f"Error uploading avatar: {e}")
            return None