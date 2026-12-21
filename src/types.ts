export type Language = 'en' | 'fr' | 'ar';

export type PageView = 'home' | 'portfolio';

export type ProjectCategory = 'all' | 'platform' | 'ai' | 'data';

export type ServiceKey =
  | 'web-dev'
  | 'data-bi'
  | 'business-solutions'
  | 'automation-ai';

export type ProjectId =
  | 'moon-architecte'
  | 'souqi'
  | 'cloudforge'
  | 'bi-suite'
  | 'shopna'
  | 'smart-library';

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
  trimTopBar?: boolean;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  company: string;
  country: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
}

export interface SubmittedInquiry extends InquiryFormData {
  id: string;
  submittedAt: string;
}

export interface BiStudyItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  detail: string;
  tools: string[];
  repoUrl?: string;
  image?: ProjectScreenshot;
}
