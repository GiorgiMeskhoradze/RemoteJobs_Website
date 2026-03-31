import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, FileText, Bookmark, Settings, Bell } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { jobs } from '@/data/jobs';
import JobCard from '@/components/jobs/JobCard';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants';

const sidebarItems = [
  { to: '/profile/settings', icon: User, label: 'Personal Info' },
  { to: '/profile/applications', icon: FileText, label: 'My Applications' },
  { to: '/profile/saved-jobs', icon: Bookmark, label: 'Saved Jobs' },
  { to: '/profile/notifications', icon: Bell, label: 'Notifications' },
];

export function ProfileLayout() {
  const location = useLocation();
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-56 shrink-0">
          <nav className="glass rounded-xl p-3 space-y-1 sticky top-24">
            {sidebarItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  location.pathname === item.to ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}>
                <item.icon className="w-4 h-4" />{item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="flex-1"><Outlet /></div>
      </div>
    </div>
  );
}

export function ProfileSettings() {
  const { user } = useStore();
  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-6">
      <div className="glass rounded-2xl p-8">
        <h2 className="font-display text-xl font-bold text-foreground mb-6">Personal Info</h2>
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center font-display text-3xl font-bold text-primary-foreground">
            {user?.fullName?.split(' ').map((n) => n[0]).join('') || 'U'}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div><label className="block text-sm text-muted-foreground mb-1.5">Full Name</label><input className="input-glass" defaultValue={user?.fullName} /></div>
          <div><label className="block text-sm text-muted-foreground mb-1.5">Email</label><input className="input-glass" defaultValue={user?.email} /></div>
          <div><label className="block text-sm text-muted-foreground mb-1.5">Phone</label><input className="input-glass" placeholder="+1 234 567 890" /></div>
          <div><label className="block text-sm text-muted-foreground mb-1.5">Country</label><input className="input-glass" placeholder="Germany" /></div>
        </div>
        <div className="mt-4"><label className="block text-sm text-muted-foreground mb-1.5">Bio</label><textarea className="input-glass" rows={3} placeholder="Tell us about yourself..." /></div>
        <button className="btn-cta mt-6 px-8 py-3">Save Changes</button>
      </div>

      <div className="glass rounded-2xl p-8">
        <h2 className="font-display text-xl font-bold text-foreground mb-4">Account Settings</h2>
        <div className="space-y-4">
          <div><h3 className="font-medium text-foreground text-sm mb-2">Change Password</h3><div className="grid md:grid-cols-2 gap-4"><input className="input-glass" type="password" placeholder="Current password" /><input className="input-glass" type="password" placeholder="New password" /></div></div>
        </div>
        <div className="mt-8 pt-6 border-t border-border">
          <h3 className="font-medium text-destructive text-sm mb-2">Danger Zone</h3>
          <button className="text-sm text-destructive hover:bg-destructive/10 px-4 py-2 rounded-lg transition-colors">Delete Account</button>
        </div>
      </div>
    </motion.div>
  );
}

export function ProfileApplications() {
  const { applications } = useStore();
  const statusColor: Record<string, string> = {
    Pending: 'bg-accent/20 text-accent',
    Reviewed: 'bg-primary/20 text-primary',
    Rejected: 'bg-destructive/20 text-destructive',
    Accepted: 'bg-green-500/20 text-green-400',
  };
  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible">
      <h2 className="font-display text-xl font-bold text-foreground mb-6">My Applications</h2>
      <div className="space-y-3">
        {applications.map((app) => (
          <div key={app.id} className="glass-card p-5 flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground">{app.jobTitle}</h3>
              <p className="text-sm text-muted-foreground">{app.company} · Applied {app.appliedDate}</p>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor[app.status] || ''}`}>{app.status}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function ProfileSavedJobs() {
  const { savedJobs } = useStore();
  const saved = jobs.filter((j) => savedJobs.includes(j.id));
  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible">
      <h2 className="font-display text-xl font-bold text-foreground mb-6">Saved Jobs</h2>
      {saved.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-4">
          {saved.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
        </div>
      ) : (
        <div className="text-center py-16">
          <Bookmark className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No saved jobs yet. Browse jobs and bookmark your favorites.</p>
        </div>
      )}
    </motion.div>
  );
}

export function ProfileNotifications() {
  const { notifications, markNotificationRead } = useStore();
  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible">
      <h2 className="font-display text-xl font-bold text-foreground mb-6">Notifications</h2>
      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className={`glass-card p-5 cursor-pointer ${!n.read ? 'border-primary/30' : ''}`}
            onClick={() => markNotificationRead(n.id)}>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium text-foreground text-sm">{n.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
              </div>
              {!n.read && <span className="w-2 h-2 rounded-full bg-accent shrink-0 mt-1.5" />}
            </div>
            <p className="text-xs text-muted-foreground mt-2">{n.createdAt}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
