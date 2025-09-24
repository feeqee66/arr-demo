import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Camera } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Page } from "../App";

interface LoginPageProps {
  onNavigate: (page: Page) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login/signup
    onNavigate('profile');
  };

  return (
    <div className="min-h-screen relative overflow-hidden heritagev2">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1740744931699-11d1db68c0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJpdGFnZSUyMGFyY2hpdGVjdHVyZSUyMGlzbGFtaWMlMjBhcmNoZXN8ZW58MXx8fHwxNzU4MTExMDQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Heritage Architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--heritage-dark)]/80 via-[var(--heritage-dark-brown)]/60 to-[var(--heritage-brown)]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6 mt-12 heritagev2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <div className="flex items-center mb-8">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('home')}
              className="glass text-white border-white/30 hover:bg-white/20 mr-4"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>

          {/* Login Card */}
          <Card className="glass-dark backdrop-blur-lg border-white/20">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-[var(--heritage-brown)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="font-heading text-2xl text-white mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </CardTitle>
              <p className="font-body text-[var(--heritage-cream)] text-sm">
                {isLogin 
                  ? 'Sign in to continue your AR journey' 
                  : 'Join the heritage exploration experience'
                }
              </p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Input */}
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass border-white/30 text-white placeholder:text-white/60 pl-12 py-6 font-ui"
                    required
                  />
                </div>

                {/* Password Input */}
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="glass border-white/30 text-white placeholder:text-white/60 pl-12 pr-12 py-6 font-ui"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white p-0"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </Button>
                </div>

                {/* Submit Button */}
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[var(--heritage-brown)] hover:bg-[var(--heritage-dark-brown)] text-white font-ui py-6 shadow-lg"
                  >
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </Button>
                </motion.div>

                {/* Forgot Password */}
                {isLogin && (
                  <Button
                    type="button"
                    variant="link"
                    className="w-full text-[var(--heritage-cream)] hover:text-white font-ui"
                  >
                    Forgot your password?
                  </Button>
                )}
              </form>

              {/* Toggle Login/Signup */}
              <div className="mt-8 text-center">
                <p className="font-body text-[var(--heritage-cream)] text-sm mb-3">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                </p>
                <Button
                  variant="outline"
                  onClick={() => setIsLogin(!isLogin)}
                  className="glass text-white border-white/30 hover:bg-white/20 font-ui"
                >
                  {isLogin ? 'Create Account' : 'Sign In'}
                </Button>
              </div>

              {/* Guest Access */}
              <div className="mt-6 pt-6 border-t border-white/20">
                <Button
                  variant="ghost"
                  onClick={() => onNavigate('profile')}
                  className="w-full text-[var(--heritage-cream)] hover:text-white font-ui"
                >
                  Continue as Guest
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Features Preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 grid grid-cols-2 gap-4 text-center"
          >
            <div className="glass rounded-lg p-4">
              <h4 className="font-heading text-white text-sm mb-1">AR Experience</h4>
              <p className="font-body text-[var(--heritage-cream)] text-xs">Interactive tours</p>
            </div>
            <div className="glass rounded-lg p-4">
              <h4 className="font-heading text-white text-sm mb-1">Multi-language</h4>
              <p className="font-body text-[var(--heritage-cream)] text-xs">4+ languages</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Background Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-32 h-32 border border-white/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-32 left-20 w-24 h-24 border border-white/10 rounded-full"
      />
    </div>
  );
}