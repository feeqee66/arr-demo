import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Car, 
  Bus, 
  Train, 
  Bike,
  MapPin,
  Clock,
  Star,
  IndianRupee,
  Users,
  Route,
  Navigation,
  Phone,
  Wifi,
  CreditCard
} from 'lucide-react';
import type { Page } from "../App";

interface TransportPageProps {
  onNavigate: (page: Page) => void;
}

interface TransportOption {
  id: number;
  type: 'metro' | 'bus' | 'taxi' | 'auto' | 'bike';
  name: string;
  route: string;
  time: string;
  cost: string;
  rating: number;
  features: string[];
  description: string;
  contact?: string;
  availability: 'available' | 'busy' | 'unavailable';
}

export function TransportPage({ onNavigate }: TransportPageProps) {
  const [selectedTransport, setSelectedTransport] = useState<string>('all');
  const [userLocation] = useState('Hitec City, Hyderabad');

  const transportOptions: TransportOption[] = [
    {
      id: 1,
      type: 'metro',
      name: 'Hyderabad Metro',
      route: 'Hitec City → Charminar (Blue Line)',
      time: '35-40 min',
      cost: '₹25-35',
      rating: 4.5,
      features: ['AC', 'WiFi', 'Accessible'],
      description: 'Most convenient option with direct connectivity. Take Blue Line from Hitec City to MG Bus Station, then short walk to Charminar.',
      availability: 'available'
    },
    {
      id: 2,
      type: 'bus',
      name: 'TSRTC City Bus',
      route: 'Route 49M/18C',
      time: '45-60 min',
      cost: '₹15-25',
      rating: 4.0,
      features: ['Economy', 'Frequent'],
      description: 'Budget-friendly option with regular services. Direct buses available from major IT hubs to Charminar area.',
      availability: 'available'
    },
    {
      id: 3,
      type: 'taxi',
      name: 'Ola/Uber Cab',
      route: 'Direct via Outer Ring Road',
      time: '25-35 min',
      cost: '₹150-250',
      rating: 4.3,
      features: ['AC', 'GPS', 'Cashless'],
      description: 'Comfortable door-to-door service. Recommended during peak hours to avoid traffic delays.',
      contact: 'Book via App',
      availability: 'available'
    },
    {
      id: 4,
      type: 'auto',
      name: 'Auto Rickshaw',
      route: 'Via Mehdipatnam',
      time: '30-45 min',
      cost: '₹80-120',
      rating: 3.8,
      features: ['Local Experience', 'Flexible'],
      description: 'Traditional way to travel. Negotiate fare beforehand or use meter. Great for experiencing local culture.',
      availability: 'busy'
    },
    {
      id: 5,
      type: 'bike',
      name: 'Bike Rental',
      route: 'Self-drive via Tank Bund',
      time: '20-30 min',
      cost: '₹50-100/day',
      rating: 4.2,
      features: ['Scenic Route', 'Parking'],
      description: 'Perfect for adventure seekers. Enjoy the scenic Tank Bund route with great views of Hussain Sagar Lake.',
      contact: '+91-9876543210',
      availability: 'available'
    }
  ];

  const transportTypes = [
    { id: 'all', name: 'All Options', icon: Route },
    { id: 'metro', name: 'Metro', icon: Train },
    { id: 'bus', name: 'Bus', icon: Bus },
    { id: 'taxi', name: 'Taxi', icon: Car },
    { id: 'auto', name: 'Auto', icon: Car },
    { id: 'bike', name: 'Bike', icon: Bike }
  ];

  const getTransportIcon = (type: string) => {
    const icons = {
      metro: Train,
      bus: Bus,
      taxi: Car,
      auto: Car,
      bike: Bike
    };
    return icons[type as keyof typeof icons] || Car;
  };

  const getAvailabilityColor = (availability: string) => {
    const colors = {
      available: 'bg-green-500',
      busy: 'bg-yellow-500',
      unavailable: 'bg-red-500'
    };
    return colors[availability as keyof typeof colors] || 'bg-gray-500';
  };

  const filteredOptions = transportOptions.filter(option => 
    selectedTransport === 'all' || option.type === selectedTransport
  );

  return (
    <div className="min-h-screen bg-gradient-heritage p-6 mt-12 heritagev2">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('community')}
              className="mr-4 border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-heading text-3xl text-[var(--heritage-dark)]">Transport Guide</h1>
              <p className="font-ui text-[var(--heritage-brown)]">Best ways to reach Charminar</p>
            </div>
          </div>
          <Badge className="bg-[var(--heritage-brown)] text-white font-ui">
            <MapPin className="w-4 h-4 mr-1" />
            Live Tracking
          </Badge>
        </motion.div>

        {/* Current Location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center">
                  <Navigation className="w-6 h-6 text-[var(--heritage-brown)]" />
                </div>
                <div>
                  <h4 className="font-heading text-[var(--heritage-dark)] mb-1">From: {userLocation}</h4>
                  <p className="font-ui text-[var(--heritage-brown)] text-sm">To: Charminar, Old City, Hyderabad</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-auto border-[var(--heritage-brown)] text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui"
                >
                  Change Location
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Transport Type Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {transportTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <Button
                      key={type.id}
                      variant={selectedTransport === type.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedTransport(type.id)}
                      className={`font-ui ${
                        selectedTransport === type.id
                          ? 'bg-[var(--heritage-brown)] text-white'
                          : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {type.name}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Transport Options */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {filteredOptions.map((option, index) => {
            const TransportIcon = getTransportIcon(option.type);
            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="glass border-[var(--heritage-brown)]/20 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center">
                          <TransportIcon className="w-8 h-8 text-[var(--heritage-brown)]" />
                        </div>
                        <div>
                          <CardTitle className="font-heading text-[var(--heritage-dark)] mb-2">
                            {option.name}
                          </CardTitle>
                          <p className="font-ui text-[var(--heritage-brown)] text-sm mb-2">
                            {option.route}
                          </p>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="flex items-center font-ui text-[var(--heritage-dark)]">
                              <Clock className="w-4 h-4 mr-1" />
                              {option.time}
                            </span>
                            <span className="flex items-center font-ui text-[var(--heritage-dark)]">
                              <IndianRupee className="w-4 h-4 mr-1" />
                              {option.cost}
                            </span>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              <span className="font-ui text-[var(--heritage-dark)]">{option.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${getAvailabilityColor(option.availability)} text-white font-ui text-xs`}>
                          {option.availability}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="font-body text-[var(--heritage-dark)] text-sm mb-4">
                      {option.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {option.features.map((feature, featureIndex) => (
                        <Badge
                          key={featureIndex}
                          variant="outline"
                          className="font-ui text-xs border-[var(--heritage-brown)]/30"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    {/* Contact & Action Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--heritage-brown)]/20">
                      <div className="flex items-center space-x-4">
                        {option.contact && (
                          <span className="flex items-center font-ui text-[var(--heritage-brown)] text-sm">
                            <Phone className="w-4 h-4 mr-1" />
                            {option.contact}
                          </span>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-[var(--heritage-brown)] text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui"
                        >
                          <MapPin className="w-4 h-4 mr-1" />
                          View Route
                        </Button>
                        <Button
                          size="sm"
                          className="bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui"
                          disabled={option.availability === 'unavailable'}
                        >
                          {option.type === 'metro' || option.type === 'bus' ? 'Check Schedule' : 
                           option.type === 'taxi' ? 'Book Now' : 
                           option.type === 'bike' ? 'Rent Now' : 'Book Ride'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardHeader>
              <CardTitle className="font-heading text-[var(--heritage-dark)]">Travel Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-heading text-[var(--heritage-dark)] mb-2">Best Time</h4>
                  <p className="font-ui text-[var(--heritage-brown)] text-sm">
                    Visit early morning (6-8 AM) or evening (5-7 PM) to avoid crowds and heat
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CreditCard className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-heading text-[var(--heritage-dark)] mb-2">Payment</h4>
                  <p className="font-ui text-[var(--heritage-brown)] text-sm">
                    Most services accept UPI, cards. Keep some cash for autos and local vendors
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-orange-600" />
                  </div>
                  <h4 className="font-heading text-[var(--heritage-dark)] mb-2">Group Travel</h4>
                  <p className="font-ui text-[var(--heritage-brown)] text-sm">
                    For groups of 4+, consider booking a taxi or auto for convenience
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}