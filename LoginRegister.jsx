import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { showToast } from '../components/Toast'
import '../login.css' // Import login.css styles

export const LoginRegister = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { registerUser, loginUser, currentUser, error, clearError } = useAuthStore()

  // Sliding state
  const [isActive, setIsActive] = useState(false)

  // Login form state
  const [loginIdent, setLoginIdent] = useState('')
  const [loginPass, setLoginPass] = useState('')

  // Register form state
  const [regUser, setRegUser] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPass, setRegPass] = useState('')

  // Check URL query parameters to set initial tab
  useEffect(() => {
    if (searchParams.get('register') === 'true') {
      setIsActive(true)
    } else {
      setIsActive(false)
    }
  }, [searchParams])

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      navigate('/dashboard')
    }
    return () => clearError()
  }, [currentUser, navigate])

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (!loginIdent.trim() || !loginPass) {
      showToast('⚠️ Please fill out all fields')
      return
    }

    const success = loginUser(loginIdent.trim(), loginPass)
    if (success) {
      showToast(`Welcome back, ${loginIdent}! 👋`)
      navigate(-1) // Go back to the previous page or dashboard
    } else {
      showToast('❌ Login failed: Invalid credentials.')
    }
  }

  const handleRegisterSubmit = (e) => {
    e.preventDefault()
    if (!regUser.trim() || !regEmail.trim() || !regPass) {
      showToast('⚠️ Please fill out all fields')
      return
    }

    if (regPass.length < 6) {
      showToast('⚠️ Password must be at least 6 characters')
      return
    }

    const success = registerUser(regUser.trim(), regEmail.trim(), regPass)
    if (success) {
      showToast('🎉 Account registered successfully!')
      navigate('/dashboard')
    } else {
      showToast('❌ Registration failed: Username/Email already exists.')
    }
  }

  return (
    <div className="auth-wrapper font-poppins">
      
      <div className={`auth-container ${isActive ? 'active' : ''}`}>
        
        {/* Login Form Panel */}
        <div className="auth-form-box login">
          <form onSubmit={handleLoginSubmit}>
            <h1 className="font-bold text-3xl mb-6">Login</h1>
            
            <div className="auth-input-box">
              <input 
                type="text" 
                placeholder="Username or Email" 
                value={loginIdent}
                onChange={(e) => setLoginIdent(e.target.value)}
                required 
              />
            </div>
            
            <div className="auth-input-box">
              <input 
                type="password" 
                placeholder="Password" 
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                required 
              />
            </div>
            
            <div className="auth-forgot-link">
              <button 
                type="button"
                onClick={() => showToast('🔒 Reset email sent successfully!')}
                className="text-xs text-gray-500 hover:text-primary border-none bg-transparent"
                style={{ cursor: 'pointer' }}
              >
                Forgot Password?
              </button>
            </div>
            
            <button type="submit" className="auth-btn font-bold">Login</button>
            <p className="text-xs text-gray-400 my-4">or login with social platforms</p>
            
            <div className="auth-social-icons">
              <a href="https://google.com" target="_blank" rel="noreferrer">G</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">F</a>
              <a href="https://github.com" target="_blank" rel="noreferrer">H</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">I</a>
            </div>
          </form>
        </div>

        {/* Registration Form Panel */}
        <div className="auth-form-box register">
          <form onSubmit={handleRegisterSubmit}>
            <h1 className="font-bold text-3xl mb-6">Registration</h1>
            
            <div className="auth-input-box">
              <input 
                type="text" 
                placeholder="Username" 
                value={regUser}
                onChange={(e) => setRegUser(e.target.value)}
                required 
              />
            </div>
            
            <div className="auth-input-box">
              <input 
                type="email" 
                placeholder="Email" 
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required 
              />
            </div>
            
            <div className="auth-input-box">
              <input 
                type="password" 
                placeholder="Password (Min 6 chars)" 
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
                required 
              />
            </div>
            
            <button type="submit" className="auth-btn font-bold">Register</button>
            <p className="text-xs text-gray-400 my-4">or register with social platforms</p>
            
            <div className="auth-social-icons">
              <a href="https://google.com" target="_blank" rel="noreferrer">G</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">F</a>
              <a href="https://github.com" target="_blank" rel="noreferrer">H</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">I</a>
            </div>
          </form>
        </div>

        {/* Sliding Panel Layer */}
        <div className="auth-toggle-box">
          <div className="auth-toggle-panel toggle-left">
            <h1 className="font-bold text-white text-3xl mb-2">Hello, Welcome!</h1>
            <p className="text-xs mb-6 text-white/90">Don't have an account?</p>
            <button 
              className="auth-btn auth-toggle-btn font-bold"
              onClick={() => setIsActive(true)}
              style={{ cursor: 'pointer' }}
            >
              Register
            </button>
          </div>

          <div className="auth-toggle-panel toggle-right">
            <h1 className="font-bold text-white text-3xl mb-2">Welcome Back!</h1>
            <p className="text-xs mb-6 text-white/90">Already have an account?</p>
            <button 
              className="auth-btn auth-toggle-btn font-bold"
              onClick={() => setIsActive(false)}
              style={{ cursor: 'pointer' }}
            >
              Login
            </button>
          </div>
        </div>

      </div>

    </div>
  )
}
