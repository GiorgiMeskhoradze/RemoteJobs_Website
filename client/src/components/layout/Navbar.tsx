import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, User, Briefcase } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { navItemStagger, navItem } from '@/animations/variants';
import ProfileDrawer from './ProfileDrawer';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/companies', label: 'Companies' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { isAuthenticated, user, theme, toggleTheme, unreadCount } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const unread = unreadCount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
        style={{
          background: scrolled ? 'hsl(0 0% 4% / 0.85)' : 'hsl(0 0% 4% / 0.5)',
          backdropFilter: `blur(${scrolled ? 20 : 12}px)`,
          borderBottom: '1px solid hsl(0 0% 100% / 0.05)',
        }}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <span className="text-accent">Remote</span>EU
          </Link>

          {/* Desktop Nav */}
          <motion.div variants={navItemStagger} initial="hidden" animate="visible" className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <motion.div key={link.to} variants={navItem}>
                <Link
                  to={link.to}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    location.pathname === link.to ? 'text-accent' : 'text-muted-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div variants={navItem}>
              <Link to="/post-job" className="btn-cta text-sm px-4 py-2">
                <Briefcase className="inline w-4 h-4 mr-1" /> Post a Job
              </Link>
            </motion.div>

            <motion.div variants={navItem}>
              <button onClick={toggleTheme} className="p-2 rounded-lg glass text-muted-foreground hover:text-foreground transition-colors">
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </motion.div>

            <motion.div variants={navItem}>
              {isAuthenticated ? (
                <button
                  onClick={() => setDrawerOpen(true)}
                  className="relative w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm"
                >
                  {user?.fullName?.charAt(0) || 'U'}
                  {unread > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-[10px] flex items-center justify-center animate-pulse-glow">
                      {unread}
                    </span>
                  )}
                </button>
              ) : (
                <Link to="/signin" className="btn-secondary text-sm px-4 py-2">
                  Sign In
                </Link>
              )}
            </motion.div>
          </motion.div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-foreground">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden glass mx-4 mt-2 rounded-xl"
            >
              <div className="flex flex-col gap-2 p-4">
                {navLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="text-sm text-muted-foreground hover:text-foreground py-2">
                    {link.label}
                  </Link>
                ))}
                <Link to="/post-job" className="btn-cta text-sm text-center py-2 mt-2">Post a Job</Link>
                {isAuthenticated ? (
                  <button onClick={() => { setDrawerOpen(true); setMobileOpen(false); }} className="flex items-center gap-2 text-sm text-muted-foreground py-2">
                    <User className="w-4 h-4" /> My Profile
                  </button>
                ) : (
                  <Link to="/signin" className="btn-secondary text-sm text-center py-2">Sign In</Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <ProfileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
