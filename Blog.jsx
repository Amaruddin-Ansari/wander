import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import articlesData from '../data/articles.json'
import { Clock, ChevronRight, BookOpen } from 'lucide-react'
import { showToast } from '../components/Toast'

const EXTRA_ARTICLES = [
  { id: 'a4', title: 'Top 10 Hidden Beaches in Southeast Asia', category: 'Destinations', readTime: '6 min read', img: 'https://images.pexels.com/photos/1450372/pexels-photo-1450372.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'May 10, 2026', author: 'Priya Nair', excerpt: 'Beyond Bali and Phuket lie pristine shores that most tourists never discover. We travelled 3,000 miles to find them.' },
  { id: 'a5', title: 'How to Travel Europe on a Budget in 2026', category: 'Travel Tips', readTime: '8 min read', img: 'https://images.pexels.com/photos/2570063/pexels-photo-2570063.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'May 5, 2026', author: 'James Carter', excerpt: 'From InterRail passes to free museum days, here is the complete guide to experiencing Europe without breaking the bank.' },
  { id: 'a6', title: 'A First-Timer\'s Guide to Visiting Japan', category: 'Guides', readTime: '10 min read', img: 'https://images.pexels.com/photos/2014708/pexels-photo-2014708.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'Apr 28, 2026', author: 'Yuki Tanaka', excerpt: 'Language, customs, IC cards, and temple etiquette — everything you wish you knew before your first trip to Japan.' },
  { id: 'a7', title: 'Why Every Traveller Should Visit Morocco Once', category: 'Inspiration', readTime: '5 min read', img: 'https://images.pexels.com/photos/3889843/pexels-photo-3889843.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'Apr 20, 2026', author: 'Sara El Fassi', excerpt: 'From the blue city of Chefchaouen to the Sahara dunes at sunset — Morocco is a photographer\'s paradise.' },
  { id: 'a8', title: 'Safari Planning: When and Where to Go in Africa', category: 'Planning', readTime: '9 min read', img: 'https://images.pexels.com/photos/29469326/pexels-photo-29469326.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'Apr 15, 2026', author: 'David Osei', excerpt: 'Serengeti, Masai Mara, Kruger — discover which park matches your style and the best season for wildlife.' },
  { id: 'a9', title: 'The Ultimate Packing List for Long-Haul Flights', category: 'Travel Tips', readTime: '4 min read', img: 'https://images.pexels.com/photos/2833052/pexels-photo-2833052.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'Apr 8, 2026', author: 'Lena Fischer', excerpt: 'Neck pillows, noise-cancelling headphones, compression socks — what actually makes a difference on a 12-hour flight.' },
]

const CATEGORIES = ['All', 'Destinations', 'Travel Tips', 'Guides', 'Inspiration', 'Planning']

export const Blog = () => {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')
  const [newsletterEmail, setNewsletterEmail] = useState('')

  const allArticles = [...articlesData, ...EXTRA_ARTICLES]

  const filtered = activeCategory === 'All'
    ? allArticles
    : allArticles.filter(a => a.category === activeCategory)

  const featured = allArticles[0]
  const rest = filtered.slice(1)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!newsletterEmail.includes('@')) { showToast('Please enter a valid email.'); return }
    showToast(`🎉 Subscribed! Welcome, ${newsletterEmail.split('@')[0]}!`)
    setNewsletterEmail('')
  }

  return (
    <div className="blog-page py-12 bg-bg-light font-poppins min-h-[80vh]">
      <div className="container">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="font-head text-4xl font-bold text-dark mb-3 flex items-center justify-center gap-3">
            <BookOpen size={32} className="text-primary" /> Travel Articles
          </h1>
          <p className="text-gray-500 text-sm">
            Stories, guides, and inspiration to fuel your wanderlust. Written by travellers, for travellers.
          </p>
        </div>

        {/* Featured Article */}
        <div
          className="relative rounded-2xl overflow-hidden shadow-lg mb-12 cursor-pointer group"
          onClick={() => showToast(`📖 Opening: ${featured.title}`)}
        >
          <img src={featured.img} alt={featured.title} className="w-full h-72 md:h-96 object-cover group-hover:scale-105 transition duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <span className="inline-block bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mb-3">{featured.category}</span>
            <h2 className="font-head text-white text-2xl md:text-3xl font-bold leading-tight mb-2">{featured.title}</h2>
            <p className="text-white/80 text-sm mb-4 hidden md:block">{featured.excerpt}</p>
            <div className="flex items-center gap-4 text-white/60 text-xs font-semibold">
              <span>{featured.author}</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Clock size={12} />{featured.readTime}</span>
              <span>·</span>
              <span>{featured.date}</span>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition border
                ${activeCategory === cat
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-dark border-gray-200 hover:border-primary hover:text-primary'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="articles-grid mb-16">
          {filtered.map((article, idx) => (
            <div
              key={article.id}
              className="article-card bg-white rounded-radius shadow-card border border-gray-100 overflow-hidden cursor-pointer hover:shadow-lg transition duration-300 group"
              onClick={() => showToast(`📖 Opening: ${article.title}`)}
            >
              <div className="h-44 overflow-hidden">
                <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-5">
                <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold px-2.5 py-1 rounded-full mb-2 uppercase tracking-wide">{article.category}</span>
                <h3 className="font-bold text-dark text-sm leading-snug mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-gray-500 text-xs line-clamp-2 mb-3">{article.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-400 font-semibold border-t border-gray-100 pt-3">
                  <span>{article.author}</span>
                  <span className="flex items-center gap-1"><Clock size={11} />{article.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="newsletter bg-primary rounded-2xl px-6 py-10 text-center text-white">
          <h3 className="font-head text-2xl font-bold mb-2">Get Travel Inspiration Weekly</h3>
          <p className="text-white/80 text-sm mb-6">Join 50,000+ travellers who get our best stories and deals delivered to their inbox.</p>
          <form onSubmit={handleSubscribe} className="flex max-w-md mx-auto bg-white rounded-full overflow-hidden shadow-md">
            <input
              type="email"
              placeholder="Your email address"
              value={newsletterEmail}
              onChange={e => setNewsletterEmail(e.target.value)}
              className="flex-grow px-5 py-3 text-sm focus:outline-none border-none text-dark"
            />
            <button type="submit" className="bg-dark hover:bg-dark/90 transition px-6 text-white text-sm font-bold whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}
