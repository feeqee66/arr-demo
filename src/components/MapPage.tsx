import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Navigation, 
  MapPin, 
  Camera,
  Clock,
  Users,
  Footprints,
  Compass
} from 'lucide-react';
import type { Page } from "../App";

interface MapPageProps {
  onNavigate: (page: Page) => void;
}

export function MapPage({ onNavigate }: MapPageProps) {
  const [userLocation, setUserLocation] = useState({ lat: 17.3616, lng: 78.4747 });
  const [distance, setDistance] = useState(500);
  const [estimatedTime, setEstimatedTime] = useState(6);
  const [currentStep, setCurrentStep] = useState(0);

  const charMinarLocation = { lat: 17.3616, lng: 78.4747 };
  
  const navigationSteps = [
    { instruction: "Head north on Char Minar Road", distance: "200m", duration: "2 min" },
    { instruction: "Turn left at Laad Bazaar", distance: "150m", duration: "2 min" },
    { instruction: "Continue straight", distance: "100m", duration: "1 min" },
    { instruction: "Charminar will be on your right", distance: "50m", duration: "1 min" }
  ];

  useEffect(() => {
    // Simulate GPS updates
    const interval = setInterval(() => {
      if (distance > 0) {
        setDistance(prev => Math.max(0, prev - 50));
        setEstimatedTime(prev => Math.max(1, prev - 1));
        if (distance <= 200 && currentStep < navigationSteps.length - 1) {
          setCurrentStep(prev => prev + 1);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [distance, currentStep]);

  return (
    <div className="min-h-screen bg-gradient-heritage mt-12 heritagev2">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-6 pb-4"
      >
        <div className="flex items-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('home')}
            className="mr-4 border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="font-heading text-3xl text-[var(--heritage-dark)]">Navigation</h1>
            <p className="font-ui text-[var(--heritage-brown)]">To Charminar Monument</p>
          </div>
        </div>
        <Badge className="bg-[var(--heritage-brown)] text-white font-ui">
          <Navigation className="w-4 h-4 mr-1" />
          Live GPS
        </Badge>
      </motion.div>

      {/* Map Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="mx-6 mb-6"
      >
        <Card className="glass border-[var(--heritage-brown)]/20 overflow-hidden">
          <CardContent className="p-0">
            {/* Simulated Map View */}
            <div className="h-80 bg-gradient-to-br from-[var(--heritage-cream)] to-[var(--heritage-brown)]/20 relative overflow-hidden">
              {/* Grid Pattern */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(111, 55, 32, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(111, 55, 32, 0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }}
              />

              {/* Route Line */}
              <svg className="absolute inset-0 w-full h-full">
                <motion.path
                  d="M 60 260 Q 120 200 180 140 T 300 80"
                  stroke="#6F3720"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray="10,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>

              {/* User Location */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-16 left-12 w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center"
              >
                <div className="w-2 h-2 bg-white rounded-full" />
              </motion.div>

              {/* Charminar Location */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute top-16 right-12 w-8 h-8 bg-[var(--heritage-brown)] rounded-full border-4 border-white shadow-lg flex items-center justify-center"
              >
                <MapPin className="w-4 h-4 text-white" />
              </motion.div>

              {/* Distance Badge */}
              <div className="absolute top-4 left-4">
                <Badge className="bg-white text-[var(--heritage-dark)] font-ui">
                  <Footprints className="w-3 h-3 mr-1" />
                  {distance}m away
                </Badge>
              </div>

              {/* Compass */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-[var(--heritage-brown)]/20"
              >
                <Compass className="w-6 h-6 text-[var(--heritage-brown)]" />
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Current Navigation Step */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mx-6 mb-6"
      >
        <Card className="glass border-[var(--heritage-brown)]/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[var(--heritage-brown)] rounded-full flex items-center justify-center">
                <Navigation className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-lg text-[var(--heritage-dark)] mb-1">
                  {navigationSteps[currentStep].instruction}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-[var(--heritage-brown)]">
                  <span className="font-ui flex items-center">
                    <Footprints className="w-4 h-4 mr-1" />
                    {navigationSteps[currentStep].distance}
                  </span>
                  <span className="font-ui flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {navigationSteps[currentStep].duration}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* All Navigation Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mx-6 mb-6"
      >
        <Card className="glass border-[var(--heritage-brown)]/20">
          <CardContent className="p-6">
            <h4 className="font-heading text-[var(--heritage-dark)] mb-4">Route Overview</h4>
            <div className="space-y-4">
              {navigationSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0.5 }}
                  animate={{ 
                    opacity: index <= currentStep ? 1 : 0.5,
                    scale: index === currentStep ? 1.02 : 1
                  }}
                  className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                    index === currentStep
                      ? 'border-[var(--heritage-brown)] bg-[var(--heritage-brown)]/10'
                      : index < currentStep
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-ui ${
                    index === currentStep
                      ? 'bg-[var(--heritage-brown)] text-white'
                      : index < currentStep
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-ui text-[var(--heritage-dark)]">{step.instruction}</p>
                    <div className="flex items-center space-x-3 text-xs text-[var(--heritage-brown)] mt-1">
                      <span>{step.distance}</span>
                      <span>•</span>
                      <span>{step.duration}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex gap-4 px-6 pb-8"
      >
        <Button
          onClick={() => onNavigate('ar')}
          className="flex-1 bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui py-6"
          disabled={distance > 0}
        >
          <Camera className="w-5 h-5 mr-2" />
          {distance > 0 ? `Get Closer (${distance}m)` : 'Start AR Experience'}
        </Button>
        
        <Button
          variant="outline"
          onClick={() => onNavigate('community')}
          className="flex-1 border-[var(--heritage-brown)] text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui py-6"
        >
          <Users className="w-5 h-5 mr-2" />
          Community
        </Button>
      </motion.div>

      {/* Estimated Arrival */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2"
      >
        <Badge className="bg-[var(--heritage-dark)] text-white font-ui px-4 py-2">
          <Clock className="w-4 h-4 mr-2" />
          ETA: {estimatedTime} minutes
        </Badge>
      </motion.div>
    </div>
  );
}