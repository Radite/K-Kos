import React, { useEffect } from 'react';
import { PenTool, Link, Leaf, ArrowRight } from 'lucide-react';

const AboutPage = ({ setCurrentPage }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  const pressMentions = [
    { publication: 'Island Life Magazine', title: 'The Rise of Artisan Craft in TCI', link: '#' },
    { publication: 'Caribbean Travel Weekly', title: 'Must-Have Souvenirs from Turks & Caicos', link: '#' },
    { publication: 'Sustainable Style Blog', title: 'KKOS: Where Eco-Fashion Meets Island Charm', link: '#' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
         <div className="relative max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>About K'KOS</h1>
            <p className="text-xl text-gray-700">Crafted with care. Inspired by the islands.</p>
         </div>
      </section>
      
      {/* Our Story Section */}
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

      {/* Philosophy */}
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

      {/* Our Process Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4" style={{ color: '#3a506b' }}>Our Process</h2>
          <p className="text-xl text-gray-700">Mindful making. Sustainable living.</p>
        </div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="h-96 rounded-2xl bg-cover bg-center shadow-xl bg-[url('/ceramics.jpeg')]"></div>
          <div>
            <h3 className="text-3xl font-bold mb-6" style={{ color: '#3a506b' }}>Handmade Ceramics</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Using ethically sourced clay, each piece is shaped by hand or on the wheel. We embrace natural finishes and slow, intentional creation. No two pieces are exactly alike, and that's the beauty of it. We never mass-produce.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center mt-20">
          <div className="md:order-2 h-96 rounded-2xl bg-cover bg-center shadow-xl bg-[url('/clothing.jpg')]"></div>
          <div className="md:order-1">
            <h3 className="text-3xl font-bold mb-6" style={{ color: '#3a506b' }}>Clothing Creation</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our swimwear and clothing are designed for timeless style, not fleeting trends. We produce in small batches with eco-friendly fabrics like recycled nylon/spandex, crafting each piece to minimize waste and maximize life.
            </p>
          </div>
        </div>
      </section>

      {/* Sustainability Practices */}
      <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#3a506b' }}>Our Commitment to Sustainability</h2>
          <div className="space-y-6">
            {[
              { title: 'Eco-friendly Materials', desc: 'All our fabrics and clay are ethically sourced and designed to reduce environmental impact.' },
              { title: 'Zero-waste Packaging', desc: 'Every order is shipped in biodegradable or reusable packaging with minimal waste.' },
              { title: 'Local Production', desc: 'By creating everything in Turks & Caicos, we support the local economy and reduce our carbon footprint.' },
              { title: 'Slow Fashion & Ceramics', desc: 'We craft small batches with care, never rushing or overproducing.' }
            ].map((practice, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm">
                <h4 className="text-xl font-bold mb-2" style={{ color: '#3a8e8e' }}>{practice.title}</h4>
                <p className="text-gray-700">{practice.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press & Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4" style={{ color: '#3a506b' }}>In The Press</h2>
          <p className="text-lg text-gray-700">KKOS has been featured in leading publications and loved by our community worldwide.</p>
        </div>

        {/* Featured Logos */}
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 items-center mb-12">
          {['ISLAND LIFE', 'Caribbean Travel', 'Vogue', 'TCI Weekly News'].map((logo, i) => (
            <div key={i} className="text-center font-bold text-xl text-gray-400">{logo}</div>
          ))}
        </div>

        {/* Press Articles */}
        <div className="max-w-4xl mx-auto space-y-6">
          {pressMentions.map((item, i) => (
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
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center" style={{backgroundColor: '#f9f5f0'}}>
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Let's Collaborate</h2>
          <p className="text-lg text-gray-600 mb-8">Whether you're looking for custom pieces or want to partner with us, we'd love to hear from you.</p>
          <button onClick={() => setCurrentPage('contact')} className="px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:shadow-xl transform hover:scale-105" style={{ backgroundColor: '#d97b66' }}>
            Get In Touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;