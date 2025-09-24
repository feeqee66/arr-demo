import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from '../App';
import { Button } from './ui/button';
import { 
  X, 
  Bot, 
  Navigation, 
  Users, 
  MapPin, 
  ArrowLeft, 
  ArrowRight, 
  ArrowUp, 
  Target,
  Info,
  Gamepad2,
  Clock,
  BookOpen,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface ARPageProps {
  onNavigate: (page: Page) => void;
}

export function ARPage({ onNavigate }: ARPageProps) {
  const [crowdLevel, setCrowdLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [distanceToSite, setDistanceToSite] = useState(250);
  const [direction, setDirection] = useState<'left' | 'right' | 'straight' | 'arrived'>('left');
  const [showBotOptions, setShowBotOptions] = useState(false);
  const [selectedBotOption, setSelectedBotOption] = useState<string | null>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [arMode, setArMode] = useState<'scanning' | 'active' | 'interactive'>('scanning');

  const botOptions = [
    { 
      id: 'facts', 
      label: 'Historical Facts', 
      icon: Info, 
      description: 'Learn fascinating facts about Char Minar',
      color: 'heritage-blue'
    },
    { 
      id: 'games', 
      label: 'AR Games', 
      icon: Gamepad2, 
      description: 'Play interactive games and challenges',
      color: 'heritage-terracotta'
    },
    { 
      id: 'quizzes', 
      label: 'Knowledge Quiz', 
      icon: BookOpen, 
      description: 'Test your knowledge with fun quizzes',
      color: 'heritage-gold'
    },
    { 
      id: 'timeline', 
      label: 'Historical Timeline', 
      icon: Clock, 
      description: 'Explore 400 years of Char Minar history',
      color: 'heritage-brown'
    },
  ];

  const getCrowdColor = () => {
    switch (crowdLevel) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  const getDirectionIcon = () => {
    switch (direction) {
      case 'left': return ArrowLeft;
      case 'right': return ArrowRight;
      case 'straight': return ArrowUp;
      default: return Target;
    }
  };

  const getDirectionText = () => {
    switch (direction) {
      case 'left': return 'Turn left towards the main entrance';
      case 'right': return 'Turn right to reach the monument';
      case 'straight': return 'Continue straight ahead';
      case 'arrived': return 'You have arrived at Char Minar!';
    }
  };

  useEffect(() => {
    // Simulate arrival
    const timer = setTimeout(() => {
      setArMode('active');
      setDirection('arrived');
      setDistanceToSite(0);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden mt-12 heritagev1">
      {/* AR Camera View Simulation */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 ">
        {/* Simulated camera feed overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-radial from-heritage-gold/10 via-transparent to-heritage-blue/10"></div>
        </div>
        
        {/* AR Scanning Grid */}
        {arMode === 'scanning' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-heritage-gold/20 to-transparent transform -skew-y-12 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-64 h-64 border-2 border-heritage-gold rounded-lg"
              >
                <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-heritage-gold"></div>
                <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-heritage-gold"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-heritage-gold"></div>
                <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-heritage-gold"></div>
              </motion.div>
            </div>
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
              <p className="heritage-text-modern text-heritage-gold text-lg">
                Scanning for Char Minar...
              </p>
            </div>
          </motion.div>
        )}

        {/* AR Active Mode */}
        {arMode === 'active' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1623682242746-285312daf926?q=80&w=1224&auto=format&fit=crop&ixlib=rb-4.1.0')",
                filter: "blur(8px) brightness(0.7)", // blurred & darkened
              }}
            />

            {/* Virtual Char Minar Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative"
              >
                {/* Simulated AR Monument */}
                <div className="w-80 h-96 bg-white/10 backdrop-blur-md rounded-t-full relative border border-white/20">
                  {/* AR Hotspots */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-16 left-16 w-6 h-6 bg-heritage-gold rounded-full cursor-pointer"
                    onClick={() => setSelectedBotOption("facts")}
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    className="absolute top-32 right-20 w-6 h-6 bg-heritage-gold rounded-full cursor-pointer"
                    onClick={() => setSelectedBotOption("timeline")}
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-24 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-heritage-gold rounded-full cursor-pointer"
                    onClick={() => setSelectedBotOption("games")}
                  />
                </div>

                {/* AR Information Overlay */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 glassmorphism rounded-lg px-4 py-2"
                >
                  <p className="heritage-text-modern text-heritage-gold text-sm">
                    Char Minar (1591 CE)
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Camera Shutter Button */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30"
            >
              <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                <div className="w-16 h-16 rounded-full border-4 border-gray-300"></div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Top Left - Cancel Button */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 left-6 z-20"
        >
          <Button
            onClick={() => onNavigate('map')}
            variant="outline"
            className="glassmorphism border-heritage-gold text-heritage-gold hover:bg-heritage-gold hover:text-heritage-blue w-12 h-12 rounded-full p-0"
          >
            <X className="w-6 h-6" />
          </Button>
        </motion.div>

        {/* Top Right - Audio Toggle */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 right-6 z-20"
        >
          <Button
            onClick={() => setIsAudioEnabled(!isAudioEnabled)}
            variant="outline"
            className="glassmorphism border-heritage-gold text-heritage-gold hover:bg-heritage-gold hover:text-heritage-blue w-12 h-12 rounded-full p-0"
          >
            {isAudioEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </Button>
        </motion.div>

        {/* Top Center - Crowd Info */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="glassmorphism rounded-full px-6 py-3 flex items-center space-x-3">
            <Users className={`w-5 h-5 ${getCrowdColor()}`} />
            <span className="heritage-text-modern text-heritage-cream text-sm">
              Crowd Level: <span className={`${getCrowdColor()} capitalize`}>{crowdLevel}</span>
            </span>
          </div>
        </motion.div>

        {/* Navigation Instructions */}
        {distanceToSite > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute bottom-32 left-1/2 transform -translate-x-1/2 z-20"
          >
            <div className="glassmorphism-card rounded-2xl p-6 text-center max-w-sm">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-heritage-gold rounded-full flex items-center justify-center">
                  {React.createElement(getDirectionIcon(), { className: "w-6 h-6 text-heritage-blue" })}
                </div>
                <div>
                  <p className="heritage-text-modern text-heritage-gold text-lg">
                    {distanceToSite}m
                  </p>
                  <p className="heritage-text-elegant text-heritage-cream/80 text-sm">
                    to destination
                  </p>
                </div>
              </div>
              <p className="heritage-text-elegant text-heritage-cream text-sm">
                {getDirectionText()}
              </p>
            </div>
          </motion.div>
        )}

        {/* Bottom Right - Bot Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="absolute bottom-6 right-6 z-20"
        >
          <Button
            onClick={() => setShowBotOptions(!showBotOptions)}
            className="bg-heritage-gold hover:bg-heritage-gold-dark text-heritage-blue w-16 h-16 rounded-full glow-gold"
          >
            <Bot className="w-8 h-8" />
          </Button>
        </motion.div>

        {/* Bot Options Menu */}
        <AnimatePresence>
          {showBotOptions && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 50 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-24 right-6 z-30"
            >
              <div className="glassmorphism-card rounded-2xl p-4 min-w-64">
                <h3 className="heritage-text-modern text-heritage-gold text-lg mb-4 text-center">
                  Tour Buddy
                </h3>
                <div className="space-y-3">
                  {botOptions.map((option) => (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedBotOption(option.id);
                        setShowBotOptions(false);
                      }}
                      className="w-full glassmorphism rounded-xl p-3 flex items-center space-x-3 hover:bg-heritage-gold/10 transition-colors"
                    >
                      <div className={`w-8 h-8 bg-gradient-to-br from-${option.color} to-${option.color}-dark rounded-full flex items-center justify-center`}>
                        <option.icon className="w-4 h-4 text-heritage-cream" />
                      </div>
                      <div className="text-left">
                        <p className="heritage-text-modern text-heritage-cream text-sm">
                          {option.label}
                        </p>
                        <p className="heritage-text-elegant text-heritage-cream/60 text-xs">
                          {option.description}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selected Bot Option Content */}
        <AnimatePresence>
          {selectedBotOption && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-6 left-6 right-24 z-30"
            >
              <div className="glassmorphism-card rounded-2xl p-6 max-h-48 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="heritage-text-modern text-heritage-gold text-lg">
                    {botOptions.find(opt => opt.id === selectedBotOption)?.label}
                  </h4>
                  <Button
                    onClick={() => setSelectedBotOption(null)}
                    variant="outline"
                    className="border-heritage-gold text-heritage-gold hover:bg-heritage-gold hover:text-heritage-blue w-8 h-8 rounded-full p-0"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <div className="heritage-text-elegant text-heritage-cream/90 text-sm">
                  {selectedBotOption === 'facts' && (
                    <p>Char Minar was built in 1591 by Muhammad Quli Qutb Shah to commemorate the end of a deadly plague. The monument stands 56 meters tall and features four grand arches facing the cardinal directions.</p>
                  )}
                  {selectedBotOption === 'games' && (
                    <p>🎮 Try the "Architect Challenge"! Can you identify the different architectural elements of Char Minar? Look for the minarets, arches, and Islamic geometric patterns.</p>
                  )}
                  {selectedBotOption === 'quizzes' && (
                    <p>📚 Quick Quiz: In which year was Char Minar built? A) 1580 B) 1591 C) 1605. Tap on the correct hotspot to answer!</p>
                  )}
                  {selectedBotOption === 'timeline' && (
                    <p>⏰ 1591: Construction begins | 1750: Mosque added | 1889: Clock added to top | 2010: Restoration completed. Each era brought unique additions to this magnificent structure.</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AR Instructions Overlay */}
        {arMode === 'scanning' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20"
          >
            <div className="glassmorphism rounded-2xl px-6 py-4 text-center">
              <p className="heritage-text-modern text-heritage-gold text-sm mb-2">
                Point your camera at Char Minar
              </p>
              <p className="heritage-text-elegant text-heritage-cream/80 text-xs">
                Move closer to activate AR features
              </p>
            </div>
          </motion.div>
        )}

        {/* Exit AR Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute top-1/2 left-6 transform -translate-y-1/2 z-20"
        >
          <Button
            onClick={() => onNavigate('feedback')}
            variant="outline"
            className="glassmorphism border-heritage-terracotta text-heritage-terracotta hover:bg-heritage-terracotta hover:text-heritage-cream px-4 py-2 heritage-text-modern text-sm rotate-90"
          >
            EXIT AR
          </Button>
        </motion.div>
      </div>
    </div>
  );
}