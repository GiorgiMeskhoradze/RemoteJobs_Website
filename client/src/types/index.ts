export type WorkType = 'Remote' | 'Hybrid' | 'On-site';
export type ExperienceLevel = 'Junior' | 'Mid' | 'Senior' | 'Lead' | 'Executive';
export type ApplicationStatus = 'Pending' | 'Reviewed' | 'Rejected' | 'Accepted';
export type CompanySize = '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1000+';

export interface Job {
  id: string;
  slug: string;
  title: string;
  company: string;
  companySlug: string;
  companyLogo?: string;
  companyInitials: string;
  companyColor: string;
  location: string;
  country: string;
  workType: WorkType;
  category: string;
  experienceLevel: ExperienceLevel;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  description: string;
  skills: string[];
  postedDate: string;
  deadline: string;
  companySize: CompanySize;
  matchScore?: number;
}

export interface Company {
  id: string;
  slug: string;
  name: string;
  initials: string;
  color: string;
  logo?: string;
  description: string;
  industry: string;
  size: CompanySize;
  website: string;
  location: string;
  country: string;
  openPositions: number;
  founded: number;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  country?: string;
  bio?: string;
  avatar?: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: ApplicationStatus;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}
