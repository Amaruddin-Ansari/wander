import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useBookingStore } from '../store/bookingStore'
import { showToast } from '../components/Toast'
import { Briefcase, ArrowRight, Shield, ShieldCheck, Plane, Map } from 'lucide-react'

export const Booking = () => {
  const navigate = useNavigate()
  const { currentBooking, setCurrentBooking } = useBookingStore()

  // Form inputs
  const [leadName, setLeadName] = useState('')
  const [leadEmail, setLeadEmail] = useState('')
  const [leadPhone, setLeadPhone] = useState('')
  
  // Extras
  const [guide, setGuide] = useState(false)
  const [transfer, setTransfer] = useState(false)
  const [insurance, setInsurance] = useState(false)

  if (!currentBooking) {
    return (
      <div className="container py-24 text-center font-poppins bg-bg">
        <h2 className="text-xl font-bold text-dark mb-4">No Active Booking Session</h2>
        <button onClick={() => navigate('/search')} className="btn-signup">Browse Tours</button>
      </div>
    )
  }

  // Calculate pricing including extras
  const totalTravelers = currentBooking.adults + currentBooking.children
  
  let extrasCost = 0
  if (guide) extrasCost += 50
  if (transfer) extrasCost += (30 * totalTravelers)
  if (insurance) extrasCost += (15 * totalTravelers)

  const updatedSubtotal = currentBooking.pricing.subtotal + extrasCost
  const updatedTax = Math.round(updatedSubtotal * 0.08)
  const updatedTotal = updatedSubtotal + updatedTax

  const handleProceedToCheckout = (e) => {
    e.preventDefault()
    if (!leadName.trim() || !leadEmail.trim() || !leadPhone.trim()) {
      showToast('⚠️ Please complete all contact fields')
      return
    }

    const finalizedBooking = {
      ...currentBooking,
      leadPassenger: {
        name: leadName,
        email: leadEmail,
        phone: leadPhone
      },
      extras: {
        guide,
        transfer,
        insurance
      },
      pricing: {
        subtotal: updatedSubtotal,
        tax: updatedTax,
        total: updatedTotal
      }
    }

    setCurrentBooking(finalizedBooking)
    navigate('/checkout')
  }

  return (
    <div className="booking-page bg-bg py-10 font-poppins">
      <div className="container">
        
        {/* Progress Tracker */}
        <div className="flex justify-center items-center gap-4 mb-10 max-w-md mx-auto text-xs font-semibold">
          <div className="flex items-center gap-1.5 text-primary">
            <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</span>
            Customize
          </div>
          <div className="w-12 h-[2px] bg-gray-200"></div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-bold">2</span>
            Checkout
          </div>
          <div className="w-12 h-[2px] bg-gray-200"></div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-bold">3</span>
            Confirmation
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Details and Customizer */}
          <form onSubmit={handleProceedToCheckout} className="lg:col-span-2 space-y-6">
            
            {/* Contact Details */}
            <div className="bg-white p-6 rounded-radius shadow-card space-y-4">
              <h3 className="font-bold text-dark text-lg mb-2">Lead Passenger Contact</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter full name"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="Enter email address"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="Enter phone number"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Optional Extras */}
            <div className="bg-white p-6 rounded-radius shadow-card space-y-4">
              <h3 className="font-bold text-dark text-lg mb-2">Optional Trip Enhancements</h3>
              
              <div className="space-y-3">
                {/* Private Guide */}
                <label className={`flex justify-between items-center p-4 rounded-lg border transition cursor-pointer ${guide ? 'border-primary bg-primary/5' : 'border-gray-100 hover:bg-gray-50'}`}>
                  <div className="flex gap-3">
                    <input 
                      type="checkbox" 
                      checked={guide}
                      onChange={(e) => setGuide(e.target.checked)}
                      className="w-4 h-4 accent-primary self-center"
                    />
                    <div>
                      <span className="text-xs font-bold text-dark flex items-center gap-1"><Map size={14} className="text-primary" /> Private Local Tour Guide</span>
                      <p className="text-[10px] text-gray-400 mt-1">Get dedicated personalized insights and custom pacing during exploration.</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary font-poppins">+$50 / trip</span>
                </label>

                {/* Airport Shuttle */}
                <label className={`flex justify-between items-center p-4 rounded-lg border transition cursor-pointer ${transfer ? 'border-primary bg-primary/5' : 'border-gray-100 hover:bg-gray-50'}`}>
                  <div className="flex gap-3">
                    <input 
                      type="checkbox" 
                      checked={transfer}
                      onChange={(e) => setTransfer(e.target.checked)}
                      className="w-4 h-4 accent-primary self-center"
                    />
                    <div>
                      <span className="text-xs font-bold text-dark flex items-center gap-1"><Plane size={14} className="text-primary" /> Roundtrip Airport Shuttle Transfer</span>
                      <p className="text-[10px] text-gray-400 mt-1">Private chauffeur transport from airport to base hotel and back.</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary font-poppins">+$30 / person</span>
                </label>

                {/* Travel Insurance */}
                <label className={`flex justify-between items-center p-4 rounded-lg border transition cursor-pointer ${insurance ? 'border-primary bg-primary/5' : 'border-gray-100 hover:bg-gray-50'}`}>
                  <div className="flex gap-3">
                    <input 
                      type="checkbox" 
                      checked={insurance}
                      onChange={(e) => setInsurance(e.target.checked)}
                      className="w-4 h-4 accent-primary self-center"
                    />
                    <div>
                      <span className="text-xs font-bold text-dark flex items-center gap-1"><Shield size={14} className="text-primary" /> Premium Travel Cover Protection</span>
                      <p className="text-[10px] text-gray-400 mt-1">Covers medical emergencies, baggage loss, and 100% cancellation refunds.</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary font-poppins">+$15 / person</span>
                </label>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full btn-signup py-3.5 text-center text-sm font-bold shadow-md flex items-center justify-center gap-2"
              style={{ cursor: 'pointer' }}
            >
              Continue to Payment & Checkout <ArrowRight size={16} />
            </button>
          </form>

          {/* Sidebar Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-radius shadow-card border border-gray-100 space-y-4">
              <h3 className="font-bold text-dark text-base pb-3 border-b border-gray-100 flex items-center gap-2">
                <Briefcase size={16} className="text-primary" /> Trip Overview
              </h3>
              
              <div className="flex gap-3 pb-3 border-b border-gray-100">
                <img 
                  src={currentBooking.tourImage} 
                  alt={currentBooking.tourTitle} 
                  className="w-16 h-16 rounded-md object-cover flex-shrink-0"
                />
                <div>
                  <h4 className="font-bold text-dark text-xs leading-snug line-clamp-2">{currentBooking.tourTitle}</h4>
                  <span className="text-[10px] text-gray-400 block mt-1">🗓️ {currentBooking.date}</span>
                </div>
              </div>

              {/* Price break preview */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Base Price ({totalTravelers} travelers)</span>
                  <span>${currentBooking.pricing.subtotal}</span>
                </div>
                
                {extrasCost > 0 && (
                  <div className="flex justify-between text-gray-500 font-semibold">
                    <span>Trip Enhancements</span>
                    <span>+${extrasCost}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-500">
                  <span>VAT Tax (8%)</span>
                  <span>${updatedTax}</span>
                </div>
                
                <hr className="border-dashed border-gray-100" />
                <div className="flex justify-between font-bold text-sm text-dark">
                  <span>Total Amount</span>
                  <span className="text-primary">${updatedTotal}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
