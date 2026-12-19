export const SITE_CONFIG = {
  name: 'AHT VISION',
  tagline: 'Full-Stack AI Media, Web Development & Digital Growth Agency',
  description:
    'AHT VISION is a full-stack AI cinema, video editing, motion graphics, Next.js web development, technical SEO, and paid ads agency helping modern brands scale globally.',
  founded: '2020',
  email: 'ahtvision@yahoo.com',
  phone: '+92 332 678 2542',
  whatsappNumber: '923326782542',
  location: 'Wah Cantt, Taxila, Pakistan',
  showreelVideoUrl: 'https://www.youtube.com/watch?v=qT-60GGt6Vg',
  showreelThumb: '/images/portfolio/vid-new1.webp',
  ogImage: '/images/og-default.png',
  stats: [
    { label: 'Projects Completed', value: '238+', detail: 'Global deliveries across 12+ countries', accent: 'cyan' as const },
    { label: 'Client Satisfaction', value: '98%', detail: 'Verified 5-star reviews & repeat partners', accent: 'rose' as const },
    { label: 'On-Time Delivery', value: '93%', detail: 'Sprint-tracked studio production', accent: 'violet' as const },
    { label: 'Average Paid ROAS', value: '4.8x', detail: 'Blended Meta & Google Ads return', accent: 'emerald' as const },
  ],
} as const;

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return url.replace(/\/+$/, '');
}

export function getWhatsAppLink(message?: string): string {
  const text = message
    ? `?text=${encodeURIComponent(message)}`
    : '';
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}${text}`;
}

export function extractYouTubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export function extractVimeoId(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : null;
}

export function isDirectVideo(url: string | null | undefined): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

export interface NavDivision {
  id: string;
  label: string;
  badge: string;
  accentClass: string;
  items: { title: string; href: string; desc: string }[];
}

export const NAV_DIVISIONS: NavDivision[] = [
  {
    id: 'ai-cinema',
    label: 'AI Cinema & Video',
    badge: 'Division 01',
    accentClass: 'text-rose-400',
    items: [
      {
        title: 'AI Movie Making',
        href: '/services/ai-movie-making',
        desc: 'Full-scale AI films, trailers & cinematography',
      },
      {
        title: 'Video Editing',
        href: '/services/video-editing',
        desc: 'YouTube retention, commercials & viral reels',
      },
      {
        title: 'Motion Graphics',
        href: '/services/motion-graphics',
        desc: '2D/3D VFX, brand animation & kinetic titles',
      },
    ],
  },
  {
    id: 'web-tech',
    label: 'Web & Tech',
    badge: 'Division 02',
    accentClass: 'text-cyan-400',
    items: [
      {
        title: 'Web Development',
        href: '/services/web-development',
        desc: 'Full-stack Next.js apps, sites & e-commerce',
      },
    ],
  },
  {
    id: 'growth-ads',
    label: 'Growth & Ads',
    badge: 'Division 03',
    accentClass: 'text-violet-400',
    items: [
      {
        title: 'SEO & Site Ranking',
        href: '/services/seo-site-ranking',
        desc: 'Technical SEO & top Google organic rankings',
      },
      {
        title: 'Google Ads',
        href: '/services/google-ads',
        desc: 'High-intent Search, Display & YouTube PPC',
      },
      {
        title: 'Meta Ads',
        href: '/services/meta-ads',
        desc: 'Facebook & Instagram high-ROAS funnels',
      },
      {
        title: 'Social Media Management',
        href: '/services/social-media-management',
        desc: 'Content systems, Reels & audience growth',
      },
    ],
  },
];
