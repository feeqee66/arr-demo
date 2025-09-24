import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { X, ChevronLeft, ChevronRight, ZoomIn, Filter, Grid, Download } from 'lucide-react';

interface GalleryPageProps {
  onNavigate: (page: Page) => void;
}

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  category: string;
  description: string;
  photographer?: string;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  const categories = ['All', 'Architecture', 'Gardens', 'Details', 'Sunset Views'];

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1743629392233-8c3bae7d59f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmb3J0JTIwZGVsaGklMjBhcmNoaXRlY3R1cmUlMjBkZXRhaWxzJTIwaW50cmljYXRlfGVufDF8fHx8MTc1Nzk0NjMwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Red Fort Walls',
      category: 'Architecture',
      description: 'The magnificent red sandstone walls that give the fort its iconic name'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1695981507496-3330cf3ebef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWdoYWwlMjBnYXJkZW4lMjBwYXJhZGlzZSUyMGNoYXJiYWdoJTIwZGVzaWdufGVufDF8fHx8MTc1Nzk0NjMwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Mughal Gardens',
      category: 'Gardens',
      description: 'The paradise gardens designed in the traditional Charbagh style'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1631715629308-7f2654764d5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhpbmRpYW4lMjBtYXJibGUlMjBpbmxheSUyMHdvcmslMjBwaWV0cmElMjBkdXJhfGVufDF8fHx8MTc1Nzk0NjMxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Pietra Dura Inlay',
      category: 'Details',
      description: 'Intricate marble inlay work showcasing Mughal artistic excellence'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1648112592918-0a0c1d847be0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmb3J0JTIwc3Vuc2V0JTIwZ29sZGVuJTIwaG91ciUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc1Nzk0NjMxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Golden Hour Glory',
      category: 'Sunset Views',
      description: 'The Red Fort bathed in the warm glow of sunset'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1646344446634-88c891847721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmb3J0JTIwYXJjaGl0ZWN0dXJlJTIwbXVnaGFsJTIwaW50ZXJpb3IlMjBjb3VydHlhcmR8ZW58MXx8fHwxNzU3OTQ2MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Interior Courtyard',
      category: 'Architecture',
      description: 'The serene courtyards within the palace complex'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1715627156739-9621726dfef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWdoYWwlMjBlbXBlcm9yJTIwc2hhaCUyMGphaGFuJTIwcG9ydHJhaXQlMjBwYWludGluZ3xlbnwxfHx8fDE3NTc5NDYwODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Royal Portraits',
      category: 'Details',
      description: 'Historical paintings depicting the Mughal emperors'
    }
  ];

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (image: GalleryImage) => {
    setSelectedImage(image);
    setLightboxIndex(filteredImages.findIndex(img => img.id === image.id));
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'next' 
      ? (lightboxIndex + 1) % filteredImages.length
      : (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    
    setLightboxIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <div className="min-h-screen bg-black pt-16 heritagev1">
      {/* Hero Section */}
      <div className="relative py-20 bg-gradient-to-b from-deep-blue/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-bold text-heritage-gold mb-6 heritage-text"
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-12"
          >
            A visual journey through the architectural splendor and timeless beauty of the Red Fort
          </motion.p>

          {/* Category Filters */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            <Filter className="w-5 h-5 text-heritage-gold mr-2" />
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                className={selectedCategory === category 
                  ? "bg-heritage-gold text-black hover:bg-heritage-gold/80" 
                  : "border-heritage-gold/30 text-heritage-gold hover:bg-heritage-gold/10"
                }
              >
                {category}
              </Button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            layout
            className="masonry-grid"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredImages.map((image, index) => (
                  <motion.div
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => openLightbox(image)}
                  >
                    <Card className="relative overflow-hidden backdrop-blur-md bg-white/5 border border-heritage-gold/20 hover:border-heritage-gold/40 transition-all duration-500">
                      <div className="aspect-w-4 aspect-h-5 relative">
                        <img
                          src={image.src}
                          alt={image.title}
                          className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Zoom Icon */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-16 h-16 bg-heritage-gold/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                            <ZoomIn className="w-8 h-8 text-white" />
                          </div>
                        </div>

                        {/* Image Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <h3 className="text-white font-semibold text-lg mb-1">{image.title}</h3>
                          <p className="text-white/70 text-sm mb-2">{image.description}</p>
                          <span className="inline-block px-2 py-1 bg-heritage-gold/20 text-heritage-gold text-xs rounded-full">
                            {image.category}
                          </span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                />
                
                {/* Navigation Arrows */}
                <Button
                  onClick={() => navigateLightbox('prev')}
                  variant="outline"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70 rounded-full w-12 h-12 p-0"
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>
                
                <Button
                  onClick={() => navigateLightbox('next')}
                  variant="outline"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70 rounded-full w-12 h-12 p-0"
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>

                {/* Close Button */}
                <Button
                  onClick={closeLightbox}
                  variant="outline"
                  size="sm"
                  className="absolute top-4 right-4 bg-black/50 border-white/20 text-white hover:bg-black/70 rounded-full w-10 h-10 p-0"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Image Info */}
              <Card className="mt-4 backdrop-blur-md bg-white/10 border border-heritage-gold/20 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 heritage-text">
                      {selectedImage.title}
                    </h3>
                    <p className="text-white/80 mb-4">{selectedImage.description}</p>
                    <span className="inline-block px-3 py-1 bg-heritage-gold/20 text-heritage-gold text-sm rounded-full">
                      {selectedImage.category}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-heritage-gold/30 text-heritage-gold hover:bg-heritage-gold/10"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Curved Divider */}
      <div className="relative">
        <svg
          className="w-full h-16 text-heritage-gold/30"
          viewBox="0 0 1200 64"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,0 Q300,64 600,32 T1200,0 L1200,64 L0,64 Z" />
        </svg>
      </div>
    </div>
  );
}