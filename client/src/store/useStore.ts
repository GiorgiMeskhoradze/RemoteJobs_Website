import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, JobApplication, Notification } from '@/types';

interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  savedJobs: string[];
  applications: JobApplication[];
  notifications: Notification[];
  theme: 'dark' | 'light';
  login: (user: UserProfile) => void;
  logout: () => void;
  toggleSaveJob: (jobId: string) => void;
  addApplication: (app: JobApplication) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  markNotificationRead: (id: string) => void;
  unreadCount: () => number;
}

export const useStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      savedJobs: [],
      applications: [
        { id: '1', jobId: '1', jobTitle: 'Senior Frontend Developer', company: 'DataFlow Labs', appliedDate: '2026-03-20', status: 'Reviewed' },
        { id: '2', jobId: '6', jobTitle: 'Data Scientist', company: 'Pulse Analytics', appliedDate: '2026-03-18', status: 'Pending' },
      ],
      notifications: [
        { id: '1', title: 'Application Reviewed', message: 'DataFlow Labs has reviewed your application for Senior Frontend Developer.', read: false, createdAt: '2026-03-28' },
        { id: '2', title: 'New Jobs Match', message: '5 new jobs match your saved search filters.', read: false, createdAt: '2026-03-27' },
      ],
      theme: 'dark',
      login: (user) => set({ isAuthenticated: true, user }),
      logout: () => set({ isAuthenticated: false, user: null }),
      toggleSaveJob: (jobId) => set((state) => ({
        savedJobs: state.savedJobs.includes(jobId)
          ? state.savedJobs.filter((id) => id !== jobId)
          : [...state.savedJobs, jobId],
      })),
      addApplication: (app) => set((state) => ({
        applications: [...state.applications, app],
      })),
      setTheme: (theme) => {
        document.documentElement.classList.toggle('light', theme === 'light');
        document.documentElement.classList.toggle('dark', theme === 'dark');
        set({ theme });
      },
      toggleTheme: () => {
        const newTheme = get().theme === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.toggle('light', newTheme === 'light');
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
        set({ theme: newTheme });
      },
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, read: true } : n
        ),
      })),
      unreadCount: () => get().notifications.filter((n) => !n.read).length,
    }),
    {
      name: 'remoteeu-store',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        savedJobs: state.savedJobs,
        applications: state.applications,
        notifications: state.notifications,
        theme: state.theme,
      }),
    }
  )
);
