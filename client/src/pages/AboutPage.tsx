import { motion } from 'framer-motion';
import { Globe, Users, MapPin, Heart } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants';

const team = [
  { name: 'Elena Müller', role: 'CEO & Co-founder', initials: 'EM', color: '#6B21A8' },
  { name: 'Lucas Bernard', role: 'CTO', initials: 'LB', color: '#EC4899' },
  { name: 'Sofia Rossi', role: 'Head of Product', initials: 'SR', color: '#F97316' },
  { name: 'Jan Kowalski', role: 'Head of Engineering', initials: 'JK', color: '#3B82F6' },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="text-center mb-16">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
          Connecting <span className="gradient-text">Europe's</span> Remote Talent
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          RemoteEU is on a mission to make remote work accessible across all of Europe. We connect talented professionals with innovative companies, regardless of borders.
        </p>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          { icon: Globe, title: '35 Countries', desc: 'Covering the entire European Economic Area and beyond.' },
          { icon: Users, title: '4,200+ Companies', desc: 'From startups to enterprises, all embracing remote work.' },
          { icon: Heart, title: 'Work-Life Balance', desc: 'Find roles that fit your lifestyle, not the other way around.' },
        ].map((item) => (
          <motion.div key={item.title} variants={staggerItem} className="glass-card p-8 text-center">
            <item.icon className="w-10 h-10 text-accent mx-auto mb-4" />
            <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      <section className="mb-16">
        <h2 className="font-display text-2xl font-bold text-foreground text-center mb-10">Our Team</h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member) => (
            <motion.div key={member.name} variants={staggerItem} whileHover={{ y: -4 }} className="glass-card p-6 text-center">
              <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center font-display font-bold text-lg"
                style={{ background: member.color + '20', color: member.color }}>
                {member.initials}
              </div>
              <p className="font-medium text-foreground text-sm">{member.name}</p>
              <p className="text-xs text-muted-foreground">{member.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
