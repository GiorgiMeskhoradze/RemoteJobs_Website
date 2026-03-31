import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Globe, Users, Calendar, ExternalLink, ArrowLeft } from 'lucide-react';
import { companies } from '@/data/companies';
import { jobs } from '@/data/jobs';
import JobCard from '@/components/jobs/JobCard';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants';

export default function CompanyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const company = useMemo(() => companies.find((c) => c.slug === slug), [slug]);
  const companyJobs = useMemo(() => company ? jobs.filter((j) => j.companySlug === company.slug) : [], [company]);

  if (!company) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h1 className="font-display text-2xl font-bold text-foreground">Company not found</h1>
      <Link to="/companies" className="text-accent hover:underline mt-4 inline-block">← Back</Link>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/companies" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Companies
      </Link>

      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="glass rounded-2xl p-8 mb-8">
        <div className="flex items-start gap-6">
          <motion.div whileHover={{ rotate: 3, scale: 1.05 }}
            className="w-20 h-20 rounded-xl flex items-center justify-center font-display font-bold text-2xl shrink-0"
            style={{ background: company.color + '20', color: company.color }}>
            {company.initials}
          </motion.div>
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">{company.name}</h1>
            <p className="text-muted-foreground mb-4">{company.description}</p>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {company.location}, {company.country}</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {company.size} employees</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Founded {company.founded}</span>
              <a href={company.website} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1 text-accent hover:underline">
                <ExternalLink className="w-4 h-4" /> Website
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <h2 className="font-display text-2xl font-bold text-foreground mb-6">
        Open Positions ({companyJobs.length})
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {companyJobs.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
      </div>
    </div>
  );
}
