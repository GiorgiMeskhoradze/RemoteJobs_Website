import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, FileText, Bookmark, Settings, Bell, LogOut, X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { slideInRight, staggerContainer, staggerItem } from '@/animations/variants';

interface Props {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  { to: '/profile/settings', icon: User, label: 'My Profile' },
  { to: '/profile/applications', icon: FileText, label: 'My Applications' },
  { to: '/profile/saved-jobs', icon: Bookmark, label: 'Saved Jobs' },
  { to: '/profile/settings', icon: Settings, label: 'Account Settings' },
  { to: '/profile/notifications', icon: Bell, label: 'Notifications' },
];

export default function ProfileDrawer({ open, onClose }: Props) {
  const { user, logout } = useStore();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/60 backdrop-blur-sm"
            onClick={onClose}
            onKeyDown={(e) => e.key === 'Escape' && onClose()}
          />
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 bottom-0 z-[70] w-80 glass border-l border-border flex flex-col"
            style={{ background: 'hsl(0 0% 6% / 0.95)', backdropFilter: 'blur(20px)' }}
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-display font-semibold text-foreground">Profile</h2>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col items-center py-8">
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display text-2xl font-bold mb-3">
                {user?.fullName?.split(' ').map((n) => n[0]).join('') || 'U'}
              </div>
              <p className="font-display font-semibold text-foreground">{user?.fullName || 'User'}</p>
              <p className="text-sm text-muted-foreground">{user?.email || 'user@example.com'}</p>
            </div>

            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex-1 px-4">
              {menuItems.map((item) => (
                <motion.div key={item.to + item.label} variants={staggerItem}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            <div className="p-4 border-t border-border">
              <button
                onClick={() => { logout(); onClose(); }}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
