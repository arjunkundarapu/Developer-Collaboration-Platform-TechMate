import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import ProfileForm from '../ProfileForm'
import { AuthProvider } from '../../../contexts/AuthContext'

// Mock the API
jest.mock('../../../utils/api', () => ({
  profileAPI: {
    createProfile: jest.fn(),
    updateProfile: jest.fn()
  }
}))

// Mock auth context
const mockAuthContext = {
  session: { access_token: 'test-token' },
  user: { id: 'test-user' }
}

const MockAuthProvider = ({ children }) => (
  <AuthProvider value={mockAuthContext}>
    {children}
  </AuthProvider>
)

describe('ProfileForm', () => {
  const mockOnSave = jest.fn()
  const mockOnCancel = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders create profile form', () => {
    render(
      <MockAuthProvider>
        <ProfileForm onSave={mockOnSave} onCancel={mockOnCancel} />
      </MockAuthProvider>
    )

    expect(screen.getByText('Create Profile')).toBeInTheDocument()
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/bio/i)).toBeInTheDocument()
  })

  test('renders edit profile form with existing data', () => {
    const existingProfile = {
      username: 'testuser',
      full_name: 'Test User',
      bio: 'Test bio',
      location: 'Test City'
    }

    render(
      <MockAuthProvider>
        <ProfileForm 
          profile={existingProfile}
          onSave={mockOnSave} 
          onCancel={mockOnCancel} 
        />
      </MockAuthProvider>
    )

    expect(screen.getByText('Edit Profile')).toBeInTheDocument()
    expect(screen.getByDisplayValue('testuser')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Test User')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Test bio')).toBeInTheDocument()
  })

  test('handles form submission', async () => {
    render(
      <MockAuthProvider>
        <ProfileForm onSave={mockOnSave} onCancel={mockOnCancel} />
      </MockAuthProvider>
    )

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: 'newuser' }
    })
    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: 'New User' }
    })

    fireEvent.click(screen.getByText('Save Profile'))

    await waitFor(() => {
      expect(screen.getByText('Saving...')).toBeInTheDocument()
    })
  })

  test('handles cancel button', () => {
    render(
      <MockAuthProvider>
        <ProfileForm onSave={mockOnSave} onCancel={mockOnCancel} />
      </MockAuthProvider>
    )

    fireEvent.click(screen.getByText('Cancel'))
    expect(mockOnCancel).toHaveBeenCalled()
  })
})