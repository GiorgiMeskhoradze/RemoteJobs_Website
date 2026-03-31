import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, MapPin, ChevronDown } from 'lucide-react';
import { fadeInUp } from '@/animations/variants';

const faqs = [
  { q: 'How do I post a job?', a: 'Click "Post a Job" in the navigation bar, fill in the form, and submit. Our team will review and publish your listing within 24 hours.' },
  { q: 'Is RemoteEU free for job seekers?', a: 'Yes! Browsing jobs, saving favorites, and applying is completely free for all job seekers.' },
  { q: 'Which countries do you cover?', a: 'We cover all EU/EEA countries plus Switzerland, the UK, Georgia, and several other European nations.' },
  { q: 'How do I report a suspicious listing?', a: 'Visit our Scam Awareness page and click the "Report a Listing" button. Our team investigates all reports within 24 hours.' },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-2">Get in Touch</motion.h1>
      <p className="text-muted-foreground text-center mb-12">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="glass rounded-2xl p-8">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-2xl mb-2">✓</div>
              <h3 className="font-display font-semibold text-foreground">Message Sent!</h3>
              <p className="text-sm text-muted-foreground mt-1">We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <input type="text" className="input-glass" placeholder="Your Name" required />
              <input type="email" className="input-glass" placeholder="Email Address" required />
              <input type="text" className="input-glass" placeholder="Subject" required />
              <textarea className="input-glass" rows={4} placeholder="Your message..." required />
              <button type="submit" className="btn-cta w-full py-3 text-center">Send Message</button>
            </form>
          )}
        </motion.div>

        <div className="space-y-4">
          {[
            { icon: Mail, label: 'Email', value: 'hello@remoteeu.com' },
            { icon: MessageSquare, label: 'Support', value: 'support@remoteeu.com' },
            { icon: MapPin, label: 'Location', value: 'Berlin, Germany (Remote-first)' },
          ].map((item) => (
            <div key={item.label} className="glass-card p-5 flex items-center gap-4">
              <item.icon className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm text-foreground">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section>
        <h2 className="font-display text-2xl font-bold text-foreground text-center mb-8">FAQ</h2>
        <div className="space-y-3 max-w-2xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-xl overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left">
                <span className="font-medium text-sm text-foreground">{faq.q}</span>
                <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }}>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </motion.span>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-muted-foreground">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
