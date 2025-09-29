import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const PressPage = ({ setCurrentPage }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);
  const pressMentions = [
      { publication: 'Island Life Magazine', title: 'The Rise of Artisan Craft in TCI', link: '#' },
      { publication: 'Caribbean Travel Weekly', title: 'Must-Have Souvenirs from Turks & Caicos', link: '#' },
      { publication: 'Sustainable Style Blog', title: 'KKOS: Where Eco-Fashion Meets Island Charm', link: '#' },
  ];

  return(
    <div className="pt-20">
        {/* Hero Section - UPDATED with background image */}
             <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
            <div className="relative max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>In The Press</h1>
                <p className="text-xl text-gray-700">KKOS has been featured in leading publications and loved by our community worldwide.</p>
            </div>
        </section>

        {/* Featured Logos */}
        <section className="py-16 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                {['ISLAND LIFE', 'Caribbean Travel', 'Vogue', 'TCI Weekly News'].map((logo, i) => (
                    <div key={i} className="text-center font-bold text-xl text-gray-400">{logo}</div>
                ))}
            </div>
        </section>

        {/* Press Articles */}
        <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#3a506b' }}>Features & Mentions</h2>
                <div className="space-y-6">
                    {pressMentions.map((item, i) =>(
                        <a href={item.link} key={i} className="block bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-gray-500">{item.publication}</p>
                                    <h3 className="text-xl font-bold text-gray-800">"{item.title}"</h3>
                                </div>
                                <ArrowRight className="text-gray-400 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>

        {/* Media Inquiries */}
        <section className="py-20 px-4 text-center bg-white">
            <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Want to feature KKOS?</h2>
                <p className="text-lg text-gray-600 mb-8">We'd love to connect and share our story with you.</p>
                <a href="mailto:press@k-kos.com" className="inline-block px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:shadow-xl" style={{ backgroundColor: '#d97b66', color: 'white' }}>
                    Contact Us for Media Inquiries
                </a>
            </div>
        </section>
        
        {/* Closing Statement */}
        <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
            <div className="max-w-4xl mx-auto text-center">
                <p className="text-2xl font-medium text-gray-700 mb-8">At KKOS, we believe every piece should tell a story—of creativity, beauty, and the island spirit. We invite you to be part of that story.</p>
                <button onClick={() => setCurrentPage('gallery')} className="px-8 py-3 rounded-full font-semibold border-2 transition-all duration-300 hover:bg-white" style={{ borderColor: '#3a8e8e', color: '#3a8e8e' }}>
                    See what makes KKOS special →
                </button>
            </div>
        </section>
    </div>
  );
};

export default PressPage;