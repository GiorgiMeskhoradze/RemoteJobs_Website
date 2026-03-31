import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/variants';

export default function CookiesPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl font-bold text-foreground mb-8">Cookie Policy</motion.h1>
      <div className="glass rounded-2xl p-8 prose prose-invert prose-sm max-w-none">
        <p className="text-muted-foreground">Last updated: March 30, 2026</p>
        <h2 className="font-display text-foreground">What Are Cookies</h2>
        <p className="text-muted-foreground">Cookies are small text files stored on your device when you visit our website. They help us provide a better experience.</p>
        <h2 className="font-display text-foreground">Types We Use</h2>
        <p className="text-muted-foreground"><strong>Essential:</strong> Required for the site to function (authentication, preferences). <strong>Analytics:</strong> Help us understand usage patterns. <strong>Marketing:</strong> Used with your consent for relevant job recommendations.</p>
        <h2 className="font-display text-foreground">Managing Cookies</h2>
        <p className="text-muted-foreground">You can manage cookies through your browser settings. Disabling essential cookies may affect site functionality.</p>
      </div>
    </div>
  );
}
