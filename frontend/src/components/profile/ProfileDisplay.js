import React from 'react'

const ProfileDisplay = ({ profile, isOwner = false, onEdit }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800'
      case 'busy':
        return 'bg-yellow-100 text-yellow-800'
      case 'not_looking':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getExperienceColor = (level) => {
    switch (level) {
      case 'beginner':
        return 'bg-blue-100 text-blue-800'
      case 'intermediate':
        return 'bg-purple-100 text-purple-800'
      case 'advanced':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-8">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.full_name}
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">
                  {profile.full_name?.charAt(0) || profile.username?.charAt(0) || '?'}
                </span>
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-2">
              {profile.full_name}
            </h1>
            <p className="text-blue-100 text-lg">@{profile.username}</p>
            {profile.location && (
              <p className="text-blue-100 mt-1">📍 {profile.location}</p>
            )}
          </div>

          {isOwner && (
            <button
              onClick={onEdit}
              className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition duration-200"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Status and Experience */}
        <div className="flex flex-wrap gap-3 mb-6">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(profile.availability_status)}`}>
            {profile.availability_status?.replace('_', ' ').toUpperCase() || 'UNKNOWN'}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getExperienceColor(profile.experience_level)}`}>
            {profile.experience_level?.toUpperCase() || 'UNKNOWN'} LEVEL
          </span>
        </div>

        {/* Bio */}
        {profile.bio && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">About</h3>
            <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
          </div>
        )}

        {/* Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {profile.github_url && (
            <a
              href={profile.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-200"
            >
              <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">GH</span>
              </div>
              <span className="text-gray-700">GitHub</span>
            </a>
          )}

          {profile.linkedin_url && (
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-200"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">in</span>
              </div>
              <span className="text-gray-700">LinkedIn</span>
            </a>
          )}

          {profile.portfolio_url && (
            <a
              href={profile.portfolio_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-200"
            >
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">🌐</span>
              </div>
              <span className="text-gray-700">Portfolio</span>
            </a>
          )}
        </div>

        {/* Member Since */}
        {profile.created_at && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Member since {new Date(profile.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long'
              })}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfileDisplay