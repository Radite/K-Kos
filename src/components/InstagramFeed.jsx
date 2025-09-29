import React from 'react';
import { Instagram } from 'lucide-react';

// This array is now just for length, the images will be random
const instagramPosts = Array.from({ length: 6 });

const InstagramFeed = () => {
  return (
    <section className="py-20" style={{backgroundColor: '#f9f5f0'}}>
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4" style={{color: '#3a506b'}}>#kkoslife</h2>
        <p className="text-lg text-gray-600 mb-8">Follow our journey and share your moments with us.</p>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 mb-8">
          {instagramPosts.map((_, i) => (
            <a href="#" key={i} className="group aspect-square block bg-gray-100 rounded-lg overflow-hidden">
                <div 
                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
                    // UPDATED LINE BELOW
                    style={{backgroundImage: `url('https://picsum.photos/400/400?random=${i}')`}}
                ></div>
            </a>
          ))}
        </div>
        
        <a href="#" className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:shadow-xl transform hover:scale-105" style={{ backgroundColor: '#d97b66', color: 'white' }}>
          <Instagram size={20} /> Follow Us @KKOS
        </a>
      </div>
    </section>
  );
};

export default InstagramFeed;