import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookingStore } from '../store/bookingStore'
import { useAuthStore } from '../store/authStore'
import { showToast } from '../components/Toast'
import { CreditCard, CheckCircle2, ChevronRight, Gift, Percent } from 'lucide-react'
import confetti from 'canvas-confetti'

export const Checkout = () => {
  const navigate = useNavigate()
  const { currentBooking, addBooking, setCurrentBooking } = useBookingStore()
  const { currentUser } = useAuthStore()

  // Coupon state
  const [couponCode, setCouponCode] = useState('')
  const [discountAmount, setDiscountAmount] = useState(0)
  const [appliedCoupon, setAppliedCoupon] = useState('')

  // Credit card details state
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCVV, setCardCVV] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!currentBooking) {
    return (
      <div className="container py-24 text-center font-poppins bg-bg">
        <h2 className="text-xl font-bold text-dark mb-4">No Booking in Process</h2>
        <button onClick={() => navigate('/search')} className="btn-signup">Browse Tours</button>
      </div>
    )
  }

  // Handle coupon checks
  const handleApplyCoupon = (e) => {
    e.preventDefault()
    const code = couponCode.trim().toUpperCase()

    if (appliedCoupon) {
      showToast('⚠️ A coupon code is already active!')
      return
    }

    let percent = 0
    if (code === 'SAVE20') percent = 0.20
    else if (code === 'EARLYBIRD') percent = 0.15
    else if (code === 'TURKEY26') percent = 0.10
    else if (code === 'EUROPE15') percent = 0.15
    else {
      showToast('❌ Invalid coupon code!')
      return
    }

    const discountVal = Math.round(currentBooking.pricing.total * percent)
    setDiscountAmount(discountVal)
    setAppliedCoupon(code)
    setCouponCode('')
    showToast(`🎉 Coupon ${code} applied! Saved $${discountVal}!`)
  }

  // Handle numeric format masks
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    value = value.match(/.{1,4}/g)?.join(' ') || value
    setCardNumber(value.substring(0, 19))
  }

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4)
    }
    setCardExpiry(value.substring(0, 5))
  }

  const handleCVVChange = (e) => {
    const value = e.target.value.replace(/\D/g, '')
    setCardCVV(value.substring(0, 3))
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault()

    if (cardNumber.length < 19) {
      showToast('⚠️ Please enter a valid 16-digit card number')
      return
    }
    if (cardExpiry.length < 5) {
      showToast('⚠️ Please enter expiry date (MM/YY)')
      return
    }
    if (cardCVV.length < 3) {
      showToast('⚠️ Please enter 3-digit CVV number')
      return
    }

    setIsSubmitting(true)
    
    // Simulate transaction delay
    setTimeout(() => {
      setIsSubmitting(false)

      const finalPrice = currentBooking.pricing.total - discountAmount
      
      const newBooking = addBooking({
        tourId: currentBooking.tourId,
        tourTitle: currentBooking.tourTitle,
        tourImage: currentBooking.tourImage,
        tourPrice: currentBooking.tourPrice,
        date: currentBooking.date,
        adults: currentBooking.adults,
        children: currentBooking.children,
        leadPassenger: currentBooking.leadPassenger,
        extras: currentBooking.extras,
        appliedCoupon,
        pricing: {
          subtotal: currentBooking.pricing.subtotal,
          discount: discountAmount,
          tax: currentBooking.pricing.tax,
          total: finalPrice
        },
        userId: currentUser ? currentUser.id : 'guest'
      })

      // Pop Confetti!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      })

      showToast('✈️ Booking confirmed successfully! Receipt emailed.')
      navigate(`/dashboard?booking_confirmed=true&id=${newBooking.id}`)
    }, 2500)
  }

  const basePrice = currentBooking.pricing.total
  const grandTotal = basePrice - discountAmount

  return (
    <div className="checkout-page bg-bg py-10 font-poppins">
      <div className="container">
        
        {/* Progress Tracker */}
        <div className="flex justify-center items-center gap-4 mb-10 max-w-md mx-auto text-xs font-semibold">
          <div className="flex items-center gap-1.5 text-primary">
            <span className="w-5 h-5 rounded-full border border-primary text-primary flex items-center justify-center font-bold">1</span>
            Customize
          </div>
          <div className="w-12 h-[2px] bg-primary"></div>
          <div className="flex items-center gap-1.5 text-primary">
            <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center font-bold">2</span>
            Checkout
          </div>
          <div className="w-12 h-[2px] bg-gray-200"></div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-bold">3</span>
            Confirmation
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Billing & Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Coupon Code Section */}
            <div className="bg-white p-6 rounded-radius shadow-card space-y-4">
              <h3 className="font-bold text-dark text-lg mb-2 flex items-center gap-2">
                <Gift size={20} className="text-primary" /> Promotional Discount Code
              </h3>
              
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter coupon (e.g. SAVE20)" 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  disabled={!!appliedCoupon}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary disabled:opacity-50"
                />
                <button 
                  type="submit" 
                  disabled={!couponCode || !!appliedCoupon}
                  className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-xs font-semibold font-poppins disabled:opacity-40"
                  style={{ cursor: 'pointer' }}
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="bg-green-50 text-green-700 text-xs font-semibold px-4 py-3 rounded-lg flex items-center gap-2">
                  <Percent size={14} /> Coupon Code "{appliedCoupon}" successfully applied!
                </div>
              )}
            </div>

            {/* Credit Card Payment Section */}
            <form onSubmit={handlePaymentSubmit} className="bg-white p-6 rounded-radius shadow-card space-y-4">
              <h3 className="font-bold text-dark text-lg mb-2 flex items-center gap-2">
                <CreditCard size={20} className="text-primary" /> Secure Credit Card Checkout
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Cardholder Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter name printed on card"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary"
                  />
                </div>
                
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Card Number</label>
                  <input 
                    type="text" 
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary font-mono tracking-widest"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Expiration Date</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Security Code (CVV)</label>
                    <input 
                      type="password" 
                      placeholder="123"
                      value={cardCVV}
                      onChange={handleCVVChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-xs bg-bg text-dark focus:outline-none focus:border-primary font-mono"
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full btn-signup py-3.5 mt-6 text-center text-sm font-bold shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                style={{ cursor: 'pointer' }}
              >
                {isSubmitting ? 'Processing Payment...' : `Complete Booking Payment ($${grandTotal})`}
              </button>
            </form>

          </div>

          {/* Checkout Review Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-radius shadow-card border border-gray-100 space-y-4">
              <h3 className="font-bold text-dark text-base pb-3 border-b border-gray-100">Booking Summary</h3>
              
              <div className="space-y-3 pb-3 border-b border-gray-100 text-xs text-gray-500">
                <div>
                  <span className="font-bold text-dark block">{currentBooking.tourTitle}</span>
                  <span className="block mt-1">🗓️ {currentBooking.date}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lead Passenger:</span>
                  <span className="font-semibold text-dark">{currentBooking.leadPassenger.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Travelers:</span>
                  <span className="font-semibold text-dark">{currentBooking.adults + currentBooking.children}</span>
                </div>
              </div>

              {/* Price details */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal + Addons</span>
                  <span>${currentBooking.pricing.subtotal}</span>
                </div>
                
                <div className="flex justify-between text-gray-500">
                  <span>VAT Tax (8%)</span>
                  <span>${currentBooking.pricing.tax}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}
                
                <hr className="border-dashed border-gray-100" />
                <div className="flex justify-between font-bold text-sm text-dark">
                  <span>Total Payment</span>
                  <span className="text-primary">${grandTotal}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
