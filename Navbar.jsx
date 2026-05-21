import React, { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { showToast } from './Toast'
import { LogOut, User, Heart, Settings, Briefcase } from 'lucide-react'

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  
  const { currentUser, logoutUser } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on navigation
  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [navigate])

  const handleLogout = () => {
    logoutUser()
    showToast('Logged out successfully! 👋')
    navigate('/')
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="logo">
          <span>Wander World</span>
        </Link>
        
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-primary border-b-2 border-primary' : ''}>
            Home
          </NavLink>
          <NavLink to="/search" className={({ isActive }) => isActive ? 'text-primary' : ''}>
            Tours
          </NavLink>
          <NavLink to="/destinations" className={({ isActive }) => isActive ? 'text-primary' : ''}>
            Destinations
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => isActive ? 'text-primary' : ''}>
            Activities
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-primary' : ''}>
            Contact
          </NavLink>
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 focus:outline-none"
                style={{ cursor: 'pointer' }}
              >
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.username} 
                  className="w-8 h-8 rounded-full border border-primary object-cover"
                />
                <span className="text-sm font-semibold text-dark hidden md:inline">{currentUser.username}</span>
              </button>
              
              {dropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-lg py-1 z-20 font-poppins">
                    <Link 
                      to="/dashboard" 
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <User size={16} className="text-primary" /> Profile Dashboard
                    </Link>
                    <Link 
                      to="/dashboard?tab=bookings" 
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <Briefcase size={16} className="text-primary" /> My Bookings
                    </Link>
                    <Link 
                      to="/wishlist" 
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <Heart size={16} className="text-primary" /> Saved Tours
                    </Link>
                    <hr className="border-gray-100 my-1" />
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left transition"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-login">Login</Link>
              <Link to="/login?register=true" className="btn-signup">Sign Up</Link>
            </>
          )}

          <button 
            className="hamburger" 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? (
              <>
                <span style={{ transform: 'rotate(45deg) translate(5px, 5px)' }}></span>
                <span style={{ opacity: 0 }}></span>
                <span style={{ transform: 'rotate(-45deg) translate(5px, -5px)' }}></span>
              </>
            ) : (
              <>
                <span></span>
                <span></span>
                <span></span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
