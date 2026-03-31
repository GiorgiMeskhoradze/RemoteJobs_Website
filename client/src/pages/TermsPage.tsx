import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/variants';

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl font-bold text-foreground mb-8">Terms of Service</motion.h1>
      <div className="glass rounded-2xl p-8 prose prose-invert prose-sm max-w-none">
        <p className="text-muted-foreground">Last updated: March 30, 2026</p>
        <h2 className="font-display text-foreground">1. Acceptance</h2>
        <p className="text-muted-foreground">By using RemoteEU, you agree to these terms. If you disagree, please discontinue use immediately.</p>
        <h2 className="font-display text-foreground">2. Services</h2>
        <p className="text-muted-foreground">RemoteEU provides a job listing platform connecting job seekers with employers across Europe. We do not guarantee employment outcomes.</p>
        <h2 className="font-display text-foreground">3. User Conduct</h2>
        <p className="text-muted-foreground">Users must provide accurate information, not post fraudulent listings, and respect other users. Violations may result in account termination.</p>
        <h2 className="font-display text-foreground">4. Limitation of Liability</h2>
        <p className="text-muted-foreground">RemoteEU is not liable for employment decisions, job listing accuracy, or interactions between users and employers.</p>
      </div>
    </div>
  );
}
