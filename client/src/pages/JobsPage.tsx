import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, AlertTriangle } from 'lucide-react';
import { jobs, jobCategories, countries } from '@/data/jobs';
import JobCard from '@/components/jobs/JobCard';
import { fadeInUp } from '@/animations/variants';
import type { WorkType, ExperienceLevel } from '@/types';

const workTypes: WorkType[] = ['Remote', 'Hybrid', 'On-site'];
const experienceLevels: ExperienceLevel[] = ['Junior', 'Mid', 'Senior', 'Lead', 'Executive'];

export default function JobsPage() {
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [search, setSearch] = useState(initialQ);
  const [selectedWorkTypes, setSelectedWorkTypes] = useState<WorkType[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [salaryRange, setSalaryRange] = useState([0, 150000]);
  const [showFilters, setShowFilters] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      if (search && !`${job.title} ${job.company} ${job.category} ${job.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedWorkTypes.length && !selectedWorkTypes.includes(job.workType)) return false;
      if (selectedCategory && job.category !== selectedCategory) return false;
      if (selectedLevel && job.experienceLevel !== selectedLevel) return false;
      if (selectedCountry && job.country !== selectedCountry) return false;
      if (job.salaryMin < salaryRange[0] || job.salaryMax > salaryRange[1]) return false;
      return true;
    });
  }, [search, selectedWorkTypes, selectedCategory, selectedLevel, selectedCountry, salaryRange]);

  const toggleWorkType = (wt: WorkType) => {
    setSelectedWorkTypes((prev) => prev.includes(wt) ? prev.filter((t) => t !== wt) : [...prev, wt]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Safety Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}
            className="glass rounded-xl p-4 mb-6 flex items-center gap-3 border-accent/20">
            <AlertTriangle className="w-5 h-5 text-accent shrink-0" />
            <p className="text-sm text-muted-foreground flex-1">
              Stay safe! Never pay to apply for a job. <a href="/scam-awareness" className="text-accent hover:underline">Learn more</a>
            </p>
            <button onClick={() => setShowBanner(false)} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
        Browse Jobs
      </motion.h1>

      {/* Search */}
      <div className="glass flex items-center gap-3 p-2 rounded-xl mb-6 focus-within:shadow-[0_0_0_2px_hsl(271_81%_40%_/_0.5)] transition-shadow">
        <Search className="w-5 h-5 text-muted-foreground ml-3" />
        <input type="text" placeholder="Search jobs..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground py-2" />
        <button onClick={() => setShowFilters(!showFilters)} className="p-2 rounded-lg hover:bg-muted/50 lg:hidden">
          <Filter className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="flex gap-6">
        {/* Filters Sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 shrink-0`}>
          <div className="glass rounded-xl p-5 space-y-6 sticky top-24">
            <div>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Work Type</h3>
              {workTypes.map((wt) => (
                <label key={wt} className="flex items-center gap-2 py-1.5 cursor-pointer">
                  <motion.div whileTap={{ scale: 1.2 }}
                    className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                      selectedWorkTypes.includes(wt) ? 'bg-primary border-primary' : 'border-border'
                    }`}
                    onClick={() => toggleWorkType(wt)}
                  >
                    {selectedWorkTypes.includes(wt) && <span className="text-primary-foreground text-[10px]">✓</span>}
                  </motion.div>
                  <span className="text-sm text-muted-foreground">{wt}</span>
                </label>
              ))}
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Category</h3>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-glass text-sm py-2">
                <option value="">All Categories</option>
                {jobCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Experience</h3>
              <select value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)}
                className="input-glass text-sm py-2">
                <option value="">All Levels</option>
                {experienceLevels.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Country</h3>
              <select value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}
                className="input-glass text-sm py-2">
                <option value="">All Countries</option>
                {countries.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">
                Salary Range: €{(salaryRange[0] / 1000).toFixed(0)}k - €{(salaryRange[1] / 1000).toFixed(0)}k
              </h3>
              <input type="range" min="0" max="150000" step="5000" value={salaryRange[1]}
                onChange={(e) => setSalaryRange([salaryRange[0], Number(e.target.value)])}
                className="w-full accent-primary" />
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-4">{filtered.length} jobs found</p>
          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {filtered.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }} className="text-center py-20">
              <div className="animate-float inline-block mb-4">
                <Search className="w-16 h-16 text-muted-foreground/30" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">No jobs found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
