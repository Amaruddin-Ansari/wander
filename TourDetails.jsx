import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toursData from '../data/tours.json'
import { starRating } from '../components/TourCard'
import { showToast } from '../components/Toast'
import { useBookingStore } from '../store/bookingStore'
import { useAuthStore } from '../store/authStore'
import { Calendar, User, Clock, MapPin, CheckCircle, XCircle, Heart, Star } from 'lucide-react'

export const TourDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [tour, setTour] = useState(null)
  const [selectedImage, setSelectedImage] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [activeTab, setActiveTab] = useState('overview')
  const [openItineraryDay, setOpenItineraryDay] = useState(1)
  const [lightboxImage, setLightboxImage] = useState(null)

  // Review form states
  const [reviewName, setReviewName] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewText, setReviewText] = useState('')
  const [reviewsList, setReviewsList] = useState([])

  const { currentUser } = useAuthStore()
  const { toggleWishlist, isInWishlist, setCurrentBooking } = useBookingStore()
  const isWishlisted = tour ? isInWishlist(tour.id) : false

  // Load tour data
  useEffect(() => {
    const foundTour = toursData.find(t => t.id === parseInt(id))
    if (foundTour) {
      setTour(foundTour)
      setSelectedImage(foundTour.gallery[0] || foundTour.img)
      setSelectedDate(foundTour.availableDates[0] || '')
      
      // Load local reviews
      const storedReviewsKey = `wander_reviews_tour_${foundTour.id}`
      const localReviews = localStorage.getItem(storedReviewsKey)
      const combinedReviews = localReviews 
        ? [...JSON.parse(localReviews), ...foundTour.reviews] 
        : foundTour.reviews
      setReviewsList(combinedReviews)
    }
  }, [id])

  if (!tour) {
    return (
      <div className="container py-24 text-center font-poppins">
        <h2 className="text-2xl font-bold text-dark mb-4">Tour Not Found</h2>
        <button onClick={() => navigate('/')} className="btn-signup">Go Back Home</button>
      </div>
    )
  }

  // Calculate pricing
  const totalTravelers = adults + children
  const adultSubtotal = adults * tour.price
  const childSubtotal = children * Math.round(tour.price * 0.75) // 25% off for children
  const subtotal = adultSubtotal + childSubtotal
  const tax = Math.round(subtotal * 0.08) // 8% tax
  const total = subtotal + tax

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    if (!selectedDate) {
      showToast('⚠️ Please select a departure date')
      return
    }

    const bookingConfig = {
      tourId: tour.id,
      tourTitle: tour.title,
      tourImage: tour.img,
      tourPrice: tour.price,
      date: selectedDate,
      adults,
      children,
      pricing: {
        subtotal,
        tax,
        total
      }
    }

    setCurrentBooking(bookingConfig)
    navigate(`/booking/${tour.id}`)
  }

  const handleAddReview = (e) => {
    e.preventDefault()
    if (!reviewText.trim()) {
      showToast('⚠️ Please write some review comments.')
      return
    }

    const nameToUse = currentUser ? currentUser.username : (reviewName.trim() || 'Anonymous Traveler')
    const newReview = {
      name: nameToUse,
      rating: reviewRating,
      date: new Date().toISOString().split('T')[0],
      text: reviewText,
      avatar: currentUser ? currentUser.avatar : `https://api.dicebear.com/7.x/adventurer/svg?seed=${nameToUse}`
    }

    const updatedReviews = [newReview, ...reviewsList]
    setReviewsList(updatedReviews)
    localStorage.setItem(`wander_reviews_tour_${tour.id}`, JSON.stringify([newReview]))
    
    // Reset form
    setReviewName('')
    setReviewText('')
    setReviewRating(5)
    showToast('⭐ Thank you for your review!')
  }

  return (
    <div className="tour-details bg-bg py-8 font-poppins">
      <div className="container">
        
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-400 mb-6 flex gap-2">
          <span className="hover:text-primary cursor-pointer" onClick={() => navigate('/')}>Home</span>
          <span>/</span>
          <span className="hover:text-primary cursor-pointer" onClick={() => navigate('/search')}>Tours</span>
          <span>/</span>
          <span className="text-dark font-semibold truncate">{tour.title}</span>
        </div>

        {/* Dynamic Title and Ratings */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <span className="bg-primary-light text-primary text-xs font-bold px-3 py-1 rounded-md mb-2 inline-block">
              {tour.tag}
            </span>
            <h1 className="text-2xl md:text-3xl font-head font-bold text-dark leading-tight mt-1">{tour.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
              <span className="flex items-center gap-1">📍 {tour.location}</span>
              <span className="flex items-center gap-1">⭐ {tour.rating} ({reviewsList.length} reviews)</span>
            </div>
          </div>

          <button 
            onClick={() => {
              toggleWishlist(tour.id)
              showToast(isWishlisted ? '💔 Removed from Wishlist' : '❤️ Added to Wishlist')
            }}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 bg-white rounded-lg hover:bg-gray-50 text-sm font-semibold transition"
            style={{ cursor: 'pointer' }}
          >
            <Heart size={16} className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
            {isWishlisted ? 'Saved' : 'Save Tour'}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 h-[420px] rounded-radius overflow-hidden shadow-sm relative">
            <img 
              src={selectedImage} 
              alt={tour.title} 
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => setLightboxImage(selectedImage)}
            />
          </div>
          <div className="flex lg:flex-col gap-4 overflow-x-auto pb-2 lg:pb-0 h-auto lg:h-[420px]">
            {tour.gallery.map((img, i) => (
              <div 
                key={i} 
                className={`h-24 lg:h-[128px] w-36 lg:w-full rounded-radius overflow-hidden border-2 cursor-pointer flex-shrink-0 transition ${selectedImage === img ? 'border-primary' : 'border-transparent opacity-80'}`}
                onClick={() => setSelectedImage(img)}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Main Content & Sticky Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Details Section */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Quick Specs */}
            <div className="grid grid-cols-3 bg-white p-4 rounded-radius shadow-card text-center text-xs md:text-sm text-gray-500">
              <div className="border-r border-gray-100 py-2">
                <Clock className="mx-auto text-primary mb-1" size={20} />
                <span className="font-semibold block text-dark">Duration</span>
                {tour.days} Days
              </div>
              <div className="border-r border-gray-100 py-2">
                <User className="mx-auto text-primary mb-1" size={20} />
                <span className="font-semibold block text-dark">Max Group</span>
                {tour.maxTravelers} People
              </div>
              <div className="py-2">
                <Calendar className="mx-auto text-primary mb-1" size={20} />
                <span className="font-semibold block text-dark">Starts</span>
                {tour.availableDates[0]}
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-gray-100 font-semibold text-sm">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 border-b-2 transition ${activeTab === 'overview' ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('itinerary')}
                className={`px-4 py-2 border-b-2 transition ${activeTab === 'itinerary' ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}
              >
                Itinerary
              </button>
              <button 
                onClick={() => setActiveTab('reviews')}
                className={`px-4 py-2 border-b-2 transition ${activeTab === 'reviews' ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}
              >
                Reviews ({reviewsList.length})
              </button>
            </div>

            {/* Tab Contents */}
            <div className="tab-contents bg-white p-6 rounded-radius shadow-card">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-dark text-lg mb-3">Tour Description</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{tour.description}</p>
                  </div>

                  <div>
                    <h3 className="font-bold text-dark text-lg mb-3">Highlights</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {tour.highlights.map((h, i) => (
                        <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
                          <CheckCircle size={16} className="text-primary mt-0.5 flex-shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <hr className="border-gray-100" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-dark text-base mb-3 flex items-center gap-2">
                        <CheckCircle size={18} className="text-green-500" /> Included
                      </h4>
                      <ul className="space-y-2">
                        {tour.included.map((item, i) => (
                          <li key={i} className="text-sm text-gray-500 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold text-dark text-base mb-3 flex items-center gap-2">
                        <XCircle size={18} className="text-red-500" /> Excluded
                      </h4>
                      <ul className="space-y-2">
                        {tour.excluded.map((item, i) => (
                          <li key={i} className="text-sm text-gray-500 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'itinerary' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-dark text-lg mb-3">Daily Plan</h3>
                  <div className="relative border-l border-gray-100 pl-4 space-y-6">
                    {tour.itinerary.map((day) => (
                      <div key={day.day} className="relative">
                        <span className="absolute -left-[25px] top-0 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                          {day.day}
                        </span>
                        <div 
                          className="bg-bg p-4 rounded-lg cursor-pointer hover:bg-gray-50 transition border border-gray-100"
                          onClick={() => setOpenItineraryDay(openItineraryDay === day.day ? 0 : day.day)}
                        >
                          <h4 className="font-bold text-dark text-sm flex justify-between items-center">
                            <span>Day {day.day}: {day.title}</span>
                            <span className="text-xs text-primary">{openItineraryDay === day.day ? 'Collapse ▲' : 'Expand ▼'}</span>
                          </h4>
                          {openItineraryDay === day.day && (
                            <p className="text-xs text-gray-500 mt-2 leading-relaxed">{day.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-dark text-lg">Traveler Reviews</h3>
                    {reviewsList.length === 0 ? (
                      <p className="text-sm text-gray-400">No reviews yet. Be the first to share your experience!</p>
                    ) : (
                      <div className="space-y-4">
                        {reviewsList.map((rev, i) => (
                          <div key={i} className="bg-bg p-4 rounded-lg border border-gray-100 flex gap-4">
                            <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full bg-white border border-gray-200 object-cover flex-shrink-0" />
                            <div className="flex-grow font-poppins">
                              <div className="flex justify-between items-start">
                                <h4 className="font-semibold text-xs text-dark">{rev.name}</h4>
                                <span className="text-[10px] text-gray-400">{rev.date}</span>
                              </div>
                              <div className="text-yellow-500 text-xs mt-1">
                                {starRating(rev.rating)}
                              </div>
                              <p className="text-xs text-gray-500 mt-2 leading-relaxed">{rev.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <hr className="border-gray-100" />

                  {/* Add Review Form */}
                  <form onSubmit={handleAddReview} className="space-y-4">
                    <h4 className="font-bold text-dark text-sm">Write a Review</h4>
                    
                    {!currentUser && (
                      <div className="grid grid-cols-1 gap-4">
                        <input 
                          type="text" 
                          placeholder="Your Name" 
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-primary bg-bg"
                        />
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 font-semibold">Your Rating:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((stars) => (
                          <button
                            type="button"
                            key={stars}
                            onClick={() => setReviewRating(stars)}
                            className="text-yellow-500 p-0 focus:outline-none"
                            style={{ cursor: 'pointer', border: 'none', background: 'transparent' }}
                          >
                            <Star size={16} className={reviewRating >= stars ? 'fill-yellow-500' : 'text-gray-300'} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      placeholder="Share details of your experience..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-primary bg-bg resize-none"
                    ></textarea>

                    <button type="submit" className="btn-signup text-xs px-6 py-2" style={{ cursor: 'pointer' }}>
                      Submit Review
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Sticky Sidebar Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-radius shadow-card border border-gray-100 sticky top-24 space-y-6">
              
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <div>
                  <small className="text-xs text-gray-400 block">From</small>
                  <span className="text-3xl font-extrabold text-primary">${tour.price}</span>
                  <span className="text-xs text-gray-500"> / traveler</span>
                </div>
                <div className="text-right">
                  <span className="text-xs bg-accent/15 text-accent font-semibold px-2.5 py-1 rounded-full">
                    Best Price
                  </span>
                </div>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                
                {/* Date Picker */}
                <div>
                  <label className="text-xs font-bold text-dark uppercase block mb-1">Select Date</label>
                  <select 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary"
                  >
                    {tour.availableDates.map(date => (
                      <option key={date} value={date}>{date}</option>
                    ))}
                  </select>
                </div>

                {/* Travelers Count */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-dark uppercase block">Travelers</label>
                  
                  {/* Adults */}
                  <div className="flex justify-between items-center bg-bg px-3 py-2 rounded-lg border border-gray-100">
                    <div>
                      <span className="text-xs font-bold text-dark block">Adults</span>
                      <small className="text-[10px] text-gray-400">${tour.price} each</small>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        type="button" 
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-6 h-6 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center font-bold text-xs"
                      >-</button>
                      <span className="text-xs font-bold w-4 text-center">{adults}</span>
                      <button 
                        type="button" 
                        onClick={() => setAdults(Math.min(tour.maxTravelers, adults + 1))}
                        className="w-6 h-6 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center font-bold text-xs"
                      >+</button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex justify-between items-center bg-bg px-3 py-2 rounded-lg border border-gray-100">
                    <div>
                      <span className="text-xs font-bold text-dark block">Children</span>
                      <small className="text-[10px] text-gray-400">${Math.round(tour.price * 0.75)} each (25% off)</small>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        type="button" 
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-6 h-6 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center font-bold text-xs"
                      >-</button>
                      <span className="text-xs font-bold w-4 text-center">{children}</span>
                      <button 
                        type="button" 
                        onClick={() => setChildren(Math.min(tour.maxTravelers - adults, children + 1))}
                        className="w-6 h-6 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center font-bold text-xs"
                      >+</button>
                    </div>
                  </div>
                </div>

                {/* Price Breakdown Preview */}
                <div className="border-t border-gray-100 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-gray-500">
                    <span>Adults ({adults} × ${tour.price})</span>
                    <span>${adultSubtotal}</span>
                  </div>
                  {children > 0 && (
                    <div className="flex justify-between text-gray-500">
                      <span>Children ({children} × ${Math.round(tour.price * 0.75)})</span>
                      <span>${childSubtotal}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-500">
                    <span>VAT Tax (8%)</span>
                    <span>${tax}</span>
                  </div>
                  <hr className="border-dashed border-gray-100" />
                  <div className="flex justify-between font-bold text-sm text-dark">
                    <span>Estimated Total</span>
                    <span className="text-primary">${total}</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full btn-signup py-3 mt-4 text-center text-sm font-bold shadow-md"
                  style={{ cursor: 'pointer' }}
                >
                  Proceed to Book
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>

      {/* Lightbox for Gallery */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white text-3xl font-bold bg-white/10 hover:bg-white/20 w-12 h-12 rounded-full flex items-center justify-center"
            onClick={() => setLightboxImage(null)}
          >
            ✕
          </button>
          <img src={lightboxImage} alt="Large view" className="max-w-full max-h-[90vh] object-contain rounded-lg" />
        </div>
      )}

    </div>
  )
}
