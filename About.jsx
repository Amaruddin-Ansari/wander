import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Globe, Award, Users, Heart, Shield, Star, ArrowRight } from 'lucide-react'

const STATS = [
  { value: '50K+', label: 'Happy Travellers' },
  { value: '120+', label: 'Destinations' },
  { value: '800+', label: 'Tours Offered' },
  { value: '4.9★', label: 'Average Rating' },
]

const TEAM = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Arjun', bio: '15 years in travel. Visited 80+ countries.' },
  { name: 'Sofia Reyes', role: 'Head of Experiences', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sofia', bio: 'Curates every tour itinerary with passion.' },
  { name: 'Liam Zhang', role: 'Tech & Platform Lead', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Liam', bio: 'Makes booking seamless and delightful.' },
  { name: 'Aisha Kone', role: 'Customer Experience', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aisha', bio: '24/7 support so you never travel alone.' },
]

const VALUES = [
  { icon: Globe, title: 'Global Reach', desc: 'Curated tours across 6 continents and 120+ destinations.' },
  { icon: Shield, title: 'Safe & Trusted', desc: 'All tours are vetted for quality, safety, and authenticity.' },
  { icon: Heart, title: 'Traveller First', desc: 'We put your experience at the heart of every decision.' },
  { icon: Award, title: 'Award Winning', desc: 'Recognised by TripAdvisor and Lonely Planet for excellence.' },
]

export const About = () => {
  const navigate = useNavigate()
  return (
    <div className="about-page font-poppins min-h-[80vh]">
      {/* Hero */}
      <section className="relative bg-dark text-white py-24 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="About Wander World"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative container text-center max-w-3xl mx-auto">
          <span className="inline-block bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">Our Story</span>
          <h1 className="font-head text-4xl md:text-5xl font-bold mb-4 leading-tight">
            We Make the World<br /><em className="text-primary italic">Your Playground</em>
          </h1>
          <p className="text-white/80 text-base leading-relaxed">
            Founded in 2019, Wander World was born from a simple belief — that travel should be accessible, authentic, and extraordinary. We connect curious travellers with handpicked experiences in over 120 destinations worldwide.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-10">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {STATS.map(s => (
              <div key={s.label}>
                <div className="font-head text-4xl font-bold mb-1">{s.value}</div>
                <div className="text-white/80 text-sm font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Our Mission</span>
              <h2 className="font-head text-3xl font-bold text-dark mb-4">Travel That Transforms, Not Just Transports</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                We believe that the best journeys change you. That's why every tour we offer is crafted to go beyond sightseeing — immersing you in local culture, cuisine, history, and nature in ways that mass tourism never can.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Our network of local guides, curated accommodations, and small-group experiences ensures that you travel responsibly, authentically, and unforgettably.
              </p>
              <button
                onClick={() => navigate('/search')}
                className="flex items-center gap-2 bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition text-sm"
              >
                Start Exploring <ArrowRight size={15} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.pexels.com/photos/3889843/pexels-photo-3889843.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Travel 1" className="rounded-xl object-cover h-48 w-full" />
              <img src="https://images.pexels.com/photos/2029011/pexels-photo-2029011.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Travel 2" className="rounded-xl object-cover h-48 w-full mt-6" />
              <img src="https://images.pexels.com/photos/5724188/pexels-photo-5724188.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Travel 3" className="rounded-xl object-cover h-48 w-full -mt-6" />
              <img src="https://images.pexels.com/photos/29469326/pexels-photo-29469326.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Travel 4" className="rounded-xl object-cover h-48 w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-bg-light">
        <div className="container">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-head text-3xl font-bold text-dark mb-3">What We Stand For</h2>
            <p className="text-gray-500 text-sm">Our values guide every tour we design and every traveller we serve.</p>
          </div>
          <div className="why-grid">
            {VALUES.map(v => (
              <div key={v.title} className="why-card">
                <div className="why-icon"><v.icon size={26} className="text-primary mx-auto" /></div>
                <h4 className="font-bold text-dark mb-2">{v.title}</h4>
                <p className="text-xs text-gray-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-head text-3xl font-bold text-dark mb-3">Meet the Team</h2>
            <p className="text-gray-500 text-sm">Passionate travellers building the platform they always wished existed.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map(member => (
              <div key={member.name} className="bg-bg-light rounded-radius p-6 text-center border border-gray-100 hover:shadow-card transition">
                <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-full mx-auto mb-3 border-2 border-primary" />
                <h4 className="font-bold text-dark text-sm">{member.name}</h4>
                <p className="text-primary text-xs font-bold mb-2">{member.role}</p>
                <p className="text-gray-500 text-xs">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="newsletter">
        <div className="container newsletter-inner text-center">
          <h3 className="font-head text-2xl font-bold text-white mb-2">Ready to Start Your Adventure?</h3>
          <p className="text-white/80 text-sm mb-6">Browse 800+ tours across 120+ destinations and book with confidence.</p>
          <button
            onClick={() => navigate('/search')}
            className="bg-white text-primary font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition"
          >
            Explore All Tours →
          </button>
        </div>
      </section>
    </div>
  )
}
