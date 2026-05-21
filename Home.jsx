import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toursData from '../data/tours.json'
import destsData from '../data/destinations.json'
import offersData from '../data/offers.json'
import articlesData from '../data/articles.json'
import { TourCard } from '../components/TourCard'
import { DestinationCard } from '../components/DestinationCard'
import { ArticleCard } from '../components/ArticleCard'
import { useBookingStore } from '../store/bookingStore'
import { showToast } from '../components/Toast'
import { Search, MapPin, Calendar, Compass, ArrowRight } from 'lucide-react'

export const Home = () => {
  const navigate = useNavigate()
  const setSearchParams = useBookingStore(state => state.setSearchParams)
  
  // Search inputs
  const [where, setWhere] = useState('')
  const [when, setWhen] = useState('')
  const [type, setType] = useState('All Types')

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('')

  // Filter tour segments matching script.js logic
  const popularTours = toursData.filter(t => [1, 2, 3, 4].includes(t.id))
  const cityTours = toursData.filter(t => [11, 12, 13, 14].includes(t.id))
  const culturalTours = toursData.filter(t => [21, 22, 23, 24].includes(t.id))
  const dayCruises = toursData.filter(t => [31, 32, 33, 34].includes(t.id))

  // Render deals segment (croatia, africa, etc. from script.js)
  const topDeals = [
    { id: 'deal-1', name: "Europe", tag: "Save 15%", tours: "42+ Tours", img: "https://images.pexels.com/photos/18613232/pexels-photo-18613232.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 'deal-2', name: "Asia", tag: "Save 20%", tours: "65+ Tours", img: "https://images.pexels.com/photos/30144943/pexels-photo-30144943.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 'deal-3', name: "Abu Dhabi", tag: "Save 10%", tours: "28 Tours", img: "https://images.pexels.com/photos/28406813/pexels-photo-28406813.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 'deal-4', name: "Great Wall", tag: "Save 18%", tours: "19 Tours", img: "https://images.pexels.com/photos/35521703/pexels-photo-35521703.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 'deal-5', name: "Africa", tag: "Save 25%", tours: "37+ Tours", img: "https://images.pexels.com/photos/29469326/pexels-photo-29469326.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 'deal-6', name: "Croatia", tag: "Save 12%", tours: "31 Tours", img: "https://images.pexels.com/photos/15934035/pexels-photo-15934035.jpeg?auto=compress&cs=tinysrgb&w=400"  }
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    setSearchParams({
      query: where,
      date: when,
      type: type
    })
    navigate(`/search?query=${encodeURIComponent(where)}&date=${when}&type=${type}`)
  }

  const handleOfferClick = (offer) => {
    showToast(`🏷️ Promo applied: ${offer.code}! Searching matching deals...`)
    setSearchParams({ query: '', type: 'All Types' })
    navigate('/search')
  }

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    const email = newsletterEmail.trim()
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.')
      return
    }
    showToast(`🎉 Subscribed! Welcome to Wander World, ${email.split('@')[0]}!`)
    setNewsletterEmail('')
  }

  return (
    <div className="home-page font-poppins">
      
      {/* ========== HERO ========== */}
      <section className="hero"> 
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-travel-destination-of-a-temple-in-bali-43180-large.mp4" type="video/mp4" />
          <source src="image/14610977_3840_2160_30fps.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-black/10 z-0"></div>

        <div className="hero-content container relative z-10">
          <h1 className="hero-title select-none">
            Find Next Place<br />
            <em className="text-primary italic">To Visit</em>
          </h1>
          <p className="hero-sub text-white/95 font-semibold drop-shadow-md text-base mb-8">
            Discover amazing destinations around the world with our curated travel experiences
          </p>
          
          <form onSubmit={handleSearch} className="search-bar">
            <div className="search-field">
              <label className="flex items-center gap-1"><MapPin size={10} /> Where</label>
              <input 
                type="text" 
                placeholder="Search destination..." 
                value={where}
                onChange={(e) => setWhere(e.target.value)}
              />
            </div>
            <div className="search-field">
              <label className="flex items-center gap-1"><Calendar size={10} /> When</label>
              <input 
                type="date" 
                value={when}
                onChange={(e) => setWhen(e.target.value)}
              />
            </div>
            <div className="search-field">
              <label className="flex items-center gap-1"><Compass size={10} /> Trip Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-transparent focus:outline-none">
                <option value="All Types">All Types</option>
                <option value="Adventure">Adventure</option>
                <option value="Cultural">Cultural</option>
                <option value="Nature">Nature</option>
                <option value="Cruise">Cruise</option>
                <option value="City">City</option>
              </select>
            </div>
            <button type="submit" className="btn-search flex items-center justify-center gap-1">
              <Search size={16} /> Search
            </button>
          </form>
        </div>
      </section>

      {/* ========== SPECIAL OFFERS ========== */}
      <section className="section offers-section">
        <div className="container">
          <div className="section-header">
            <h2>Special Offers</h2>
            <Link to="/offers" className="view-all">View All →</Link>
          </div>
          <div className="offers-grid">
            {offersData.map((offer) => (
              <div key={offer.id} className={`offer-card ${offer.colorClass}`}>
                {offer.badge && <div className="offer-badge">{offer.badge}</div>}
                <p className="font-bold text-lg leading-snug">{offer.title}</p>
                <button onClick={() => handleOfferClick(offer)} className="btn-offer font-bold">
                  {offer.btnText}
                </button>
                <div className="offer-img select-none">{offer.img}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== POPULAR TOURS ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Find Popular Tours</h2>
            <Link to="/categories?cat=Adventure" className="view-all">View All →</Link>
          </div>
          <div className="tours-grid">
            {popularTours.map((tour, idx) => (
              <TourCard key={tour.id} tour={tour} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== TRENDING DESTINATIONS ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Trending Destinations</h2>
            <Link to="/destinations" className="view-all">Show More →</Link>
          </div>
          <div className="dest-grid">
            {destsData.map((dest, idx) => (
              <DestinationCard key={dest.id} dest={dest} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== TOP DEALS ========== */}
      <section className="section deals-section">
        <div className="container">
          <div className="section-header">
            <h2>Top Deals Worldwide</h2>
            <Link to="/offers" className="view-all">View All →</Link>
          </div>
          <div className="deals-grid">
            {topDeals.map((deal, idx) => (
              <div 
                key={deal.id} 
                className="deal-card" 
                style={{ animationDelay: `${idx * 60}ms` }}
                onClick={() => {
                  setSearchParams({ query: deal.name })
                  navigate(`/search?query=${encodeURIComponent(deal.name)}`)
                }}
              >
                <div className="deal-img">
                  <span className="deal-badge">{deal.tag}</span>
                  <img src={deal.img} alt={deal.name} className="w-full h-full object-cover" /> 
                </div>
                <div className="deal-body">
                  <h4 className="font-bold text-dark text-sm">{deal.name}</h4>
                  <p className="text-gray-400 text-xs">{deal.tours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CITY TOURS ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>City Tours</h2>
            <Link to="/categories?cat=City" className="view-all">View All →</Link>
          </div>
          <div className="tours-grid">
            {cityTours.map((tour, idx) => (
              <TourCard key={tour.id} tour={tour} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== CULTURAL TOURS ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Cultural Tours</h2>
            <Link to="/categories?cat=Culture" className="view-all">View All →</Link>
          </div>
          <div className="tours-grid">
            {culturalTours.map((tour, idx) => (
              <TourCard key={tour.id} tour={tour} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== PROMO BANNER ========== */}
      <section className="promo-banner">
        <div className="container promo-inner">
          <div className="promo-text">
            <h3 className="font-head text-2xl font-bold text-dark mb-2">7 Reasons to Plan a Trip to Luxes in 2024</h3>
            <p className="text-gray-600 text-sm mb-4">Explore remarkable experiences, breathtaking landscapes. Start your adventure now!</p>
            <Link to="/search" className="btn-promo text-sm font-semibold">Find Out More</Link>
          </div>
          <div className="promo-img select-none">🗺️</div>
        </div>
      </section>

      {/* ========== DAY CRUISES ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Day Cruises</h2>
            <Link to="/categories?cat=Cruise" className="view-all">View All →</Link>
          </div>
          <div className="tours-grid">
            {dayCruises.map((tour, idx) => (
              <TourCard key={tour.id} tour={tour} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== KEEP PLANNING BANNER ========== */}
      <section className="keep-planning">
        <div className="container keep-inner">
          <div>
            <h3 className="font-head text-2xl font-bold text-dark mb-2">Keep on Planning</h3>
            <p className="text-gray-600 text-sm mb-4">Find your dream destination and make unforgettable memories.</p>
            <Link to="/search" className="btn-keep text-sm font-semibold">Start Now</Link>
          </div>
          <div className="keep-img select-none">🏙️</div>
        </div>
      </section>

      {/* ========== WHY CHOOSE ========== */}
      <section className="section why-section">
        <div className="container">
          <h2 className="why-title font-head text-center text-3xl font-bold mb-10 text-dark">Why choose Tours?</h2>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon select-none">✈️</div>
              <h4 className="font-bold text-dark mb-2">Effortless Travel</h4>
              <p className="text-xs text-gray-500">Book flights, hotels, and tours all in one place with complete ease.</p>
            </div>
            <div className="why-card">
              <div className="why-icon select-none">🌟</div>
              <h4 className="font-bold text-dark mb-2">Millions of Reviews</h4>
              <p className="text-xs text-gray-500">Read honest traveller reviews to make the best travel decisions.</p>
            </div>
            <div className="why-card">
              <div className="why-icon select-none">🛡️</div>
              <h4 className="font-bold text-dark mb-2">Quality Guaranteed</h4>
              <p className="text-xs text-gray-500">Every tour is vetted for quality so you can travel with confidence.</p>
            </div>
            <div className="why-card">
              <div className="why-icon select-none">📞</div>
              <h4 className="font-bold text-dark mb-2">24/7 Support</h4>
              <p className="text-xs text-gray-500">Our team is always available to assist you wherever you are in the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TRAVEL ARTICLES ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Travel Articles</h2>
            <Link to="/blog" className="view-all">View All →</Link>
          </div>
          <div className="articles-grid">
            {articlesData.map((art, idx) => (
              <ArticleCard key={art.id} article={art} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== NEWSLETTER ========== */}
      <section className="newsletter">
        <div className="container newsletter-inner flex flex-col items-center">
          <p className="text-white text-base font-semibold mb-4">Signup to our emails and never miss any offers</p>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-form flex max-w-md w-full bg-white rounded-full overflow-hidden shadow-md">
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-grow px-5 py-3 text-sm focus:outline-none border-none text-dark"
            />
            <button type="submit" className="bg-dark hover:bg-dark/95 transition px-6 text-white text-sm font-bold">
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  )
}
