
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LandingPage } from './components/LandingPage';
import { AboutMonumentPage } from './components/AboutMonumentPage';
import { VirtualTourPage } from './components/VirtualTourPage';
import { AudioGuidePage } from './components/AudioGuidePage';
import { CulturalCategoriesPage } from './components/CulturalCategoriesPage';
import { GalleryPage } from './components/GalleryPage';
import { CommunityPage } from './components/CommunityPage';
import { ARPage } from './components/ARPage';
import { MapPage } from './components/MapPage';
import { FeedbackPage } from './components/FeedbackPage';
import { Navigation } from './components/Navigation';
import { LoginPage } from './components/LoginPage';
import { ProfilePage } from './components/ProfilePage';
import { TransportPage } from './components/TransportPage';
import {MemoryCapsulePage} from './components/MemoryCapsulePage';
import {DamageReportPage} from './components/DamageReportPage';
import { ARPage1 } from './components/ARPage1';

export type Page = 'home' | 'about' | 'tour' | 'audio' | 'culture' | 'gallery' | 'contact' | 'community' | 'ar' | 'map' | 'feedback' | 'login' | 'profile' | 'transport' | 'memory' | 'damage' | 'demo';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutMonumentPage onNavigate={setCurrentPage} />;
      case 'tour':
        return <VirtualTourPage onNavigate={setCurrentPage} />;
      case 'audio':
        return <AudioGuidePage onNavigate={setCurrentPage} />;
      case 'culture':
        return <CulturalCategoriesPage onNavigate={setCurrentPage} />;
      case 'gallery':
        return <GalleryPage onNavigate={setCurrentPage} />;
      case 'community':
        return <CommunityPage onNavigate={setCurrentPage} />;
      case 'ar':
        return <ARPage onNavigate={setCurrentPage} />;
      case 'map':
        return <MapPage onNavigate={setCurrentPage} />;
      case 'feedback':
        return <FeedbackPage onNavigate={setCurrentPage} />;
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />
      case 'profile':
        return <ProfilePage onNavigate={setCurrentPage} />
      case 'transport':
        return <TransportPage onNavigate={setCurrentPage} />
      case 'memory':
        return <MemoryCapsulePage onNavigate={setCurrentPage} />
      case 'damage':
        return <DamageReportPage onNavigate={setCurrentPage} />
      case 'demo':
        return <ARPage1 onNavigate={setCurrentPage} />
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div>
    <div className="min-h-screen bg-[#F5F5DC] overflow-x-hidden">
      {currentPage !== 'home' && (
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </div>
    </div>
  );
}