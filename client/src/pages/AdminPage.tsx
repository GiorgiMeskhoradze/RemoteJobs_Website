import { motion } from 'framer-motion';
import { jobs } from '@/data/jobs';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants';
import { CheckCircle, XCircle, BarChart3, Users, Briefcase } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
        className="font-display text-3xl font-bold text-foreground mb-8">Admin Dashboard</motion.h1>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Briefcase, label: 'Total Jobs', value: '30', color: 'text-primary' },
          { icon: Users, label: 'Applications', value: '156', color: 'text-secondary' },
          { icon: CheckCircle, label: 'Approved', value: '28', color: 'text-green-400' },
          { icon: BarChart3, label: 'Views Today', value: '2,450', color: 'text-accent' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-5 text-center">
            <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
            <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="font-display font-semibold text-foreground">Job Listings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="p-4 text-xs text-muted-foreground font-medium">Job Title</th>
                <th className="p-4 text-xs text-muted-foreground font-medium">Company</th>
                <th className="p-4 text-xs text-muted-foreground font-medium">Type</th>
                <th className="p-4 text-xs text-muted-foreground font-medium">Status</th>
                <th className="p-4 text-xs text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.slice(0, 10).map((job) => (
                <tr key={job.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="p-4 text-sm text-foreground">{job.title}</td>
                  <td className="p-4 text-sm text-muted-foreground">{job.company}</td>
                  <td className="p-4"><span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">{job.workType}</span></td>
                  <td className="p-4"><span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400">Active</span></td>
                  <td className="p-4 flex gap-2">
                    <button className="text-xs text-green-400 hover:underline">Approve</button>
                    <button className="text-xs text-destructive hover:underline">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
