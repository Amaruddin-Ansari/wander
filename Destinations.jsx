import React from 'react'
import { useNavigate } from 'react-router-dom'
import destsData from '../data/destinations.json'
import { useBookingStore } from '../store/bookingStore'

export const Destinations = () => {
  const navigate = useNavigate()
  const setSearchParams = useBookingStore(state => state.setSearchParams)

  const handleDestClick = (name) => {
    setSearchParams({ query: name, type: 'All Types' })
    navigate(`/search?query=${encodeURIComponent(name)}`)
  }

  return (
    <div className="destinations-page py-12 bg-bg font-poppins min-h-[80vh]">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="font-head text-4xl font-bold text-dark mb-4">Trending Destinations</h1>
          <p className="text-gray-500 text-sm">
            Explore curated tours to the world's most stunning locations. From the pristine beaches of Bali to the historical streets of Rome, find your next adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destsData.map((dest, idx) => (
            <div 
              key={dest.id}
              className="bg-white rounded-radius overflow-hidden shadow-card hover:shadow-lg transition duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col h-[380px]"
              onClick={() => handleDestClick(dest.name)}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={dest.img} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition duration-500 hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-md">
                  {dest.tours}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-dark text-xl">{dest.name}</h3>
                    <span className="text-xs text-gray-400 font-semibold">{dest.country}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                    {dest.description}
                  </p>
                </div>
                <button 
                  className="w-full text-center text-primary font-bold text-sm hover:text-primary-dark transition mt-4 pt-3 border-t border-gray-100 flex items-center justify-center gap-1"
                >
                  Explore {dest.name} Tours →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
