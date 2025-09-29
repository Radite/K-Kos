import React, { useEffect } from 'react';
import { Award, Package, User } from 'lucide-react';

const CollaboratePage = ({ setCurrentPage }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  // Define images for the inspiration gallery
  const inspirationImages = [
    'https://picsum.photos/500/500?random=20', // Local image from public folder
    'https://picsum.photos/500/500?random=21',
    'https://picsum.photos/500/500?random=22',
  ];

  return (
    <div className="pt-20">
      {/* Hero Section - UPDATED with background image */}
      <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>{"Let's Collaborate"}</h1>
          <p className="text-xl text-gray-700">From private events to brand partnerships, KKOS creates handmade pieces and experiences tailored to you.</p>
        </div>
      </section>
      
      {/* Opportunities */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <Award size={32}/>, title: 'Events', desc: 'Custom accessories, tableware, or guest gifts for weddings, beach parties, and retreats.' },
            { icon: <Package size={32}/>, title: 'Businesses', desc: 'Boutique collaborations, branded ceramics, and co-branded accessories for your brand.' },
            { icon: <User size={32}/>, title: 'Private Clients', desc: 'One-of-a-kind commissions, special gifts, and custom sets designed just for you.' },
          ].map((service, idx) => (
            <div key={idx} className="p-8 rounded-2xl" style={{ backgroundColor: '#f9f5f0' }}>
              <div className="w-16 h-16 rounded-full mb-6 flex items-center justify-center" style={{ backgroundColor: '#E5C9A1', color: '#3a506b' }}>{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: '#3a506b' }}>{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 text-center" style={{backgroundColor: '#f9f5f0'}}>
          <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-12" style={{ color: '#3a506b' }}>How It Works</h2>
              <div className="grid md:grid-cols-3 gap-8">
                  {[
                      {step: '01', title: 'Share Your Idea', desc: 'Tell us about your event or project vision.'},
                      {step: '02', title: 'Design Together', desc: 'We collaborate on styles, colors, and details.'},
                      {step: '03', title: 'Handmade & Delivered', desc: 'Each piece is crafted with care for your occasion.'},
                  ].map(item => (
                      <div key={item.step}>
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center font-bold text-xl text-white" style={{backgroundColor: '#d97b66'}}>{item.step}</div>
                          <h3 className="text-xl font-bold mb-2 text-black">{item.title}</h3>
                          <p className="text-gray-600">{item.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Inspiration Gallery */}
      <section className="py-20 px-4 bg-white text-center">
        <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Inspiration Gallery</h2>
            <p className="text-lg text-gray-600 mb-8">A glimpse of how KKOS can bring your vision to life.</p>
            <div className="grid grid-cols-3 gap-4">
              {inspirationImages.map((imgSrc, i) => (
                  <div key={i} className="aspect-square bg-gray-200 rounded-lg bg-cover bg-center" style={{backgroundImage: `url('${imgSrc}')`}}></div>
              ))}
            </div>
        </div>
      </section>
      
      {/* CTA / Contact Form */}
      <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
        <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl text-center font-bold mb-8" style={{ color: '#3a506b' }}>{"Let's Make Something Beautiful Together"}</h2>
            <form className="space-y-4 bg-white p-8 rounded-xl shadow-lg">
                  <div>
                      <label htmlFor="collab-name" className="block text-sm font-medium text-gray-700">Name</label>
                      <input type="text" id="collab-name" className="mt-1 block w-full rounded-md border-1 border-black shadow-sm p-2 text-black focus:outline-none focus:border-teal-500"/>
                  </div>
                  <div>
                      <label htmlFor="collab-email" className="block text-sm font-medium text-gray-700">Email / Phone</label>
                      <input type="text" id="collab-email" className="mt-1 block w-full rounded-md border-1 border-black shadow-sm p-2 text-black focus:outline-none focus:border-teal-500"/>
                  </div>
                   <div>
                      <label htmlFor="collab-type" className="block text-sm font-medium text-gray-700">Type of Collaboration</label>
                      <select id="collab-type" className="mt-1 block w-full rounded-md border-1 border-black shadow-sm p-2 bg-white text-black focus:outline-none focus:border-teal-500">
                          <option>Event</option>
                          <option>Business</option>
                          <option>Private Client</option>
                          <option>Other</option>
                      </select>
                  </div>
                  <div>
                      <label htmlFor="collab-message" className="block text-sm font-medium text-gray-700">Project Details</label>
                      <textarea id="collab-message" rows="4" className="mt-1 block w-full rounded-md border-1 border-black shadow-sm p-2 text-black focus:outline-none focus:border-teal-500"></textarea>
                  </div>
                  <button type="submit" className="px-6 py-3 rounded-full font-semibold text-white transition-all w-full" style={{ backgroundColor: '#d97b66' }}>
                      Start the Conversation
                  </button>
              </form>
        </div>
      </section>
    </div>
  );
};

export default CollaboratePage;