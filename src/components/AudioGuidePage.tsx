import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Download, 
  Volume2,
  Clock,
  User,
  CheckCircle,
  Headphones,
  Globe
} from 'lucide-react';
import type { Page } from "../App";

interface AudioGuidePageProps {
  onNavigate: (page: Page) => void;
}

interface AudioGuide {
  id: number;
  title: string;
  narrator: string;
  duration: string;
  language: string;
  category: 'history' | 'architecture' | 'culture';
  isDownloaded: boolean;
  isPlaying: boolean;
  progress: number;
  description: string;
}

export function AudioGuidePage({ onNavigate }: AudioGuidePageProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const [audioGuides, setAudioGuides] = useState<AudioGuide[]>([
    {
      id: 1,
      title: "The Story of Charminar",
      narrator: "Dr. Amira Hassan",
      duration: "8:45",
      language: "English",
      category: "history",
      isDownloaded: true,
      isPlaying: false,
      progress: 45,
      description: "Discover the fascinating history behind Hyderabad's most iconic monument"
    },
    {
      id: 2,
      title: "Architectural Marvel",
      narrator: "Prof. Raj Patel",
      duration: "6:30",
      language: "English", 
      category: "architecture",
      isDownloaded: true,
      isPlaying: false,
      progress: 0,
      description: "Explore the intricate Indo-Islamic architectural details"
    },
    {
      id: 3,
      title: "Cultural Heritage",
      narrator: "Fatima Khan",
      duration: "12:15",
      language: "Hindi",
      category: "culture",
      isDownloaded: false,
      isPlaying: false,
      progress: 0,
      description: "Experience the vibrant cultural traditions surrounding Charminar"
    },
    {
      id: 4,
      title: "चार मीनार की कहानी",
      narrator: "सुनीता शर्मा",
      duration: "9:20",
      language: "Hindi",
      category: "history",
      isDownloaded: true,
      isPlaying: false,
      progress: 0,
      description: "हैदराबाद के प्रसिद्ध स्मारक का इतिहास जानें"
    },
    {
      id: 5,
      title: "చార్‌మినార్ చరిత్ర",
      narrator: "రామ్ కుమార్",
      duration: "7:55",
      language: "Telugu",
      category: "history",
      isDownloaded: false,
      isPlaying: false,
      progress: 0,
      description: "హైదరాబాద్ యొక్క చిహ్న స్మారకం గురించి తెలుసుకోండి"
    },
    {
      id: 6,
      title: "چار مینار کی تاریخ",
      narrator: "محمد علی",
      duration: "10:30",
      language: "Urdu",
      category: "history", 
      isDownloaded: false,
      isPlaying: false,
      progress: 0,
      description: "حیدرآباد کے مشہور نشان کی تاریخ جانیں"
    }
  ]);

  const categories = [
    { id: 'all', name: 'All Guides', icon: Headphones },
    { id: 'history', name: 'History', icon: Clock },
    { id: 'architecture', name: 'Architecture', icon: User },
    { id: 'culture', name: 'Culture', icon: Globe }
  ];

  const languages = {
    'en': 'English',
    'hi': 'Hindi', 
    'te': 'Telugu',
    'ur': 'Urdu'
  };

  const handlePlayPause = (id: number) => {
    setAudioGuides(guides => 
      guides.map(guide => ({
        ...guide,
        isPlaying: guide.id === id ? !guide.isPlaying : false
      }))
    );
  };

  const handleDownload = (id: number) => {
    setAudioGuides(guides =>
      guides.map(guide =>
        guide.id === id ? { ...guide, isDownloaded: true } : guide
      )
    );
  };

  const filteredGuides = audioGuides.filter(guide => {
    const categoryMatch = selectedCategory === 'all' || guide.category === selectedCategory;
    const languageMatch = selectedLanguage === 'all' || 
      guide.language.toLowerCase() === languages[selectedLanguage as keyof typeof languages]?.toLowerCase();
    return categoryMatch && languageMatch;
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      history: 'bg-[var(--heritage-brown)]',
      architecture: 'bg-[var(--heritage-dark-brown)]',
      culture: 'bg-[var(--heritage-gold)]'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500';
  };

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
              onClick={() => onNavigate('ar')}
              className="mr-4 border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-heading text-3xl text-[var(--heritage-dark)]">Audio Guides</h1>
              <p className="font-ui text-[var(--heritage-brown)]">Immersive storytelling experience</p>
            </div>
          </div>
          <Badge className="bg-[var(--heritage-brown)] text-white font-ui">
            <Headphones className="w-4 h-4 mr-1" />
            {filteredGuides.length} Available
          </Badge>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardContent className="p-6">
              {/* Language Filter */}
              <div className="mb-6">
                <h4 className="font-heading text-[var(--heritage-dark)] mb-3">Language</h4>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedLanguage === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedLanguage('all')}
                    className={`font-ui ${
                      selectedLanguage === 'all'
                        ? 'bg-[var(--heritage-brown)] text-white'
                        : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                    }`}
                  >
                    All Languages
                  </Button>
                  {Object.entries(languages).map(([code, name]) => (
                    <Button
                      key={code}
                      variant={selectedLanguage === code ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedLanguage(code)}
                      className={`font-ui ${
                        selectedLanguage === code
                          ? 'bg-[var(--heritage-brown)] text-white'
                          : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                      }`}
                    >
                      {name}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="font-heading text-[var(--heritage-dark)] mb-3">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedCategory(category.id)}
                        className={`font-ui ${
                          selectedCategory === category.id
                            ? 'bg-[var(--heritage-brown)] text-white'
                            : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                        }`}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {category.name}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Audio Guides Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {filteredGuides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="glass border-[var(--heritage-brown)]/20 hover:shadow-lg transition-all">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="font-heading text-[var(--heritage-dark)] mb-2">
                        {guide.title}
                      </CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-[var(--heritage-brown)]">
                        <span className="flex items-center font-ui">
                          <User className="w-4 h-4 mr-1" />
                          {guide.narrator}
                        </span>
                        <span className="flex items-center font-ui">
                          <Clock className="w-4 h-4 mr-1" />
                          {guide.duration}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        className={`${getCategoryColor(guide.category)} text-white font-ui text-xs`}
                      >
                        {guide.category}
                      </Badge>
                      {guide.isDownloaded && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="font-body text-[var(--heritage-dark)] text-sm mb-4">
                    {guide.description}
                  </p>

                  <div className="flex items-center space-x-2 mb-4">
                    <Badge variant="outline" className="font-ui text-xs">
                      <Globe className="w-3 h-3 mr-1" />
                      {guide.language}
                    </Badge>
                  </div>

                  {/* Progress Bar */}
                  {guide.progress > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-ui text-sm text-[var(--heritage-brown)]">Progress</span>
                        <span className="font-ui text-sm text-[var(--heritage-brown)]">{guide.progress}%</span>
                      </div>
                      <Progress value={guide.progress} className="h-2" />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    {guide.isDownloaded ? (
                      <Button
                        onClick={() => handlePlayPause(guide.id)}
                        className={`flex-1 font-ui ${
                          guide.isPlaying
                            ? 'bg-red-500 hover:bg-red-600'
                            : 'bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)]'
                        } text-white`}
                      >
                        {guide.isPlaying ? (
                          <>
                            <Pause className="w-4 h-4 mr-2" />
                            Pause
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Play
                          </>
                        )}
                      </Button>
                    ) : (
                      <Button
                        onClick={() => handleDownload(guide.id)}
                        variant="outline"
                        className="flex-1 border-[var(--heritage-brown)] text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    )}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
                    >
                      <Volume2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <Button
            onClick={() => onNavigate('feedback')}
            className="bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui px-8 py-3"
          >
            Complete Experience & Give Feedback
          </Button>
        </motion.div>
      </div>
    </div>
  );
}