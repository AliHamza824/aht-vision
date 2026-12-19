import type { ProjectCategory } from '@/types/database';

export interface ServiceItem {
  slug: string;
  divisionId: 'ai-cinema' | 'web-tech' | 'growth-ads';
  divisionLabel: string;
  name: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  accent: 'rose' | 'cyan' | 'violet' | 'emerald';
  portfolioCategory: ProjectCategory;
  featuredThumb: string;
  featuredVideoUrl?: string;
  stats: { value: string; label: string }[];
  deliverables: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES: ServiceItem[] = [
  // ================= DIVISION 1: AI CINEMA & VIDEO =================
  {
    slug: 'ai-movie-making',
    divisionId: 'ai-cinema',
    divisionLabel: 'AI Cinema & Video',
    name: 'AI Movie Making & Cinematography',
    shortTitle: 'AI Movie Making',
    metaTitle: 'AI Movie Making & Trailers Studio | AHT VISION',
    metaDescription:
      'Full-scale AI movie making, cinematic trailers, consistent character pipelines, AI cinematography, and Dolby-grade sound design. Cut production costs up to 70%.',
    heroEyebrow: 'Division 01 — AI Cinema Studio',
    heroHeadline: 'Hollywood-Grade AI Movie Making & Trailers',
    heroSubheadline:
      'From concept script to 4K theatrical trailer—we engineer consistent characters, dramatic lighting, voice direction, and immersive sound design at a fraction of traditional film budgets.',
    accent: 'rose',
    portfolioCategory: 'ai-movies',
    featuredThumb: '/images/portfolio/vid-new1.webp',
    featuredVideoUrl: 'https://www.youtube.com/watch?v=qT-60GGt6Vg',
    stats: [
      { value: '70%', label: 'Lower Production Cost' },
      { value: '5x', label: 'Faster Concept-to-Screen' },
      { value: '4K', label: 'Cinema Mastering Pipeline' },
    ],
    deliverables: [
      {
        title: 'AI Featurettes & Full-Scale Movies',
        description: 'Multi-scene narrative films with locked character reference sheets, shot continuity, and dramatic story arcs.',
      },
      {
        title: 'Theatrical Trailers & Teasers',
        description: 'High-impact launch trailers engineered for entertainment IPs, SaaS unveilings, games, and YouTube premieres.',
      },
      {
        title: 'AI Cinematography & Virtual Sets',
        description: 'Photorealistic sci-fi, historical, and luxury environments impossible to capture on conventional locations.',
      },
      {
        title: 'Voice Direction & Sound Design',
        description: 'Natural multi-character voice synthesis layered with Foley textures, risers, ambience, and orchestral scores.',
      },
    ],
    process: [
      { step: '01', title: 'Script & Visual Bible', description: 'We craft the script, mood boards, lighting keys, and locked character reference sheets.' },
      { step: '02', title: 'AI Shot Generation', description: 'Frame-controlled cinematography across every angle, lens length, and camera movement.' },
      { step: '03', title: 'Editorial & VFX Finishing', description: 'Seamless cuts, upscaling, cleanup compositing, and DaVinci-grade color grading.' },
      { step: '04', title: 'Sound Mix & Delivery', description: 'Final audio mastering plus 16:9 cinema, YouTube, and 9:16 social trailer cuts.' },
    ],
    faqs: [
      {
        question: 'Can you keep characters consistent across an entire AI movie or trailer?',
        answer: 'Yes. We lock custom reference sheets, wardrobe palettes, and lighting rigs before generating scenes so characters stay coherent from opening shot to finale.',
      },
      {
        question: 'How long does an AI movie trailer take to produce?',
        answer: 'Most 60–120 second cinematic trailers are delivered in 5 to 10 business days, including revisions, sound design, and final 4K mastering.',
      },
      {
        question: 'Do we receive full commercial usage rights?',
        answer: 'Yes. Every finished film and trailer is cleared for commercial distribution across YouTube, paid ads, web hero embeds, and pitch decks.',
      },
    ],
  },
  {
    slug: 'video-editing',
    divisionId: 'ai-cinema',
    divisionLabel: 'AI Cinema & Video',
    name: 'Cinematic Video Editing & Retention',
    shortTitle: 'Video Editing',
    metaTitle: 'Cinematic Video Editing for YouTube & Brands | AHT VISION',
    metaDescription:
      'High-retention video editing for YouTube channels, commercials, documentaries, podcasts, and viral Reels/TikToks. Boost watch time by 40%+.',
    heroEyebrow: 'Division 01 — Post-Production Studio',
    heroHeadline: 'High-Retention Editing Built to Hold Every Viewer',
    heroSubheadline:
      'We transform raw footage into binge-worthy YouTube videos, high-converting commercials, and scroll-stopping Reels powered by pacing science, sound design, and crisp color grading.',
    accent: 'rose',
    portfolioCategory: 'video-editing',
    featuredThumb: '/images/portfolio/vid-new3.webp',
    featuredVideoUrl: 'https://www.youtube.com/watch?v=xlv5qQX7z8w',
    stats: [
      { value: '+42%', label: 'Avg. Retention Lift' },
      { value: '48h', label: 'Fast Turnaround Sprints' },
      { value: '150+', label: 'Creator Channels Served' },
    ],
    deliverables: [
      {
        title: 'YouTube Long-Form & Automation',
        description: 'Hook-first cold opens, curated B-roll, pattern interrupts, and storytelling flow engineered for algorithm growth.',
      },
      {
        title: 'Commercials & Brand Films',
        description: 'Polished product promos, testimonials, and hero brand videos crafted for trust and conversion.',
      },
      {
        title: 'TikTok, Reels & YouTube Shorts',
        description: 'Punchy vertical repurposing with dynamic captions, speaker reframing, and high thumb-stop pacing.',
      },
      {
        title: 'Color Grading & Audio Mastering',
        description: 'Cinematic LUT finishing, noise cleanup, dialogue leveling, and subtle SFX layers that elevate perceived value.',
      },
    ],
    process: [
      { step: '01', title: 'Footage Intake & Hook Audit', description: 'Upload raw files via cloud link; we pinpoint the strongest narrative moments.' },
      { step: '02', title: 'Assembly & Pacing Cut', description: 'Tight storytelling trim removing dead air and locking the opening 8-second hook.' },
      { step: '03', title: 'Motion, Grade & SFX', description: 'Layer B-roll, kinetic captions, color grading, and immersive sound transitions.' },
      { step: '04', title: 'Review & Final Export', description: 'Frame-accurate revision rounds and ready-to-upload 4K/vertical masters.' },
    ],
    faqs: [
      {
        question: 'Do you offer monthly retainers for active YouTube channels?',
        answer: 'Yes. We provide dedicated editor pods with predictable weekly delivery for creators, podcasts, and YouTube automation channels.',
      },
      {
        question: 'What if I only have voiceover and a script?',
        answer: 'Our team handles complete stock footage curation, custom graphics, and sound design from just your script and audio.',
      },
    ],
  },
  {
    slug: 'motion-graphics',
    divisionId: 'ai-cinema',
    divisionLabel: 'AI Cinema & Video',
    name: '2D/3D Motion Graphics & VFX',
    shortTitle: 'Motion Graphics',
    metaTitle: '2D/3D Motion Graphics, VFX & Brand Animation | AHT VISION',
    metaDescription:
      'Custom 2D/3D motion graphics, product VFX, kinetic typography, animated logos, and high-CTR visual identity systems engineered for modern brands.',
    heroEyebrow: 'Division 01 — Motion & VFX',
    heroHeadline: '2D/3D Motion Graphics & VFX That Command Attention',
    heroSubheadline:
      'Elevate brand authority with bespoke 3D product renders, kinetic title sequences, animated explainer systems, and sleek VFX compositing tailored for digital screens.',
    accent: 'rose',
    portfolioCategory: 'motion-graphics',
    featuredThumb: '/images/portfolio/vid-1.webp',
    featuredVideoUrl: 'https://www.youtube.com/watch?v=mF6gisSDokc',
    stats: [
      { value: '4.2x', label: 'Higher Thumb-Stop Rate' },
      { value: '3.1x', label: 'Thumbnail CTR Lift' },
      { value: '60fps', label: 'Silky Render Quality' },
    ],
    deliverables: [
      {
        title: '3D Product Animation & Teasers',
        description: 'Studio-lit 3D reveals, exploded hardware views, and futuristic launch sequences for SaaS and physical products.',
      },
      {
        title: 'Kinetic Typography & Explainers',
        description: 'Crisp animated UI walkthroughs, data visualizations, and voice-synced storytelling graphics.',
      },
      {
        title: 'VFX Compositing & Cleanup',
        description: 'Motion tracking, screen replacements, particle effects, light sweeps, and seamless transitions.',
      },
      {
        title: 'Motion Brand Kits & Thumbnails',
        description: 'Reusable logo stingers, lower thirds, intro packs, and high-CTR YouTube thumbnail systems.',
      },
    ],
    process: [
      { step: '01', title: 'Creative Concept & Styleframes', description: 'Approve static visual frames locking color palette, typography, and vibe.' },
      { step: '02', title: 'Animation & Simulation', description: 'Bring scenes to life with custom easing curves, 3D lighting, and VFX passes.' },
      { step: '03', title: 'Compositing & Sound Sync', description: 'Match every visual accent to beat-synced hits, swooshes, and ambience.' },
      { step: '04', title: 'Multi-Format Delivery', description: 'Deliver alpha-channel overlays, MP4 masters, and social-ready aspect ratios.' },
    ],
    faqs: [
      {
        question: 'Can you deliver transparent overlays we can reuse inside Premiere or CapCut?',
        answer: 'Yes. We export ProRes 4444 or WebM overlays with alpha channels so your team can drop lower thirds and callouts into any edit.',
      },
      {
        question: 'Do you also design matching high-CTR YouTube thumbnails?',
        answer: 'Yes. Our creative director crafts cohesive thumbnail and motion systems proven to lift CTR dramatically.',
      },
    ],
  },

  // ================= DIVISION 2: WEB & TECH =================
  {
    slug: 'web-development',
    divisionId: 'web-tech',
    divisionLabel: 'Web & Tech',
    name: 'Full-Stack Web Development & UI/UX',
    shortTitle: 'Web Development',
    metaTitle: 'Full-Stack Next.js Web Development Agency | AHT VISION',
    metaDescription:
      'High-converting Next.js websites, custom SaaS web apps, Supabase backends, e-commerce stores, and 90+ Core Web Vitals speed optimization.',
    heroEyebrow: 'Division 02 — Web & Tech Engineering',
    heroHeadline: 'Lightning-Fast Web Platforms Built to Convert & Rank',
    heroSubheadline:
      'We design and engineer custom Next.js, React, Tailwind CSS, and Supabase platforms with zero bloat, military-grade security headers, and 90+ Lighthouse scores out of the box.',
    accent: 'cyan',
    portfolioCategory: 'web-dev',
    featuredThumb: '/images/portfolio/gfx-1.webp',
    stats: [
      { value: '95+', label: 'Target Lighthouse Score' },
      { value: '<1s', label: 'Optimized First Paint' },
      { value: '100%', label: 'Mobile Responsive UI' },
    ],
    deliverables: [
      {
        title: 'Custom Agency & Business Websites',
        description: 'Premium dark or light brand sites architected with semantic HTML, smooth motion, and lead-capture funnels.',
      },
      {
        title: 'Full-Stack Web Apps & Admin Panels',
        description: 'Authenticated dashboards, CMS workflows, and Supabase Postgres backends protected by strict RLS.',
      },
      {
        title: 'E-Commerce & Conversion Landing Pages',
        description: 'High-speed storefronts, checkout funnels, and campaign landing pages engineered to maximize ROAS.',
      },
      {
        title: 'Speed, Security & SEO Hardening',
        description: 'WebP/AVIF media pipelines, HSTS/CSP security headers, JSON-LD schema, and Core Web Vitals optimization.',
      },
    ],
    process: [
      { step: '01', title: 'Architecture & Wireframes', description: 'Map sitemap, conversion flows, database schema, and mobile-first UI layouts.' },
      { step: '02', title: 'Full-Stack Engineering', description: 'Build clean TypeScript components, Supabase APIs, and protected admin tools.' },
      { step: '03', title: 'SEO, Security & QA', description: 'Validate metadata, RLS policies, security headers, accessibility, and device layouts.' },
      { step: '04', title: 'Deploy & Lighthouse Audit', description: 'Launch via GitHub + Netlify/Vercel CI/CD with live speed and SEO score verification.' },
    ],
    faqs: [
      {
        question: 'Can I update my website portfolio, blog, and leads without coding?',
        answer: 'Yes. We include a clean, password-protected /admin dashboard so you can publish content and track incoming client leads anytime.',
      },
      {
        question: 'Do you rebuild slow WordPress or static HTML sites into Next.js?',
        answer: 'Absolutely. We migrate your branding, assets, and URLs cleanly into modern Next.js while preserving and boosting Google rankings.',
      },
    ],
  },

  // ================= DIVISION 3: GROWTH & ADS =================
  {
    slug: 'seo-site-ranking',
    divisionId: 'growth-ads',
    divisionLabel: 'Growth & Ads',
    name: 'Technical SEO & Google Site Ranking',
    shortTitle: 'SEO & Site Ranking',
    metaTitle: 'Technical SEO & Google Ranking Agency | AHT VISION',
    metaDescription:
      'Dominate page one on Google with developer-grade Technical SEO, schema markup, Core Web Vitals fixes, on-page/off-page SEO, and content authority.',
    heroEyebrow: 'Division 03 — Organic Growth',
    heroHeadline: 'Engineer Page-One Google Rankings That Compound',
    heroSubheadline:
      'We blend developer-level technical SEO, rich JSON-LD schema architecture, search-intent content systems, and authority backlinking to drive predictable organic leads.',
    accent: 'violet',
    portfolioCategory: 'seo-ads',
    featuredThumb: '/images/portfolio/gfx-2.webp',
    stats: [
      { value: 'Top 3', label: 'Target Keyword Positions' },
      { value: '3.4x', label: 'Organic Traffic Growth' },
      { value: '100', label: 'Technical SEO Audit Target' },
    ],
    deliverables: [
      {
        title: 'Technical SEO & Crawl Audits',
        description: 'Fix indexing errors, canonical tags, redirect chains, sitemap/robots setup, and Core Web Vitals bottlenecks.',
      },
      {
        title: 'Schema Markup & Rich Results',
        description: 'Deploy Organization, Service, FAQPage, VideoObject, and BlogPosting JSON-LD for elevated SERP visibility.',
      },
      {
        title: 'On-Page & Keyword Architecture',
        description: 'Map high-intent commercial keywords to dedicated service pages engineered to convert organic clicks.',
      },
      {
        title: 'Authority Content & Off-Page SEO',
        description: 'Publish optimized blog clusters and earn clean, niche-relevant backlinks that build durable domain authority.',
      },
    ],
    process: [
      { step: '01', title: 'Deep Site & Competitor Audit', description: 'Benchmark rankings, crawl health, speed scores, and competitor keyword gaps.' },
      { step: '02', title: 'Technical Foundation Fixes', description: 'Implement clean metadata, structured data, semantic headings, and WebP speed wins.' },
      { step: '03', title: 'Content & Service Page Scale', description: 'Launch dedicated keyword landing pages and authority insights that capture intent.' },
      { step: '04', title: 'Tracking & Monthly Iteration', description: 'Monitor Search Console impressions, clicks, and lead conversions with transparent reporting.' },
    ],
    faqs: [
      {
        question: 'How soon do SEO improvements start showing results?',
        answer: 'Technical fixes and rich schema often boost indexing and impressions within 2–4 weeks, while competitive commercial keywords compound significantly over 3–6 months.',
      },
      {
        question: 'Is technical SEO included in your web development builds?',
        answer: 'Yes. Every website engineered by AHT VISION ships with dynamic metadata, sitemaps, JSON-LD schema, and Lighthouse verification.',
      },
    ],
  },
  {
    slug: 'google-ads',
    divisionId: 'growth-ads',
    divisionLabel: 'Growth & Ads',
    name: 'Google Ads & PPC Campaigns',
    shortTitle: 'Google Ads',
    metaTitle: 'Google Ads Management (Search, Display & YouTube) | AHT VISION',
    metaDescription:
      'Capture high-intent buyers with ROI-focused Google Search, Display, and YouTube PPC campaigns, conversion tracking, and landing page optimization.',
    heroEyebrow: 'Division 03 — Search & Video PPC',
    heroHeadline: 'Capture High-Intent Buyers the Moment They Search',
    heroSubheadline:
      'Stop burning ad spend on broad keywords. We build tightly structured Google Search, Display, and YouTube campaigns paired with fast landing pages that turn clicks into booked calls.',
    accent: 'violet',
    portfolioCategory: 'seo-ads',
    featuredThumb: '/images/portfolio/gfx-5.webp',
    stats: [
      { value: '4.5x', label: 'Avg. Search ROAS' },
      { value: '-38%', label: 'Lower Cost Per Lead' },
      { value: '100%', label: 'Tracked Conversion Events' },
    ],
    deliverables: [
      {
        title: 'High-Intent Search Campaigns',
        description: 'Exact and phrase-match keyword architecture with aggressive negative keyword sculpting to eliminate wasted clicks.',
      },
      {
        title: 'YouTube In-Stream & Shorts Ads',
        description: 'Produced in-house by our AI Cinema & Video team so your video ads look studio-grade and convert.',
      },
      {
        title: 'Display Retargeting Funnels',
        description: 'Stay top-of-mind with warm visitors who viewed service or pricing pages without converting yet.',
      },
      {
        title: 'Conversion Tracking & CRO',
        description: 'End-to-end GA4, Google Tag Manager, and call/form event attribution feeding clean data back to bidding AI.',
      },
    ],
    process: [
      { step: '01', title: 'Keyword & Economics Blueprint', description: 'Estimate CPC, search volume, negative lists, and target CPA before spending a dollar.' },
      { step: '02', title: 'Tracking & Landing Alignment', description: 'Connect form/WhatsApp conversion events and align ad copy with high-speed landing pages.' },
      { step: '03', title: 'Launch & Bid Calibration', description: 'Deploy segmented campaigns, extensions, and A/B headline tests.' },
      { step: '04', title: 'Weekly Scaling Sprints', description: 'Prune losers, double down on converting queries, and expand winning YouTube angles.' },
    ],
    faqs: [
      {
        question: 'Can you produce the video ads for YouTube PPC as well?',
        answer: 'Yes. Because our video editors and motion designers work directly with our media buyers, we create and iterate winning video hooks fast.',
      },
      {
        question: 'What minimum ad budget do you recommend?',
        answer: 'We typically recommend starting with at least $1,000/month in direct ad spend so campaigns gather enough conversion data to optimize profitably.',
      },
    ],
  },
  {
    slug: 'meta-ads',
    divisionId: 'growth-ads',
    divisionLabel: 'Growth & Ads',
    name: 'Meta Ads (Facebook & Instagram)',
    shortTitle: 'Meta Ads',
    metaTitle: 'Meta Ads Agency — High-ROAS Facebook & Instagram Ads | AHT VISION',
    metaDescription:
      'Scale profitably on Facebook and Instagram with scroll-stopping video ad creatives, full-funnel retargeting, Pixel/CAPI setup, and rapid ROAS testing.',
    heroEyebrow: 'Division 03 — Paid Social Growth',
    heroHeadline: 'Scroll-Stopping Meta Ads Built for High-ROAS Scale',
    heroSubheadline:
      'Creative is the new targeting. We combine our studio-grade video editors with disciplined Facebook & Instagram media buying to acquire customers profitably every single day.',
    accent: 'emerald',
    portfolioCategory: 'seo-ads',
    featuredThumb: '/images/portfolio/gfx-6.webp',
    stats: [
      { value: '4.8x', label: 'Blended Meta ROAS' },
      { value: '3.6x', label: 'Creative Win Rate Lift' },
      { value: 'CAPI', label: 'Server-Side Attribution' },
    ],
    deliverables: [
      {
        title: 'Studio-Grade Video & Motion Ads',
        description: 'Multiple scroll-stopping 3-second hook variations crafted by our in-house editing and VFX team.',
      },
      {
        title: 'Full-Funnel Campaign Architecture',
        description: 'Cold prospecting, warm engagement retargeting, and dynamic offer closing sequences.',
      },
      {
        title: 'Pixel & Conversions API Setup',
        description: 'Clean server-side tracking ensuring accurate attribution across iOS and desktop browsers.',
      },
      {
        title: 'Weekly Creative Testing Matrix',
        description: 'Systematic hook, offer, and landing page testing that beats ad fatigue and unlocks scale.',
      },
    ],
    process: [
      { step: '01', title: 'Offer & Audience Research', description: 'Analyze buyer pain points, competitor ads, and winning creative hooks.' },
      { step: '02', title: 'Ad Creative Production', description: 'Produce video reels, static carousels, and bold copy variants inside AHT VISION.' },
      { step: '03', title: 'Structured Testing Launch', description: 'Launch controlled CBO/ABO tests with clean Pixel & CAPI conversion tracking.' },
      { step: '04', title: 'Profitable Scaling & Reporting', description: 'Shift spend behind high-ROAS winners and refresh creatives before fatigue hits.' },
    ],
    faqs: [
      {
        question: 'Why combine creative production with Meta Ads management?',
        answer: 'Most ad accounts stall from weak creative, not bidding tweaks. Having our editors and media buyers under one roof slashes feedback loops and boosts ROAS.',
      },
      {
        question: 'Do you handle lead-generation forms and WhatsApp click-to-chat ads?',
        answer: 'Yes. We run both e-commerce purchase funnels and high-converting lead-gen / WhatsApp campaigns for service brands.',
      },
    ],
  },
  {
    slug: 'social-media-management',
    divisionId: 'growth-ads',
    divisionLabel: 'Growth & Ads',
    name: 'Social Media Management & Growth',
    shortTitle: 'Social Media Management',
    metaTitle: 'Social Media Management, Reels & Account Growth | AHT VISION',
    metaDescription:
      'Done-for-you social media content strategy, viral Reels production, custom graphic kits, scheduling, and organic community growth across Instagram, TikTok, YouTube & LinkedIn.',
    heroEyebrow: 'Division 03 — Brand Presence',
    heroHeadline: 'Turn Every Social Channel Into a Growth Engine',
    heroSubheadline:
      'We plan, design, edit, and publish high-retention content across Instagram, TikTok, YouTube Shorts, and LinkedIn so your brand dominates feeds consistently without lifting a finger.',
    accent: 'emerald',
    portfolioCategory: 'seo-ads',
    featuredThumb: '/images/portfolio/gfx-7.webp',
    stats: [
      { value: '30+', label: 'Monthly Brand Assets' },
      { value: '3.2x', label: 'Avg. Reach Expansion' },
      { value: '24/7', label: 'Consistent Brand Voice' },
    ],
    deliverables: [
      {
        title: 'Monthly Content Strategy & Calendar',
        description: 'Topic pillars, viral hook scripts, and platform-specific publishing schedules aligned with sales goals.',
      },
      {
        title: 'Reels, TikToks & Shorts Production',
        description: 'Edited in-house with punchy captions, sound design, and trend-aware visual pacing.',
      },
      {
        title: 'Carousels & Brand Design Kits',
        description: 'Cohesive graphics, cover frames, and story templates engineered for saves and shares.',
      },
      {
        title: 'Analytics & Growth Optimization',
        description: 'Monthly performance audits refining posting times, hooks, and content formats for compounding reach.',
      },
    ],
    process: [
      { step: '01', title: 'Brand Voice & Audit', description: 'Define visual guidelines, audience personas, and competitor benchmarks.' },
      { step: '02', title: 'Content Batch Production', description: 'Script, design, and edit a full month of Reels, carousels, and posts.' },
      { step: '03', title: 'Approval & Scheduling', description: 'Simple one-click review before we schedule across all target platforms.' },
      { step: '04', title: 'Optimization & Scaling', description: 'Double down on top-performing formats and repurpose organic winners into paid ads.' },
    ],
    faqs: [
      {
        question: 'Which platforms do you manage?',
        answer: 'We manage Instagram, TikTok, YouTube Shorts, Facebook, X/Twitter, and LinkedIn with tailored aspect ratios and copy per channel.',
      },
      {
        question: 'Can you turn our existing long videos or podcasts into social content?',
        answer: 'Yes. Just send one long-form recording and we extract, edit, caption, and publish weeks of high-retention clips.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const SERVICE_NAMES = SERVICES.map((s) => s.shortTitle);
