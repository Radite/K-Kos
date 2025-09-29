import React, { useEffect, useState } from 'react';

const InsightsPage = ({ setCurrentPage }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);
  const [filter, setFilter] = useState('all');

  const posts = [
    { category: 'Behind the Scenes', title: 'The Art of Slow Making', excerpt: 'Discover why we believe in taking our time to create each piece with intention and care.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500'  },
    { category: 'Sustainability', title: 'Our Journey to Zero Waste', excerpt: 'How we\'re working towards eliminating waste in our studio and packaging.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500'  },
    { category: 'Lifestyle & Inspiration', title: 'Colors of the Caribbean', excerpt: 'The vibrant palette of Turks & Caicos that inspires our designs.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500'  },
    { category: 'News & Updates', title: 'New Collection: Tidal Whispers', excerpt: 'An exclusive look at our latest ceramic and swimwear arrivals.', imageUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500' },
  ];
  
  const filteredPosts = filter === 'all' ? posts : posts.filter(p => p.category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-') === filter);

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

      {/* Filter/Categories */}
      <section className="py-8 px-4 bg-white sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          {['all', 'behind-the-scenes', 'sustainability', 'lifestyle-inspiration', 'news-updates'].map(cat => (
            // UPDATED LINE BELOW
            <button key={cat} onClick={() => setFilter(cat)} className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`} style={filter === cat ? { backgroundColor: '#3a8e8e' } : {}}>
              {cat.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f9f5f0' }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <article key={idx} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
              <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <span className="text-sm font-semibold" style={{ color: '#efbf04' }}>{post.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <span className="font-semibold text-sm" style={{color: '#d97b66'}}>Read More →</span>
              </div>
            </article>
          ))}
        </div>
      </section>


    </div>
  );
};

export default InsightsPage;