import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const partners = [
  { name: 'Grace Bay Club', domain: 'gracebayresorts.com' },
  { name: 'Amanyara', domain: 'aman.com' },
  { name: 'The Shore Club', domain: 'theshoreclubtc.com' },
  { name: 'The Palms TCI', domain: 'thepalmstc.com' },
  { name: 'Seven Stars Resort', domain: 'sevenstarsgracebay.com' },
  { name: 'Wymara Resort', domain: 'wymararesortandvillas.com' },
  { name: 'Point Grace', domain: 'pointgrace.com' },
];

const extendedPartners = [...partners, ...partners, ...partners];

const PartnersCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(partners.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const visibleLogos = 4; // Number of logos visible at once

  const shiftSlide = useCallback((direction) => {
    setCurrentIndex(prevIndex => prevIndex + direction);
    if (!isTransitioning) {
      setIsTransitioning(true);
    }
  }, [isTransitioning]);

  const handlePrev = () => {
    shiftSlide(-1);
  };

  const handleNext = () => {
    shiftSlide(1);
  };

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      shiftSlide(1);
    }, 3000);
  }, [shiftSlide]);

  const stopAutoScroll = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, [startAutoScroll]);

  useEffect(() => {
    const handleTransitionEnd = () => {
      if (currentIndex <= 0) {
        setIsTransitioning(false);
        setCurrentIndex(partners.length);
      }
      if (currentIndex >= partners.length * 2) {
        setIsTransitioning(false);
        setCurrentIndex(partners.length);
      }
    };

    const carouselElement = carouselRef.current;
    if (carouselElement) { // Ensure element exists before adding listener
      carouselElement.addEventListener('transitionend', handleTransitionEnd);
    }

    return () => {
      if (carouselElement) { // Ensure element exists before removing listener
        carouselElement.removeEventListener('transitionend', handleTransitionEnd);
      }
    };
  }, [currentIndex, partners.length]);


  return (
    <section className="py-20 bg-white" onMouseEnter={stopAutoScroll} onMouseLeave={startAutoScroll}>
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2" style={{ color: '#3a506b' }}>Our Partners</h2>
        <p className="text-lg text-gray-600 mb-12">Proud to collaborate with leading island businesses.</p>
        
        <div className="relative">
          <div className="overflow-hidden">
            <div
              ref={carouselRef}
              className="flex"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleLogos)}%)`,
                transition: isTransitioning ? 'transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
              }}
            >
              {extendedPartners.map((partner, index) => (
                <div key={index} className="flex-shrink-0 px-4" style={{ width: `${100 / visibleLogos}%` }}>
                  {/* Updated Structure: No gray background on the container */}
                  <div className="flex flex-col items-center justify-center h-40 space-y-2"> {/* Increased container height for larger logo */}
                    <img
                      src={`https://logo.clearbit.com/${partner.domain}`}
                      alt={`${partner.name} logo`}
                      className="h-224 object-contain" // Increased logo height significantly
                    />
                    <p className="font-semibold text-gray-500 text-center text-sm">{partner.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Left Arrow */}
          <button 
            onClick={handlePrev} 
            className="absolute top-1/2 left-0 md:-left-12 transform -translate-y-1/2 bg-white/50 hover:bg-white rounded-full p-2 shadow-md transition opacity-50 hover:opacity-100 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6 text-gray-700" />
          </button>
          
          {/* Right Arrow */}
          <button 
            onClick={handleNext} 
            className="absolute top-1/2 right-0 md:-right-12 transform -translate-y-1/2 bg-white/50 hover:bg-white rounded-full p-2 shadow-md transition opacity-50 hover:opacity-100 z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PartnersCarousel;