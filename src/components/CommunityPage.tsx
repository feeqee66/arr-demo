import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  ArrowLeft, 
  MessageSquare, 
  Heart, 
  Share2, 
  Camera,
  Filter,
  TrendingUp,
  Clock,
  MapPin,
  Users,
  Send,
  Plus,
  Image,
  Bus,
  Gift,
  AlertTriangle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Page } from "../App";

interface CommunityPageProps {
  onNavigate: (page: Page) => void;
}

interface Post {
  id: number;
  user: string;
  avatar: string;
  time: string;
  location: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  tags: string[];
  category: 'experience' | 'tip' | 'photo';
}

export function CommunityPage({ onNavigate }: CommunityPageProps) {
  const [selectedFilter, setSelectedFilter] = useState('recent');
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');

  const filters = [
    { id: 'recent', name: 'Recent', icon: Clock },
    { id: 'popular', name: 'Popular', icon: TrendingUp },
    { id: 'tips', name: 'Local Tips', icon: MapPin }
  ];

  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      user: "Priya Sharma",
      avatar: "PS",
      time: "2h ago",
      location: "Charminar Main Gate",
      content: "The early morning light on Charminar is absolutely magical! Best time for photography is between 6-7 AM when the crowds are minimal and the golden hour lighting is perfect. 📸",
      image: "https://images.unsplash.com/photo-1741545979534-02f59c742730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFybWluYXIlMjBoeWRlcmFiYWQlMjBtb251bWVudCUyMGhlcml0YWdlfGVufDF8fHx8MTc1ODExMTAzOHww&ixlib=rb-4.1.0&q=80&w=400",
      likes: 24,
      comments: 8,
      shares: 5,
      tags: ["photography", "morning", "tips"],
      category: "tip"
    },
    {
      id: 2,
      user: "Ahmed Khan",
      avatar: "AK",
      time: "4h ago",
      location: "Laad Bazaar",
      content: "Just completed the AR tour! The historical timeline feature is incredible. Learning about the Qutb Shahi dynasty while standing in the same place they once ruled gave me goosebumps! 🏛️",
      likes: 31,
      comments: 12,
      shares: 7,
      tags: ["AR experience", "history", "amazing"],
      category: "experience"
    },
    {
      id: 3,
      user: "Divya Reddy",
      avatar: "DR",
      time: "6h ago",
      location: "Charminar Terrace",
      content: "Pro tip: Visit the upper floors during sunset for the most breathtaking views of Hyderabad! The 360-degree panorama is worth the climb. Don't forget to try the famous Irani chai from the street vendors below! ☕",
      likes: 18,
      comments: 6,
      shares: 9,
      tags: ["sunset", "views", "food", "tips"],
      category: "tip"
    },
    {
      id: 4,
      user: "Rahul Gupta",
      avatar: "RG",
      time: "1d ago",
      location: "Charminar Plaza",
      content: "Captured this stunning shot during the AR experience! The way technology brings history to life is phenomenal. My kids were completely engaged throughout the tour. 👨‍👩‍👧‍👦",
      image: "https://images.unsplash.com/photo-1740744931699-11d1db68c0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJpdGFnZSUyMGFyY2hpdGVjdHVyZSUyMGlzbGFtaWMlMjBhcmNoZXN8ZW58MXx8fHwxNzU4MTExMDQxfDA&ixlib=rb-4.1.0&q=80&w=400",
      likes: 42,
      comments: 15,
      shares: 11,
      tags: ["family", "AR", "photography"],
      category: "photo"
    }
  ]);

  const handleNewPost = () => {
    if (newPostContent.trim()) {
      const newPost: Post = {
        id: posts.length + 1,
        user: "You",
        avatar: "YU",
        time: "just now",
        location: "Charminar",
        content: newPostContent,
        likes: 0,
        comments: 0,
        shares: 0,
        tags: [],
        category: "experience"
      };
      setPosts([newPost, ...posts]);
      setNewPostContent('');
      setShowNewPost(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      experience: 'bg-[var(--heritage-brown)]',
      tip: 'bg-[var(--heritage-gold)]',
      photo: 'bg-[var(--heritage-dark-brown)]'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500';
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      experience: MessageSquare,
      tip: MapPin,
      photo: Camera
    };
    return icons[category as keyof typeof icons] || MessageSquare;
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
              onClick={() => onNavigate('landing')}
              className="mr-4 border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-heading text-3xl text-[var(--heritage-dark)]">Community Board</h1>
              <p className="font-ui text-[var(--heritage-brown)]">Share experiences & discover tips</p>
            </div>
          </div>
          <Button
            onClick={() => setShowNewPost(true)}
            className="bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Button>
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
              <div className="flex items-center space-x-4">
                <Filter className="w-5 h-5 text-[var(--heritage-brown)]" />
                <div className="flex space-x-2">
                  {filters.map((filter) => {
                    const Icon = filter.icon;
                    return (
                      <Button
                        key={filter.id}
                        variant={selectedFilter === filter.id ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedFilter(filter.id)}
                        className={`font-ui ${
                          selectedFilter === filter.id
                            ? 'bg-[var(--heritage-brown)] text-white'
                            : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                        }`}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {filter.name}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* New Post Modal */}
        {showNewPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-dark rounded-xl p-6 max-w-md w-full"
            >
              <h3 className="font-heading text-xl text-white mb-4">Share Your Experience</h3>
              <Textarea
                placeholder="What would you like to share about Charminar?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="glass border-white/30 text-white placeholder:text-white/60 font-body mb-4"
                rows={4}
              />
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={() => setShowNewPost(false)}
                  className="flex-1 glass text-white border-white/30 hover:bg-white/20 font-ui"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleNewPost}
                  className="flex-1 bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Post
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Posts Feed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {posts.map((post, index) => {
            const CategoryIcon = getCategoryIcon(post.category);
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="glass border-[var(--heritage-brown)]/20 hover:shadow-lg transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[var(--heritage-brown)] rounded-full flex items-center justify-center">
                          <span className="font-heading text-white">{post.avatar}</span>
                        </div>
                        <div>
                          <h4 className="font-heading text-[var(--heritage-dark)]">{post.user}</h4>
                          <div className="flex items-center space-x-2 text-sm text-[var(--heritage-brown)]">
                            <Clock className="w-3 h-3" />
                            <span className="font-ui">{post.time}</span>
                            <span>•</span>
                            <MapPin className="w-3 h-3" />
                            <span className="font-ui">{post.location}</span>
                          </div>
                        </div>
                      </div>
                      <Badge className={`${getCategoryColor(post.category)} text-white font-ui`}>
                        <CategoryIcon className="w-3 h-3 mr-1" />
                        {post.category}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="font-body text-[var(--heritage-dark)] mb-4">
                      {post.content}
                    </p>

                    {post.image && (
                      <div className="mb-4 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={post.image}
                          alt="Community post"
                          className="w-full h-64 object-cover"
                        />
                      </div>
                    )}

                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, tagIndex) => (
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

                    {/* Interaction Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--heritage-brown)]/20">
                      <div className="flex space-x-6">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                        >
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likes}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          {post.comments}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                        >
                          <Share2 className="w-4 h-4 mr-1" />
                          {post.shares}
                        </Button>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => onNavigate('ar')}
                        className="bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui"
                      >
                        <Camera className="w-4 h-4 mr-1" />
                        Try AR
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Community Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardHeader>
              <CardTitle className="font-heading text-[var(--heritage-dark)]">Community Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button
                  onClick={() => onNavigate('transport')}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui"
                >
                  <Bus className="w-8 h-8 mb-2 text-[var(--heritage-brown)]" />
                  <span>Transport Guide</span>
                  <span className="text-xs text-[var(--heritage-brown)]">Best routes to Charminar</span>
                </Button>
                
                <Button
                  onClick={() => onNavigate('memory')}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10 font-ui"
                >
                  <Gift className="w-8 h-8 mb-2 text-[var(--heritage-brown)]" />
                  <span>Memory Capsule</span>
                  <span className="text-xs text-[var(--heritage-brown)]">Save your moments</span>
                </Button>
                
                <Button
                  onClick={() => onNavigate('damage')}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center border-red-500/30 text-[var(--heritage-dark)] hover:bg-red-500/10 font-ui"
                >
                  <AlertTriangle className="w-8 h-8 mb-2 text-red-600" />
                  <span>Report Damage</span>
                  <span className="text-xs text-red-600">Help preserve heritage</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Users className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-xl text-[var(--heritage-dark)]">2.3k</div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Active Members</div>
                </div>
                <div>
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <MessageSquare className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-xl text-[var(--heritage-dark)]">1.8k</div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Posts Shared</div>
                </div>
                <div>
                  <div className="w-12 h-12 bg-[var(--heritage-brown)]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Camera className="w-6 h-6 text-[var(--heritage-brown)]" />
                  </div>
                  <div className="font-heading text-xl text-[var(--heritage-dark)]">956</div>
                  <div className="font-ui text-sm text-[var(--heritage-brown)]">Photos Shared</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}