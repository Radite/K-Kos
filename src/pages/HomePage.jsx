import React, { useRef } from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import PartnersCarousel from '../components/PartnersCarousel'; // Import the updated component
import InstagramFeed from '../components/InstagramFeed'; // Import the new component

const HomePage = ({ setCurrentPage }) => {
    const productsRef = useRef(null);
    const scrollToProducts = () => {
        productsRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden pt-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-4" style={{ color: '#3a506b' }}>Handmade with Soul.<br/>Inspired by the Islands.</h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">Ceramics and swimwear designed for beauty, creativity, and freedom.</p>
            <button onClick={scrollToProducts} className="px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl" style={{ backgroundColor: '#d97b66' }}>
                Discover
            </button>
          </div>
      </section>

      {/* Intro Headline */}
      <section className="py-20 px-4 text-center bg-white">
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{color: '#3a506b'}}>Ceramics • Bikinis • Accessories, Made with Soul</h2>
            <p className="text-lg text-gray-600">Crafted with care in Turks & Caicos for your everyday rituals and escapes.</p>
            <button onClick={scrollToProducts} className="mt-6 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105" style={{ backgroundColor: '#efbf04', color: '#3a506b' }}>
                Explore the Collection
            </button>
        </div>
      </section>

{/* Featured Collections */}
<section ref={productsRef} className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
  <div className="max-w-7xl mx-auto">
    <div className="grid md:grid-cols-3 gap-8">
      {['Ceramics', 'Clothing', 'Stationery'].map((item, idx) => (
        <div 
          key={idx} 
          className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300" 
          onClick={() => setCurrentPage('gallery')}
        >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className={`h-full w-full bg-cover bg-center ${
                item === 'Ceramics' ? 'bg-[url(/ceramics.jpeg)]' :
                item === 'Clothing' ? 'bg-[url(/clothing.jpg)]' :
                'bg-[url(/stationery.jpg)]'
            }`}></div>
            <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">{item}</h3>
                <span className="flex items-center gap-2 font-semibold group-hover:gap-3 transition-all">
                  Shop Now <ArrowRight size={20}/>
                </span>
            </div>
        </div>
      ))}
    </div>
  </div>
</section>

      
      {/* Partners Carousel - NOW SMOOTH! */}
      <PartnersCarousel />

      {/* About KKOS Mini Story */}
      <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
<div className="grid grid-cols-2 gap-4">
    <div className="h-80 rounded-2xl bg-cover bg-center bg-[url(/ceramics.jpeg)]"></div>
    <div className="h-80 rounded-2xl bg-cover bg-center bg-[url(/clothing.jpg)] self-end"></div>
</div>
            <div>
              <h2 className="text-4xl font-bold mb-4" style={{color: '#3a506b'}}>The K'KOS Story</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  K'KOS is inspired by island life, blending timeless craftsmanship with modern design. Every piece reflects creativity, calm, and the freedom of our home in Turks & Caicos.
              </p>
              <button onClick={() => setCurrentPage('about')} className="flex items-center gap-2 font-semibold transition-all hover:gap-3" style={{ color: '#d97b66' }}>
                  Learn More About Us <ArrowRight size={20} />
              </button>
            </div>
        </div>
      </section>
      
      {/* Workshops & Events Teaser */}
      <section className="py-20 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-4" style={{color: '#3a506b'}}>Come Create With Us</h2>
              <p className="text-lg text-gray-600 mb-8">Join our community for hands-on workshops and unique island events.</p>
<div className="grid md:grid-cols-2 gap-4 mb-8">
    <div className="h-64 rounded-2xl bg-cover bg-center bg-[url(/ceramics.jpeg)]"></div>
    <div className="h-64 rounded-2xl bg-cover bg-center bg-[url(/clothing.jpg)]"></div>
</div>
              <button onClick={() => setCurrentPage('insights')} className="px-8 py-3 rounded-full font-semibold border-2 transition-all duration-300 hover:bg-gray-50" style={{ borderColor: '#3a8e8e', color: '#3a8e8e' }}>
                View All Events
              </button>
          </div>
      </section>

      {/* Instagram Feed - UPDATED */}
      <InstagramFeed />

      {/* Closing Statement */}
      <section className="py-16 text-center bg-white">
          <p className="text-2xl font-medium text-gray-700">At KKOS, every piece tells a story of creativity, beauty, and the island spirit.</p>
      </section>
    </div>
  );
};

export default HomePage;