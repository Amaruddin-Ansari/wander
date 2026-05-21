import React, { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import toursData from '../data/tours.json'
import { TourCard } from '../components/TourCard'
import { Compass } from 'lucide-react'

const CATEGORIES = [
  { key: 'Adventure', label: 'Adventure', icon: '🏔️', desc: 'Thrilling outdoor experiences' },
  { key: 'City',      label: 'City Tours', icon: '🌆', desc: 'Urban sightseeing & exploration' },
  { key: 'Cultural',  label: 'Cultural',   icon: '🏛️', desc: 'History, art & local traditions' },
  { key: 'Cruise',    label: 'Day Cruises',icon: '⛵', desc: 'Sea, river & lake sailing' },
  { key: 'Nature',    label: 'Nature',     icon: '🌿', desc: 'Wildlife, forests & scenic walks' },
]

export const Categories = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialCat = searchParams.get('cat') || 'Adventure'
  const [activeCategory, setActiveCategory] = useState(initialCat)

  const filtered = toursData.filter(t =>
    t.type === activeCategory || t.tag === activeCategory
  )

  return (
    <div className="categories-page py-12 bg-bg-light font-poppins min-h-[80vh]">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="font-head text-4xl font-bold text-dark mb-3 flex items-center justify-center gap-3">
            <Compass size={34} className="text-primary" /> Explore by Category
          </h1>
          <p className="text-gray-500 text-sm">
            Choose a travel style and discover handpicked tours tailored to every kind of adventurer.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition border
                ${activeCategory === cat.key
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-white text-dark border-gray-200 hover:border-primary hover:text-primary'
                }`}
            >
              <span>{cat.icon}</span> {cat.label}
            </button>
          ))}
        </div>

        {/* Active Category Info Banner */}
        {CATEGORIES.filter(c => c.key === activeCategory).map(cat => (
          <div key={cat.key} className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl px-5 py-4 mb-8">
            <span className="text-3xl">{cat.icon}</span>
            <div>
              <h2 className="font-bold text-dark text-lg">{cat.label}</h2>
              <p className="text-gray-500 text-sm">{cat.desc} · <span className="text-primary font-bold">{filtered.length} tours available</span></p>
            </div>
          </div>
        ))}

        {/* Tour Grid */}
        {filtered.length > 0 ? (
          <div className="tours-grid">
            {filtered.map((tour, idx) => (
              <TourCard key={tour.id} tour={tour} index={idx} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-radius shadow-card border border-gray-100">
            <div className="text-5xl mb-4">🔭</div>
            <h3 className="font-bold text-dark text-xl mb-2">No tours in this category yet</h3>
            <p className="text-gray-500 text-sm mb-6">We're adding new tours regularly. Check back soon!</p>
            <button onClick={() => navigate('/search')} className="bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition text-sm">
              Browse All Tours
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
