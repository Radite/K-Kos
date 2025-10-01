import React, { useEffect } from 'react';

const InsightsPage = ({ setCurrentPage }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  const posts = [
    { category: 'Behind the Scenes', title: 'The Art of Slow Making', excerpt: 'Discover why we believe in taking our time to create each piece with intention and care.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500'  },
    { category: 'Sustainability', title: 'Our Journey to Zero Waste', excerpt: 'How we\'re working towards eliminating waste in our studio and packaging.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500'  },
    { category: 'Lifestyle & Inspiration', title: 'Colors of the Caribbean', excerpt: 'The vibrant palette of Turks & Caicos that inspires our designs.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500'  },
    { category: 'News & Updates', title: 'New Collection: Tidal Whispers', excerpt: 'An exclusive look at our latest ceramic and swimwear arrivals.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
        <div className="relative max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>From the Studio</h1>
            <p className="text-xl text-gray-700">Stories on creativity, sustainability, and the journey behind KKOS.</p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <article key={idx} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer" style={{ animation: `fadeIn 0.6s ease forwards ${idx * 100}ms`, opacity: 0 }}>
              <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3" style={{ backgroundColor: '#E5C9A1', color: '#3a506b' }}>{post.category}</span>
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#3a506b' }}>{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <button className="font-semibold transition-colors hover:underline" style={{ color: '#d97b66' }}>Read More →</button>
              </div>
            </article>
          ))}
        </div>
      </section>
      
      {/* Newsletter Signup */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Stay in the Loop</h2>
          <p className="text-lg text-gray-600 mb-6">Get first access to new collections, workshops, and behind-the-scenes stories.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-full border-2 border-gray-300 focus:outline-none focus:border-teal-500" />
            <button type="submit" className="px-8 py-3 rounded-full font-semibold text-white transition-all hover:shadow-lg" style={{ backgroundColor: '#3a8e8e' }}>Subscribe</button>
          </form>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 text-center" style={{backgroundColor: '#f9f5f0'}}>
        <button onClick={() => setCurrentPage('gallery')} className="text-xl font-medium text-gray-700 hover:text-black transition-colors">
          Explore our handmade collections →
        </button>
      </section>
    </div>
  );
};

export default InsightsPage;