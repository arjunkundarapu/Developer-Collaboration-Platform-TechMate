import React from 'react'
import RegisterForm from '../components/auth/RegisterForm'

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Tech Mate
          </h1>
          <p className="text-lg font-semibold text-blue-600 italic">
            Collab and Conquer
          </p>
          <p className="mt-2 text-gray-600">
            Join our community of developers and start collaborating
          </p>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}

export default RegisterPage