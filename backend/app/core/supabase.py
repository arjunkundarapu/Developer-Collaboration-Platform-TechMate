from supabase import create_client, Client
from .config import settings
from typing import Optional

# Global client instance (initialized lazily)
_supabase_client: Optional[Client] = None

def get_supabase_client() -> Client:
    """Get Supabase client instance (lazy initialization)"""
    global _supabase_client
    
    if _supabase_client is None:
        if not settings.SUPABASE_URL or not settings.SUPABASE_SERVICE_ROLE_KEY:
            raise ValueError(
                "Supabase configuration missing. Please check your environment variables:\n"
                f"SUPABASE_URL: {'✓' if settings.SUPABASE_URL else '✗'}\n"
                f"SUPABASE_SERVICE_ROLE_KEY: {'✓' if settings.SUPABASE_SERVICE_ROLE_KEY else '✗'}"
            )
        
        _supabase_client = create_client(
            settings.SUPABASE_URL,
            settings.SUPABASE_SERVICE_ROLE_KEY
        )
    
    return _supabase_client