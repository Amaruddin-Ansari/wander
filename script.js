/* =========================================================
   VISITOURS – script.js
   ========================================================= */

/* ---- DATA ---- */

const POPULAR_TOURS = [
  { id: 1, title: "Canyon Tours – Golden Arizona Sunset Experience", location: "Arizona, USA", days: 3, rating: 4.8, reviews: 212, price: 149, tag: "Adventure", img: " https://images.pexels.com/photos/30694521/pexels-photo-30694521.jpeg?_gl=1*13okq0a*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY1OTI3NjMkbzYkZzEkdDE3NzY1OTM3NDAkajU3JGwwJGgw"},
  { id: 2, title: "Iceland Northern Lights Walking Tour & Glacier Visit", location: "Reykjavik, Iceland", days: 5, rating: 4.9, reviews: 318, price: 399, tag: "Nature",img: " https://images.pexels.com/photos/5724188/pexels-photo-5724188.jpeg?_gl=1*6iwahy*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY1OTI3NjMkbzYkZzEkdDE3NzY1OTQ4MjIkajE4JGwwJGgw" },
  { id: 3, title: "Machu Picchu Inca Trail Adventure Trek 4-Day Tour", location: "Cusco, Peru", days: 4, rating: 4.7, reviews: 465, price: 289, tag: "Trekking", img: " https://images.pexels.com/photos/18662534/pexels-photo-18662534.jpeg?_gl=1*o7s6nd*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY1OTI3NjMkbzYkZzEkdDE3NzY1OTQ4ODkkajExJGwwJGgw" },
  { id: 4, title: "Amalfi Coast Private Sailing Tour with Lunch", location: "Amalfi, Italy", days: 1, rating: 4.9, reviews: 578, price: 179, tag: "Cruise",img: " https://images.pexels.com/photos/2998783/pexels-photo-2998783.jpeg?_gl=1*1evpftt*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY1OTI3NjMkbzYkZzEkdDE3NzY1OTQ5NTckajU5JGwwJGgw" },
];

const TRENDING_DESTINATIONS = [
  { name: "Bali", tours: "120+ Tours", img:"https://images.pexels.com/photos/35343781/pexels-photo-35343781.jpeg?_gl=1*1pqogxv*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzAkdDE3NzY2MjkzNzEkajYwJGwwJGgw" },
  { name: "Rome", tours: "98 Tours", img:"https://images.pexels.com/photos/32199907/pexels-photo-32199907.jpeg?_gl=1*a5p41q*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzIxMTQkajYwJGwwJGgw" },
  { name: "Thailand", tours: "150+ Tours", img:"https://images.pexels.com/photos/31188945/pexels-photo-31188945.jpeg?_gl=1*wjrf9i*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzIxOTEkajQ0JGwwJGgw" },
  { name: "Paris", tours: "88 Tours", img: "https://images.pexels.com/photos/34199634/pexels-photo-34199634.jpeg?_gl=1*t11huh*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzIyODEkajI4JGwwJGgw" },
  { name: "Bangkok", tours: "74 Tours",img: "https://images.pexels.com/photos/28984865/pexels-photo-28984865.jpeg?_gl=1*cecb77*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzIzNTckajQ1JGwwJGgw" },
];

const TOP_DEALS = [
  { name: "Europe", tag: "Save 15%", tours: "42+ Tours",img: "https://images.pexels.com/photos/18613232/pexels-photo-18613232.jpeg?_gl=1*sqlht8*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzI0MzMkajUzJGwwJGgw" },
  { name: "Asia", tag: "Save 20%", tours: "65+ Tours", img: "https://images.pexels.com/photos/30144943/pexels-photo-30144943.jpeg?_gl=1*1n8980g*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzM5NzIkajQ2JGwwJGgw" },
  { name: "Abu Dhabi", tag: "Save 10%", tours: "28 Tours", img: "https://images.pexels.com/photos/28406813/pexels-photo-28406813.jpeg?_gl=1*g62dn*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQwMjAkajYwJGwwJGgw" },
  { name: "Great Wall", tag: "Save 18%", tours: "19 Tours", img: "https://images.pexels.com/photos/35521703/pexels-photo-35521703.jpeg?_gl=1*fmlwez*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQxMDQkajU4JGwwJGgw" },
  { name: "Africa", tag: "Save 25%", tours: "37+ Tours", img: "https://images.pexels.com/photos/29469326/pexels-photo-29469326.jpeg?_gl=1*k7te0q*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQxNzYkajYwJGwwJGgw" },
  { name: "Croatia", tag: "Save 12%", tours: "31 Tours",img: "https://images.pexels.com/photos/15934035/pexels-photo-15934035.jpeg?_gl=1*15qqyrx*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQyMzckajYwJGwwJGgw"  },
];

const CITY_TOURS = [
  { id: 11, title: "New York City – Golden Skyline Night Tour by Bus", location: "New York, USA", days: 1, rating: 4.6, reviews: 890, price: 89, tag: "City",  img:"https://images.pexels.com/photos/15481199/pexels-photo-15481199.jpeg?_gl=1*1jyixt2*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQ1MDckajUxJGwwJGgw" },
  { id: 12, title: "Tokyo Street Food and Culture Full-Day Walking", location: "Tokyo, Japan", days: 1, rating: 4.8, reviews: 634, price: 65, tag: "Food",img: "https://images.pexels.com/photos/34013890/pexels-photo-34013890.jpeg?_gl=1*1njakj0*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQ1OTMkajQ0JGwwJGgw" },
  { id: 13, title: "Waterfront Walking Tour & Waterfront Valley Hike", location: "Sydney, Australia", days: 2, rating: 4.7, reviews: 421, price: 129, tag: "Scenic", img: " https://images.pexels.com/photos/19357854/pexels-photo-19357854.jpeg?_gl=1*s7vilm*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQ3MjUkajI1JGwwJGgw"},
  { id: 14, title: "All-Inclusive Open-Top Sightseeing Hop-On Hop-Off", location: "London, UK", days: 1, rating: 4.5, reviews: 1200, price: 42, tag: "City", img: "https://images.pexels.com/photos/16147203/pexels-photo-16147203.jpeg?_gl=1*om33xm*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzQ4MDkkajIyJGwwJGgw " },
];

const CULTURAL_TOURS = [
  { id: 21, title: "Cairo Pyramids & Sphinx – Half Day Private Guided", location: "Cairo, Egypt", days: 1, rating: 4.9, reviews: 762, price: 75, tag: "History", img: "https://images.pexels.com/photos/36505441/pexels-photo-36505441.jpeg?_gl=1*1gkzipg*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzU2ODckajUwJGwwJGgw " },
  { id: 22, title: "Kyoto Temples & Tea Ceremony Experience Tradition", location: "Kyoto, Japan", days: 1, rating: 4.9, reviews: 548, price: 95, tag: "Culture", img: "https://images.pexels.com/photos/16226321/pexels-photo-16226321.jpeg?_gl=1*pc2r9h*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzU3ODckajE5JGwwJGgw " },
  { id: 23, title: "Colosseum & Roman Forum Expert Guide Underground", location: "Rome, Italy", days: 1, rating: 4.8, reviews: 903, price: 59, tag: "History", img: " https://images.pexels.com/photos/36658966/pexels-photo-36658966.jpeg?_gl=1*s5ixan*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzU4OTMkajQ3JGwwJGgw" },
  { id: 24, title: "Santorini Sunset Photography & Wine Tasting Tour", location: "Santorini, Greece", days: 1, rating: 4.9, reviews: 387, price: 119, tag: "Art", img: "https://images.pexels.com/photos/1029011/pexels-photo-1029011.jpeg?_gl=1*1075pjv*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzU5NjMkajM4JGwwJGgw " },
];

const DAY_CRUISES = [
  { id: 31, title: "California Pacific Coast Whale-Watch Cruise at Sea", location: "San Diego, USA", days: 1, rating: 4.7, reviews: 512, price: 79, tag: "Cruise", img: "https://images.pexels.com/photos/831084/pexels-photo-831084.jpeg?_gl=1*1ii58is*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzYwNzkkajQ2JGwwJGgw " },
  { id: 32, title: "Iceland & Arctic North Touring Walking Boat", location: "Tromsø, Norway", days: 1, rating: 4.8, reviews: 329, price: 149, tag: "Arctic",img: "https://images.pexels.com/photos/30918602/pexels-photo-30918602.jpeg?_gl=1*1etkdmy*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzYyMjIkajQ4JGwwJGgw " },
  { id: 33, title: "Waterfront Walking Tour & Bay Cruise Combo Tour", location: "Cape Town, SA", days: 1, rating: 4.6, reviews: 278, price: 99, tag: "Safari", img: " https://images.pexels.com/photos/14419909/pexels-photo-14419909.jpeg?_gl=1*xgi4zm*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzY0OTEkajI1JGwwJGgw" },
  { id: 34, title: "All-Inclusive Luxury Dinner Cruise with Live Show", location: "Dubai, UAE", days: 1, rating: 4.9, reviews: 741, price: 189, tag: "Luxury", img: "https://images.pexels.com/photos/16092734/pexels-photo-16092734.jpeg?_gl=1*dqs0ta*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzYzOTckajUkbDAkaDA. "},
];

const ARTICLES = [
  { date: "12/07/2024 · Sun Bekele", category: "Adventure", title: "Exploring the Serengeti: A Wildlife Adventure in Tanzania", excerpt: "Embark on an unforgettable journey through one of Africa's most iconic national parks.", img: "https://images.pexels.com/photos/10222036/pexels-photo-10222036.jpeg?_gl=1*yd8h2z*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2MzcwNjEkajQwJGwwJGgw "},
  { date: "08/30/2024 · Tia Moore", category: "Culture", title: "Experiencing the Grandeur of a Masala Celebration", excerpt: "Dive into the colorful traditions and vibrant festivities of India's most beloved festival.", img: "https://images.pexels.com/photos/8240536/pexels-photo-8240536.png?_gl=1*10t5mcu*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2Mzc1MTkkajU1JGwwJGgw " },
  { date: "09/11/2024 · James Carter", category: "Beach", title: "How to Plan the Ultimate Sri Lanka Beach Luxury", excerpt: "Discover pristine shores, hidden coves, and spectacular reef diving spots along Sri Lanka's coast.", img: "https://images.pexels.com/photos/35511613/pexels-photo-35511613.jpeg?_gl=1*k5itxe*_ga*MTk5NDkwODA0OS4xNzcxOTI3NTUx*_ga_8JE65Q40S6*czE3NzY2MjkzNzEkbzckZzEkdDE3NzY2Mzc2NTMkajYkbDAkaDA. " },
];

/* ---- HELPERS ---- */

function starRating(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '★';
  if (half) stars += '½';
  return stars;
}

function createTourCard(tour, delay = 0) {
  const card = document.createElement('div');
  card.className = 'tour-card';
  card.style.animationDelay = `${delay}ms`;
  card.innerHTML = `
    <div class="tour-img">
      <span class="tour-tag">${tour.tag}</span>
      <img src="${tour.img}" alt="${tour.title}">
    </div>
    <div class="tour-body">
      <h3 class="tour-title">${tour.title}</h3>
      <div class="tour-meta">
        <span>📍 ${tour.location}</span>
        <span>🕐 ${tour.days}D</span>
      </div>
      <div class="tour-footer">
        <div class="tour-rating">
          <span>${starRating(tour.rating)}</span>
          <span style="color:var(--text-light);font-weight:400">(${tour.reviews})</span>
        </div>
        <div class="tour-price">
          <small>From </small>$${tour.price}
        </div>
      </div>
    </div>
  `;
  card.addEventListener('click', () => openModal(tour));
  return card;
}

function renderGrid(containerId, items, createFn) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  items.forEach((item, i) => {
    container.appendChild(createFn(item, i * 80));
  });
}

/* ---- RENDER FUNCTIONS ---- */

function renderPopularTours() {
  renderGrid('popularTours', POPULAR_TOURS, createTourCard);
}

function renderTrendingDest() {
  const container = document.getElementById('trendingDest');
  if (!container) return;
  container.innerHTML = '';
  TRENDING_DESTINATIONS.forEach((dest, i) => {
    const card = document.createElement('div');
    card.className = 'dest-card';
    card.style.animationDelay = `${i * 80}ms`;
    card.innerHTML = `
      <div class="dest-img"> <img src ="${dest.img}"> </div>
      <div class="dest-name">${dest.name}</div>
      <div class="dest-tours">${dest.tours}</div>
    `;
    container.appendChild(card);
  });
}

function renderTopDeals() {
  const container = document.getElementById('topDeals');
  if (!container) return;
  container.innerHTML = '';
  TOP_DEALS.forEach((deal, i) => {
    const card = document.createElement('div');
    card.className = 'deal-card';
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <div class="deal-img">
        <span class="deal-badge">${deal.tag}</span>
         <img src ="${deal.img}"> 
      </div>
      <div class="deal-body">
        <h4>${deal.name}</h4>
        <p>${deal.tours}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderArticles() {
  const container = document.getElementById('articles');
  if (!container) return;
  container.innerHTML = '';
  ARTICLES.forEach((art, i) => {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.style.animationDelay = `${i * 100}ms`;
    card.innerHTML = `
      <div class="article-img"> <img src = "${art.img}"> </div>
      <div class="article-body">
        <div class="article-meta">
          <span>📅 ${art.date}</span>
          <span>🏷️ ${art.category}</span>
        </div>
        <h4>${art.title}</h4>
        <p>${art.excerpt}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

/* ---- MODAL ---- */

function createModal() {
  const modal = document.createElement('div');
  modal.id = 'tourModal';
  modal.innerHTML = `
    <div class="modal-overlay" id="modalOverlay">
      <div class="modal-box">
        <button class="modal-close" id="modalClose">✕</button>
        <div class="modal-hero" id="modalHero"></div>
        <div class="modal-body">
          <div class="modal-tag" id="modalTag"></div>
          <h2 id="modalTitle"></h2>
          <div class="modal-meta" id="modalMeta"></div>
          <div class="modal-price-row">
            <div>
              <small>Starting from</small>
              <div class="modal-price" id="modalPrice"></div>
            </div>
            <button class="btn-book" id="btnBook">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const overlay = modal.querySelector('#modalOverlay');
  const closeBtn = modal.querySelector('#modalClose');
  const bookBtn = modal.querySelector('#btnBook');

  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  closeBtn.addEventListener('click', closeModal);
  bookBtn.addEventListener('click', () => { alert('Booking coming soon! 🚀'); });
}

function openModal(tour) {
  const modal = document.getElementById('tourModal');
  modal.querySelector('#modalHero').innerHTML=`<img src="${tour.img}" alt="${tour.title}" style="width:100%;height:100%;object-fit:cover;">`;
  modal.querySelector('#modalTag').textContent = tour.tag;
  modal.querySelector('#modalTitle').textContent = tour.title;
  modal.querySelector('#modalMeta').innerHTML = `
    <span>📍 ${tour.location}</span>
    <span>🕐 ${tour.days} Day${tour.days > 1 ? 's' : ''}</span>
    <span>⭐ ${tour.rating} (${tour.reviews} reviews)</span>
  `;
  modal.querySelector('#modalPrice').textContent = `$${tour.price}`;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  requestAnimationFrame(() => {
    modal.querySelector('.modal-overlay').style.opacity = '1';
    modal.querySelector('.modal-box').style.transform = 'scale(1)';
  });
}

function closeModal() {
  const modal = document.getElementById('tourModal');
  modal.querySelector('.modal-overlay').style.opacity = '0';
  modal.querySelector('.modal-box').style.transform = 'scale(0.9)';
  setTimeout(() => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }, 250);
}

/* ---- NAVBAR SCROLL ---- */

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const scrollTop = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 300) {
      scrollTop.classList.add('visible');
    } else {
      scrollTop.classList.remove('visible');
    }
  });

  scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- HAMBURGER ---- */

function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');

  btn.addEventListener('click', () => {
    links.classList.toggle('open');
    const spans = btn.querySelectorAll('span');
    if (links.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      btn.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

/* ---- SCROLL REVEAL ---- */

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section, .promo-banner, .keep-planning').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

/* ---- SEARCH ---- */

function initSearch() {
  const btn = document.querySelector('.btn-search');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const dest = document.querySelector('.search-field input')?.value.trim();
    if (dest) {
      showToast(`🔍 Searching for "${dest}"…`);
    } else {
      showToast('Please enter a destination first!');
    }
  });
}

/* ---- NEWSLETTER ---- */

function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form, .footer-subscribe');
  forms.forEach(form => {
    const btn = form.querySelector('button');
    const input = form.querySelector('input[type="email"]');
    if (btn && input) {
      btn.addEventListener('click', () => {
        const email = input.value.trim();
        if (!email || !email.includes('@')) {
          showToast('Please enter a valid email address.');
          return;
        }
        showToast(`🎉 Subscribed! Welcome to Visitours, ${email.split('@')[0]}!`);
        input.value = '';
      });
    }
  });
}

/* ---- TOAST ---- */

function showToast(msg) {
  let toast = document.getElementById('vToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'vToast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ---- INJECT MODAL + SCROLL-TOP + STYLES ---- */

function injectDynamicStyles() {
  const style = document.createElement('style');
  style.textContent = `
    /* Scroll reveal */
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .reveal.in-view { opacity: 1; transform: none; }

    /* Modal */
    #tourModal {
      display: none; position: fixed; inset: 0; z-index: 2000;
      align-items: center; justify-content: center;
    }
    .modal-overlay {
      position: absolute; inset: 0; background: rgba(26,29,59,0.7);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.25s ease;
    }
    .modal-box {
      background: #fff; border-radius: 20px; max-width: 480px; width: 90%;
      overflow: hidden; position: relative;
      transform: scale(0.9); transition: transform 0.25s ease;
      box-shadow: 0 24px 80px rgba(0,0,0,0.25);
    }
    .modal-close {
      position: absolute; top: 14px; right: 14px; width: 32px; height: 32px;
      background: rgba(255,255,255,0.9); border: none; border-radius: 50%;
      cursor: pointer; font-size: 0.85rem; font-weight: 700; z-index: 10;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.2s;
    }
    .modal-close:hover { background: #f0f0f0; }
    .modal-hero {
      height: 200px; background: linear-gradient(135deg, #5B6CF9, #9c3af5);
      display: flex; align-items: center; justify-content: center; font-size: 6rem;
    }
    .modal-body { padding: 24px; }
    .modal-tag {
      display: inline-block; background: var(--primary-light); color: var(--primary);
      border-radius: 6px; padding: 3px 12px; font-size: 0.78rem; font-weight: 700; margin-bottom: 10px;
    }
    .modal-body h2 { font-size: 1.15rem; color: var(--dark); margin-bottom: 12px; line-height: 1.4; }
    .modal-meta { display: flex; flex-wrap: wrap; gap: 12px; font-size: 0.82rem; color: var(--text-light); margin-bottom: 20px; }
    .modal-price-row { display: flex; align-items: center; justify-content: space-between; }
    .modal-price-row small { font-size: 0.75rem; color: var(--text-light); display: block; }
    .modal-price { font-size: 1.8rem; font-weight: 800; color: var(--primary); }
    .btn-book {
      background: var(--primary); color: #fff; border: none; border-radius: 10px;
      padding: 13px 30px; font-size: 0.95rem; font-weight: 700; cursor: pointer;
      transition: background 0.25s, transform 0.25s;
    }
    .btn-book:hover { background: var(--primary-dark); transform: scale(1.04); }

    /* Toast */
    #vToast {
      position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%) translateY(20px);
      background: var(--dark); color: #fff; padding: 12px 24px; border-radius: 50px;
      font-size: 0.9rem; font-weight: 600; white-space: nowrap; z-index: 9999;
      opacity: 0; pointer-events: none;
      transition: opacity 0.3s, transform 0.3s;
      box-shadow: 0 4px 24px rgba(0,0,0,0.2);
    }
    #vToast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  `;
  document.head.appendChild(style);
}

/* ---- SCROLL TOP BUTTON ---- */

function createScrollTop() {
  const btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.innerHTML = '↑';
  btn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(btn);
}

/* ---- INIT ---- */

document.addEventListener('DOMContentLoaded', () => {
  injectDynamicStyles();
  createScrollTop();
  createModal();

  renderPopularTours();
  renderTrendingDest();
  renderTopDeals();
  renderGrid('cityTours', CITY_TOURS, createTourCard);
  renderGrid('culturalTours', CULTURAL_TOURS, createTourCard);
  renderGrid('dayCruises', DAY_CRUISES, createTourCard);
  renderArticles();

  initNavbar();
  initHamburger();
  initScrollReveal();
  initSearch();
  initNewsletter();

  // Animate hero on load
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'none';
    }, 200);
  }
});
