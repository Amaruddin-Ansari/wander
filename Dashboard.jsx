import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useBookingStore } from '../store/bookingStore'
import { showToast } from '../components/Toast'
import {
  User, Briefcase, Heart, LogOut, Camera, Edit2,
  Download, X, Calendar, MapPin, Clock, CheckCircle,
  AlertCircle, ChevronRight, Settings
} from 'lucide-react'

export const Dashboard = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialTab = searchParams.get('tab') || 'profile'

  const { currentUser, logoutUser, updateProfile } = useAuthStore()
  const { bookings, cancelBooking, wishlist } = useBookingStore()

  const [activeTab, setActiveTab] = useState(initialTab)
  const [editing, setEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    username: currentUser?.username || '',
    email: currentUser?.email || '',
    bio: currentUser?.bio || '',
    phone: currentUser?.phone || '',
    location: currentUser?.location || ''
  })

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-bg font-poppins px-4">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className="font-head text-2xl font-bold text-dark mb-2">Login Required</h2>
        <p className="text-gray-500 text-sm mb-6">You need to be logged in to access your dashboard.</p>
        <button
          onClick={() => navigate('/login')}
          className="bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition"
        >
          Go to Login
        </button>
      </div>
    )
  }

  const handleProfileSave = () => {
    const success = updateProfile(editForm)
    if (success) {
      showToast('✅ Profile updated successfully!')
      setEditing(false)
    }
  }

  const handleLogout = () => {
    logoutUser()
    showToast('Logged out! See you soon 👋')
    navigate('/')
  }

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId)
      showToast('🚫 Booking cancelled successfully.')
    }
  }

  const handlePrint = (booking) => {
    const printContent = `
      <html>
      <head>
        <title>Booking Confirmation – ${booking.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 30px; color: #1a1d3b; }
          h1 { color: #5B6CF9; font-size: 28px; }
          .header { border-bottom: 3px solid #5B6CF9; padding-bottom: 16px; margin-bottom: 24px; }
          .badge { background: #5B6CF9; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; display: inline-block; }
          .row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; }
          .label { color: #888; font-weight: 600; }
          .total { font-size: 20px; font-weight: 800; color: #5B6CF9; }
          .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #999; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🌍 Wander World</h1>
          <p>Booking Confirmation</p>
          <span class="badge">${booking.status?.toUpperCase() || 'CONFIRMED'}</span>
        </div>
        <div class="row"><span class="label">Booking ID:</span><strong>${booking.id}</strong></div>
        <div class="row"><span class="label">Tour:</span><strong>${booking.tourTitle}</strong></div>
        <div class="row"><span class="label">Location:</span><strong>${booking.location || '—'}</strong></div>
        <div class="row"><span class="label">Travel Date:</span><strong>${booking.selectedDate || '—'}</strong></div>
        <div class="row"><span class="label">Duration:</span><strong>${booking.days || '—'} Days</strong></div>
        <div class="row"><span class="label">Travelers:</span><strong>${booking.adults || 1} Adult(s)${booking.children > 0 ? `, ${booking.children} Child(ren)` : ''}</strong></div>
        <div class="row"><span class="label">Booked On:</span><strong>${new Date(booking.dateBooked).toLocaleDateString()}</strong></div>
        <hr style="margin: 20px 0;">
        <div class="row"><span class="label">Base Price:</span><span>$${booking.basePrice || booking.total || 0}</span></div>
        ${booking.extras?.guide ? '<div class="row"><span class="label">Private Guide:</span><span>+$30</span></div>' : ''}
        ${booking.extras?.insurance ? '<div class="row"><span class="label">Travel Insurance:</span><span>+$25</span></div>' : ''}
        ${booking.extras?.transfer ? '<div class="row"><span class="label">Airport Transfer:</span><span>+$45</span></div>' : ''}
        ${booking.discount ? `<div class="row"><span class="label">Coupon Discount:</span><span>-$${booking.discount}</span></div>` : ''}
        <div class="row total"><span>Total Paid:</span><span>$${booking.total}</span></div>
        <div class="footer">
          <p>Thank you for choosing Wander World! For support: hello@wanderworld.com</p>
          <p>© 2026 WanderWorld. All rights reserved.</p>
        </div>
      </body>
      </html>
    `
    const win = window.open('', '_blank')
    win.document.write(printContent)
    win.document.close()
    win.print()
  }

  const tabs = [
    { key: 'profile', label: 'My Profile', icon: User },
    { key: 'bookings', label: 'My Bookings', icon: Briefcase },
    { key: 'wishlist', label: 'Saved Tours', icon: Heart },
    { key: 'settings', label: 'Settings', icon: Settings },
  ]

  const upcomingBookings = bookings.filter(b => b.status === 'upcoming')
  const pastBookings = bookings.filter(b => b.status !== 'upcoming')

  return (
    <div className="dashboard-page py-10 bg-bg-light font-poppins min-h-screen">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ========= SIDEBAR ========= */}
          <aside className="w-full lg:w-64 bg-white rounded-radius shadow-card p-6 border border-gray-100 lg:sticky lg:top-24">
            {/* Avatar & Name */}
            <div className="flex flex-col items-center text-center mb-6 pb-6 border-b border-gray-100">
              <div className="relative mb-3">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="w-20 h-20 rounded-full border-2 border-primary object-cover"
                />
                <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-sm">
                  <Camera size={10} />
                </button>
              </div>
              <h3 className="font-bold text-dark font-head text-lg leading-tight">{currentUser.username}</h3>
              <p className="text-gray-400 text-xs mt-0.5 truncate w-full">{currentUser.email}</p>
              <span className="mt-2 bg-primary/10 text-primary text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                ✈️ Wander Member
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6 pb-6 border-b border-gray-100">
              <div className="text-center">
                <div className="font-bold text-dark text-xl">{bookings.length}</div>
                <div className="text-gray-400 text-xs">Trips</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-dark text-xl">{wishlist.length}</div>
                <div className="text-gray-400 text-xs">Saved</div>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition text-left
                    ${activeTab === tab.key
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-dark'
                    }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
              <hr className="border-gray-100 my-1" />
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-red-500 hover:bg-red-50 transition text-left"
              >
                <LogOut size={16} />
                Logout
              </button>
            </nav>
          </aside>

          {/* ========= MAIN CONTENT ========= */}
          <div className="flex-1 w-full">

            {/* ── PROFILE TAB ── */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-radius shadow-card p-6 md:p-8 border border-gray-100">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <h2 className="font-head font-bold text-dark text-xl">My Profile</h2>
                  <button
                    onClick={() => setEditing(!editing)}
                    className="flex items-center gap-1.5 text-sm text-primary font-bold hover:underline"
                  >
                    <Edit2 size={14} />
                    {editing ? 'Cancel' : 'Edit Profile'}
                  </button>
                </div>

                {editing ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { label: 'Username', key: 'username', type: 'text' },
                      { label: 'Email Address', key: 'email', type: 'email' },
                      { label: 'Phone Number', key: 'phone', type: 'tel' },
                      { label: 'Location / City', key: 'location', type: 'text' },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          value={editForm[field.key]}
                          onChange={(e) => setEditForm({ ...editForm, [field.key]: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-dark focus:outline-none focus:border-primary"
                        />
                      </div>
                    ))}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Bio</label>
                      <textarea
                        rows={3}
                        value={editForm.bio}
                        onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-dark focus:outline-none focus:border-primary resize-none"
                      />
                    </div>
                    <div className="md:col-span-2 flex gap-4 pt-2">
                      <button
                        onClick={handleProfileSave}
                        className="bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition text-sm"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={() => setEditing(false)}
                        className="border border-gray-200 text-dark font-bold px-6 py-2.5 rounded-full hover:bg-gray-50 transition text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { label: 'Username', value: currentUser.username },
                      { label: 'Email Address', value: currentUser.email },
                      { label: 'Phone Number', value: currentUser.phone || 'Not set' },
                      { label: 'Location', value: currentUser.location || 'Not set' },
                      { label: 'Member Since', value: new Date(currentUser.dateCreated).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{item.label}</div>
                        <div className="text-sm font-semibold text-dark">{item.value}</div>
                      </div>
                    ))}
                    <div className="md:col-span-2">
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Bio</div>
                      <div className="text-sm text-gray-600 leading-relaxed">{currentUser.bio || 'No bio set yet.'}</div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── BOOKINGS TAB ── */}
            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="bg-white rounded-radius shadow-card p-6 border border-gray-100">
                  <h2 className="font-head font-bold text-dark text-xl mb-6">Upcoming Trips</h2>
                  {upcomingBookings.length === 0 ? (
                    <div className="text-center py-10">
                      <div className="text-5xl mb-3">✈️</div>
                      <p className="text-gray-500 text-sm">No upcoming trips yet. Time to explore!</p>
                      <button onClick={() => navigate('/search')} className="mt-4 text-primary font-bold text-sm hover:underline">Browse Tours →</button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {upcomingBookings.map((booking) => (
                        <BookingCard key={booking.id} booking={booking} onCancel={handleCancelBooking} onPrint={handlePrint} />
                      ))}
                    </div>
                  )}
                </div>

                {pastBookings.length > 0 && (
                  <div className="bg-white rounded-radius shadow-card p-6 border border-gray-100">
                    <h2 className="font-head font-bold text-dark text-xl mb-6">Past Trips</h2>
                    <div className="flex flex-col gap-4">
                      {pastBookings.map((booking) => (
                        <BookingCard key={booking.id} booking={booking} onCancel={() => {}} onPrint={handlePrint} past />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── WISHLIST TAB ── */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-radius shadow-card p-6 border border-gray-100">
                <h2 className="font-head font-bold text-dark text-xl mb-6">Saved Tours</h2>
                {wishlist.length === 0 ? (
                  <div className="text-center py-10">
                    <div className="text-5xl mb-3">❤️</div>
                    <p className="text-gray-500 text-sm">No saved tours yet. Hit the heart icon on any tour to save it!</p>
                    <button onClick={() => navigate('/search')} className="mt-4 text-primary font-bold text-sm hover:underline">Explore Tours →</button>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500">
                    <p className="mb-4">You have <span className="font-bold text-primary">{wishlist.length}</span> saved tours.</p>
                    <button onClick={() => navigate('/wishlist')} className="bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition text-sm">
                      View Full Wishlist →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ── SETTINGS TAB ── */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-radius shadow-card p-6 border border-gray-100">
                <h2 className="font-head font-bold text-dark text-xl mb-6">Account Settings</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Email Notifications', desc: 'Receive booking confirmations and travel tips', default: true },
                    { label: 'SMS Alerts', desc: 'Get text messages for trip reminders', default: false },
                    { label: 'Promotional Offers', desc: 'Receive exclusive deals and promo codes', default: true },
                    { label: 'Dark Mode', desc: 'Switch to dark theme (coming soon)', default: false },
                  ].map((setting) => (
                    <div key={setting.label} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition">
                      <div>
                        <div className="text-sm font-semibold text-dark">{setting.label}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{setting.desc}</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer ml-4">
                        <input type="checkbox" className="sr-only peer" defaultChecked={setting.default} />
                        <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                      </label>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-gray-100">
                    <button className="text-red-500 font-bold text-sm hover:underline flex items-center gap-1">
                      <X size={14} /> Delete My Account
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}

// Booking Card Sub-Component
const BookingCard = ({ booking, onCancel, onPrint, past = false }) => {
  const statusColors = {
    upcoming: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    completed: 'bg-gray-100 text-gray-600'
  }
  const statusIcons = {
    upcoming: <CheckCircle size={14} />,
    cancelled: <X size={14} />,
    completed: <CheckCircle size={14} />
  }

  return (
    <div className={`border rounded-xl p-5 ${past ? 'bg-gray-50 border-gray-150' : 'bg-white border-gray-100'} transition`}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <h4 className="font-bold text-dark text-sm">{booking.tourTitle}</h4>
            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${statusColors[booking.status] || 'bg-gray-100 text-gray-600'}`}>
              {statusIcons[booking.status]} {booking.status?.toUpperCase()}
            </span>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-gray-400 font-semibold">
            <span className="flex items-center gap-1"><MapPin size={11} />{booking.location || '—'}</span>
            <span className="flex items-center gap-1"><Calendar size={11} />{booking.selectedDate || '—'}</span>
            <span className="flex items-center gap-1"><Clock size={11} />{booking.days || '—'} Days</span>
          </div>
          <div className="mt-2 text-xs text-gray-400">
            Booking ID: <span className="font-semibold text-dark">{booking.id}</span> · Booked on {new Date(booking.dateBooked).toLocaleDateString()}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="font-bold text-primary text-lg">${booking.total}</div>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <button
              onClick={() => onPrint(booking)}
              className="flex items-center gap-1 text-xs font-bold text-primary border border-primary px-3 py-1.5 rounded-lg hover:bg-primary hover:text-white transition"
            >
              <Download size={12} /> Ticket
            </button>
            {booking.status === 'upcoming' && (
              <button
                onClick={() => onCancel(booking.id)}
                className="flex items-center gap-1 text-xs font-bold text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50 transition"
              >
                <X size={12} /> Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
