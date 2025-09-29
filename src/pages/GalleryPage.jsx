import React, { useState, useEffect } from 'react';
import { ShoppingBag, Camera, Send } from 'lucide-react';

const GalleryPage = ({ setCurrentPage }) => {
  const [filter, setFilter] = useState('all');
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  const galleryItems = [
    { category: 'ceramics', title: 'Ocean Bowl', price: '$65', imageUrl: '/ceramics.jpeg' },
    { category: 'clothing', title: 'Coral Reef Bikini', price: '$95', imageUrl: '/clothing.jpg' },
    { category: 'ceramics', title: 'Sand Dune Vase', price: '$85', imageUrl: '/ceramics.jpeg' },
    { category: 'stationery', title: 'Shell Note Cards', price: '$35', imageUrl: '/stationery.jpg' },
    { category: 'ceramics', title: 'Tidal Mug Set', price: '$45', imageUrl: '/ceramics.jpeg' },
    { category: 'clothing', title: 'Sunset One-Piece', price: '$110', imageUrl: '/clothing.jpg' },
    { category: 'stationery', title: 'Island Life Journal', price: '$40', imageUrl: '/stationery.jpg' },
    { category: 'ceramics', title: 'Wave Plate Set', price: '$120', imageUrl: '/ceramics.jpeg' },
  ];
  
  const filteredItems = filter === 'all' ? galleryItems : galleryItems.filter(item => item.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>The World of KKOS</h1>
          <p className="text-xl text-gray-700">A glimpse into our creations, moments, and inspiration.</p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 px-4 bg-white sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          {['all', 'ceramics', 'clothing', 'stationery'].map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${filter === cat ? 'text-white shadow-lg transform scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`} style={filter === cat ? { backgroundColor: '#3a8e8e' } : {}}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f9f5f0' }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div key={idx} className="group cursor-pointer" style={{ animation: `fadeIn 0.6s ease forwards ${idx * 50}ms`, opacity: 0 }}>
              <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <p className="text-sm font-semibold mb-1" style={{ color: '#d97b66' }}>{item.category}</p>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <div className="flex justify-between items-center">
                    <p className="text-2xl font-bold" style={{ color: '#3a8e8e' }}>{item.price}</p>
                    <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ backgroundColor: '#E5C9A1' }} aria-label="Add to bag">
                      <ShoppingBag size={18} style={{ color: '#3a8e8e' }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Customer Spotlight */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#3a506b' }}>Our Community in Motion</h2>
            <p className="text-lg text-gray-600 mb-8">See how our ceramics and swimwear come to life with you.<br/>Share your moment → <strong>#kkoslife</strong></p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({length: 4}).map((_, i)=>(
                    <div key={i} className="relative aspect-square bg-gray-200 rounded-lg group overflow-hidden">
                        {/* CORRECTED LINE BELOW */}
                        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url('https://picsum.photos/500/500?random=${i+10}')`}}></div>
                        <div className="absolute inset-0 bg-black bg-opacity-50 p-4 flex items-end opacity-0 group-hover:opacity-100 transition-opacity">
                            <p className="text-white text-sm">"Absolutely in love with my new vase!" - @jess</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Community Invite CTA */}
      <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
          <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>{'Want to be featured?'}</h2>
              <p className="text-lg text-gray-600 mb-8">We love seeing you in KKOS. Share your moments with us and get featured on our website and social media.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold transition-all !text-white" style={{ backgroundColor: '#d97b66' }}><Camera size={20} />Follow us on Instagram @kkos</a>
                  <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold border-2" style={{ borderColor: '#3a8e8e', color: '#3a8e8e' }}><Send size={20} />Send us your photos via DM</a>
              </div>
          </div>
      </section>
      
       {/* Closing Section */}
       <section className="py-16 text-center bg-white">
          <button onClick={() => setCurrentPage('insights')} className="text-xl font-medium text-gray-700 hover:text-black transition-colors">
            Explore the stories that inspire these collections →
          </button>
      </section>
    </div>
  );
};

export default GalleryPage;