import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { fadeInUp } from '@/animations/variants';

export default function RegisterPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ id: '1', fullName: name || 'New User', email: email || 'user@example.com' });
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="glass rounded-2xl p-8 w-full max-w-md">
        <h1 className="font-display text-2xl font-bold text-foreground text-center mb-2">Create Account</h1>
        <p className="text-sm text-muted-foreground text-center mb-8">Join RemoteEU and find your next opportunity</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)}
              className="input-glass pl-11" required />
          </div>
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
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="password" placeholder="Confirm Password" className="input-glass pl-11" required />
          </div>
          <label className="flex items-start gap-2 text-sm text-muted-foreground cursor-pointer">
            <input type="checkbox" required className="mt-1 accent-primary" />
            I agree to the <a href="/terms" className="text-accent hover:underline">Terms of Service</a> and <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a>
          </label>
          <button type="submit" className="btn-cta w-full py-3 text-center">
            Create Account <ArrowRight className="inline w-4 h-4 ml-1" />
          </button>
        </form>

        <div className="mt-6 space-y-3">
          <div className="relative text-center">
            <span className="text-xs text-muted-foreground bg-card px-3 relative z-10">or continue with</span>
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleSubmit} className="glass rounded-xl py-3 text-sm text-muted-foreground hover:text-foreground transition-colors">Google</button>
            <button onClick={handleSubmit} className="glass rounded-xl py-3 text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-center mt-6">
          Already have an account? <a href="/signin" className="text-accent hover:underline">Sign In</a>
        </p>
      </motion.div>
    </div>
  );
}
