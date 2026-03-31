import { motion } from 'framer-motion';
import { AlertTriangle, Shield, Search, Flag } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants';

export default function ScamAwarenessPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl font-bold text-foreground mb-4">
        <AlertTriangle className="inline w-8 h-8 text-accent mr-2" /> Scam Awareness & Safety
      </motion.h1>
      <p className="text-muted-foreground mb-8">Your safety is our priority. Learn how to spot and avoid fraudulent job listings.</p>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
        {[
          { icon: Shield, title: 'Never Pay to Apply', desc: 'Legitimate employers never charge application fees. If a listing asks for payment, it is fraudulent. Report it immediately.' },
          { icon: Search, title: 'Verify the Company', desc: 'Research the company independently. Check their website, LinkedIn page, and reviews. Be cautious of companies with no online presence.' },
          { icon: AlertTriangle, title: 'Red Flags to Watch', desc: 'Unrealistic salaries, vague job descriptions, requests for personal financial information, pressure to act quickly, or communication only through messaging apps.' },
          { icon: Flag, title: 'How to Report', desc: 'If you encounter a suspicious listing, use the "Report" button on the job page or email safety@remoteeu.com. We investigate all reports within 24 hours.' },
        ].map((item) => (
          <motion.div key={item.title} variants={staggerItem} className="glass-card p-6 flex gap-4">
            <item.icon className="w-6 h-6 text-accent shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-8 text-center">
        <button className="btn-cta px-8 py-3">
          <Flag className="inline w-4 h-4 mr-2" /> Report a Listing
        </button>
      </div>
    </div>
  );
}
