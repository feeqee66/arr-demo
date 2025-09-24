import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Page } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Camera, Eye, Map, Smartphone, ArrowRight, Play, Navigation } from 'lucide-react';

interface VirtualTourPageProps {
  onNavigate: (page: Page) => void;
}

export function VirtualTourPage({ onNavigate }: VirtualTourPageProps) {
  const [activeSpot, setActiveSpot] = useState<number | null>(null);

  const tourSpots = [
    {
      id: 1,
      name: "Diwan-i-Aam",
      description: "Hall of Public Audience",
      coordinates: { x: 30, y: 45 }
    },
    {
      id: 2,
      name: "Diwan-i-Khas",
      description: "Hall of Private Audience",
      coordinates: { x: 60, y: 35 }
    },
    {
      id: 3,
      name: "Rang Mahal",
      description: "Palace of Colors",
      coordinates: { x: 45, y: 60 }
    },
    {
      id: 4,
      name: "Mumtaz Mahal",
      description: "Museum of Archaeology",
      coordinates: { x: 70, y: 50 }
    }
  ];

  return (
    <div className="min-h-screen bg-[#F6E5C7] pt-16">
      {/* Hero Section */}
      <div className="relative h-screen overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1706954532687-5fcb7cb53039?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzNjAlMjB2aXJ0dWFsJTIwcmVhbGl0eSUyMHBhbm9yYW1pYyUyMHZpZXclMjBtb251bWVudHxlbnwxfHx8fDE3NTc5NDYxNDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05100E]/60 via-transparent to-[#05100E]/90" />
        
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center max-w-4xl">
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-6xl md:text-8xl font-bold text-[#402F03] mb-6 heritage-text"
            >
              Virtual Tour
            </motion.h1>
            <motion.p
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-xl md:text-2xl text-[#F6E5C7]/90 max-w-3xl mx-auto mb-12"
            >
              Step into history with immersive AR experiences and 360° panoramic views
            </motion.p>

            {/* Main Tour Options */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            >
              {/* AR Tour Card */}
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group perspective-1000"
              >
                <Card className="relative overflow-hidden backdrop-blur-md bg-gradient-to-br from-[#461B15]/20 to-[#402F03]/20 border border-[#461B15]/30 p-8 h-80 transform-gpu transition-all duration-500 hover:shadow-2xl hover:shadow-[#461B15]/20">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#461B15]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 bg-gradient-to-br from-[#461B15] to-[#402F03] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Smartphone className="w-8 h-8 text-[#F6E5C7]" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#05100E] mb-4">AR Experience</h3>
                      <p className="text-[#05100E]/80 mb-6">
                        Use your device to see the Red Fort come alive with augmented reality overlays, historical figures, and interactive storytelling.
                      </p>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#461B15] to-[#402F03] hover:from-[#402F03] hover:to-[#461B15] text-[#F6E5C7] font-semibold py-3 rounded-full transform group-hover:translate-y-0 translate-y-2 transition-transform duration-300">
                      <Camera className="w-5 h-5 mr-2" />
                      Launch AR Tour
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* 360° Panoramic View Card */}
              <motion.div
                whileHover={{ scale: 1.05, rotateY: -5 }}
                className="group perspective-1000"
              >
                <Card className="relative overflow-hidden backdrop-blur-md bg-gradient-to-br from-[#05100E]/20 to-[#461B15]/20 border border-[#05100E]/30 p-8 h-80 transform-gpu transition-all duration-500 hover:shadow-2xl hover:shadow-[#05100E]/20">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#05100E]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 bg-gradient-to-br from-[#05100E] to-[#461B15] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Eye className="w-8 h-8 text-[#F6E5C7]" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#05100E] mb-4">360° Panoramic</h3>
                      <p className="text-[#05100E]/80 mb-6">
                        Explore every corner of the Red Fort with immersive 360-degree views. Navigate through halls, courtyards, and gardens.
                      </p>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#05100E] to-[#461B15] hover:from-[#461B15] hover:to-[#05100E] text-[#F6E5C7] font-semibold py-3 rounded-full transform group-hover:translate-y-0 translate-y-2 transition-transform duration-300">
                      <Play className="w-5 h-5 mr-2" />
                      Start 360° View
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive Map Section */}
      <div className="relative bg-gradient-to-b from-black to-deep-blue/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-heritage-gold mb-6 heritage-text">
              Explore Key Locations
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Navigate through the most significant architectural marvels within the Red Fort complex
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Interactive Map */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <Card className="backdrop-blur-md bg-white/5 border border-heritage-gold/20 p-6">
                <div className="relative aspect-square bg-gradient-to-br from-heritage-gold/10 to-deep-blue/10 rounded-lg overflow-hidden">
                  {/* Map Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-terracotta/20 to-heritage-gold/20" />
                  
                  {/* Decorative Map Elements */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                    <defs>
                      <pattern id="mapPattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                        <circle cx="5" cy="5" r="0.5" fill="rgba(218,165,32,0.1)" />
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill="url(#mapPattern)" />
                    
                    {/* Architectural Outlines */}
                    <rect x="20" y="30" width="25" height="15" fill="none" stroke="rgba(218,165,32,0.3)" strokeWidth="0.5" />
                    <rect x="50" y="25" width="20" height="20" fill="none" stroke="rgba(218,165,32,0.3)" strokeWidth="0.5" />
                    <rect x="35" y="50" width="30" height="20" fill="none" stroke="rgba(218,165,32,0.3)" strokeWidth="0.5" />
                    <rect x="65" y="45" width="15" height="15" fill="none" stroke="rgba(218,165,32,0.3)" strokeWidth="0.5" />
                  </svg>

                  {/* Interactive Spots */}
                  {tourSpots.map((spot) => (
                    <motion.button
                      key={spot.id}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-heritage-gold rounded-full border-2 border-white hover:scale-125 transition-transform duration-200"
                      style={{
                        left: `${spot.coordinates.x}%`,
                        top: `${spot.coordinates.y}%`,
                      }}
                      onClick={() => setActiveSpot(activeSpot === spot.id ? null : spot.id)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <div className="absolute inset-0 bg-heritage-gold rounded-full animate-ping opacity-30" />
                      
                      {/* Tooltip */}
                      {activeSpot === spot.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap"
                        >
                          <div className="font-semibold">{spot.name}</div>
                          <div className="text-xs text-white/70">{spot.description}</div>
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent border-t-black/80" />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>

                <div className="mt-4 text-center">
                  <p className="text-white/70 text-sm">Click on the golden spots to explore different areas</p>
                </div>
              </Card>
            </motion.div>

            {/* Tour Spots List */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {tourSpots.map((spot, index) => (
                <motion.div
                  key={spot.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className={`backdrop-blur-md border p-6 cursor-pointer transition-all duration-300 ${
                    activeSpot === spot.id
                      ? 'bg-heritage-gold/20 border-heritage-gold/50 scale-105'
                      : 'bg-white/5 border-heritage-gold/20 hover:bg-heritage-gold/10 hover:border-heritage-gold/30'
                  }`}
                  onClick={() => setActiveSpot(activeSpot === spot.id ? null : spot.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">{spot.name}</h3>
                        <p className="text-white/70">{spot.description}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          className="bg-heritage-gold/20 hover:bg-heritage-gold/30 text-heritage-gold border border-heritage-gold/30"
                        >
                          <Navigation className="w-4 h-4 mr-1" />
                          Visit
                        </Button>
                        <ArrowRight className="w-5 h-5 text-heritage-gold" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Sticky AR Button */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="fixed bottom-8 right-8 z-40"
          >
            <Button
              onClick={() => onNavigate('audio')}
              className="bg-gradient-to-r from-heritage-gold to-terracotta hover:from-terracotta hover:to-heritage-gold text-white px-6 py-4 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <Camera className="w-5 h-5 mr-2" />
              AR View Always Available
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Cinematic Divider */}
      <div className="relative">
        <svg
          className="w-full h-16 text-heritage-gold/30"
          viewBox="0 0 1200 64"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,0 C150,32 350,64 600,64 C850,64 1050,32 1200,0 L1200,64 L0,64 Z" />
        </svg>
      </div>
    </div>
  );
}