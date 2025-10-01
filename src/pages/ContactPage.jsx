import React, { useEffect } from 'react';
import { Instagram, Facebook, Twitter, MapPin } from 'lucide-react';

const ContactPage = () => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_KEY}&q=21.791780,-72.182021&zoom=15&maptype=roadmap`;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>{"Let's Connect"}</h1>
          <p className="text-xl text-gray-700">{"Whether it's a question, collaboration, or just a hello—reach out below."}</p>
        </div>
      </section>
      
      {/* Contact Form & Info */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8" style={{ color: '#3a506b' }}>Send us a Message</h2>
              <form className="space-y-4">
                  <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                      <input type="text" id="name" className="mt-1 block w-full rounded-md border-2 border-black shadow-sm p-2 text-black focus:outline-none focus:border-teal-500"/>
                  </div>
                  <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                      <input type="email" id="email" className="mt-1 block w-full rounded-md border-2 border-black shadow-sm p-2 text-black focus:outline-none focus:border-teal-500"/>
                  </div>
                   <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                      <select id="subject" className="mt-1 block w-full rounded-md border-2 border-black shadow-sm p-2 bg-white text-black focus:outline-none focus:border-teal-500">
                          <option>General Inquiry</option>
                          <option>Order Support</option>
                          <option>Wholesale/Collab</option>
                          <option>Press</option>
                          <option>Other</option>
                      </select>
                  </div>
                  <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                      <textarea id="message" rows="4" className="mt-1 block w-full rounded-md border-2 border-black shadow-sm p-2 text-black focus:outline-none focus:border-teal-500"></textarea>
                  </div>
                  <button type="submit" className="px-6 py-3 rounded-full font-semibold text-white transition-all w-full" style={{ backgroundColor: '#d97b66' }}>
                      Send Message
                  </button>
              </form>
            </div>
            <div className="space-y-8">
                <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#3a506b' }}>Direct Contact</h3>
                    <p className="text-lg text-gray-600">Prefer email? Write to us at <a href="mailto:hello@kkos.com" className="font-semibold" style={{color: '#d97b66'}}>hello@kkos.com</a>.</p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#3a506b' }}>Find Us At Markets</h3>
                    <p className="text-lg text-gray-600">Come see us at local island markets—follow us on Instagram for updates.</p>
                </div>
                 <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#3a506b' }}>Follow Our Journey</h3>
                    <div className="flex gap-4">
                        <a href="#" className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ backgroundColor: '#3a8e8e' }}><Instagram className="text-white" size={20} /></a>
                        <a href="#" className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ backgroundColor: '#3a8e8e' }}><Facebook className="text-white" size={20} /></a>
                        <a href="#" className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ backgroundColor: '#3a8e8e' }}><Twitter className="text-white" size={20} /></a>
                    </div>
                     <p className="mt-4 text-lg text-gray-600">@kkoslife</p>
                </div>
            </div>
        </div>
      </section>

      {/* Find Us Section */}
      <section className="py-20 px-4" style={{backgroundColor: '#f9f5f0'}}>
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4" style={{ color: '#3a506b' }}>Find Us</h2>
          <p className="text-lg text-gray-700">Visit our studio and experience KKOS in person in Turks & Caicos.</p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Our Studio</h3>
            <p className="text-lg text-gray-700 mb-8">
              Every ceramic and bikini is crafted by hand in our Turks & Caicos studio, surrounded by ocean breeze and island energy.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={24} style={{ color: '#d97b66' }} />
                <div>
                  <p className="font-semibold text-gray-800">Studio Address</p>
                  <p className="text-gray-600">123 Island Way, Providenciales, Turks & Caicos</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-96 rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;