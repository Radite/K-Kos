import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// The content for each slide in the carousel
const valuesSlides = [
  {
    title: 'What We Create',
    desc: 'Our offerings include handmade ceramics, sustainable swimwear, unique accessories, and creative workshops & events that bring our community together.'
  },
  {
    title: 'Sustainability & Values',
    desc: 'We are committed to slow fashion and conscious consumption. Our creations are made in small batches using sustainable materials to honor our planet and the beauty of the islands.'
  },
  {
    title: 'Community & Experiences',
    desc: 'KKOS is more than just products; it\'s a community. We foster connections through workshops, local collaborations, and spaces that encourage creativity and togetherness.'
  }
];

const ValuesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    const isLastSlide = currentIndex === valuesSlides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, valuesSlides.length]);

  const goToPrev = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? valuesSlides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };
  
  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  useEffect(() => {
    const sliderInterval = setInterval(goToNext, 5000); // Auto-scroll every 5 seconds
    return () => clearInterval(sliderInterval);
  }, [goToNext]);

  return (
    <section className="py-20 px-4 bg-white">
      {/* UPDATED: Increased max-width to give arrows more space */}
      <div className="max-w-5xl mx-auto relative h-64">
        <div className="overflow-hidden w-full h-full">
          <div 
            className="flex transition-transform ease-in-out duration-700 h-full"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {valuesSlides.map((slide) => (
              <div key={slide.title} className="w-full flex-shrink-0 text-center px-4 flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-4" style={{ color: '#3a506b' }}>{slide.title}</h3>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">{slide.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Arrow Controls - UPDATED with negative positioning */}
        <button onClick={goToPrev} className="absolute top-1/2 left-0 md:-left-16 transform -translate-y-1/2 p-2 rounded-full hover:bg-gray-100 transition">
          <ChevronLeft size={28} className="text-gray-600" />
        </button>
        <button onClick={goToNext} className="absolute top-1/2 right-0 md:-right-16 transform -translate-y-1/2 p-2 rounded-full hover:bg-gray-100 transition">
          <ChevronRight size={28} className="text-gray-600" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {valuesSlides.map((_, slideIndex) => (
                <button 
                    key={slideIndex} 
                    onClick={() => goToSlide(slideIndex)}
                    className={`h-3 w-3 rounded-full transition-colors ${currentIndex === slideIndex ? 'bg-gray-700' : 'bg-gray-300'}`}
                    aria-label={`Go to slide ${slideIndex + 1}`}
                ></button>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesCarousel;