const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000'

// Helper function to get auth headers
const getAuthHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
})

// Profile API functions
export const profileAPI = {
  // Get current user's profile
  getMyProfile: async (token) => {
    const response = await fetch(`${API_BASE_URL}/profiles/me`, {
      headers: getAuthHeaders(token)
    })
    if (!response.ok) {
      throw new Error('Failed to fetch profile')
    }
    return response.json()
  },

  // Create profile
  createProfile: async (token, profileData) => {
    const response = await fetch(`${API_BASE_URL}/profiles/`, {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify(profileData)
    })
    if (!response.ok) {
      throw new Error('Failed to create profile')
    }
    return response.json()
  },

  // Update profile
  updateProfile: async (token, profileData) => {
    const response = await fetch(`${API_BASE_URL}/profiles/`, {
      method: 'PUT',
      headers: getAuthHeaders(token),
      body: JSON.stringify(profileData)
    })
    if (!response.ok) {
      throw new Error('Failed to update profile')
    }
    return response.json()
  },

  // Get public profile
  getProfile: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/profiles/${userId}`)
    if (!response.ok) {
      throw new Error('Failed to fetch profile')
    }
    return response.json()
  },

  // Search profiles
  searchProfiles: async (filters = {}) => {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    
    const response = await fetch(`${API_BASE_URL}/profiles/?${params}`)
    if (!response.ok) {
      throw new Error('Failed to search profiles')
    }
    return response.json()
  },

  // Upload avatar
  uploadAvatar: async (token, file) => {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await fetch(`${API_BASE_URL}/profiles/avatar`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    })
    if (!response.ok) {
      throw new Error('Failed to upload avatar')
    }
    return response.json()
  }
}