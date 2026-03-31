import { useState } from 'react';
import { motion } from 'framer-motion';
import { jobCategories, countries } from '@/data/jobs';
import { fadeInUp } from '@/animations/variants';
import { Briefcase, Building2, MapPin, DollarSign, Tag, Calendar, Globe, Mail } from 'lucide-react';

export default function PostJobPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass rounded-2xl p-12 max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">Job Posted!</h2>
        <p className="text-muted-foreground">Your listing will be reviewed and published shortly.</p>
      </motion.div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl font-bold text-foreground mb-2">Post a Job</motion.h1>
      <p className="text-muted-foreground mb-8">Reach thousands of qualified remote professionals across Europe.</p>

      <motion.form variants={fadeInUp} initial="hidden" animate="visible" onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Company Name</label>
            <input type="text" className="input-glass" placeholder="e.g. DataFlow Labs" required />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Job Title</label>
            <input type="text" className="input-glass" placeholder="e.g. Senior Frontend Developer" required />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Category</label>
            <select className="input-glass" required>
              <option value="">Select category</option>
              {jobCategories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Work Type</label>
            <select className="input-glass" required>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Location</label>
            <input type="text" className="input-glass" placeholder="e.g. Berlin" required />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Country</label>
            <select className="input-glass" required>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Experience</label>
            <select className="input-glass" required>
              {['Junior','Mid','Senior','Lead','Executive'].map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Salary Min (EUR)</label>
            <input type="number" className="input-glass" placeholder="50000" />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Salary Max (EUR)</label>
            <input type="number" className="input-glass" placeholder="80000" />
          </div>
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-1.5">Job Description</label>
          <textarea className="input-glass" rows={6} placeholder="Describe the role, responsibilities, and requirements..." required />
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-1.5">Skills (comma separated)</label>
          <input type="text" className="input-glass" placeholder="React, TypeScript, Node.js" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Application Deadline</label>
            <input type="date" className="input-glass" />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Contact Email</label>
            <input type="email" className="input-glass" placeholder="hr@company.com" required />
          </div>
        </div>

        <div className="glass rounded-xl p-4 text-sm text-muted-foreground">
          ℹ️ Your listing will be reviewed by our team before being published to ensure quality.
        </div>

        <button type="submit" className="btn-cta w-full py-4 text-center text-lg font-bold">
          <Briefcase className="inline w-5 h-5 mr-2" /> Post Job
        </button>
      </motion.form>
    </div>
  );
}
