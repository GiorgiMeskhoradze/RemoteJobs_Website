import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/variants';

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl font-bold text-foreground mb-8">Privacy Policy</motion.h1>
      <div className="glass rounded-2xl p-8 prose prose-invert prose-sm max-w-none">
        <p className="text-muted-foreground">Last updated: March 30, 2026</p>
        <h2 className="font-display text-foreground">1. Data Collection</h2>
        <p className="text-muted-foreground">We collect personal data you provide when creating an account, applying for jobs, or contacting us. This includes name, email, phone number, CV/resume data, and usage analytics. Under GDPR (General Data Protection Regulation), we process this data based on your consent and our legitimate business interests.</p>
        <h2 className="font-display text-foreground">2. Your Rights Under GDPR</h2>
        <p className="text-muted-foreground">As an EU resident, you have the right to: access your personal data, rectify inaccurate data, erase your data ("right to be forgotten"), restrict processing, data portability, and object to processing. Contact our DPO at privacy@remoteeu.com.</p>
        <h2 className="font-display text-foreground">3. Data Retention</h2>
        <p className="text-muted-foreground">We retain personal data for as long as your account is active or as needed to provide services. You may request deletion at any time.</p>
        <h2 className="font-display text-foreground">4. Data Transfers</h2>
        <p className="text-muted-foreground">Your data is stored within the EU. Any transfers outside the EEA comply with GDPR adequacy decisions and Standard Contractual Clauses.</p>
        <h2 className="font-display text-foreground">5. Contact</h2>
        <p className="text-muted-foreground">Data Protection Officer: privacy@remoteeu.com</p>
      </div>
    </div>
  );
}
