import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Page } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, X, Crown, Calendar, MapPin } from 'lucide-react';

interface AboutMonumentPageProps {
  onNavigate: (page: Page) => void;
}

export function AboutMonumentPage({ onNavigate }: AboutMonumentPageProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const galleryImages = [
    'https://images.unsplash.com/photo-1646344446634-88c891847721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmb3J0JTIwYXJjaGl0ZWN0dXJlJTIwbXVnaGFsJTIwaW50ZXJpb3IlMjBjb3VydHlhcmR8ZW58MXx8fHwxNzU3OTQ2MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1715627156739-9621726dfef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWdoYWwlMjBlbXBlcm9yJTIwc2hhaCUyMGphaGFuJTIwcG9ydHJhaXQlMjBwYWludGluZ3xlbnwxfHx8fDE3NTc5NDYwODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1743629392233-8c3bae7d59f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmb3J0JTIwZGVsaGklMjB3YWxscyUyMGFyY2hpdGVjdHVyZSUyMGhlcml0YWdlfGVufDF8fHx8MTc1Nzk0NjA5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  ];

  const timelineEvents = [
    {
      year: '1638',
      title: 'Foundation Laid',
      description: 'Emperor Shah Jahan commissioned the construction of the Red Fort as the new Mughal capital.',
      icon: Crown
    },
    {
      year: '1648',
      title: 'Construction Completed',
      description: 'The fort was completed after 10 years of construction, becoming the seat of Mughal power.',
      icon: Calendar
    },
    {
      year: '1857',
      title: 'Last Mughal Emperor',
      description: 'Bahadur Shah Zafar, the last Mughal emperor, was captured here during the Indian Rebellion.',
      icon: MapPin
    },
    {
      year: '2007',
      title: 'UNESCO World Heritage',
      description: 'The Red Fort was designated as a UNESCO World Heritage Site for its outstanding universal value.',
      icon: Crown
    }
  ];

  return (
    <div className="min-h-screen bg-[#F6E5C7] pt-16">
      {/* Hero Section with Parallax */}
      <motion.div 
        className="relative h-screen overflow-hidden"
        style={{ y }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1646344446634-88c891847721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmb3J0JTIwYXJjaGl0ZWN0dXJlJTIwbXVnaGFsJTIwaW50ZXJpb3IlMjBjb3VydHlhcmR8ZW58MXx8fHwxNzU3OTQ2MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05100E]/70 via-[#05100E]/40 to-[#05100E]/80" />
        
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center max-w-4xl">
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold text-white mb-6 heritage-text"
            >
              Red Fort
            </motion.h1>
            <motion.p
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xl md:text-2xl text-[#F6E5C7]/90 max-w-3xl mx-auto"
            >
              Lal Qila - The crimson fortress that stood as the seat of Mughal power for over 200 years
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Story Section */}
      <div className="relative bg-gradient-to-b from-[#F6E5C7] to-[#461B15]/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-20"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#461B15] mb-6 heritage-text">
                A Tale of Empire
              </h2>
              <p className="text-lg text-[#05100E]/80 mb-6 leading-relaxed">
                The Red Fort stands as a magnificent testament to the grandeur of the Mughal Empire. Built by Emperor Shah Jahan in the 17th century, this architectural marvel served as the main residence of the Mughal emperors for nearly 200 years.
              </p>
              <p className="text-lg text-[#05100E]/80 mb-8 leading-relaxed">
                Its red sandstone walls, which give the fort its name, enclose a complex of palaces, audience halls, and gardens that represent the zenith of Mughal creativity under Shah Jahan.
              </p>
              <Button
                onClick={() => onNavigate('tour')}
                className="bg-gradient-to-r from-[#461B15] to-[#402F03] hover:from-[#402F03] hover:to-[#461B15] text-[#F6E5C7] px-6 py-3 rounded-full"
              >
                Explore Virtual Tour
              </Button>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
              className="relative"
            >
              <Card className="backdrop-blur-md bg-[#05100E]/10 border border-[#461B15]/20 p-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-[#461B15]">1638</div>
                    <div className="text-[#05100E]/70">Founded</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#461B15]">200+</div>
                    <div className="text-[#05100E]/70">Years of History</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#461B15]">254</div>
                    <div className="text-[#05100E]/70">Acres</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#461B15]">2007</div>
                    <div className="text-[#05100E]/70">UNESCO Site</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Timeline Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h3 className="text-4xl font-bold text-center text-[#461B15] mb-16 heritage-text">
              Timeline of Glory
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#461B15] via-[#402F03] to-[#461B15]" />
              
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative mb-16 flex items-center ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <Card className={`backdrop-blur-md bg-[#05100E]/10 border border-[#461B15]/20 p-6 max-w-md ${
                    index % 2 === 0 ? 'mr-8' : 'ml-8'
                  }`}>
                    <div className="flex items-center mb-4">
                      <event.icon className="w-6 h-6 text-[#461B15] mr-3" />
                      <span className="text-2xl font-bold text-[#461B15]">{event.year}</span>
                    </div>
                    <h4 className="text-xl font-semibold text-[#05100E] mb-2">{event.title}</h4>
                    <p className="text-[#05100E]/70">{event.description}</p>
                  </Card>
                  
                  {/* Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#461B15] rounded-full border-4 border-[#F6E5C7]" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Photo Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold text-center text-[#461B15] mb-16 heritage-text">
              Architectural Splendor
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden">
                    <img
                      src={image}
                      alt={`Red Fort Architecture ${index + 1}`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05100E]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 bg-[#402F03]/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#F6E5C7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#05100E]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Red Fort"
              className="w-full h-full object-contain rounded-lg"
            />
            <Button
              onClick={() => setSelectedImage(null)}
              variant="outline"
              size="sm"
              className="absolute top-4 right-4 bg-[#05100E]/50 border-[#F6E5C7]/20 text-[#F6E5C7] hover:bg-[#05100E]/70"
            >
              <X className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>
      )}

      {/* Cinematic Divider */}
      <div className="relative">
        <svg
          className="w-full h-16 text-[#402F03]/30"
          viewBox="0 0 1200 64"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,64 C150,32 350,0 600,0 C850,0 1050,32 1200,64 L1200,64 L0,64 Z" />
        </svg>
      </div>
    </div>
  );
}