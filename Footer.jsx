import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { showToast } from './Toast'
import { Facebook, Twitter, Linkedin, Youtube, Send } from 'lucide-react'

export const Footer = () => {
  const [email1, setEmail1] = useState('')
  const [email2, setEmail2] = useState('')

  const handleSubscribe = (email, setter) => {
    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@')) {
      showToast('Please enter a valid email address.')
      return
    }
    showToast(`🎉 Subscribed! Welcome to Wander World, ${trimmed.split('@')[0]}!`)
    setter('')
  }

  return (
    <footer className="footer font-poppins">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="logo logo--white text-white font-bold text-2xl mb-4">
            Wander World
          </div>
          <p className="text-sm leading-relaxed text-gray-300">
            Kalyanpur Kursi Road, Lucknow <br/>
            India, 226022
          </p>
          <p className="text-sm mt-2 text-gray-300">hello@wonderworld.com</p>
          
          <div className="social-links flex gap-2 mt-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-primary transition text-white text-xs"><Facebook size={14} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-primary transition text-white text-xs"><Twitter size={14} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-primary transition text-white text-xs"><Linkedin size={14} /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-primary transition text-white text-xs"><Youtube size={14} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h5 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Company</h5>
          <ul className="space-y-2">
            <li><Link to="/about" className="text-xs text-gray-400 hover:text-white transition">About Us</Link></li>
            <li><Link to="/faq" className="text-xs text-gray-400 hover:text-white transition">Careers</Link></li>
            <li><Link to="/about" className="text-xs text-gray-400 hover:text-white transition">Press</Link></li>
            <li><Link to="/search" className="text-xs text-gray-400 hover:text-white transition">Tour Guides</Link></li>
            <li><Link to="/blog" className="text-xs text-gray-400 hover:text-white transition">Blog</Link></li>
            <li><Link to="/offers" className="text-xs text-gray-400 hover:text-white transition">Affiliates</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Support</h5>
          <ul className="space-y-2">
            <li><Link to="/contact" className="text-xs text-gray-400 hover:text-white transition">Contact Us</Link></li>
            <li><Link to="/faq" className="text-xs text-gray-400 hover:text-white transition">FAQ</Link></li>
            <li><Link to="/terms" className="text-xs text-gray-400 hover:text-white transition">Privacy Policy</Link></li>
            <li><Link to="/terms" className="text-xs text-gray-400 hover:text-white transition">Terms of Service</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5 className="text-white font-semibold text-sm mb-2 uppercase tracking-wider">Newsletter</h5>
          <p className="text-xs text-gray-400 mb-2 leading-relaxed">Subscribe for travel tips and exclusive offers.</p>
          <div className="footer-subscribe flex mt-2 bg-white/10 rounded overflow-hidden">
            <input 
              type="email" 
              placeholder="Your email" 
              value={email1}
              onChange={(e) => setEmail1(e.target.value)}
              className="bg-transparent border-none text-white text-xs px-3 py-2 flex-1 focus:outline-none placeholder:text-gray-500"
            />
            <button 
              onClick={() => handleSubscribe(email1, setEmail1)}
              className="bg-primary hover:bg-primary-dark transition text-white px-3 py-2 flex items-center justify-center"
            >
              <Send size={14} />
            </button>
          </div>

          <h5 className="text-white font-semibold text-xs mt-6 mb-2 uppercase tracking-wider">Mobile App</h5>
          <div className="app-badges flex gap-2">
            <a href="https://apple.com" target="_blank" rel="noreferrer" className="text-[10px] bg-white/10 hover:bg-white/20 transition text-white px-3 py-1.5 rounded flex items-center gap-1 font-semibold">🍎 App Store</a>
            <a href="https://google.com" target="_blank" rel="noreferrer" className="text-[10px] bg-white/10 hover:bg-white/20 transition text-white px-3 py-1.5 rounded flex items-center gap-1 font-semibold">🤖 Google Play</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom container border-t border-white/5 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-2">
        <p>© 2026 WanderWorld. All rights reserved.</p>
        <p className="flex gap-4">
          <Link to="/terms" className="hover:text-white transition">Privacy Policy</Link>
          <span>·</span>
          <Link to="/terms" className="hover:text-white transition">Terms</Link>
        </p>
      </div>
    </footer>
  )
}
