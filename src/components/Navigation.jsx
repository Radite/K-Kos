import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const aboutTimeoutRef = useRef(null);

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
    setAboutDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAboutMouseEnter = () => {
    clearTimeout(aboutTimeoutRef.current);
    setAboutDropdownOpen(true);
  };

  const handleAboutMouseLeave = () => {
    aboutTimeoutRef.current = setTimeout(() => {
      setAboutDropdownOpen(false);
    }, 200);
  };

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Gallery', page: 'gallery' },
    { name: 'Insights', page: 'insights' },
    { name: 'Contact', page: 'contact' },
  ];

  const aboutSubLinks = [
      { name: 'Our Story', page: 'about' },
      { name: 'Our Process', page: 'process' },
      { name: 'Press & Features', page: 'press' },
      { name: 'Find Us', page: 'locations' },
  ];
  
  const aboutPages = aboutSubLinks.map(link => link.page);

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

            <div className="relative" onMouseEnter={handleAboutMouseEnter} onMouseLeave={handleAboutMouseLeave}>
              <button className={`nav-button relative font-medium transition-colors group flex items-center gap-1 ${aboutPages.includes(currentPage) ? 'active' : ''}`}>
                  About Us <ChevronDown size={16} />
              </button>
              {isAboutDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 py-2">
                      {aboutSubLinks.map(subLink => (
                          <button key={subLink.page} onClick={() => handleNavigation(subLink.page)} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                              {subLink.name}
                          </button>
                      ))}
                  </div>
              )}
            </div>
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
            <div className="px-4 py-2">
                <p className="font-bold text-gray-800">About Us</p>
                <div className="pl-4 border-l-2 mt-2 space-y-1">
                    {aboutSubLinks.map(subLink => (
                        <button key={subLink.page} onClick={() => handleNavigation(subLink.page)} className="block w-full text-left py-2 text-gray-600 font-medium hover:text-gray-900">
                            {subLink.name}
                        </button>
                    ))}
                </div>
            </div>
            <button className="w-full mt-4 px-6 py-3 rounded-full font-medium text-white" style={{ backgroundColor: '#d97b66' }} onClick={() => handleNavigation('collaborate')}>
               {"Let's Collaborate"}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;