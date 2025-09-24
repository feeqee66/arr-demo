import React from 'react';
import { motion } from 'motion/react';
import { Page } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Building, Music, Camera, ChefHat, ArrowRight } from 'lucide-react';

interface CulturalCategoriesPageProps {
  onNavigate: (page: Page) => void;
}

export function CulturalCategoriesPage({ onNavigate }: CulturalCategoriesPageProps) {
  const categories = [
    {
      id: 'architecture',
      title: 'Architecture',
      description: 'Explore the magnificent Mughal architectural marvels, intricate designs, and engineering wonders that define Indian heritage.',
      icon: Building,
      image: 'https://images.unsplash.com/photo-1646344446634-88c891847721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmb3J0JTIwYXJjaGl0ZWN0dXJlJTIwbXVnaGFsJTIwaW50ZXJpb3IlMjBjb3VydHlhcmR8ZW58MXx8fHwxNzU3OTQ2MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-heritage-gold to-terracotta',
      features: ['Mughal Architecture', 'Red Sandstone', 'Indo-Islamic Design', 'Garden Layouts']
    },
    {
      id: 'festivals',
      title: 'Festivals',
      description: 'Discover the vibrant celebrations, traditional dances, and cultural festivities that bring Indian heritage to life.',
      icon: Music,
      image: 'https://images.unsplash.com/photo-1463592177119-bab2a00f3ccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjbGFzc2ljYWwlMjBkYW5jZSUyMGZlc3RpdmFsJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzU3OTQ2MjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-deep-blue to-heritage-gold',
      features: ['Classical Dance', 'Traditional Music', 'Cultural Celebrations', 'Seasonal Festivals']
    },
    {
      id: 'museums',
      title: 'Museums',
      description: 'Uncover ancient artifacts, royal treasures, and historical collections that preserve the rich legacy of Indian civilization.',
      icon: Camera,
      image: 'https://images.unsplash.com/photo-1753439159487-4e5a70f67ba2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhpbmRpYW4lMjBtdXNldW0lMjBhcnRpZmFjdHMlMjBhbmNpZW50JTIwc2N1bHB0dXJlc3xlbnwxfHx8fDE3NTc5NDYyNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-terracotta to-deep-blue',
      features: ['Ancient Artifacts', 'Royal Collections', 'Historical Manuscripts', 'Archaeological Treasures']
    },
    {
      id: 'cuisine',
      title: 'Cuisine',
      description: 'Savor the authentic flavors, aromatic spices, and culinary traditions that define the royal kitchens of India.',
      icon: ChefHat,
      image: 'https://images.unsplash.com/photo-1651959653830-5c8cb576e134?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhpbmRpYW4lMjBzcGljZXMlMjBjdWlzaW5lJTIwY29sb3JmdWwlMjBmb29kfGVufDF8fHx8MTc1Nzk0NjI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-heritage-gold via-terracotta to-deep-blue',
      features: ['Mughal Cuisine', 'Traditional Spices', 'Royal Recipes', 'Cultural Dining']
    }
  ];

  return (
    <div className="min-h-screen bg-black mt-12 heritagev1">
      {/* Hero Section */}
      <div className="relative py-20 bg-gradient-to-b from-deep-blue/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-bold text-heritage-gold mb-6 heritage-text"
          >
            Cultural Heritage
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-12"
          >
            Immerse yourself in the diverse tapestry of Indian culture through architecture, festivals, museums, and cuisine
          </motion.p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="relative overflow-hidden backdrop-blur-md bg-white/5 border border-heritage-gold/20 hover:border-heritage-gold/40 transition-all duration-500 h-96">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                    <div>
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${category.gradient} rounded-full mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <category.icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <h3 className="text-3xl font-bold text-white mb-4 heritage-text group-hover:text-heritage-gold transition-colors duration-300">
                        {category.title}
                      </h3>
                      
                      <p className="text-white/80 mb-6 leading-relaxed">
                        {category.description}
                      </p>

                      {/* Feature Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {category.features.map((feature, featureIndex) => (
                          <motion.span
                            key={feature}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                            viewport={{ once: true }}
                            className="px-3 py-1 bg-heritage-gold/20 text-heritage-gold text-sm rounded-full border border-heritage-gold/30"
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      onClick={() => onNavigate('gallery')}
                      className={`self-start bg-gradient-to-r ${category.gradient} hover:scale-105 text-white px-6 py-3 rounded-full transition-all duration-300 group-hover:shadow-lg`}
                    >
                      <span className="flex items-center">
                        Explore {category.title}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Cultural Experience */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-b from-black to-deep-blue/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="backdrop-blur-md bg-gradient-to-br from-heritage-gold/10 to-terracotta/10 border border-heritage-gold/30 p-12 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-heritage-gold to-terracotta rounded-full mb-6">
                <Music className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            
            <h3 className="text-4xl font-bold text-heritage-gold mb-6 heritage-text">
              Complete Cultural Journey
            </h3>
            
            <p className="text-white/80 text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience the complete spectrum of Indian cultural heritage through our integrated platform. From architectural marvels to culinary delights, from ancient artifacts to vibrant festivals - discover it all in one immersive experience.
            </p>
            
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.gradient} rounded-full flex items-center justify-center mx-auto mb-2`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-white/70 text-sm">{category.title}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate('gallery')}
                className="bg-gradient-to-r from-heritage-gold to-terracotta hover:from-terracotta hover:to-heritage-gold text-white px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                Start Cultural Journey
              </Button>
              <Button
                onClick={() => onNavigate('contact')}
                variant="outline"
                className="border-heritage-gold/30 text-heritage-gold hover:bg-heritage-gold/10 px-8 py-3 rounded-full"
              >
                Plan Your Visit
              </Button>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Cinematic Divider */}
      <div className="relative">
        <svg
          className="w-full h-16 text-heritage-gold/30"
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