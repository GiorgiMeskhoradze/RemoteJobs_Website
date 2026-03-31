import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { fadeInUp } from '@/animations/variants';

export default function SignInPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: '1',
      fullName: 'Alex Johnson',
      email: email || 'alex@example.com',
    });
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="glass rounded-2xl p-8 w-full max-w-md">
        <h1 className="font-display text-2xl font-bold text-foreground text-center mb-2">Welcome Back</h1>
        <p className="text-sm text-muted-foreground text-center mb-8">Sign in to your RemoteEU account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="input-glass pl-11" required />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="input-glass pl-11" required />
          </div>
          <button type="submit" className="btn-cta w-full py-3 text-center">
            Sign In <ArrowRight className="inline w-4 h-4 ml-1" />
          </button>
        </form>

        <div className="mt-6 space-y-3">
          <div className="relative text-center">
            <span className="text-xs text-muted-foreground bg-card px-3 relative z-10">or continue with</span>
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleSubmit} className="glass rounded-xl py-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Google
            </button>
            <button onClick={handleSubmit} className="glass rounded-xl py-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
              LinkedIn
            </button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-center mt-6">
          Don't have an account? <a href="/register" className="text-accent hover:underline">Register</a>
        </p>
      </motion.div>
    </div>
  );
}
