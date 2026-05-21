import React, { useState } from 'react'
import { showToast } from '../components/Toast'
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from 'lucide-react'

const CONTACT_INFO = [
  { icon: MapPin, label: 'Address', value: 'Kalyanpur, Kursi Road, Lucknow\nIndia – 226022', color: 'text-primary' },
  { icon: Mail, label: 'Email', value: 'hello@wanderworld.com\nsupport@wanderworld.com', color: 'text-blue-500' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210\n+91 80000 12345', color: 'text-green-500' },
  { icon: Clock, label: 'Support Hours', value: 'Mon–Sat: 9AM–8PM IST\nSunday: 10AM–5PM IST', color: 'text-orange-500' },
]

export const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill in all required fields.')
      return
    }
    if (!form.email.includes('@')) {
      showToast('Please enter a valid email address.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      showToast('✅ Message sent! We\'ll reply within 24 hours.')
    }, 1200)
  }

  return (
    <div className="contact-page font-poppins min-h-[80vh]">
      {/* Hero */}
      <section className="bg-dark text-white py-16 text-center">
        <div className="container max-w-2xl mx-auto">
          <MessageCircle size={40} className="text-primary mx-auto mb-4" />
          <h1 className="font-head text-4xl font-bold mb-3">Get In Touch</h1>
          <p className="text-white/70 text-sm">
            Have a question about a tour, need help with a booking, or just want to say hello? We're here 7 days a week.
          </p>
        </div>
      </section>

      <section className="section bg-bg-light">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Contact Info Cards */}
            <div className="space-y-5">
              {CONTACT_INFO.map(item => (
                <div key={item.label} className="bg-white rounded-radius p-5 shadow-card border border-gray-100 flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-gray-50 ${item.color}`}>
                    <item.icon size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{item.label}</div>
                    <div className="text-sm font-semibold text-dark whitespace-pre-line">{item.value}</div>
                  </div>
                </div>
              ))}

              {/* Map Embed placeholder */}
              <div className="bg-white rounded-radius overflow-hidden shadow-card border border-gray-100 h-44">
                <iframe
                  title="Wander World Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.1!2d80.8722!3d26.8467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDUwJzQ4LjEiTiA4MMKwNTInMjMuOSJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white rounded-radius shadow-card border border-gray-100 p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="font-head font-bold text-dark text-2xl mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm mb-6">
                    Thanks for reaching out, <strong>{form.name}</strong>! We've received your message and will reply to <strong>{form.email}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                    className="bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-head font-bold text-dark text-2xl mb-1">Send Us a Message</h2>
                  <p className="text-gray-500 text-sm mb-6">Fill out the form below and our team will get back to you within 24 hours.</p>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                      <input
                        type="text" name="name" value={form.name} onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-dark focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email Address *</label>
                      <input
                        type="email" name="email" value={form.email} onChange={handleChange}
                        placeholder="john@email.com"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-dark focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Subject</label>
                      <select
                        name="subject" value={form.subject} onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-dark focus:outline-none focus:border-primary bg-white"
                      >
                        <option value="">Select a topic...</option>
                        <option>Booking Inquiry</option>
                        <option>Payment Issue</option>
                        <option>Tour Information</option>
                        <option>Cancellation & Refund</option>
                        <option>Partnership / Media</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Message *</label>
                      <textarea
                        name="message" value={form.message} onChange={handleChange}
                        rows={5} placeholder="Tell us how we can help you..."
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-dark focus:outline-none focus:border-primary resize-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-primary-dark transition text-sm disabled:opacity-70"
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <><Send size={15} /> Send Message</>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
