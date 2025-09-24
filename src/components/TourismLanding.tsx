import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Instagram, Facebook, Twitter, ArrowRight, MapPin, Clock, Star, Play, Camera, Volume2, Download, X, ChevronLeft, ChevronRight, Sparkles, Crown, Mountain, Palette } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import cinematicBackground from 'figma:asset/4d9fcf011d25dcdd744b656267d1ef8c8808f454.png';

const monumentData = {
  title: "Red Fort",
  subtitle: "Lal Qila",
  tagline: "Where Mughal Grandeur Meets Eternal Legacy",
  location: "Delhi, India",
  rating: 4.8,
  visitors: "2.5M+ annual visitors",
  description: "The Red Fort stands as a magnificent testament to Mughal architectural brilliance, serving as the main residence of the Mughal emperors for nearly 200 years. This UNESCO World Heritage Site, with its imposing red sandstone walls and intricate design, represents the zenith of Mughal creativity and power. Built by Emperor Shah Jahan in 1639, the fort complex houses palaces, audience halls, and museums that narrate the rich tapestry of Indian history.",
  highlights: [
    { icon: Crown, text: "UNESCO World Heritage Site" },
    { icon: Sparkles, text: "Mughal Architecture Marvel" },
    { icon: Mountain, text: "Historical Significance" },
    { icon: Palette, text: "Cultural Heritage" }
  ],
  photos: [
    'https://images.unsplash.com/photo-1643913058691-e033a8ae026d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMHN1bnNldCUyMHZpYnJhbnQlMjBwaW5rJTIwc2t5fGVufDF8fHx8MTc1Nzk0MjgxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1668605105277-87816e3e2aab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwYWxhY2UlMjBnb2xkZW4lMjBob3VyJTIwZHJhbWF0aWN8ZW58MXx8fHwxNzU3OTQyODIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1692982169530-1a3435ac9c51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwY2FydmVkJTIwcGlsbGFycyUyMGRyYW1hdGljJTIwbGlnaHR8ZW58MXx8fHwxNzU3OTQyODI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1727962859856-23124337f139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyYWphc3RoYW4lMjBmb3J0JTIwc3Vuc2V0JTIwdmlicmFudCUyMG9yYW5nZXxlbnwxfHx8fDE3NTc5NDI4MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1662920390934-3687e7e5f4b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcmNoaXRlY3R1cmUlMjBhcmNod2F5JTIwZHJhbWF0aWMlMjBzdW5zZXR8ZW58MXx8fHwxNzU3OTQyODQxfDA&ixlib=rb-4.1.0&q=80&w=1080'
  ]
};

const culturalCategories = [
  { icon: Mountain, label: "Architecture", active: true },
  { icon: Sparkles, label: "Festivals", active: false },
  { icon: Crown, label: "Museums", active: false },
  { icon: Palette, label: "Cuisine", active: false }
];

export function TourismLanding() {
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -400]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const nextPhoto = () => {
    setLightboxIndex((prev) => (prev + 1) % monumentData.photos.length);
  };

  const prevPhoto = () => {
    setLightboxIndex((prev) => (prev - 1 + monumentData.photos.length) % monumentData.photos.length);
  };

  return (
    <div ref={containerRef} className="min-h-screen relative overflow-hidden">
      {/* Cinematic Background with Parallax */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="fixed inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage: `url(${cinematicBackground})`
        }}
      />
      
      {/* Layered Gradient Overlays */}
      <div className="fixed inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/70"></div>
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90"></div>
      <div className="fixed inset-0 bg-gradient-to-t from-deep-blue/20 to-transparent"></div>

      {/* Indian Motif Pattern Overlay */}
      <div className="fixed inset-0 opacity-10 heritage-pattern"></div>

      {/* Header with Glassmorphism */}
      <motion.header 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-20 flex items-center justify-between p-8"
      >
        <div className="flex items-center space-x-4">
          <motion.div 
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
            className="w-12 h-12 bg-gradient-to-br from-heritage-gold to-terracotta rounded-full flex items-center justify-center shadow-lg"
          >
            <div className="w-6 h-6 bg-deep-blue rounded-full"></div>
          </motion.div>
          <div>
            <span className="text-white text-2xl font-bold heritage-text">IndoHeritage</span>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-8 h-5 bg-gradient-to-b from-orange-500 via-white to-green-500 rounded-sm shadow-md"></div>
              <span className="text-white/60 text-sm">Discover India</span>
            </div>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-8 bg-white/10 backdrop-blur-lg rounded-full px-8 py-4 border border-white/20">
            {['Explore', 'Stories', 'Gallery', 'Plan Visit'].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ scale: 1.05 }}
                className="text-white/90 hover:text-heritage-gold transition-all duration-300 relative"
              >
                {item}
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-heritage-gold"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>
        </nav>
      </motion.header>

      {/* Social Media Icons with Glow Effect */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="fixed left-8 top-1/2 transform -translate-y-1/2 z-20 flex flex-col space-y-6"
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-heritage-gold to-transparent"></div>
        {[Instagram, Facebook, Twitter].map((Icon, index) => (
          <motion.button
            key={index}
            whileHover={{ 
              scale: 1.2, 
              boxShadow: "0 0 20px rgba(218, 165, 32, 0.5)" 
            }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white/80 hover:text-heritage-gold hover:bg-white/20 transition-all duration-300 border border-white/20"
          >
            <Icon className="w-6 h-6" />
          </motion.button>
        ))}
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-heritage-gold to-transparent"></div>
      </motion.div>

      {/* Main Content Sections */}
      <div className="relative z-10">
        
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center">
          <div className="container mx-auto px-8">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                <h1 className="text-8xl md:text-9xl font-bold heritage-text text-white mb-6 leading-tight">
                  <span className="block">{monumentData.title}</span>
                  <span className="text-heritage-gold text-6xl md:text-7xl block mt-4">
                    {monumentData.subtitle}
                  </span>
                </h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed"
                >
                  {monumentData.tagline}
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                  <Button 
                    className="bg-gradient-to-r from-heritage-gold to-terracotta hover:from-terracotta hover:to-heritage-gold text-deep-blue px-12 py-6 text-xl font-semibold rounded-full shadow-2xl hover:shadow-heritage-gold/30 transition-all duration-300 transform hover:scale-105"
                  >
                    <ArrowRight className="w-6 h-6 mr-3" />
                    Explore Heritage
                  </Button>
                  <Button 
                    variant="outline"
                    className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-6 text-xl rounded-full backdrop-blur-sm hover:border-heritage-gold transition-all duration-300"
                  >
                    <Camera className="w-6 h-6 mr-3" />
                    AR Experience
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cinematic Section Divider */}
        <div className="relative h-32">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-heritage-gold/20 to-transparent"></div>
          <svg className="w-full h-full" viewBox="0 0 1200 128" fill="none">
            <path d="M0,64 Q300,32 600,64 T1200,64 L1200,128 L0,128 Z" fill="rgba(218, 165, 32, 0.1)" />
          </svg>
        </div>

        {/* About Section with Glassmorphism Card */}
        <section className="py-32 relative">
          <motion.div 
            style={{ y: y2 }}
            className="container mx-auto px-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-6xl mx-auto"
            >
              <Card className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden">
                <CardContent className="p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <motion.h2 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-5xl font-bold text-white heritage-text mb-8"
                      >
                        About the Monument
                      </motion.h2>
                      
                      <motion.div 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="w-24 h-1 bg-heritage-gold mb-8"
                      />
                      
                      <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-xl text-white/90 leading-relaxed mb-8"
                      >
                        {monumentData.description}
                      </motion.p>

                      {/* Stats with Icons */}
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex flex-wrap gap-8"
                      >
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-6 h-6 text-heritage-gold" />
                          <span className="text-white/80 text-lg">{monumentData.location}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Star className="w-6 h-6 text-heritage-gold fill-current" />
                          <span className="text-white/80 text-lg">{monumentData.rating}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Clock className="w-6 h-6 text-heritage-gold" />
                          <span className="text-white/80 text-lg">{monumentData.visitors}</span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Heritage Highlights */}
                    <div>
                      <motion.h3 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-3xl font-semibold text-white heritage-text mb-8"
                      >
                        Heritage Highlights
                      </motion.h3>
                      
                      <div className="space-y-6">
                        {monumentData.highlights.map((highlight, index) => {
                          const Icon = highlight.icon;
                          return (
                            <motion.div
                              key={highlight.text}
                              initial={{ opacity: 0, x: 30 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                              className="flex items-center space-x-4 group"
                            >
                              <div className="w-16 h-16 bg-gradient-to-br from-heritage-gold/20 to-terracotta/20 rounded-full flex items-center justify-center group-hover:from-heritage-gold/30 group-hover:to-terracotta/30 transition-all duration-300">
                                <Icon className="w-8 h-8 text-heritage-gold" />
                              </div>
                              <Badge className="bg-heritage-gold/20 text-heritage-gold border-heritage-gold/30 px-6 py-3 text-lg font-medium">
                                {highlight.text}
                              </Badge>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        {/* Photo Gallery Section */}
        <section className="py-32 relative">
          <div className="container mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-6xl font-bold text-white heritage-text mb-6">
                Cinematic Gallery
              </h2>
              <div className="w-32 h-1 bg-heritage-gold mx-auto"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
            >
              {monumentData.photos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5,
                    boxShadow: "0 25px 50px rgba(0,0,0,0.5)"
                  }}
                  className="aspect-square rounded-2xl overflow-hidden cursor-pointer relative group"
                  onClick={() => openLightbox(index)}
                >
                  <ImageWithFallback
                    src={photo}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                    >
                      <Play className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Interactive 3D Cards Section */}
        <section className="py-32 relative">
          <div className="container mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            >
              {[
                { icon: Play, title: "Virtual 360° Tour", desc: "Immersive Experience", gradient: "from-purple-500 to-pink-500" },
                { icon: Volume2, title: "Audio Guide", desc: "Multi-language Stories", gradient: "from-blue-500 to-cyan-500" }
              ].map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, rotateX: -20 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    whileHover={{ 
                      y: -10, 
                      rotateX: 5, 
                      rotateY: 5,
                      scale: 1.02
                    }}
                    className="group cursor-pointer"
                    style={{ perspective: "1000px" }}
                  >
                    <Card className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden relative">
                      <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                      <CardContent className="p-12 text-center relative z-10">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.8 }}
                          className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-heritage-gold to-terracotta rounded-full flex items-center justify-center shadow-lg"
                        >
                          <Icon className="w-10 h-10 text-white" />
                        </motion.div>
                        <h4 className="text-2xl font-bold text-white heritage-text mb-4">{card.title}</h4>
                        <p className="text-lg text-white/70 mb-6">{card.desc}</p>
                        <Button className="bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all duration-300">
                          Experience Now
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </div>

      {/* Cultural Navigation Bar (Sticky Bottom) */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30"
      >
        <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-xl rounded-full px-6 py-4 border border-white/20 shadow-2xl">
          {culturalCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.label}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center space-x-3 px-6 py-3 rounded-full transition-all duration-300 ${
                  category.active 
                    ? 'bg-heritage-gold text-deep-blue shadow-lg' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium hidden sm:block">{category.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full"
              onClick={e => e.stopPropagation()}
            >
              <ImageWithFallback
                src={monumentData.photos[lightboxIndex]}
                alt={`Gallery ${lightboxIndex + 1}`}
                className="w-full h-full object-contain rounded-lg"
              />
              
              <Button
                variant="outline"
                size="icon"
                className="absolute top-4 right-4 bg-black/50 border-white/20 text-white hover:bg-black/70"
                onClick={() => setLightboxOpen(false)}
              >
                <X className="w-6 h-6" />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70"
                onClick={prevPhoto}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70"
                onClick={nextPhoto}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Copyright */}
      <div className="fixed bottom-4 right-8 z-20">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="text-white/40 text-sm"
        >
          © 2024 IndoHeritage. All Rights Reserved.
        </motion.p>
      </div>
    </div>
  );
}