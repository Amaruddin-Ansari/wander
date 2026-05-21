import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookingStore } from '../store/bookingStore'
import { useAuthStore } from '../store/authStore'
import { TourCard } from '../components/TourCard'
import toursData from '../data/tours.json'
import { Heart, Search } from 'lucide-react'

export const Wishlist = () => {
  const navigate = useNavigate()
  const { wishlist } = useBookingStore()
  const { currentUser } = useAuthStore()

  const savedTours = toursData.filter(t => wishlist.includes(t.id))

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-bg font-poppins px-4">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className="font-head text-2xl font-bold text-dark mb-2">Login to View Wishlist</h2>
        <p className="text-gray-500 text-sm mb-6">Save your favourite tours and access them anytime.</p>
        <button onClick={() => navigate('/login')} className="bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition">
          Login / Sign Up
        </button>
      </div>
    )
  }

  return (
    <div className="wishlist-page py-12 bg-bg-light font-poppins min-h-[80vh]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
          <div>
            <h1 className="font-head text-3xl font-bold text-dark mb-1 flex items-center gap-3">
              <Heart size={28} className="text-red-500 fill-red-500" />
              My Saved Tours
            </h1>
            <p className="text-gray-500 text-sm">
              {savedTours.length === 0
                ? 'You have no saved tours yet.'
                : `You have ${savedTours.length} tour${savedTours.length > 1 ? 's' : ''} saved to your wishlist.`}
            </p>
          </div>
          {savedTours.length > 0 && (
            <button
              onClick={() => navigate('/search')}
              className="flex items-center gap-2 bg-primary text-white font-bold px-5 py-2.5 rounded-full text-sm hover:bg-primary-dark transition"
            >
              <Search size={15} /> Explore More Tours
            </button>
          )}
        </div>

        {savedTours.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-radius shadow-card border border-gray-100">
            <div className="text-7xl mb-6">🗺️</div>
            <h3 className="font-head font-bold text-dark text-2xl mb-2">Your Wishlist is Empty</h3>
            <p className="text-gray-500 text-sm max-w-md mb-8">
              Start exploring tours and click the heart icon on any tour card to save it here for later.
            </p>
            <button
              onClick={() => navigate('/search')}
              className="bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-primary-dark transition"
            >
              Browse All Tours
            </button>
          </div>
        ) : (
          <div className="tours-grid">
            {savedTours.map((tour, idx) => (
              <TourCard key={tour.id} tour={tour} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
