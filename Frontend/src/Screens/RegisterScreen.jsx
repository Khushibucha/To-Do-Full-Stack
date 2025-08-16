import React, { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import FormField from '../Components/FormField'
import { toast } from 'react-hot-toast'
import { registerUser } from '../utils/useApi'
import { Loader2 } from 'lucide-react'
import UserContext from '../context/UserContext.jsx'

const RegisterScreen = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { isAuthenticated } = useContext(UserContext)

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/todo')
    }
  }, [isAuthenticated])

  const handleRegister = async (e) => {
      e.preventDefault()

      setLoading(true)
      const userData = {
        name,
        email,
        password 
      }

      try {
        const response = await registerUser(userData)
        toast.success('Registration successful')

        setName('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')

        navigate('/login')
      } catch (e) {
        toast.error(e.message)
      } finally {
        setLoading(false)
      }

  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Register</h1>
        <div className="space-y-6">
          
          <FormField
            label="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            required={true}
          />

          <FormField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required={true}
          />
          
          <FormField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required={true}
          />
          
          <FormField
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            required={true}
          />
          
          <button
            onClick={handleRegister}
            className="w-full flex items-center justify-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Register'}
          </button>
        </div>
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/login')}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Already have an account?
          </button>
        </div>
      </div>
    </div>
  )
}

export default RegisterScreen