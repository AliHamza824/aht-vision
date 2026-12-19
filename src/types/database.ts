export type ProjectCategory =
  | 'ai-movies'
  | 'video-editing'
  | 'motion-graphics'
  | 'web-dev'
  | 'seo-ads';

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  description: string;
  video_url: string | null;
  thumbnail_url: string;
  client_results: string | null;
  featured: boolean;
  published: boolean;
  created_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  meta_title: string | null;
  meta_description: string | null;
  content: string;
  cover_image: string | null;
  category: string;
  published_at: string | null;
  created_at: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'won' | 'archived';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service_needed: string;
  budget: string | null;
  message: string;
  status: LeadStatus;
  created_at: string;
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  'ai-movies': 'AI Movies',
  'video-editing': 'Video Editing',
  'motion-graphics': 'Motion Graphics',
  'web-dev': 'Web Dev',
  'seo-ads': 'SEO & Ads',
};
