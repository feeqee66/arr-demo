import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Page } from '../App';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Play, 
  Camera, 
  Facebook, 
  Instagram, 
  Twitter, 
  ArrowDown, 
  BookOpen,
  Gamepad2,
  Clock,
  Globe,
  ChevronRight,
  Smartphone,
  Eye,
  Map,
  Wifi
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [scrollY, setScrollY] = useState(0);
  const [selectedMode, setSelectedMode] = useState<'education' | 'fun' | 'historian'>('education');
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi' | 'ur' | 'te'>('en');
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(1);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = {
    en: 'English',
    hi: 'हिंदी',
    ur: 'اردو',
    te: 'తెలుగు'
  };

  const modes = {
    education: {
      title: 'Education Mode',
      description: 'Deep historical insights and architectural details',
      icon: BookOpen,
      color: 'heritage-blue'
    },
    fun: {
      title: 'Fun Mode',
      description: 'Interactive games and engaging activities',
      icon: Gamepad2,
      color: 'heritage-terracotta'
    },
    historian: {
      title: 'Historian Mode',
      description: 'Advanced academic content and research',
      icon: Clock,
      color: 'heritage-gold'
    }
  };

  const tutorialSteps = [
    {
      title: 'Point Your Camera',
      description: 'Aim your device camera at Char Minar to begin scanning',
      icon: Smartphone
    },
    {
      title: 'AR Recognition',
      description: 'Wait for the AR system to identify and lock onto the monument',
      icon: Eye
    },
    {
      title: 'Interactive Exploration',
      description: 'Tap on AR hotspots to discover hidden stories and facts',
      icon: Play
    },
    {
      title: 'Navigate & Learn',
      description: 'Use the map and bot assistant for directions and information',
      icon: Map
      }
];

const extraInfo = {
  title: 'Network Issues?',
  description: 'Download Offline Models from Here',
  icon: Wifi
};

const nextTutorialStep = () => {
  if (tutorialStep < tutorialSteps.length + 1) {
    setTutorialStep((prev) => prev + 1);
  } else {
    setShowTutorial(false); // Close after extraInfo
    setTutorialStep(1); // Reset back to start if you want
  }
};

  return (
    <div className="relative min-h-screen overflow-hidden bg-heritage-cream p-4 heritagev1">
      {/* Cinematic Background with Parallax */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1657981630164-769503f3a9a8?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
          }}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-heritage-blue/70 via-transparent to-heritage-blue/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-heritage-terracotta/50 to-transparent" />
      </motion.div>

      {/* Indian Motif Overlays */}
      <div className="absolute inset-0 opacity-30 heritage-pattern-mandala">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-32 h-32 rounded-full border-2 border-heritage-gold"
          style={{
            background: 'radial-gradient(circle, rgba(218,165,32,0.1) 0%, transparent 70%)',
          }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-24 h-24 rounded-full border border-heritage-terracotta"
          style={{
            background: 'radial-gradient(circle, rgba(205,133,63,0.1) 0%, transparent 70%)',
          }}
        />
      </div>
      
      {/* Social Icons */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="fixed left-6 top-1/2 transform -translate-y-1/2 z-20 flex flex-col space-y-4"
      >
        {[Facebook, Instagram, Twitter].map((Icon, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.2, x: 5 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full glassmorphism flex items-center justify-center text-heritage-cream hover:text-heritage-gold glow-gold transition-all duration-300"
          >
            <Icon className="w-5 h-5" />
          </motion.button>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center mt-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: -50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 0.2 }}
          className="absolute top-2 right-0"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Button
              onClick={() => {
                console.log("Navigating to login");
                onNavigate("login");
              }}
              variant="outline"
              className="border-heritage-terracotta  text-heritage-terracotta hover:bg-heritage-terracotta hover:text-heritage-cream heritage-text-modern"
            >
              Login
            </Button>
          </motion.div>
        </motion.div>

        <div className="text-center max-w-5xl mt-4 mx-auto">
          {/* Logo & Branding */}
          {/* Logo & Branding */}
<motion.div
  initial={{ y: -50, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 1, delay: 0.2 }}
  className="mb-8"
>
  <div className="flex items-center justify-center space-x-4 mb-6">
    {/* Logo Circle */}
    <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center glow-gold">
      <img
        src="https://i.postimg.cc/8P9LNkcP/raahilogo.jpg" // replace with your logo path
        alt="Raahi Logo"
        className="w-full h-full object-cover scale-125"
      />
    </div>

    {/* Text */}
    <h1 className="heritage-text-cinematic text-5xl md:text-7xl text-[#F6E5C7]">
      Raahi
    </h1>
  </div>
</motion.div>

          {/* Hero Title */}
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="heritage-text-cinematic text-6xl md:text-8xl text-[#F6E5C7] mb-4"
          >
            CharMinar
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="heritage-text-elegant text-lg md:text-xl text-heritage-cream/90 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Discover the iconic Char Minar, a historical marvel in Hyderabad. Experience 430 years of history through cutting-edge AR technology.
          </motion.p>

          {/* Primary CTA */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mb-16"
          >
            <Button
              onClick={() => onNavigate('ar')}
              className="group relative overflow-hidden bg-gradient-heritage-gold hover:bg-gradient-heritage-blue text-heritage-blue hover:text-heritage-cream px-12 py-6 heritage-text-modern text-xl font-semibold rounded-full transition-all duration-500 transform hover:scale-105 glow-gold"
            >
              <span className="relative z-10 flex items-center">
                <Camera className="w-6 h-6 mr-3" />
                EXPLORE AR
              </span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
            </Button>
          </motion.div>

          {/* Language Toggle */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mb-12"
          >
            <h3 className="heritage-text-modern text-heritage-cream mb-4 text-lg">
              LANGUAGE / भाषा
            </h3>
            <div className="flex justify-center space-x-2">
              {Object.entries(languages).map(([code, name]) => (
                <Button
                  key={code}
                  onClick={() => setSelectedLanguage(code as any)}
                  variant={selectedLanguage === code ? "default" : "outline"}
                  className={`heritage-text-elegant ${
                    selectedLanguage === code
                      ? 'bg-heritage-gold text-heritage-blue'
                      : 'border-heritage-gold text-heritage-gold hover:bg-heritage-gold hover:text-heritage-blue'
                  }`}
                >
                  {name}
                </Button>
              ))}
            </div>
          </motion.div>
          {/* Modes Section */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mb-12"
          >
            <h3 className="heritage-text-modern text-heritage-cream mb-6 text-xl">
              CHOOSE YOUR EXPERIENCE MODE
            </h3>
            <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {Object.entries(modes).map(([key, mode]) => (
                <motion.button
                  key={key}
                  onClick={() => setSelectedMode(key as any)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`glassmorphism-card rounded-2xl p-6 text-left transition-all duration-300 ${
                    selectedMode === key 
                      ? 'border-2 border-heritage-gold bg-heritage-gold/10' 
                      : 'border border-heritage-gold/30'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-10 h-10 bg-gradient-to-br from-${mode.color} to-${mode.color}-dark rounded-full flex items-center justify-center`}>
                      {React.createElement(mode.icon, { className: "w-5 h-5 text-heritage-cream" })}
                    </div>
                    <h4 className="heritage-text-modern text-heritage-cream">
                      {mode.title}
                    </h4>
                  </div>
                  <p className="heritage-text-elegant text-heritage-cream/80 text-sm">
                    {mode.description}
                  </p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Tutorial Section */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mb-8"
          >
            <Button
              onClick={() => setShowTutorial(true)}
              variant="outline"
              className="border-heritage-terracotta text-heritage-terracotta hover:bg-heritage-terracotta hover:text-heritage-cream px-8 py-3 heritage-text-modern"
            >
              <Play className="w-5 h-5 mr-2" />
              START TUTORIAL
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Tutorial Modal */}
      {showTutorial && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="glassmorphism-card rounded-3xl p-8 max-w-md w-full text-center"
    >
      <div className="mb-6">
        <div className="w-16 h-16 bg-heritage-gold rounded-full flex items-center justify-center mx-auto mb-4">
          {React.createElement(
            tutorialStep <= tutorialSteps.length 
              ? tutorialSteps[tutorialStep - 1].icon 
              : extraInfo.icon,
            { className: "w-8 h-8 text-heritage-blue" }
          )}
        </div>

        {tutorialStep <= tutorialSteps.length ? (
          <>
            <h3 className="heritage-text-modern text-heritage-cream text-xl mb-2">
              Step {tutorialStep}: {tutorialSteps[tutorialStep - 1].title}
            </h3>
            <p className="heritage-text-elegant text-heritage-cream/80">
              {tutorialSteps[tutorialStep - 1].description}
            </p>
          </>
        ) : (
          <>
            <h3 className="heritage-text-modern text-heritage-cream text-xl mb-2">
              {extraInfo.title}
            </h3>
            <p className="heritage-text-elegant text-heritage-cream/80">
              {extraInfo.description}
            </p>
          </>
        )}
      </div>

      {/* Progress Dots (only for steps 1–4) */}
      {tutorialStep <= tutorialSteps.length && (
        <div className="flex justify-center space-x-2 mb-6">
          {tutorialSteps.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index + 1 <= tutorialStep ? 'bg-heritage-gold' : 'bg-heritage-gold/30'
              }`}
            />
          ))}
        </div>
      )}

      {/* Buttons */}
      <div className="flex space-x-3">
        {tutorialStep <= tutorialSteps.length ? (
          <>
            <Button
              onClick={() => setShowTutorial(false)}
              variant="outline"
              className="flex-1 border-heritage-terracotta text-heritage-terracotta hover:bg-heritage-terracotta hover:text-heritage-cream heritage-text-modern"
            >
              Skip
            </Button>
            <Button
              onClick={nextTutorialStep}
              className="flex-1 bg-heritage-gold hover:bg-heritage-gold-dark text-heritage-blue heritage-text-modern"
            >
              Next <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </>
        ) : (
          <>
            <Button
              onClick={() => onNavigate("audio")}
              variant="outline"
              className="flex-1 border-heritage-gold text-heritage-gold hover:bg-heritage-gold hover:text-heritage-blue heritage-text-modern"
            >
              Download
            </Button>
            <Button
              onClick={() => {
                onNavigate("ar");
                setShowTutorial(false);
              }}
              className="flex-1 bg-heritage-gold hover:bg-heritage-gold-dark text-heritage-blue heritage-text-modern"
            >
              <Camera className="w-4 h-4 mr-2" />
              Explore AR
            </Button>
          </>
        )}
      </div>
    </motion.div>
  </motion.div>
)}


      {/* Cinematic Divider with Arch */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 1.8 }}
        className="absolute bottom-0 left-0 right-0 h-32 arch-divider bg-gradient-to-t from-heritage-blue to-transparent"
      >
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-gradient-heritage-gold" />
        
        {/* Decorative Arch SVG inspired by Char Minar architecture */}
        <svg
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-20 text-heritage-gold/40"
          viewBox="0 0 160 80"
          fill="currentColor"
        >
          <path d="M0 80h160c0-44.18-35.82-80-80-80S0 35.82 0 80z" />
          <path d="M20 80c0-33.14 26.86-60 60-60s60 26.86 60 60" fill="none" stroke="currentColor" strokeWidth="2"/>
          <path d="M40 80c0-22.09 17.91-40 40-40s40 17.91 40 40" fill="none" stroke="currentColor" strokeWidth="1"/>
        </svg>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
      >
        
      </motion.div>
    </div>
  );
}