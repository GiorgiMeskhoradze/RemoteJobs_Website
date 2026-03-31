import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Globe, Users } from 'lucide-react';
import { companies } from '@/data/companies';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants';

export default function CompaniesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
        Companies
      </motion.h1>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((co) => (
          <motion.div key={co.id} variants={staggerItem}>
            <Link to={`/companies/${co.slug}`} className="glass-card p-6 block group">
              <div className="flex items-center gap-4 mb-4">
                <motion.div whileHover={{ rotate: 3, scale: 1.05 }}
                  className="w-14 h-14 rounded-xl flex items-center justify-center font-display font-bold"
                  style={{ background: co.color + '20', color: co.color }}>
                  {co.initials}
                </motion.div>
                <div>
                  <h3 className="font-display font-semibold text-foreground group-hover:text-accent transition-colors">{co.name}</h3>
                  <p className="text-xs text-muted-foreground">{co.industry}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{co.description}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {co.location}</span>
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {co.size}</span>
                <span className="text-accent font-medium">{co.openPositions} open roles</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
