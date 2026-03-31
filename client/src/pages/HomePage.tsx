import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase, Building2, Globe, ArrowRight, Code, Palette, BarChart3, Shield, Megaphone, Users } from 'lucide-react';
import { jobs } from '@/data/jobs';
import { companies } from '@/data/companies';
import JobCard from '@/components/jobs/JobCard';
import { useCountUp, useInView } from '@/hooks/useAnimations';
import { staggerContainer, staggerItem, fadeInUp } from '@/animations/variants';

const heroWords = ['Find', 'Your', 'Next', 'Remote', 'Job', 'Across', 'Europe'];

const categories = [
  { icon: Code, label: 'Engineering', count: 12 },
  { icon: Palette, label: 'Design', count: 8 },
  { icon: BarChart3, label: 'Data & Analytics', count: 6 },
  { icon: Shield, label: 'Security', count: 4 },
  { icon: Megaphone, label: 'Marketing', count: 5 },
  { icon: Users, label: 'People & HR', count: 3 },
];

function StatCounter({ end, label, suffix = '' }: { end: number; label: string; suffix?: string }) {
  const { ref, inView } = useInView(0.3);
  const count = useCountUp(end, 2000, inView);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl md:text-4xl font-bold text-foreground">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

export default function HomePage() {
  const [search, setSearch] = useState('');
  const featuredJobs = useMemo(() => jobs.slice(0, 8), []);

  return (
    <div className="relative">
      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-20 animate-orb-1"
          style={{ background: 'radial-gradient(circle, hsl(271 81% 40%), transparent 70%)' }} />
        <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full opacity-15 animate-orb-2"
          style={{ background: 'radial-gradient(circle, hsl(330 81% 60%), transparent 70%)' }} />
      </div>

      {/* Hero */}
      <section className="relative container mx-auto px-4 pt-20 pb-16 text-center">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          {heroWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 200, damping: 20 }}
              className={`inline-block mr-3 ${word === 'Remote' || word === 'Europe' ? 'gradient-text' : 'text-foreground'}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Discover 12,000+ remote opportunities from top European companies. Your next career move is one search away.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 200, damping: 20 }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass flex items-center gap-3 p-2 rounded-2xl focus-within:shadow-[0_0_0_2px_hsl(271_81%_40%_/_0.5)] transition-shadow">
            <Search className="w-5 h-5 text-muted-foreground ml-4" />
            <input
              type="text"
              placeholder="Search jobs, companies, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground py-3"
            />
            <Link to={`/jobs${search ? `?q=${encodeURIComponent(search)}` : ''}`} className="btn-cta px-6 py-3 text-sm">
              Search
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 py-12">
        <div className="glass rounded-2xl p-8 grid grid-cols-3 gap-8">
          <StatCounter end={12000} label="Remote Jobs" suffix="+" />
          <StatCounter end={4200} label="Companies" suffix="+" />
          <StatCounter end={35} label="Countries" />
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
          Browse by Category
        </motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <motion.div key={cat.label} variants={staggerItem}>
              <Link to={`/jobs?category=${encodeURIComponent(cat.label)}`}
                className="glass-card p-6 text-center group hover:border-primary/30 transition-all block">
                <cat.icon className="w-8 h-8 mx-auto mb-3 text-muted-foreground group-hover:text-accent transition-colors" />
                <p className="font-medium text-sm text-foreground mb-1">{cat.label}</p>
                <p className="text-xs text-muted-foreground">{cat.count} jobs</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured Jobs */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Latest Opportunities
          </motion.h2>
          <Link to="/jobs" className="text-sm text-accent hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredJobs.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>
      </section>

      {/* Top Companies */}
      <section className="container mx-auto px-4 py-16">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
          Top Companies Hiring
        </motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {companies.slice(0, 6).map((co) => (
            <motion.div key={co.id} variants={staggerItem}>
              <Link to={`/companies/${co.slug}`} className="glass-card p-5 text-center group block">
                <div className="w-14 h-14 rounded-xl mx-auto mb-3 flex items-center justify-center font-display font-bold"
                  style={{ background: co.color + '20', color: co.color }}>
                  {co.initials}
                </div>
                <p className="font-medium text-sm text-foreground">{co.name}</p>
                <p className="text-xs text-muted-foreground">{co.openPositions} open roles</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
