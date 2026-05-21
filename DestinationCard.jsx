import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookingStore } from '../store/bookingStore'

export const DestinationCard = ({ dest, index = 0 }) => {
  const navigate = useNavigate()
  const setSearchParams = useBookingStore(state => state.setSearchParams)

  const handleCardClick = () => {
    // Clear other search parameters and query this destination
    setSearchParams({ query: dest.name, type: 'All Types' })
    navigate(`/search?query=${encodeURIComponent(dest.name)}`)
  }

  return (
    <div 
      className="dest-card" 
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={handleCardClick}
    >
      <div className="dest-img"> 
        <img src={dest.img} alt={dest.name} className="w-full h-full object-cover" /> 
      </div>
      <div className="dest-name">{dest.name}</div>
      <div className="dest-tours">{dest.tours}</div>
    </div>
  )
}
