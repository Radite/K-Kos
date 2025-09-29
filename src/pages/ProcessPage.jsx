import React, { useEffect } from 'react';

const ProcessSustainabilityPage = () => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <div className="pt-20">
        {/* Hero Section */}
        <section className="relative py-28 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2828&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
            <div className="relative max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#3a506b' }}>Mindful Making.<br/>Sustainable Living.</h1>
                <p className="text-xl text-gray-700">At KKOS, every piece is made with care—for you, for the planet, and for the future.</p>
            </div>
        </section>

        {/* Our Process */}
        <section className="py-20 px-4 bg-white">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                {/* CORRECTED: Fixed typo in filename to ceramic.jpeg and used Tailwind class */}
                <div className="h-96 rounded-2xl bg-cover bg-center shadow-xl bg-[url('/ceramics.jpeg')]"></div>
                <div>
                    <h2 className="text-4xl font-bold mb-6" style={{ color: '#3a506b' }}>Handmade Ceramics</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Using ethically sourced clay, each piece is shaped by hand or on the wheel. We embrace natural finishes and slow, intentional creation. No two pieces are exactly alike, and that's the beauty of it. We never mass-produce.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center mt-20">
                <div className="md:order-2">
                    <h2 className="text-4xl font-bold mb-6" style={{ color: '#3a506b' }}>Clothing Creation</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Our swimwear and clothing are designed for timeless style, not fleeting trends. We produce in small batches with eco-friendly fabrics like recycled nylon/spandex, crafting each piece to minimize waste and maximize life.
                    </p>
                </div>
                {/* CORRECTED: Updated to use consistent Tailwind class for the background image */}
                <div className="h-96 rounded-2xl bg-cover bg-center shadow-xl md:order-1 bg-[url('/clothing.jpg')]"></div>
            </div>
        </section>

        {/* Sustainability Practices */}
        <section className="py-20 px-4" style={{ backgroundColor: '#f9f5f0' }}>
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-12" style={{ color: '#3a506b' }}>Our Commitment</h2>
                <div className="grid md:grid-cols-3 gap-8 text-left">
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h3 className="text-2xl font-bold mb-3" style={{ color: '#3a506b' }}>Packaging & Shipping</h3>
                        <p className="text-gray-600">We use eco-conscious, plastic-free packaging from recycled or compostable materials. Local deliveries are made using sustainable methods whenever possible.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h3 className="text-2xl font-bold mb-3" style={{ color: '#3a506b' }}>Waste Reduction</h3>
                        <p className="text-gray-600">Small-batch production ensures minimal waste. We reuse scraps of clay and fabric, finding creative purpose for every material we touch.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h3 className="text-2xl font-bold mb-3" style={{ color: '#3a506b' }}>Conscious Care</h3>
                        <p className="text-gray-600">We provide our customers with tips to extend the life of their products, encouraging a cycle of care and conscious ownership.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Why It Matters */}
        <section className="py-20 px-4 bg-white text-center">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#3a506b' }}>Why It Matters</h2>
                <p className="text-lg text-gray-700">
                    Sustainability protects the beaches, ocean, and natural beauty of Turks & Caicos that inspire us every day. When you choose KKOS, you become a partner in conscious living. Every purchase supports a healthier planet and local environmental nonprofits.
                </p>
            </div>
        </section>
    </div>
  );
};

export default ProcessSustainabilityPage;