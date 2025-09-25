import React from 'react';
import { motion } from 'motion/react';
import { Page } from '../App';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { id: 'home' as Page, label: 'Home' },
    { id: 'ar' as Page, label: 'AR Experience' },
    { id: 'about' as Page, label: ' About' },
    { id: 'community' as Page, label: 'Community' },
    { id: 'gallery' as Page, label: 'Gallery' },
    { id: 'map' as Page, label: 'Map' },
    { id: 'contact' as Page, label: 'Contact' },
  ];

  return (
    <div className="heritagev1">
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 glassmorphism border-b border-heritage-gold/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => onNavigate('home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center glow-gold">
      <img
        src="https://i.postimg.cc/8P9LNkcP/raahilogo.jpg" // replace with your logo path
        alt="Raahi Logo"
        className="w-full h-full object-cover scale-125"
      />
    </div>
            <h1 className="heritage-text-cinematic text-xl text-heritage-blue">
              <span className="text-gradient-gold">Raahi</span>
            </h1>
          </motion.div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-4 py-2 heritage-text-modern text-sm transition-all duration-300 ${
                  currentPage === item.id 
                    ? 'text-heritage-gold' 
                    : 'text-heritage-blue hover:text-heritage-gold'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-heritage-gold"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <motion.div
                  className="absolute inset-0 bg-heritage-gold/10 rounded-lg -z-10"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button 
              className="text-heritage-blue hover:text-heritage-gold p-2 glow-gold"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  </div>
  );
}
