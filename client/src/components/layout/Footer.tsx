import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants';

const footerLinks = {
  Product: [
    { to: '/jobs', label: 'Browse Jobs' },
    { to: '/companies', label: 'Companies' },
    { to: '/post-job', label: 'Post a Job' },
  ],
  Company: [
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ],
  Legal: [
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/terms', label: 'Terms of Service' },
    { to: '/cookies', label: 'Cookie Policy' },
    { to: '/scam-awareness', label: 'Scam Awareness' },
  ],
};

export default function Footer() {
  return (
    <motion.footer
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="border-t border-border mt-20"
    >
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-display text-xl font-bold text-foreground mb-3">
              <span className="text-accent">Remote</span>EU
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Find your next remote job across Europe. Connecting talent with opportunity.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <motion.div key={title} variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h4 className="font-display font-semibold text-foreground mb-4 text-sm">{title}</h4>
              {links.map((link) => (
                <motion.div key={link.to} variants={staggerItem}>
                  <Link to={link.to} className="block text-sm text-muted-foreground hover:text-accent transition-colors py-1">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} RemoteEU. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
}
