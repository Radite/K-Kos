import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Gallery', page: 'gallery' },
    { name: 'About Us', page: 'about' },
    { name: 'Insights', page: 'insights' },
    { name: 'Contact', page: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'backdrop-blur-md bg-white/90 shadow-lg' : 'bg-white shadow-sm'}`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-20">
          {/* Logo - Left */}
          <div className="flex-shrink-0">
            <div className="flex items-center cursor-pointer transform hover:scale-105 transition-transform" onClick={() => handleNavigation('home')}>
              <img 
                src="/Logo.jpg" 
                alt="K'KOS Logo" 
                className="h-12 w-auto object-contain"
              />
            </div>
          </div>

          {/* Navigation Links - Center */}
          <div className="hidden lg:flex flex-1 justify-center items-center space-x-8">
            {navLinks.map((item) => (
              <button 
                key={item.page} 
                onClick={() => handleNavigation(item.page)} 
                className={`nav-button relative font-medium transition-colors group ${currentPage === item.page ? 'active' : ''}`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* CTA Button - Right */}
          <div className="hidden lg:flex flex-shrink-0">
            <button className="px-5 py-2.5 rounded-full font-medium text-sm text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg" style={{ backgroundColor: '#d97b66' }} onClick={() => handleNavigation('collaborate')}>
                {"Let's Collaborate"}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden ml-auto p-2 rounded-lg hover:bg-gray-100 transition-colors text-black" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-x-0 top-20 transition-all duration-500 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="backdrop-blur-xl bg-white/95 border-t shadow-xl">
          <div className="px-4 py-6 space-y-2">
            {navLinks.map((item) => (
              <button key={item.page} onClick={() => handleNavigation(item.page)} className={`block w-full text-left px-4 py-3 rounded-lg transition-colors font-medium text-gray-700 ${currentPage === item.page ? 'bg-gray-100' : 'hover:bg-gray-50'}`}>
                {item.name}
              </button>
            ))}
            <button onClick={() => handleNavigation('collaborate')} className="w-full mt-4 px-5 py-3 rounded-full font-medium text-sm text-white transition-all" style={{ backgroundColor: '#d97b66' }}>
              {"Let's Collaborate"}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;