import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  Star,
  MapPin,
  Clock,
  Lightbulb,
  Users,
  Home,
  Share2,
  Leaf,
  CheckCircle,
  Camera,
  Award,
  Heart,
  Bus,
  AlertTriangle
} from 'lucide-react';
import type { Page } from "../App";

interface FeedbackPageProps {
  onNavigate: (page: Page) => void;
}

export function FeedbackPage({ onNavigate }: FeedbackPageProps) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const experienceStats = {
    distanceCovered: '1.2 km',
    timeSpent: '32 minutes',
    factsDiscovered: 12,
    photosShared: 3,
    completionRate: 85
  };

  const handleRatingClick = (value: number) => {
    setRating(value);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const quickLinks = [
    { icon: MapPin, label: 'Explore More', action: () => onNavigate('map') },
    { icon: Users, label: 'Community', action: () => onNavigate('community') },
    { icon: Bus, label: 'Transportation', action: () => onNavigate('transport') },
    { icon: Heart, label: 'Memory Capsule', action: () => onNavigate('memory') },
    { icon: AlertTriangle, label: 'Report Damages', action: () => onNavigate('damage') },
    { icon: Home, label: 'Home', action: () => onNavigate('home') },
  ];
  

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-heritage flex items-center justify-center p-6 heritagev2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full"
        >
          <Card className="glass border-[var(--heritage-brown)]/20 text-center">
            <CardContent className="p-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>
              
              <h2 className="font-heading text-3xl text-[var(--heritage-dark)] mb-4">
                Thank You!
              </h2>
              <p className="font-body text-[var(--heritage-brown)] mb-6">
                Your feedback helps us improve the heritage experience for everyone.
              </p>

              <div className="flex flex-col gap-4 items-center">
                {quickLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Button
                      key={link.label}
                      onClick={link.action}
                      variant="outline"
                      className="border-[var(--heritage-brown)] text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui"
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {link.label}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-heritage p-6 mt-12 heritagev2">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-[var(--heritage-brown)] rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-heading text-3xl text-[var(--heritage-dark)] mb-2">
            Experience Complete!
          </h1>
          <p className="font-ui text-[var(--heritage-brown)]">
            Share your thoughts about the Charminar AR journey
          </p>
        </motion.div>

        {/* Experience Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardHeader>
              <CardTitle className="font-heading text-[var(--heritage-dark)] flex items-center">
                <Camera className="w-5 h-5 mr-2" />
                Your Journey Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-2xl text-[var(--heritage-dark)]">
                    {experienceStats.distanceCovered}
                  </div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Distance Covered</div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-2xl text-[var(--heritage-dark)]">
                    {experienceStats.timeSpent}
                  </div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Time Spent</div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Lightbulb className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-2xl text-[var(--heritage-dark)]">
                    {experienceStats.factsDiscovered}
                  </div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Facts Discovered</div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Share2 className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-2xl text-[var(--heritage-dark)]">
                    {experienceStats.photosShared}
                  </div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Photos Shared</div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[var(--heritage-brown)]/20">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[var(--heritage-dark)]">Overall Completion</span>
                  <Badge className="bg-[var(--heritage-brown)] text-white font-ui">
                    {experienceStats.completionRate}%
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Rating Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardHeader>
              <CardTitle className="font-heading text-[var(--heritage-dark)] text-center">
                Rate Your Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center space-x-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleRatingClick(star)}
                    className="p-2 rounded-full hover:bg-[var(--heritage-brown)]/10 transition-colors"
                  >
                    <Star
                      className={`w-12 h-12 transition-colors ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300 hover:text-yellow-400'
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
              
              {rating > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <p className="font-ui text-[var(--heritage-brown)]">
                    {rating === 5 && "Excellent! Glad you loved it!"}
                    {rating === 4 && "Great! Thanks for the positive feedback!"}
                    {rating === 3 && "Good! We appreciate your input!"}
                    {rating === 2 && "Okay! Help us improve!"}
                    {rating === 1 && "We'll do better! Your feedback matters!"}
                  </p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Feedback Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardHeader>
              <CardTitle className="font-heading text-[var(--heritage-dark)]">
                Share Your Thoughts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Tell us about your AR experience at Charminar. What did you love? What could we improve?"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="min-h-32 glass border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] placeholder:text-[var(--heritage-brown)]/60 font-body"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Eco Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-8"
        >
          <Card className="glass border-green-500/20 bg-green-50/50">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-heading text-[var(--heritage-dark)] mb-2">
                    Sustainable Heritage Tourism
                  </h4>
                  <p className="font-body text-[var(--heritage-brown)] text-sm">
                    Thank you for choosing our eco-friendly AR experience! 
                    Your digital journey helps preserve heritage sites while reducing carbon footprint.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Links & Submit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col md:flex-row gap-4"
        >
          <Button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="flex-1 bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui py-6 disabled:opacity-50"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Submit Feedback
          </Button>
          
          <div className="flex gap-2">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Button
                  key={link.label}
                  onClick={link.action}
                  variant="outline"
                  className="border-[var(--heritage-brown)] text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui px-6 py-6"
                >
                  <Icon className="w-5 h-5 md:mr-2" />
                  <span className="hidden md:inline">{link.label}</span>
                </Button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}