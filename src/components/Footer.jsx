import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = ({ setCurrentPage }) => {
  const handleNav = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    
  return (
    <footer style={{ backgroundColor: '#3a8e8e' }} className="text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-2">K'KOS</h3>
            <p className="text-white/80 mb-4">Handmade Creations from the Islands</p>
<div className="flex gap-3">
  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
    <Instagram size={18} className="text-white" />
  </a>
  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
    <Facebook size={18} className="text-white" />
  </a>
  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
    <Twitter size={18} className="text-white" />
  </a>
</div>

          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Contact</h4>
            <p className="text-white/70 mb-2">admin@k-kos.com</p>
            <p className="text-white/70">Providenciales, Turks & Caicos</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Join the KKOS Club</h4>
            <p className="text-gwhite/70 mb-4">Be the first to know about new collections, workshops, and exclusive offers.</p>
<form className="flex">
    <input 
        type="email" 
        placeholder="Your email" 
        className="w-full rounded-l-md bg-gray-100 border-0 py-2 px-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400" 
    />
    <button 
        type="submit" 
        className="px-4 py-2 rounded-r-md font-semibold" 
        style={{ backgroundColor: '#efbf04', color: '#3a8e8e' }}>
        Go
    </button>
</form>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-white/60 text-sm">
          <p>© 2025 KKOS. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;