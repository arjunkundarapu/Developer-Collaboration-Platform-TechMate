import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { profileAPI } from '../utils/api'
import ProfileDisplay from '../components/profile/ProfileDisplay'
import ProfileForm from '../components/profile/ProfileForm'
import AvatarUpload from '../components/profile/AvatarUpload'

const ProfilePage = () => {
  const { user, session } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [showAvatarUpload, setShowAvatarUpload] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadProfile()
  }, [session]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadProfile = async () => {
    if (!session?.access_token) return

    try {
      setLoading(true)
      const profileData = await profileAPI.getMyProfile(session.access_token)
      setProfile(profileData)
    } catch (err) {
      if (err.message.includes('404')) {
        // Profile doesn't exist, show create form
        setEditing(true)
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = (savedProfile) => {
    setProfile(savedProfile)
    setEditing(false)
  }

  const handleAvatarUpdate = (avatarUrl) => {
    setProfile(prev => ({ ...prev, avatar_url: avatarUrl }))
    setShowAvatarUpload(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={loadProfile}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                Tech Mate
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">
                {user?.user_metadata?.full_name || user?.email}
              </span>
              <button
                onClick={() => window.location.href = '/dashboard'}
                className="text-blue-600 hover:text-blue-700"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {editing ? (
            <ProfileForm
              profile={profile}
              onSave={handleSaveProfile}
              onCancel={() => setEditing(false)}
            />
          ) : profile ? (
            <div className="space-y-6">
              <ProfileDisplay
                profile={profile}
                isOwner={true}
                onEdit={() => setEditing(true)}
              />
              
              {/* Avatar Upload Section */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Profile Picture</h3>
                  <button
                    onClick={() => setShowAvatarUpload(!showAvatarUpload)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    {showAvatarUpload ? 'Cancel' : 'Change Avatar'}
                  </button>
                </div>
                
                {showAvatarUpload && (
                  <AvatarUpload
                    currentAvatar={profile.avatar_url}
                    onAvatarUpdate={handleAvatarUpdate}
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome to Tech Mate!
              </h2>
              <p className="text-gray-600 mb-8">
                Let's create your profile to get started
              </p>
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Create Profile
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default ProfilePage