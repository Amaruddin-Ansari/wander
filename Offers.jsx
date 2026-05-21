import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import offersData from '../data/offers.json'
import { showToast } from '../components/Toast'
import { useBookingStore } from '../store/bookingStore'
import { Tag, Clock, ArrowRight } from 'lucide-react'

const EXTRA_OFFERS = [
  { id: 'o4', badge: 'Flash Deal', title: 'Last Minute Bali Package – 3 Nights', code: 'BALI30', colorClass: 'offer-card--orange', img: '🌴', discount: '30% OFF', expires: '2 days left', desc: 'Sun, surf and luxury villas at unbeatable prices.' },
  { id: 'o5', badge: 'Members Only', title: 'Europe Grand Tour – 10 Days', code: 'EUROPE15', colorClass: 'offer-card--blue', img: '🏰', discount: '15% OFF', expires: '5 days left', desc: 'Explore Paris, Rome, Amsterdam and more.' },
  { id: 'o6', badge: 'Hot Deal', title: 'Safari Adventure Tanzania', code: 'SAFARI25', colorClass: 'offer-card--purple', img: '🦁', discount: '25% OFF', expires: '7 days left', desc: 'Witness the great migration up close.' },
  { id: 'o7', badge: 'Early Bird', title: 'Japan Cherry Blossom Tour', code: 'JAPAN20', colorClass: 'offer-card--orange', img: '🌸', discount: '20% OFF', expires: '10 days left', desc: 'Spring sakura season with cultural experiences.' },
  { id: 'o8', badge: 'New', title: 'Dubai Luxury Weekend Escape', code: 'DUBAI10', colorClass: 'offer-card--blue', img: '🏙️', discount: '10% OFF', expires: '14 days left', desc: 'Burj Khalifa views, desert safari, and fine dining.' },
  { id: 'o9', badge: 'Bundle', title: 'Thailand Beach & Culture Combo', code: 'THAI20', colorClass: 'offer-card--purple', img: '🐘', discount: '20% OFF', expires: '3 days left', desc: 'Bangkok temples by day, Phuket beaches by night.' },
]

export const Offers = () => {
  const navigate = useNavigate()
  const setSearchParams = useBookingStore(state => state.setSearchParams)
  const [copiedCode, setCopiedCode] = useState(null)

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code).catch(() => {})
    setCopiedCode(code)
    showToast(`✅ Coupon code "${code}" copied! Use it at checkout.`)
    setTimeout(() => setCopiedCode(null), 3000)
  }

  const handleBookNow = (code) => {
    setSearchParams({ query: '' })
    showToast(`🏷️ Code "${code}" is ready — apply it at checkout!`)
    navigate('/search')
  }

  return (
    <div className="offers-page py-12 bg-bg-light font-poppins min-h-[80vh]">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="font-head text-4xl font-bold text-dark mb-3 flex items-center justify-center gap-3">
            <Tag size={32} className="text-primary" /> Special Offers
          </h1>
          <p className="text-gray-500 text-sm">
            Exclusive deals and limited-time promotions for every type of traveller. Use the coupon codes below at checkout!
          </p>
        </div>

        {/* Offers Grid */}
        <div className="offers-grid mb-16">
          {offersData.map((offer) => (
            <div key={offer.id} className={`offer-card ${offer.colorClass}`}>
              {offer.badge && <div className="offer-badge">{offer.badge}</div>}
              <p className="font-bold text-lg leading-snug mb-1">{offer.title}</p>
              <button onClick={() => handleBookNow(offer.code)} className="btn-offer font-bold">{offer.btnText}</button>
              <div className="offer-img select-none">{offer.img}</div>
            </div>
          ))}
        </div>

        {/* Extended Deal Cards */}
        <h2 className="font-head text-2xl font-bold text-dark mb-6">All Current Promotions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXTRA_OFFERS.map((offer) => (
            <div key={offer.id} className="bg-white rounded-radius shadow-card border border-gray-100 overflow-hidden hover:shadow-lg transition duration-300">
              <div className="bg-primary/5 px-6 py-5 border-b border-gray-100 flex items-start justify-between">
                <div>
                  <span className="inline-block bg-primary text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-2">{offer.badge}</span>
                  <h3 className="font-bold text-dark text-sm leading-snug">{offer.title}</h3>
                </div>
                <span className="text-3xl ml-3 select-none">{offer.img}</span>
              </div>
              <div className="px-6 py-4">
                <p className="text-gray-500 text-xs mb-3">{offer.desc}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-primary font-bold text-lg">{offer.discount}</span>
                  <span className="flex items-center gap-1 text-orange-500 text-xs font-bold">
                    <Clock size={12} /> {offer.expires}
                  </span>
                </div>
                <div className="bg-gray-50 border border-dashed border-gray-200 rounded-lg px-4 py-2.5 flex items-center justify-between mb-4">
                  <span className="font-mono font-bold text-dark text-sm tracking-widest">{offer.code}</span>
                  <button
                    onClick={() => handleCopyCode(offer.code)}
                    className={`text-xs font-bold px-3 py-1 rounded-md transition ${copiedCode === offer.code ? 'bg-green-500 text-white' : 'bg-primary text-white hover:bg-primary-dark'}`}
                  >
                    {copiedCode === offer.code ? '✓ Copied' : 'Copy'}
                  </button>
                </div>
                <button
                  onClick={() => handleBookNow(offer.code)}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white font-bold text-sm py-2.5 rounded-lg hover:bg-primary-dark transition"
                >
                  Book & Apply Code <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* T&C Note */}
        <p className="text-center text-gray-400 text-xs mt-10">
          * Offers subject to availability. Coupon codes applied at checkout. Cannot be combined with other promotions. Terms apply.
        </p>
      </div>
    </div>
  )
}
