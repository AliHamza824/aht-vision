export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  image: string;
  initials: string;
  accent: 'rose' | 'cyan' | 'violet';
  founder?: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Chaudhry Tamim Dari',
    role: 'Founder, CEO & AI Cinema Director',
    specialty:
      'Leading AI movie making, VFX compositing, motion graphics, and high-retention editing systems for global brands and YouTube channels.',
    image: '/images/team/ceo.webp',
    initials: 'CT',
    accent: 'rose',
    founder: true,
  },
  {
    name: 'Mehmet Agha',
    role: 'Creative Director & Graphic Designer',
    specialty:
      'Master of high-CTR YouTube thumbnails, complete visual branding identities, social kits, and scroll-stopping ad creatives.',
    image: '/images/team/mehmet.webp',
    initials: 'MA',
    accent: 'cyan',
  },
  {
    name: 'Malik Ghulam Haider',
    role: 'Lead Web Developer & UI/UX Architect',
    specialty:
      'Engineering lightning-fast Next.js web apps, Supabase backends, conversion landing pages, and technical SEO foundations.',
    image: '/images/team/ceo.webp',
    initials: 'MG',
    accent: 'violet',
  },
];
