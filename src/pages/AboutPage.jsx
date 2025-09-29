import React, { useEffect } from 'react';
import { PenTool, Link, Leaf } from 'lucide-react';
import ValuesCarousel from '../components/ValuesCarousel'; // Import the new component

const AboutPage = () => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <div className="pt-20">
      {/* Hero Section - FIXED */}
      <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
         <div className="relative max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>Crafted with Care.<br/>Inspired by the Islands.</h1>
            <p className="text-xl text-gray-700">KKOS is where handmade artistry meets effortless island living.</p>
         </div>
      </section>
      
      {/* Origin & Story */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: '#3a506b' }}>Our Story</h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                KKOS is inspired by island life, blending timeless craftsmanship with modern design in both ceramics and swimwear. It reflects the creativity, calm, and freedom of our home in Turks & Caicos.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
                We believe in creating beautiful, functional pieces that celebrate the spirit of the islands and bring a sense of mindful luxury to your everyday life.
            </p>
          </div>
          <div className="h-96 rounded-2xl bg-cover bg-center shadow-xl" style={{backgroundImage: "url('https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=2574&auto=format&fit=crop')"}}></div>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f9f5f0' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12" style={{ color: '#3a506b' }}>Our Philosophy</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <PenTool size={32} />, title: 'Craftsmanship', desc: 'Handmade and unique, every piece is a work of art created with passion and precision.' },
              { icon: <Link size={32} />, title: 'Connection', desc: 'Fostering community through shared experiences, workshops, and local collaborations.' },
              { icon: <Leaf size={32} />, title: 'Island Spirit', desc: 'Embracing an effortless, natural, and free-spirited approach to design and life.' }
            ].map((value) => (
              <div key={value.title}>
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ backgroundColor: '#E5C9A1', color: '#3a506b' }}>{value.icon}</div>
                <h3 className="text-2xl font-bold mb-4" style={{ color: '#3a506b' }}>{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Carousel - REPLACED THE STATIC SECTION */}
      <ValuesCarousel />
      
    </div>
  );
};

export default AboutPage;