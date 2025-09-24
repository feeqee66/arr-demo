import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  User, 
  Settings, 
  Type, 
  Wifi, 
  WifiOff, 
  Camera, 
  MapPin, 
  Clock,
  Award,
  Download
} from 'lucide-react';
import type { Page } from "../App";
interface ProfilePageProps {
  onNavigate: (page: Page) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const [fontSize, setFontSize] = useState([16]);
  const [isOnline, setIsOnline] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoDownload, setAutoDownload] = useState(false);

  const userStats = {
    experiencesCompleted: 3,
    totalDistance: '2.4 km',
    timeSpent: '45 min',
    factsDiscovered: 18
  };

  const achievements = [
    { title: 'First Visit', icon: Camera, earned: true },
    { title: 'History Buff', icon: Award, earned: true },
    { title: 'Explorer', icon: MapPin, earned: false },
    { title: 'Time Traveler', icon: Clock, earned: false }
  ];

  return (
    <div className="min-h-screen bg-gradient-heritage p-6 mt-12 heritagev2">
      <div className="max-w-2xl mx-auto">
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
              onClick={() => onNavigate('landing')}
              className="mr-4 border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-heading text-3xl text-[var(--heritage-dark)]">Profile</h1>
              <p className="font-ui text-[var(--heritage-brown)]">Manage your AR experience</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </motion.div>

        <div className="space-y-6">
          {/* User Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass border-[var(--heritage-brown)]/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-[var(--heritage-brown)] rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-[var(--heritage-dark)]">
                      Heritage Explorer
                    </h3>
                    <p className="font-ui text-[var(--heritage-brown)]">
                      Member since September 2024
                    </p>
                    <div className="flex items-center mt-2 space-x-2">
                      <Badge variant="secondary" className="font-ui text-xs">
                        Beginner
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={`font-ui text-xs ${
                          isOnline ? 'border-green-500 text-green-700' : 'border-red-500 text-red-700'
                        }`}
                      >
                        {isOnline ? (
                          <>
                            <Wifi className="w-3 h-3 mr-1" />
                            Online
                          </>
                        ) : (
                          <>
                            <WifiOff className="w-3 h-3 mr-1" />
                            Offline
                          </>
                        )}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass border-[var(--heritage-brown)]/20">
              <CardHeader>
                <CardTitle className="font-heading text-[var(--heritage-dark)]">
                  Your Journey Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="font-heading text-2xl text-[var(--heritage-brown)]">
                      {userStats.experiencesCompleted}
                    </div>
                    <div className="font-ui text-sm text-[var(--heritage-dark)]">Experiences</div>
                  </div>
                  <div className="text-center">
                    <div className="font-heading text-2xl text-[var(--heritage-brown)]">
                      {userStats.totalDistance}
                    </div>
                    <div className="font-ui text-sm text-[var(--heritage-dark)]">Distance</div>
                  </div>
                  <div className="text-center">
                    <div className="font-heading text-2xl text-[var(--heritage-brown)]">
                      {userStats.timeSpent}
                    </div>
                    <div className="font-ui text-sm text-[var(--heritage-dark)]">Time Spent</div>
                  </div>
                  <div className="text-center">
                    <div className="font-heading text-2xl text-[var(--heritage-brown)]">
                      {userStats.factsDiscovered}
                    </div>
                    <div className="font-ui text-sm text-[var(--heritage-dark)]">Facts Found</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass border-[var(--heritage-brown)]/20">
              <CardHeader>
                <CardTitle className="font-heading text-[var(--heritage-dark)]">
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {achievements.map((achievement) => {
                    const Icon = achievement.icon;
                    return (
                      <motion.div
                        key={achievement.title}
                        whileHover={{ scale: 1.05 }}
                        className={`text-center p-4 rounded-lg border-2 transition-all ${
                          achievement.earned
                            ? 'border-[var(--heritage-brown)] bg-[var(--heritage-brown)]/10'
                            : 'border-gray-300 bg-gray-50 opacity-50'
                        }`}
                      >
                        <Icon 
                          className={`w-8 h-8 mx-auto mb-2 ${
                            achievement.earned 
                              ? 'text-[var(--heritage-brown)]' 
                              : 'text-gray-400'
                          }`} 
                        />
                        <div className={`font-ui text-sm ${
                          achievement.earned 
                            ? 'text-[var(--heritage-dark)]' 
                            : 'text-gray-400'
                        }`}>
                          {achievement.title}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="glass border-[var(--heritage-brown)]/20">
              <CardHeader>
                <CardTitle className="font-heading text-[var(--heritage-dark)] flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Font Size */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-ui text-[var(--heritage-dark)] flex items-center">
                      <Type className="w-4 h-4 mr-2" />
                      Font Size
                    </label>
                    <span className="font-ui text-sm text-[var(--heritage-brown)]">
                      {fontSize[0]}px
                    </span>
                  </div>
                  <Slider
                    value={fontSize}
                    onValueChange={setFontSize}
                    min={12}
                    max={24}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Online/Offline Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {isOnline ? (
                      <Wifi className="w-4 h-4 mr-2 text-[var(--heritage-brown)]" />
                    ) : (
                      <WifiOff className="w-4 h-4 mr-2 text-[var(--heritage-brown)]" />
                    )}
                    <label className="font-ui text-[var(--heritage-dark)]">
                      Online Mode
                    </label>
                  </div>
                  <Switch
                    checked={isOnline}
                    onCheckedChange={setIsOnline}
                  />
                </div>

                {/* Notifications */}
                <div className="flex items-center justify-between">
                  <label className="font-ui text-[var(--heritage-dark)]">
                    Notifications
                  </label>
                  <Switch
                    checked={notifications}
                    onCheckedChange={setNotifications}
                  />
                </div>

                {/* Auto Download */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Download className="w-4 h-4 mr-2 text-[var(--heritage-brown)]" />
                    <label className="font-ui text-[var(--heritage-dark)]">
                      Auto Download Audio
                    </label>
                  </div>
                  <Switch
                    checked={autoDownload}
                    onCheckedChange={setAutoDownload}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex gap-4"
          >
            <Button
              onClick={() => onNavigate('ar')}
              className="flex-1 bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui py-6"
            >
              <Camera className="w-5 h-5 mr-2" />
              Start AR Experience
            </Button>
            <Button
              variant="outline"
              onClick={() => onNavigate('map')}
              className="flex-1 border-[var(--heritage-brown)] text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui py-6"
            >
              <MapPin className="w-5 h-5 mr-2" />
              View Map
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}