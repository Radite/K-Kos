import React, { useEffect } from 'react';
import { MapPin, Instagram } from 'lucide-react';

const LocationsPage = () => {
    useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

    // UPDATED: Changed zoom to 17 and maptype to roadmap
    const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyA1yxXKxGy2A73w24zfEOQmhZkUrtoj9rs&q=21.791780,-72.182021&zoom=15&maptype=roadmap`;

    return (
        <div className="pt-20">
            {/* Hero Section */}
      <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
         <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
                <div className="relative max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>Our Home in Turks & Caicos</h1>
                    <p className="text-xl text-gray-700">KKOS is rooted in island life—discover where to experience our creations in person.</p>
                </div>
            </section>

            {/* Studio & Markets */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Our Studio</h2>
                        <p className="text-lg text-gray-700 mb-8">Every ceramic and bikini is crafted by hand in our Turks & Caicos studio, surrounded by ocean breeze and island energy. Studio visits are available by appointment only.</p>
                        <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Pop-ups & Markets</h2>
                        <div className="space-y-4 text-lg text-gray-700">
                            <p><strong>Grace Bay Market</strong> – Every Saturday, 10 AM–3 PM</p>
                            <p><strong>Island Collective Pop-Up</strong> – Monthly, dates announced on Instagram</p>
                        </div>
                    </div>
                    <div className="h-96 rounded-2xl bg-cover bg-center shadow-xl bg-[url('/turks.jpg')]"></div>
                </div>
            </section>
            
            {/* Stockists */}
            <section className="py-20 px-4" style={{ backgroundColor: '#f9f5f0' }}>
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-12" style={{ color: '#3a506b' }}>Stockists & Retail Partners</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {['Amanyara Boutique', 'Grace Bay Club', 'The Palms Resort', 'FOTTAC'].map((partner) => (
                            <div key={partner} className="bg-white p-8 rounded-xl shadow-sm">
                                <p className="font-semibold text-gray-600 text-lg">{partner}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map */}
            <section className="py-10 px-4 bg-white">
                <div className="max-w-7xl mx-auto h-[500px] rounded-2xl overflow-hidden shadow-xl">
                    <iframe
                        title="Turks & Caicos Map"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={mapEmbedUrl}
                    ></iframe>
                </div>
            </section>

            {/* Stay Updated */}
            <section className="py-20 px-4 text-center">
                <h2 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>Stay Updated</h2>
                <p className="text-lg text-gray-600 mb-8">Our island life is always moving—follow us for the latest pop-up dates and new stockist announcements.</p>
                <a href="#" className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold transition-all !text-white" style={{ backgroundColor: '#d97b66' }}>
                    <Instagram size={20} /> Follow @kkoslife
                </a>
            </section>
        </div>
    );
};

export default LocationsPage;