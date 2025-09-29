import React, { useState } from 'react';

// Import shared components
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Import page components
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProcessSustainabilityPage from './pages/ProcessPage';
import PressPage from './pages/PressPage';
import GalleryPage from './pages/GalleryPage';
import InsightsPage from './pages/InsightsPage';
import ContactPage from './pages/ContactPage';
import LocationsPage from './pages/LocationsPage';
import CollaboratePage from './pages/CollaboratePage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about': return <AboutPage setCurrentPage={setCurrentPage} />;
      case 'process': return <ProcessSustainabilityPage setCurrentPage={setCurrentPage} />;
      case 'press': return <PressPage setCurrentPage={setCurrentPage} />;
      case 'gallery': return <GalleryPage setCurrentPage={setCurrentPage} />;
      case 'insights': return <InsightsPage setCurrentPage={setCurrentPage} />;
      case 'contact': return <ContactPage setCurrentPage={setCurrentPage} />;
      case 'locations': return <LocationsPage setCurrentPage={setCurrentPage} />;
      case 'collaborate': return <CollaboratePage setCurrentPage={setCurrentPage} />;
      default: return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="page-transition">
        {renderPage()}
      </div>
      <Footer setCurrentPage={setCurrentPage} />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease forwards;
        }
        .page-transition {
          animation: fadeIn 0.4s ease;
        }
      `}</style>
    </div>
  );
};

export default App;