import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const FAQS = [
  {
    category: 'Bookings',
    items: [
      { q: 'How do I book a tour?', a: 'Browse our tours, click on one you love, select your date and number of travellers, then proceed to checkout. You can pay securely and receive your booking confirmation instantly.' },
      { q: 'Can I book for a group?', a: 'Absolutely! During the booking process you can select the number of adult and child travellers. For groups over 10, please contact us directly for a custom group quote.' },
      { q: 'How far in advance should I book?', a: 'We recommend booking at least 2–3 weeks in advance for popular tours. Some tours like the Inca Trail require permits months ahead. Always check the available dates on the tour page.' },
      { q: 'Do I need to create an account to book?', a: 'Yes, you need to register a free account to complete a booking. This allows you to manage your bookings, download tickets, and save tours to your wishlist.' },
    ]
  },
  {
    category: 'Payments & Pricing',
    items: [
      { q: 'What payment methods do you accept?', a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), as well as PayPal and bank transfers for group bookings. All payments are processed securely.' },
      { q: 'Are there any hidden fees?', a: 'No hidden fees. The price shown on the tour page is the final per-person price for the base tour. Optional extras like private guides, travel insurance, and airport transfers are clearly listed during checkout.' },
      { q: 'How do I apply a coupon code?', a: 'Enter your coupon code in the "Apply Promo Code" field on the checkout page before completing payment. The discount will be applied to your total instantly.' },
      { q: 'Is the price per person or total?', a: 'All prices listed are per person. The total cost is calculated based on the number of adult and child travellers you select during booking.' },
    ]
  },
  {
    category: 'Cancellations & Refunds',
    items: [
      { q: 'What is the cancellation policy?', a: 'Cancellations made more than 14 days before your tour date receive a full refund. Cancellations within 7–14 days receive 50% back. Within 7 days, tours are non-refundable. Travel insurance is recommended.' },
      { q: 'How do I cancel my booking?', a: 'Go to your Dashboard > My Bookings and click "Cancel" next to the booking you wish to cancel. Refunds are processed within 5–7 business days to your original payment method.' },
      { q: 'What if the tour operator cancels?', a: 'If we or the tour operator cancel a tour, you will receive a full refund plus a 10% voucher credit for a future Wander World booking. We will contact you immediately by email.' },
    ]
  },
  {
    category: 'Tour Experience',
    items: [
      { q: 'Are tours suitable for children?', a: 'Most tours are family-friendly with a reduced children\'s price. Some adventure tours like the Inca Trail have minimum age requirements. Check the tour page for specific age restrictions.' },
      { q: 'What languages are tours conducted in?', a: 'The majority of our tours are conducted in English. Many popular tours also offer guides in Spanish, French, Arabic, and Mandarin. Language options are listed on each tour page.' },
      { q: 'What should I bring on a tour?', a: 'Requirements vary by tour. Each tour page includes a packing suggestions section. Generally, bring comfortable walking shoes, water, sunscreen, and your booking confirmation (digital or printed).' },
      { q: 'Are meals included?', a: 'Meal inclusion varies by tour and is clearly listed in the "Included" section of each tour page. Most tours include meals only where specified. Breakfast is commonly included in multi-day packages.' },
    ]
  },
]

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false)
  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-200 ${open ? 'border-primary/40 shadow-sm' : 'border-gray-100'}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition"
      >
        <span className="font-semibold text-dark text-sm pr-4">{q}</span>
        <ChevronDown
          size={18}
          className={`text-primary flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  )
}

export const FAQ = () => {
  const navigate = useNavigate()
  return (
    <div className="faq-page font-poppins min-h-[80vh]">
      {/* Hero */}
      <section className="bg-dark text-white py-16 text-center">
        <div className="container max-w-2xl mx-auto">
          <HelpCircle size={40} className="text-primary mx-auto mb-4" />
          <h1 className="font-head text-4xl font-bold mb-3">Frequently Asked Questions</h1>
          <p className="text-white/70 text-sm">
            Everything you need to know about booking, payments, and travelling with Wander World.
          </p>
        </div>
      </section>

      <section className="section bg-bg-light">
        <div className="container max-w-3xl mx-auto">
          {FAQS.map((group) => (
            <div key={group.category} className="mb-10">
              <h2 className="font-head font-bold text-dark text-xl mb-4 flex items-center gap-2">
                <span className="w-2 h-6 bg-primary rounded-full inline-block"></span>
                {group.category}
              </h2>
              <div className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}

          {/* Still need help? */}
          <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-8 text-center mt-4">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="font-head font-bold text-dark text-xl mb-2">Still have questions?</h3>
            <p className="text-gray-500 text-sm mb-6">Our support team is available 7 days a week to help you plan the perfect trip.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate('/contact')}
                className="bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition text-sm"
              >
                Contact Us
              </button>
              <a
                href="mailto:hello@wanderworld.com"
                className="border border-gray-200 text-dark font-bold px-6 py-2.5 rounded-full hover:bg-gray-50 transition text-sm"
              >
                hello@wanderworld.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
