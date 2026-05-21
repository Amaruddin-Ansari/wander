import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useBookingStore } from '../store/bookingStore'
import { showToast } from './Toast'

export const starRating = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '★';
  if (half) stars += '½';
  return stars;
}

export const TourCard = ({ tour, index = 0 }) => {
  const navigate = useNavigate()
  const { toggleWishlist, isInWishlist } = useBookingStore()
  const favorited = isInWishlist(tour.id)

  const handleCardClick = () => {
    navigate(`/tour/${tour.id}`)
  }

  const handleWishlistToggle = (e) => {
    e.stopPropagation()
    toggleWishlist(tour.id)
    if (!favorited) {
      showToast(`❤️ Added "${tour.title.substring(0, 20)}..." to wishlist`)
    } else {
      showToast(`💔 Removed "${tour.title.substring(0, 20)}..." from wishlist`)
    }
  }

  return (
    <div 
      className="tour-card" 
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={handleCardClick}
    >
      <div className="tour-img relative">
        <span className="tour-tag">{tour.tag}</span>
        
        {/* Wishlist toggle button */}
        <button 
          onClick={handleWishlistToggle}
          className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1.5 rounded-full shadow-md z-10 transition duration-200"
          style={{ border: 'none', cursor: 'pointer' }}
        >
          <Heart 
            size={16} 
            className={favorited ? 'fill-red-500 text-red-500' : 'text-gray-500 hover:text-red-500'} 
          />
        </button>

        <img src={tour.img} alt={tour.title} className="w-full h-full object-cover" />
      </div>
      <div className="tour-body">
        <h3 className="tour-title">{tour.title}</h3>
        <div className="tour-meta">
          <span>📍 {tour.location}</span>
          <span>🕐 {tour.days}D</span>
        </div>
        <div className="tour-footer">
          <div className="tour-rating">
            <span>{starRating(tour.rating)}</span>
            <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>({tour.reviewsCount})</span>
          </div>
          <div className="tour-price">
            <small>From </small>${tour.price}
          </div>
        </div>
      </div>
    </div>
  )
}
