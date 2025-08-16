import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import FormField from '../Components/FormField'
import { toast } from 'react-hot-toast'
import { loginUser } from '../utils/useApi'
import { Loader2 } from 'lucide-react'
import UserContext from '../context/UserContext.jsx'

const LoginScreen = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { isAuthenticated, setIsAuthenticated, setUser } = useContext(UserContext)

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/todo')
    }
  }, [isAuthenticated])

  const handleLogin = async (e) => {
      e.preventDefault()

      setLoading(true)
      const userData = {
        email,
        password 
      }

      try {
        const response = await loginUser(userData)
        toast.success('Login successful')

        setIsAuthenticated(true)
        setUser(response.data.user)

        setEmail('')
        setPassword('')

        navigate('/todo')
      } catch (e) {
        toast.error(e.message)
      } finally {
        setLoading(false)
      }

  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Login</h1>
        <div className="space-y-6">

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
          
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Login'}
          </button>
        </div>
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/register')}  
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Don't have an account? 
          </button>
        </div>
      </div>
    </div>
  )
}

export default LoginScreen