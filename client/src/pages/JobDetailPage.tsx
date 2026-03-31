import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Building2, ExternalLink, Bookmark, ArrowLeft, Briefcase } from 'lucide-react';
import { jobs } from '@/data/jobs';
import { companies } from '@/data/companies';
import { useStore } from '@/store/useStore';
import JobCard from '@/components/jobs/JobCard';
import { staggerContainer, staggerItem, fadeInUp, scaleIn, slideUp } from '@/animations/variants';

export default function JobDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { savedJobs, toggleSaveJob, isAuthenticated, user, addApplication } = useStore();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applied, setApplied] = useState(false);

  const job = useMemo(() => jobs.find((j) => j.slug === slug), [slug]);
  const company = useMemo(() => job ? companies.find((c) => c.slug === job.companySlug) : null, [job]);
  const similarJobs = useMemo(() => job ? jobs.filter((j) => j.id !== job.id && j.category === job.category).slice(0, 4) : [], [job]);

  if (!job) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h1 className="font-display text-2xl font-bold text-foreground">Job not found</h1>
      <Link to="/jobs" className="text-accent hover:underline mt-4 inline-block">← Back to Jobs</Link>
    </div>
  );

  const isSaved = savedJobs.includes(job.id);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    addApplication({
      id: Date.now().toString(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
    });
    setApplied(true);
    setTimeout(() => { setShowApplyModal(false); setApplied(false); }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/jobs" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="flex-1">
          <div className="glass rounded-2xl p-8 mb-6">
            <div className="flex items-start gap-5 mb-6">
              <motion.div whileHover={{ rotate: 3, scale: 1.05 }}
                className="w-16 h-16 rounded-xl flex items-center justify-center font-display font-bold text-lg shrink-0"
                style={{ background: job.companyColor + '20', color: job.companyColor }}>
                {job.companyInitials}
              </motion.div>
              <div className="flex-1">
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">{job.title}</h1>
                <p className="text-muted-foreground">{job.company}</p>
              </div>
              <button onClick={() => toggleSaveJob(job.id)} className="p-3 rounded-xl glass hover:bg-muted/50">
                <motion.div animate={isSaved ? { scale: [1, 1.4, 1] } : {}} transition={{ type: 'spring' }}>
                  <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-accent text-accent' : 'text-muted-foreground'}`} />
                </motion.div>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1.5 text-sm text-muted-foreground glass px-3 py-1.5 rounded-full">
                <MapPin className="w-4 h-4" /> {job.location}, {job.country}
              </motion.span>
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.05 }}
                className={`text-sm px-3 py-1.5 rounded-full font-medium ${
                  job.workType === 'Remote' ? 'bg-primary/20 text-primary' : job.workType === 'Hybrid' ? 'bg-secondary/20 text-secondary' : 'bg-accent/20 text-accent'
                }`}>{job.workType}</motion.span>
              <span className="text-sm glass px-3 py-1.5 rounded-full text-muted-foreground">{job.experienceLevel}</span>
              <span className="text-sm glass px-3 py-1.5 rounded-full text-foreground font-medium">
                {job.currency} {(job.salaryMin / 1000).toFixed(0)}k - {(job.salaryMax / 1000).toFixed(0)}k
              </span>
            </div>

            <div className="prose prose-invert max-w-none">
              {job.description.split('\n\n').map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}>
                  {p.startsWith('- ') ? (
                    <ul className="list-disc pl-5 space-y-1 my-3">
                      {p.split('\n').map((line, j) => (
                        <li key={j} className="text-muted-foreground text-sm">{line.replace('- ', '')}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{p}</p>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="font-display font-semibold text-foreground mb-3">Skills</h3>
              <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <motion.span key={skill} variants={scaleIn}
                    className="text-sm px-3 py-1.5 rounded-full glass text-muted-foreground">
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <div className="lg:w-80 space-y-6">
          <div className="glass rounded-2xl p-6 sticky top-24">
            <button onClick={() => setShowApplyModal(true)}
              className="btn-cta w-full text-center py-4 text-lg font-bold animate-pulse-glow">
              <Briefcase className="inline w-5 h-5 mr-2" /> Apply Now
            </button>

            {company && (
              <div className="mt-6 pt-6 border-t border-border">
                <h3 className="font-display font-semibold text-foreground mb-3">About {company.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{company.description.slice(0, 120)}...</p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2"><Building2 className="w-4 h-4" /> {company.size} employees</p>
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {company.location}, {company.country}</p>
                  <a href={company.website} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-accent hover:underline">
                    <ExternalLink className="w-4 h-4" /> Website
                  </a>
                </div>
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> Posted: {job.postedDate}</p>
              <p className="flex items-center gap-2 mt-2"><Clock className="w-4 h-4" /> Deadline: {job.deadline}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Jobs */}
      {similarJobs.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6">Similar Jobs</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {similarJobs.map((j, i) => <JobCard key={j.id} job={j} index={i} />)}
          </div>
        </section>
      )}

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm" onClick={() => setShowApplyModal(false)} />
            <motion.div variants={slideUp} initial="hidden" animate="visible" exit="exit"
              className="fixed inset-x-4 bottom-4 top-auto md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 w-auto md:w-full md:max-w-lg glass rounded-2xl p-8"
              style={{ background: 'hsl(0 0% 6% / 0.95)' }}>
              {applied ? (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✓</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">Application Submitted!</h3>
                  <p className="text-muted-foreground mt-2">Good luck!</p>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-display text-xl font-bold text-foreground mb-6">Apply for {job.title}</h2>
                  <form onSubmit={handleApply} className="space-y-4">
                    <input type="text" placeholder="Full Name" defaultValue={user?.fullName} required className="input-glass" />
                    <input type="email" placeholder="Email" defaultValue={user?.email} required className="input-glass" />
                    <input type="tel" placeholder="Phone (optional)" className="input-glass" />
                    <select className="input-glass">
                      <option value="">Select Country</option>
                      {['Germany','France','Netherlands','Spain','Portugal','Poland','Romania','Italy','Sweden','Georgia'].map((c) =>
                        <option key={c} value={c}>{c}</option>
                      )}
                    </select>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Resume (PDF/DOC, max 5MB)</label>
                      <input type="file" accept=".pdf,.doc,.docx" className="input-glass text-sm" />
                    </div>
                    <textarea placeholder="Cover letter (optional)" rows={3} className="input-glass" />
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setShowApplyModal(false)} className="btn-secondary flex-1">Cancel</button>
                      <button type="submit" className="btn-cta flex-1">Submit Application</button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
