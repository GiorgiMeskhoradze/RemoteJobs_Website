import { motion } from 'framer-motion';
import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Job } from '@/types';
import { useStore } from '@/store/useStore';

interface Props {
  job: Job;
  index?: number;
}

export default function JobCard({ job, index = 0 }: Props) {
  const { savedJobs, toggleSaveJob } = useStore();
  const isSaved = savedJobs.includes(job.id);

  const workTypeColor = job.workType === 'Remote' ? 'bg-primary/20 text-primary' :
    job.workType === 'Hybrid' ? 'bg-secondary/20 text-secondary' : 'bg-accent/20 text-accent';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 24 }}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
      whileTap={{ scale: 0.97 }}
      className="glass-card p-5 group cursor-pointer relative"
    >
      <Link to={`/jobs/${job.slug}`} className="absolute inset-0 z-10" aria-label={`View ${job.title}`} />

      <div className="flex items-start justify-between mb-4">
        <motion.div
          whileHover={{ rotate: 3, scale: 1.05 }}
          className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm"
          style={{ background: job.companyColor + '20', color: job.companyColor }}
        >
          {job.companyInitials}
        </motion.div>

        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaveJob(job.id); }}
          className="relative z-20 p-2 rounded-lg hover:bg-muted/50 transition-colors"
          aria-label={isSaved ? 'Unsave job' : 'Save job'}
        >
          <motion.div
            animate={isSaved ? { scale: [1, 1.4, 1] } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-accent text-accent' : 'text-muted-foreground'}`} />
          </motion.div>
        </button>
      </div>

      <h3 className="font-display font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
        {job.title}
      </h3>
      <p className="text-sm text-muted-foreground mb-3">{job.company} · {job.location}, {job.country}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
          className={`text-xs px-2.5 py-1 rounded-full font-medium ${workTypeColor}`}>
          {job.workType}
        </motion.span>
        <span className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{job.experienceLevel}</span>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-foreground">
          {job.currency} {(job.salaryMin / 1000).toFixed(0)}k - {(job.salaryMax / 1000).toFixed(0)}k
        </p>
        {job.matchScore && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
            {job.matchScore}% Match
          </span>
        )}
      </div>
    </motion.div>
  );
}
