import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { 
  ArrowLeft, 
  Camera, 
  Heart, 
  MapPin,
  Clock,
  Plus,
  Share2,
  Download,
  Upload,
  Star,
  Calendar,
  User,
  Image,
  Mic,
  Video,
  Gift,
  Lock,
  Eye
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Page } from "../App";
interface MemoryCapsulePageProps {
  onNavigate: (page: Page) => void;
}

interface Memory {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  author: string;
  media: {
    type: 'photo' | 'video' | 'audio';
    url: string;
    thumbnail?: string;
  }[];
  likes: number;
  isPrivate: boolean;
  tags: string[];
  moodRating: number;
}

export function MemoryCapsulePage({ onNavigate }: MemoryCapsulePageProps) {
  const [showCreateMemory, setShowCreateMemory] = useState(false);
  const [viewMode, setViewMode] = useState<'all' | 'my' | 'favorites'>('all');
  const [newMemory, setNewMemory] = useState({
    title: '',
    description: '',
    tags: '',
    isPrivate: false,
    moodRating: 5
  });

  const [memories, setMemories] = useState<Memory[]>([
    {
      id: 1,
      title: "My First AR Experience at Charminar",
      description: "What an incredible journey through time! The AR experience brought the 400-year-old history to life. Standing where Sultan Muhammad Quli Qutb Shah once stood gave me goosebumps. The interactive hotspots revealed stories I never knew about this magnificent monument.",
      date: "2024-09-15",
      location: "Charminar Main Plaza",
      author: "Priya Sharma",
      media: [
        {
          type: 'photo',
          url: "https://images.unsplash.com/photo-1741545979534-02f59c742730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFybWluYXIlMjBoeWRlcmFiYWQlMjBtb251bWVudCUyMGhlcml0YWdlfGVufDF8fHx8MTc1ODExMTAzOHww&ixlib=rb-4.1.0&q=80&w=400"
        }
      ],
      likes: 34,
      isPrivate: false,
      tags: ["first visit", "AR experience", "history", "amazing"],
      moodRating: 5
    },
    {
      id: 2,
      title: "Sunset Views from the Terrace",
      description: "Climbed to the top floor of Charminar for the most breathtaking sunset view of Hyderabad. The 360-degree panorama of the old city bathed in golden light was absolutely magical. Could see the entire bustling life of Laad Bazaar from above.",
      date: "2024-09-10",
      location: "Charminar Terrace",
      author: "Ahmed Khan",
      media: [
        {
          type: 'photo',
          url: "https://images.unsplash.com/photo-1740744931699-11d1db68c0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJpdGFnZSUyMGFyY2hpdGVjdHVyZSUyMGlzbGFtaWMlMjBhcmNoZXN8ZW58MXx8fHwxNzU4MTExMDQxfDA&ixlib=rb-4.1.0&q=80&w=400"
        }
      ],
      likes: 28,
      isPrivate: false,
      tags: ["sunset", "views", "terrace", "golden hour"],
      moodRating: 5
    },
    {
      id: 3,
      title: "Family Heritage Tour",
      description: "Brought my grandparents to see Charminar after 30 years. The emotion on their faces when they saw how technology now tells the stories they lived through was priceless. Three generations connecting with our heritage in the most beautiful way.",
      date: "2024-09-08",
      location: "Charminar Courtyard",
      author: "Divya Reddy",
      media: [
        {
          type: 'video',
          url: "#",
          thumbnail: "https://images.unsplash.com/photo-1741545979534-02f59c742730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFybWluYXIlMjBoeWRlcmFiYWQlMjBtb251bWVudCUyMGhlcml0YWdlfGVufDF8fHx8MTc1ODExMTAzOHww&ixlib=rb-4.1.0&q=80&w=400"
        }
      ],
      likes: 45,
      isPrivate: false,
      tags: ["family", "heritage", "generations", "emotional"],
      moodRating: 5
    }
  ]);

  const handleCreateMemory = () => {
    if (newMemory.title.trim() && newMemory.description.trim()) {
      const memory: Memory = {
        id: memories.length + 1,
        title: newMemory.title,
        description: newMemory.description,
        date: new Date().toISOString().split('T')[0],
        location: "Charminar",
        author: "You",
        media: [],
        likes: 0,
        isPrivate: newMemory.isPrivate,
        tags: newMemory.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        moodRating: newMemory.moodRating
      };
      setMemories([memory, ...memories]);
      setNewMemory({ title: '', description: '', tags: '', isPrivate: false, moodRating: 5 });
      setShowCreateMemory(false);
    }
  };

  const filteredMemories = memories.filter(memory => {
    if (viewMode === 'my') return memory.author === 'You';
    if (viewMode === 'favorites') return memory.likes > 30;
    return true;
  });

  const getMoodEmoji = (rating: number) => {
    const moods = {
      1: '😢', 2: '😕', 3: '😐', 4: '😊', 5: '😍'
    };
    return moods[rating as keyof typeof moods] || '😊';
  };

  const getMediaIcon = (type: string) => {
    const icons = {
      photo: Image,
      video: Video,
      audio: Mic
    };
    return icons[type as keyof typeof icons] || Image;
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
              onClick={() => onNavigate('community')}
              className="mr-4 border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-heading text-3xl text-[var(--heritage-dark)]">Memory Capsule</h1>
              <p className="font-ui text-[var(--heritage-brown)]">Preserve your heritage moments forever</p>
            </div>
          </div>
          <Button
            onClick={() => setShowCreateMemory(true)}
            className="bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Memory
          </Button>
        </motion.div>

        {/* View Mode Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <Gift className="w-5 h-5 text-[var(--heritage-brown)]" />
                <div className="flex space-x-2">
                  {[
                    { id: 'all', name: 'All Memories', icon: Heart },
                    { id: 'my', name: 'My Memories', icon: User },
                    { id: 'favorites', name: 'Favorites', icon: Star }
                  ].map((mode) => {
                    const Icon = mode.icon;
                    return (
                      <Button
                        key={mode.id}
                        variant={viewMode === mode.id ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode(mode.id as any)}
                        className={`font-ui ${
                          viewMode === mode.id
                            ? 'bg-[var(--heritage-brown)] text-white'
                            : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                        }`}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {mode.name}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Create Memory Modal */}
        {showCreateMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-dark rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="font-heading text-xl text-white mb-6">Create New Memory</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="font-ui text-white mb-2 block">Memory Title</label>
                  <Input
                    placeholder="Give your memory a beautiful title..."
                    value={newMemory.title}
                    onChange={(e) => setNewMemory({...newMemory, title: e.target.value})}
                    className="glass border-white/30 text-white placeholder:text-white/60 font-body"
                  />
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">Your Experience</label>
                  <Textarea
                    placeholder="Share your thoughts, feelings, and experiences at Charminar..."
                    value={newMemory.description}
                    onChange={(e) => setNewMemory({...newMemory, description: e.target.value})}
                    className="glass border-white/30 text-white placeholder:text-white/60 font-body"
                    rows={4}
                  />
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">Tags (comma separated)</label>
                  <Input
                    placeholder="e.g., first visit, family, amazing"
                    value={newMemory.tags}
                    onChange={(e) => setNewMemory({...newMemory, tags: e.target.value})}
                    className="glass border-white/30 text-white placeholder:text-white/60 font-body"
                  />
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">How did you feel? {getMoodEmoji(newMemory.moodRating)}</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <Button
                        key={rating}
                        variant={newMemory.moodRating === rating ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setNewMemory({...newMemory, moodRating: rating})}
                        className={`text-2xl p-2 ${
                          newMemory.moodRating === rating ? 'bg-[var(--heritage-brown)]' : 'glass border-white/30'
                        }`}
                      >
                        {getMoodEmoji(rating)}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="private"
                    checked={newMemory.isPrivate}
                    onChange={(e) => setNewMemory({...newMemory, isPrivate: e.target.checked})}
                    className="w-4 h-4"
                  />
                  <label htmlFor="private" className="font-ui text-white flex items-center">
                    <Lock className="w-4 h-4 mr-1" />
                    Keep this memory private
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" className="glass border-white/30 text-white hover:bg-white/20 font-ui">
                    <Camera className="w-4 h-4 mr-1" />
                    Photo
                  </Button>
                  <Button variant="outline" className="glass border-white/30 text-white hover:bg-white/20 font-ui">
                    <Video className="w-4 h-4 mr-1" />
                    Video
                  </Button>
                  <Button variant="outline" className="glass border-white/30 text-white hover:bg-white/20 font-ui">
                    <Mic className="w-4 h-4 mr-1" />
                    Audio
                  </Button>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateMemory(false)}
                  className="flex-1 glass text-white border-white/30 hover:bg-white/20 font-ui"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateMemory}
                  className="flex-1 bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui"
                >
                  <Gift className="w-4 h-4 mr-2" />
                  Save Memory
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Memories Feed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {filteredMemories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="glass border-[var(--heritage-brown)]/20 hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-[var(--heritage-brown)] rounded-full flex items-center justify-center">
                        <span className="font-heading text-white">{memory.author[0]}</span>
                      </div>
                      <div>
                        <CardTitle className="font-heading text-[var(--heritage-dark)] mb-1">
                          {memory.title}
                        </CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-[var(--heritage-brown)]">
                          <span className="flex items-center font-ui">
                            <User className="w-3 h-3 mr-1" />
                            {memory.author}
                          </span>
                          <span className="flex items-center font-ui">
                            <Calendar className="w-3 h-3 mr-1" />
                            {new Date(memory.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center font-ui">
                            <MapPin className="w-3 h-3 mr-1" />
                            {memory.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{getMoodEmoji(memory.moodRating)}</span>
                      {memory.isPrivate && (
                        <Badge variant="outline" className="font-ui text-xs">
                          <Lock className="w-3 h-3 mr-1" />
                          Private
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="font-body text-[var(--heritage-dark)] mb-4">
                    {memory.description}
                  </p>

                  {/* Media */}
                  {memory.media.length > 0 && (
                    <div className="mb-4">
                      {memory.media.map((media, mediaIndex) => {
                        const MediaIcon = getMediaIcon(media.type);
                        return (
                          <div key={mediaIndex} className="relative rounded-lg overflow-hidden mb-2">
                            {media.type === 'photo' ? (
                              <ImageWithFallback
                                src={media.url}
                                alt="Memory photo"
                                className="w-full h-64 object-cover"
                              />
                            ) : (
                              <div className="w-full h-64 bg-[var(--heritage-brown)]/20 flex items-center justify-center">
                                <div className="text-center">
                                  <MediaIcon className="w-12 h-12 text-[var(--heritage-brown)] mx-auto mb-2" />
                                  <p className="font-ui text-[var(--heritage-dark)]">
                                    {media.type === 'video' ? 'Video Memory' : 'Audio Memory'}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Tags */}
                  {memory.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {memory.tags.map((tag, tagIndex) => (
                        <Badge
                          key={tagIndex}
                          variant="outline"
                          className="font-ui text-xs border-[var(--heritage-brown)]/30"
                        >
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-[var(--heritage-brown)]/20">
                    <div className="flex space-x-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                      >
                        <Heart className="w-4 h-4 mr-1" />
                        {memory.likes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                      >
                        <Share2 className="w-4 h-4 mr-1" />
                        Share
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Save
                      </Button>
                    </div>
                    <div className="flex items-center text-sm text-[var(--heritage-brown)]">
                      <Eye className="w-4 h-4 mr-1" />
                      <span className="font-ui">{memory.likes * 3 + 12} views</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Memory Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardHeader>
              <CardTitle className="font-heading text-[var(--heritage-dark)]">Your Memory Collection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Gift className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-xl text-[var(--heritage-dark)]">
                    {memories.filter(m => m.author === 'You').length}
                  </div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Your Memories</div>
                </div>
                <div>
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Heart className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-xl text-[var(--heritage-dark)]">
                    {memories.reduce((sum, m) => sum + (m.author === 'You' ? m.likes : 0), 0)}
                  </div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Total Likes</div>
                </div>
                <div>
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Star className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-xl text-[var(--heritage-dark)]">
                    {Math.round(memories.filter(m => m.author === 'You').reduce((sum, m) => sum + m.moodRating, 0) / 
                    Math.max(memories.filter(m => m.author === 'You').length, 1) * 10) / 10}
                  </div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Avg Mood</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}