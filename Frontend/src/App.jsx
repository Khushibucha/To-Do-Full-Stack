import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import LoginScreen from './Screens/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen'
import TodoScreen from './Screens/TodoScreen'
import { AdminScreen } from './Screens/AdminScreen'
import ErrorScreen from './Screens/ErrorScreen'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/404" element={<ErrorScreen />} />
          
          {/* Protected routes */}
          <Route path="/todo" element={<TodoScreen />} />
          <Route path="/admin" element={<AdminScreen />} />
          
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </div>
      <Toaster />
    </Router>
  )
}

export default App