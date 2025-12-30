
import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Menu as MenuIcon, ChevronRight, Star, Clock, Instagram, Twitter } from 'lucide-react';
import { CAFE_INFO, HIGHLIGHTS, MENU_DATA, REVIEWS } from './constants';
import { SectionWrapper } from './components/SectionWrapper';
import { HistoryChat } from './components/HistoryChat';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* Dynamic Header */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-6 py-4 flex justify-between items-center ${
        scrolled ? 'bg-white/90 backdrop-blur-md border-b border-black/10 py-3' : 'bg-transparent text-white'
      }`}>
        <div className="flex flex-col">
          <span className="text-xl font-bold uppercase tracking-tighter leading-none">{CAFE_INFO.name}</span>
          <span className="text-[10px] tracking-[0.2em] opacity-70">{CAFE_INFO.marathiName}</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-semibold uppercase tracking-widest">
          <button onClick={() => scrollTo('about')} className="hover:opacity-50 transition-opacity">Our Story</button>
          <button onClick={() => scrollTo('menu')} className="hover:opacity-50 transition-opacity">Menu</button>
          <button onClick={() => scrollTo('visit')} className="hover:opacity-50 transition-opacity">Visit</button>
        </div>
        <button 
          onClick={() => scrollTo('menu')}
          className={`px-6 py-2 border text-xs font-bold uppercase tracking-widest transition-all ${
            scrolled ? 'border-black bg-black text-white hover:bg-transparent hover:text-black' : 'border-white bg-transparent text-white hover:bg-white hover:text-black'
          }`}
        >
          Menu
        </button>
      </nav>

      {/* 1. Immersive Hero Section */}
      <section className="relative h-screen flex flex-col justify-end items-start px-6 md:px-20 pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 scale-110"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url(${CAFE_INFO.heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-4xl animate-fade-in-up">
          <h2 className="text-white text-lg md:text-xl font-medium mb-2 tracking-[0.3em] uppercase italic serif-font">
            {CAFE_INFO.marathiName}
          </h2>
          <h1 className="text-white text-7xl md:text-[10rem] font-bold uppercase leading-[0.85] tracking-tighter mb-8 serif-font">
            The Legend <br/> Of Pune
          </h1>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => scrollTo('menu')}
              className="px-10 py-5 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-black hover:text-white transition-all shadow-xl"
            >
              Explore Menu
            </button>
            <a 
              href={`https://www.google.com/maps/dir/?api=1&destination=${CAFE_INFO.coordinates.lat},${CAFE_INFO.coordinates.lng}`}
              target="_blank"
              className="px-10 py-5 border-2 border-white text-white font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all backdrop-blur-sm"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* 2. Floating Highlights Bar */}
      <div className="relative z-20 -mt-10 px-6 max-w-6xl mx-auto">
        <div className="bg-white border border-black/5 shadow-2xl p-6 md:p-10 flex flex-wrap justify-between items-center gap-8">
          {HIGHLIGHTS.map((h, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="p-3 bg-black text-white rounded-full">{h.icon}</div>
              <span className="text-xs font-bold uppercase tracking-widest">{h.title}</span>
            </div>
          ))}
          <div className="h-10 w-[1px] bg-black/10 hidden lg:block"></div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-bold">{CAFE_INFO.rating}</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">{CAFE_INFO.reviewsCount} Locals Agree</span>
          </div>
        </div>
      </div>

      {/* 3. Redesigned About Section (The Story) */}
      <SectionWrapper id="about" className="px-6 md:px-20 py-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-black/5 rounded-full blur-3xl"></div>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight serif-font">Since 1978, <br/> We've been serving <br/> more than just tea.</h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed mb-8">
            Vohuman isn't a cafe; it's a rite of passage for every Punekar. We stand as a beacon of the city's heritage, where time slows down over a hot bun maska and a steaming glass of Irani chai.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 group cursor-default">
              <div className="w-10 h-[2px] bg-black transition-all group-hover:w-16"></div>
              <span className="text-sm font-bold uppercase tracking-widest">Heritage Recipes</span>
            </div>
            <div className="flex items-center gap-4 group cursor-default">
              <div className="w-10 h-[2px] bg-black transition-all group-hover:w-16"></div>
              <span className="text-sm font-bold uppercase tracking-widest">Honest Ingredients</span>
            </div>
            <div className="flex items-center gap-4 group cursor-default">
              <div className="w-10 h-[2px] bg-black transition-all group-hover:w-16"></div>
              <span className="text-sm font-bold uppercase tracking-widest">Legendary Service</span>
            </div>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute inset-0 border-2 border-black translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500"></div>
          <img 
            src={CAFE_INFO.aboutImage} 
            alt="Cafe Interior" 
            className="w-full h-[600px] object-cover grayscale brightness-90 contrast-110"
          />
        </div>
      </SectionWrapper>

      {/* 4. Modern Visual Menu */}
      <section id="menu" className="bg-[#111111] text-white py-32 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div className="max-w-xl">
              <h2 className="text-6xl md:text-8xl font-bold mb-6 serif-font leading-none uppercase">The Visual <br/> Menu</h2>
              <p className="text-gray-400 text-lg">Every dish has a story. Hand-picked ingredients, time-tested methods, and the same love since day one.</p>
            </div>
            <span className="text-sm tracking-[0.4em] uppercase opacity-40 font-bold border-b border-white/20 pb-2">VOHUMAN SPECIALTIES</span>
          </div>

          <div className="space-y-32">
            {MENU_DATA.map((cat, idx) => (
              <div key={idx}>
                <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-widest mb-12 flex items-center gap-6">
                  {cat.title} <div className="h-[1px] flex-1 bg-white/10"></div>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {cat.items.map((item, iidx) => (
                    <div key={iidx} className="group flex flex-col md:flex-row gap-6 p-6 border border-white/5 hover:bg-white/5 transition-all duration-500 menu-card">
                      <div className="w-full md:w-48 h-48 overflow-hidden flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700"
                        />
                      </div>
                      <div className="flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-2xl font-bold uppercase tracking-tighter serif-font">{item.name}</h4>
                            <span className="text-xl font-light">{item.price}</span>
                          </div>
                          <p className="text-sm text-gray-400 font-light leading-relaxed">{item.description}</p>
                        </div>
                        <button className="text-[10px] font-bold uppercase tracking-[0.2em] mt-6 flex items-center gap-2 group-hover:gap-4 transition-all">
                          Order Now <ChevronRight size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Minimalist Reviews */}
      <SectionWrapper className="py-32 px-6">
        <h2 className="text-center text-4xl font-bold mb-20 serif-font italic leading-none uppercase">What they say <br/> about us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {REVIEWS.map((rev, idx) => (
            <div key={idx} className="p-10 bg-white border border-black/5 shadow-sm hover:shadow-xl transition-shadow group">
              <div className="flex gap-1 mb-6">
                {[...Array(rev.rating)].map((_, i) => <Star key={i} size={14} className="fill-black" />)}
              </div>
              <p className="text-xl serif-font italic mb-8 group-hover:opacity-70 transition-opacity">"{rev.text}"</p>
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">— {rev.name}</span>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* 6. Modern Footer / Visit Section */}
      <footer id="visit" className="bg-[#111111] text-white pt-32 pb-16 px-6 md:px-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-white/5 skew-x-12 translate-x-48 hidden lg:block"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
            <div>
              <h2 className="text-7xl font-bold mb-12 serif-font leading-none">Find us <br/> at the <br/> Millennium Star.</h2>
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <MapPin size={24} className="text-white/40" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2 opacity-50">Our Location</h4>
                    <p className="text-xl font-light max-w-sm">{CAFE_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <Phone size={24} className="text-white/40" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2 opacity-50">Say Hello</h4>
                    <p className="text-xl font-light">{CAFE_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <Clock size={24} className="text-white/40" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2 opacity-50">Visit Hours</h4>
                    <p className="text-xl font-light">Daily 6:00 AM — 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[600px] w-full grayscale contrast-125 brightness-75 border border-white/10 relative overflow-hidden group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.96913788753!2d73.87413647590897!3d18.53123686869687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c05077463f63%3A0x7d6b38c3527b134b!2sVohuman%20Cafe!5e0!3m2!1sen!2sin!4v1716383023454!5m2!1sen!2sin" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              ></iframe>
            </div>
          </div>
          
          <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <span className="text-3xl font-bold uppercase tracking-tighter serif-font">{CAFE_INFO.name}</span>
              <p className="text-[10px] tracking-[0.4em] text-white/40 mt-2 uppercase">ESTABLISHED 1978 — THE ORIGINAL PUNE VIBE</p>
            </div>
            <div className="flex gap-6">
              <Instagram size={20} className="hover:text-white/60 cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-white/60 cursor-pointer transition-colors" />
            </div>
            <p className="text-[10px] font-bold tracking-[0.1em] text-white/30 uppercase">© {new Date().getFullYear()} VOHUMAN CAFE</p>
          </div>
        </div>
      </footer>

      <HistoryChat />

      {/* Modern Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-6 right-6 md:hidden z-30">
        <div className="bg-black text-white p-2 rounded-full shadow-2xl border border-white/20 grid grid-cols-2 gap-2">
          <a href={`tel:${CAFE_INFO.phone}`} className="flex items-center justify-center gap-3 py-4 font-bold text-[10px] uppercase tracking-widest hover:bg-white/10 rounded-full transition-colors">
            <Phone size={14} /> Call
          </a>
          <button onClick={() => scrollTo('menu')} className="flex items-center justify-center gap-3 py-4 bg-white text-black font-bold text-[10px] uppercase tracking-widest rounded-full shadow-lg">
            <MenuIcon size={14} /> Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
