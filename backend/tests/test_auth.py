import pytest
from fastapi.testclient import TestClient
from unittest.mock import Mock, patch
import sys
import os

# Add the backend directory to the Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from main import app

client = TestClient(app)

class TestAuthentication:
    
    def test_health_endpoint(self):
        """Test that the health endpoint works"""
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "healthy"}
    
    @patch('app.core.supabase.supabase')
    def test_register_success(self, mock_supabase):
        """Test successful user registration"""
        # Mock Supabase response
        mock_auth_response = Mock()
        mock_auth_response.user = Mock()
        mock_auth_response.user.id = "test-user-id"
        mock_auth_response.user.email = "test@example.com"
        mock_auth_response.session = Mock()
        mock_auth_response.session.access_token = "test-token"
        
        mock_supabase.auth.sign_up.return_value = mock_auth_response
        
        response = client.post("/auth/register", json={
            "email": "test@example.com",
            "password": "testpassword123",
            "full_name": "Test User"
        })
        
        assert response.status_code == 200
        data = response.json()
        assert data["access_token"] == "test-token"
        assert data["token_type"] == "bearer"
        assert data["user"]["email"] == "test@example.com"
    
    @patch('app.core.supabase.supabase')
    def test_login_success(self, mock_supabase):
        """Test successful user login"""
        # Mock Supabase response
        mock_auth_response = Mock()
        mock_auth_response.user = Mock()
        mock_auth_response.user.id = "test-user-id"
        mock_auth_response.user.email = "test@example.com"
        mock_auth_response.user.user_metadata = {"full_name": "Test User"}
        mock_auth_response.session = Mock()
        mock_auth_response.session.access_token = "test-token"
        
        mock_supabase.auth.sign_in_with_password.return_value = mock_auth_response
        
        response = client.post("/auth/login", json={
            "email": "test@example.com",
            "password": "testpassword123"
        })
        
        assert response.status_code == 200
        data = response.json()
        assert data["access_token"] == "test-token"
        assert data["user"]["email"] == "test@example.com"
    
    def test_register_invalid_email(self):
        """Test registration with invalid email"""
        response = client.post("/auth/register", json={
            "email": "invalid-email",
            "password": "testpassword123",
            "full_name": "Test User"
        })
        
        assert response.status_code == 422  # Validation error
    
    def test_protected_endpoint_without_token(self):
        """Test accessing protected endpoint without token"""
        response = client.get("/auth/me")
        assert response.status_code == 403  # Forbidden without token