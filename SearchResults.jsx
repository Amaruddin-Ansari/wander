import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import toursData from '../data/tours.json'
import { TourCard } from '../components/TourCard'
import { SlidersHorizontal, ArrowUpDown, RefreshCw, X } from 'lucide-react'

export const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  
  // Reading initial state from URL or fallback
  const urlQuery = searchParams.get('query') || ''
  const urlType = searchParams.get('type') || 'All Types'
  const urlDate = searchParams.get('date') || ''

  // Filter States
  const [searchQuery, setSearchQuery] = useState(urlQuery)
  const [selectedType, setSelectedType] = useState(urlType)
  const [maxPrice, setMaxPrice] = useState(500)
  const [minRating, setMinRating] = useState(0)
  const [durations, setDurations] = useState({
    oneday: false,
    short: false,
    long: false
  })
  
  // Sort State
  const [sortBy, setSortBy] = useState('recommended')
  
  // Mobile Filter Drawer Toggle
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  // Synchronize component states when URL changes (e.g. searching from navbar or home)
  useEffect(() => {
    setSearchQuery(urlQuery)
    setSelectedType(urlType)
  }, [urlQuery, urlType])

  // Handle duration checkbox changes
  const handleDurationChange = (key) => {
    setDurations(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  // Filter & Sort Logic
  const filteredTours = toursData.filter(tour => {
    // 1. Text Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase()
      const titleMatch = tour.title.toLowerCase().includes(q)
      const locMatch = tour.location.toLowerCase().includes(q)
      const descMatch = tour.description.toLowerCase().includes(q)
      const typeMatch = tour.type.toLowerCase().includes(q)
      if (!titleMatch && !locMatch && !descMatch && !typeMatch) return false
    }

    // 2. Trip Type
    if (selectedType !== 'All Types') {
      // Allow flexible case/substring matching
      if (tour.type.toLowerCase() !== selectedType.toLowerCase() && tour.tag.toLowerCase() !== selectedType.toLowerCase()) {
        return false
      }
    }

    // 3. Price Filter
    if (tour.price > maxPrice) return false

    // 4. Rating Filter
    if (tour.rating < minRating) return false

    // 5. Duration Filter
    const activeDurations = Object.keys(durations).filter(k => durations[k])
    if (activeDurations.length > 0) {
      let durationMatches = false
      if (durations.oneday && tour.days === 1) durationMatches = true
      if (durations.short && tour.days >= 2 && tour.days <= 4) durationMatches = true
      if (durations.long && tour.days >= 5) durationMatches = true
      if (!durationMatches) return false
    }

    return true
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'duration') return a.days - b.days
    return b.reviewsCount - a.reviewsCount // 'recommended' default sorted by reviews count/popularity
  })

  // Clear all filters
  const resetFilters = () => {
    setSearchQuery('')
    setSelectedType('All Types')
    setMaxPrice(500)
    setMinRating(0)
    setDurations({
      oneday: false,
      short: false,
      long: false
    })
    setSearchParams({})
  }

  return (
    <div className="search-results-page py-10 bg-bg-light font-poppins min-h-[90vh]">
      <div className="container">
        
        {/* Page Title & Stats */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-gray-200 gap-4">
          <div>
            <h1 className="font-head text-3xl font-bold text-dark mb-1">Search Destinations</h1>
            <p className="text-gray-500 text-sm">
              We found <span className="font-semibold text-primary">{filteredTours.length}</span> tours matching your criteria
            </p>
          </div>
          
          {/* Sorting / Quick Control */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm text-dark font-semibold shadow-sm"
            >
              <SlidersHorizontal size={16} className="text-primary" />
              Filters
            </button>

            <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 rounded-lg shadow-sm">
              <ArrowUpDown size={14} className="text-gray-400" />
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                className="text-sm font-semibold text-dark focus:outline-none bg-transparent border-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="duration">Duration: Short to Long</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-8 relative items-start">
          
          {/* ================= FILTER SIDEBAR (DESKTOP) ================= */}
          <aside className="w-72 bg-white p-6 rounded-radius shadow-card sticky top-24 hidden md:block border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-dark text-lg flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-primary" /> Filters
              </h3>
              <button 
                onClick={resetFilters}
                className="text-xs text-primary font-bold hover:underline flex items-center gap-1"
              >
                <RefreshCw size={10} /> Reset
              </button>
            </div>

            {/* Keyword Search */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Search Keywords</label>
              <input 
                type="text" 
                placeholder="Country, city, keywords..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary text-dark"
              />
            </div>

            {/* Tour Type */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Trip Category</label>
              <select 
                value={selectedType} 
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary text-dark bg-white"
              >
                <option value="All Types">All Categories</option>
                <option value="Adventure">Adventure</option>
                <option value="City">City Tours</option>
                <option value="Cultural">Cultural & History</option>
                <option value="Cruise">Day Cruises</option>
                <option value="Nature">Nature & Scenic</option>
              </select>
            </div>

            {/* Max Price Slider */}
            <div className="mb-6">
              <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                <span>Max Budget</span>
                <span className="text-primary font-bold text-sm">${maxPrice}</span>
              </div>
              <input 
                type="range" 
                min="30" 
                max="1000" 
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-semibold mt-1">
                <span>$30</span>
                <span>$1000</span>
              </div>
            </div>

            {/* Duration checkboxes */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Duration</label>
              <div className="flex flex-col gap-2.5">
                <label className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={durations.oneday} 
                    onChange={() => handleDurationChange('oneday')}
                    className="rounded border-gray-300 accent-primary text-primary h-4 w-4"
                  />
                  1 Day Cruise/Tour
                </label>
                <label className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={durations.short} 
                    onChange={() => handleDurationChange('short')}
                    className="rounded border-gray-300 accent-primary text-primary h-4 w-4"
                  />
                  2 - 4 Days Trip
                </label>
                <label className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={durations.long} 
                    onChange={() => handleDurationChange('long')}
                    className="rounded border-gray-300 accent-primary text-primary h-4 w-4"
                  />
                  5+ Days Expedition
                </label>
              </div>
            </div>

            {/* Minimum Rating */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Min Rating</label>
              <div className="flex flex-col gap-2">
                {[0, 3, 4, 4.5, 4.8].map((rating) => (
                  <label key={rating} className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                    <input 
                      type="radio" 
                      name="minRating"
                      checked={minRating === rating} 
                      onChange={() => setMinRating(rating)}
                      className="accent-primary text-primary h-4 w-4"
                    />
                    {rating === 0 ? 'All Ratings' : `${rating} ★ & Up`}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* ================= TOUR RESULTS GRID ================= */}
          <div className="flex-1 w-full">
            {filteredTours.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTours.map((tour, idx) => (
                  <TourCard key={tour.id} tour={tour} index={idx} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-radius border border-gray-150 p-12 text-center max-w-xl mx-auto mt-6 shadow-sm">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="font-bold text-dark text-xl mb-2">No Matching Tours Found</h3>
                <p className="text-gray-500 text-sm mb-6">
                  We couldn't find any tour matching your search filters. Try widening your price budget, resetting the categories, or clearing search keywords.
                </p>
                <button 
                  onClick={resetFilters}
                  className="bg-primary hover:bg-primary-dark transition text-white font-bold text-sm px-6 py-2.5 rounded-full"
                >
                  View All Tours
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ================= MOBILE FILTER DRAWER ================= */}
      {mobileFilterOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40 transition-opacity"
            onClick={() => setMobileFilterOpen(false)}
          ></div>
          <div className="fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-white z-50 p-6 overflow-y-auto shadow-2xl flex flex-col font-poppins">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
              <h3 className="font-bold text-dark text-lg flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-primary" /> Filters
              </h3>
              <button 
                onClick={() => setMobileFilterOpen(false)}
                className="text-gray-400 hover:text-dark focus:outline-none"
              >
                <X size={20} />
              </button>
            </div>

            {/* Keyword Search */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Search Keywords</label>
              <input 
                type="text" 
                placeholder="Country, city, keywords..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary text-dark"
              />
            </div>

            {/* Tour Type */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Trip Category</label>
              <select 
                value={selectedType} 
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary text-dark bg-white"
              >
                <option value="All Types">All Categories</option>
                <option value="Adventure">Adventure</option>
                <option value="City">City Tours</option>
                <option value="Cultural">Cultural & History</option>
                <option value="Cruise">Day Cruises</option>
                <option value="Nature">Nature & Scenic</option>
              </select>
            </div>

            {/* Max Price Slider */}
            <div className="mb-6">
              <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                <span>Max Budget</span>
                <span className="text-primary font-bold text-sm">${maxPrice}</span>
              </div>
              <input 
                type="range" 
                min="30" 
                max="1000" 
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-semibold mt-1">
                <span>$30</span>
                <span>$1000</span>
              </div>
            </div>

            {/* Duration checkboxes */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Duration</label>
              <div className="flex flex-col gap-2.5">
                <label className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={durations.oneday} 
                    onChange={() => handleDurationChange('oneday')}
                    className="rounded border-gray-300 accent-primary text-primary h-4 w-4"
                  />
                  1 Day Cruise/Tour
                </label>
                <label className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={durations.short} 
                    onChange={() => handleDurationChange('short')}
                    className="rounded border-gray-300 accent-primary text-primary h-4 w-4"
                  />
                  2 - 4 Days Trip
                </label>
                <label className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={durations.long} 
                    onChange={() => handleDurationChange('long')}
                    className="rounded border-gray-300 accent-primary text-primary h-4 w-4"
                  />
                  5+ Days Expedition
                </label>
              </div>
            </div>

            {/* Minimum Rating */}
            <div className="mb-8">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Min Rating</label>
              <div className="flex flex-col gap-2">
                {[0, 3, 4, 4.5, 4.8].map((rating) => (
                  <label key={rating} className="flex items-center gap-2.5 text-sm text-dark font-medium cursor-pointer">
                    <input 
                      type="radio" 
                      name="minRatingMobile"
                      checked={minRating === rating} 
                      onChange={() => setMinRating(rating)}
                      className="accent-primary text-primary h-4 w-4"
                    />
                    {rating === 0 ? 'All Ratings' : `${rating} ★ & Up`}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-4 flex gap-4">
              <button 
                onClick={resetFilters}
                className="flex-1 border border-gray-200 hover:bg-gray-50 transition text-dark font-bold text-sm py-2.5 rounded-lg text-center"
              >
                Reset
              </button>
              <button 
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 bg-primary hover:bg-primary-dark transition text-white font-bold text-sm py-2.5 rounded-lg text-center"
              >
                Apply
              </button>
            </div>
          </div>
        </>
      )}

    </div>
  )
}
