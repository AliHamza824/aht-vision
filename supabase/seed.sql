-- AHT VISION Seed Data (Idempotent via ON CONFLICT (slug) DO NOTHING)

insert into public.projects (title, slug, category, description, video_url, thumbnail_url, client_results, featured, published)
values
  (
    'Neon Horizon — AI Sci-Fi Movie Trailer',
    'neon-horizon-ai-movie-trailer',
    'ai-movies',
    'A full-scale cinematic AI movie trailer combining generative cinematography, consistent character pipelines, custom voiceover direction, and Dolby-style sound design for an indie entertainment launch.',
    'https://www.youtube.com/watch?v=qT-60GGt6Vg',
    '/images/portfolio/vid-new1.webp',
    '1.4M Organic Views • 94% Completion',
    true,
    true
  ),
  (
    'Chronicles of Dusk — AI Short Film Showcase',
    'chronicles-of-dusk-ai-short-film',
    'ai-movies',
    'End-to-end AI filmmaking production featuring atmospheric lighting, dramatic pacing, custom LUT color grading, and seamless scene continuity crafted for festival and YouTube premiere distribution.',
    'https://www.youtube.com/watch?v=Ft7tl8lS1H4',
    '/images/portfolio/vid-new2.webp',
    '+68% Watch Time vs Studio Baseline',
    true,
    true
  ),
  (
    'High-Retention YouTube Documentary Edit',
    'high-retention-youtube-documentary',
    'video-editing',
    'Fast-paced narrative storytelling edit featuring custom B-roll selection, kinetic typography, subtle sound risers, and pattern interrupts engineered to keep global viewers hooked past the 12-minute mark.',
    'https://www.youtube.com/watch?v=xlv5qQX7z8w',
    '/images/portfolio/vid-new3.webp',
    '+42% Audience Retention • 480K Views',
    true,
    true
  ),
  (
    'Apex Creator — Viral Channel Editing System',
    'apex-creator-viral-channel-editing',
    'video-editing',
    'Weekly retention-engineered YouTube editing pipeline built for rapid upload cadence, pairing punchy cold opens, dynamic zooms, custom SFX hits, and crisp color finishing.',
    'https://www.youtube.com/watch?v=trNxw7wzD-w',
    '/images/portfolio/vid-new4.webp',
    '3.1x Average View Duration Lift',
    true,
    true
  ),
  (
    'Obsidian Launch — 3D Brand Commercial & VFX',
    'obsidian-launch-3d-brand-commercial',
    'motion-graphics',
    'High-impact commercial reel blending 3D product animation, glowing particle transitions, kinetic title cards, and beat-synced audio cues tailored for paid social and homepage hero embeds.',
    'https://www.youtube.com/watch?v=mF6gisSDokc',
    '/images/portfolio/vid-1.webp',
    '4.2x Thumb-Stop Ratio on Paid Reels',
    true,
    true
  ),
  (
    'Dynamic Explainer & Motion Identity Package',
    'dynamic-explainer-motion-identity',
    'motion-graphics',
    'Modular motion graphics library including animated logo reveals, lower thirds, callout badges, and sleek transition stingers built for consistent multi-channel brand recall.',
    'https://www.youtube.com/watch?v=oCf8oVIHSw8',
    '/images/portfolio/vid-2.webp',
    'Adopted Across 120+ Brand Videos',
    false,
    true
  ),
  (
    'Cinematic Travel & Event Recap Reel',
    'cinematic-travel-event-recap',
    'video-editing',
    'Beat-matched speed-ramp montage with teal-and-rose cinematic color grading and immersive environmental audio design for a luxury destination campaign.',
    'https://www.youtube.com/watch?v=8n9rFTAR864',
    '/images/portfolio/vid-3.webp',
    '290K Shares & Saves in 14 Days',
    false,
    true
  ),
  (
    'YouTube Automation — Finance Niche Series',
    'youtube-automation-finance-series',
    'video-editing',
    'Data-driven editorial suite integrating animated stock charts, crisp vector icons, voiceover syncing, and retention hooks designed specifically for high-CPM finance audiences.',
    'https://www.youtube.com/watch?v=9Cn2wL95b1U',
    '/images/portfolio/vid-4.webp',
    '+115% Monthly Channel Revenue',
    false,
    true
  ),
  (
    'Product Teaser — VFX Compositing & Sound Design',
    'product-teaser-vfx-sound-design',
    'motion-graphics',
    'Short-form teaser crafted for hardware and SaaS launches with sleek glassmorphism overlays, motion tracking, light sweeps, and precision audio transients.',
    'https://www.youtube.com/watch?v=vKT3PyzOPLg',
    '/images/portfolio/vid-5.webp',
    '6.8% Landing Page Click-Through Rate',
    false,
    true
  ),
  (
    'Executive Podcast — Multi-Cam & Reels Repurpose',
    'executive-podcast-multicam-reels',
    'video-editing',
    'Full-length podcast mastering paired with 20 vertical viral clips featuring bold dynamic captions, speaker reframing, and hook-first editing for TikTok and Instagram Reels.',
    'https://www.youtube.com/watch?v=fea-im36kEA',
    '/images/portfolio/vid-6.webp',
    '+85K New Followers in 60 Days',
    false,
    true
  ),
  (
    'Brand Anthem — Kinetic Typography Commercial',
    'brand-anthem-kinetic-typography',
    'motion-graphics',
    'High-energy launch anthem driving home brand positioning through rapid kinetic typography, custom vector illustrations, and seamless camera-move transitions.',
    'https://www.youtube.com/watch?v=jPNPygipF80',
    '/images/portfolio/vid-7.webp',
    '3.6x Paid Social Conversion Lift',
    false,
    true
  ),
  (
    'Aesthetic Documentary — AI B-Roll Enhancement',
    'aesthetic-documentary-ai-broll',
    'ai-movies',
    'Hybrid documentary workflow seamlessly blending live-action interviews with custom AI-generated historical recreations and cinematic matte environments.',
    'https://www.youtube.com/watch?v=Y6OjkbOGE0I',
    '/images/portfolio/vid-8.webp',
    '72% Lower Production Cost vs Traditional VFX',
    false,
    true
  ),
  (
    'NovaCommerce — Next.js Headless Storefront',
    'novacommerce-nextjs-storefront',
    'web-dev',
    'Lightning-fast Next.js App Router e-commerce and lead-capture platform engineered with Supabase backend, edge caching, responsive UI/UX, and sub-second page transitions.',
    null,
    '/images/portfolio/gfx-1.webp',
    '98 Lighthouse Performance • +54% Conversions',
    true,
    true
  ),
  (
    'PulseScale — Technical SEO & High-ROAS Growth Engine',
    'pulsescale-seo-high-roas-growth',
    'seo-ads',
    'Full-funnel acquisition campaign pairing technical SEO schema architecture, high-CTR thumbnail creative testing, Google Search PPC, and retargeting Meta Ads.',
    null,
    '/images/portfolio/gfx-2.webp',
    '4.8x Blended ROAS • Top 3 Google Rankings',
    true,
    true
  ),
  (
    'High-CTR Thumbnail & Visual Identity System',
    'high-ctr-thumbnail-identity-system',
    'motion-graphics',
    'Conversion-tested YouTube thumbnail system and complete brand kit built with bold visual hierarchy, expressive color contrast, and instant mobile readability.',
    'https://www.youtube.com/watch?v=DIfCTM_HWVQ',
    '/images/portfolio/gfx-3.webp',
    'CTR Lifted from 3.1% to 9.4%',
    false,
    true
  ),
  (
    'SaaS Dashboard UI/UX & Conversion Landing Page',
    'saas-dashboard-uiux-landing',
    'web-dev',
    'End-to-end dark-mode SaaS interface design and production React build featuring interactive onboarding flows, pricing calculators, and strict WCAG contrast.',
    null,
    '/images/portfolio/gfx-4.webp',
    '+61% Demo Request Completion Rate',
    false,
    true
  )
on conflict (slug) do nothing;

insert into public.posts (title, slug, meta_title, meta_description, content, cover_image, category, published_at)
values
  (
    'How AI Movie Making Is Transforming Brand Storytelling in 2026',
    'ai-movie-making-brand-storytelling-2026',
    'AI Movie Making for Brands (2026 Guide) | AHT VISION',
    'Discover how modern AI cinema pipelines cut production costs by 70% while delivering Hollywood-grade trailers, commercials, and consistent characters.',
    E'## Why AI Cinema Changes Everything for Modern Brands\n\nTraditional commercial and film production requires six-figure budgets, multi-week shoots, and massive post-production crews. Today, a specialized **AI movie making studio** can move from script and storyboard to cinema-grade trailer in days—without compromising lighting, emotion, or narrative weight.\n\n### The 4 Pillars of Studio-Grade AI Filmmaking\n\n1. **Visual Continuity & Character Consistency**: Amateur AI videos break immersion because faces, outfits, and lighting flicker between shots. At AHT VISION, we lock reference sheets, lighting keys, and lens profiles before generating a single sequence.\n2. **Cinematic Sound Design & Score**: Visuals sell the scroll; audio sells the story. Every trailer pairs custom-mixed ambience, low-end risers, Foley textures, and directed voice performances.\n3. **Editorial Pacing & Color Grading**: Raw AI clips rarely feel like cinema until edited with intentional rhythm, J-cuts, match cuts, film grain, and unified DaVinci-grade LUTs.\n4. **Distribution-Ready Formats**: One flagship AI film effortlessly repurposes into widescreen YouTube premieres, 16:9 hero loops, and 9:16 high-ROAS Meta and TikTok hooks.\n\n### Where Brands See the Highest ROI\n\n- **Product Launch Trailers** that stop scrolling instantly on landing pages and paid feeds.\n- **Documentary & Historical Recreations** that visualize scenes impossible to shoot on location.\n- **Concept Pitch Films** for filmmakers, startups, and entertainment IPs raising funding.\n\nReady to turn an ambitious concept into a cinematic premiere? [Book a consultation with our AI Cinema division](/contact?service=ai-movie-making).',
    '/images/portfolio/vid-new1.webp',
    'AI Cinema',
    now() - interval '2 days'
  ),
  (
    '7 Video Editing Techniques That Boost YouTube Audience Retention by 40%+',
    'video-editing-techniques-youtube-retention',
    '7 Video Editing Secrets to Boost Retention 40%+ | AHT VISION',
    'Learn the exact cold-open pacing, pattern interrupt, sound design, and motion graphics frameworks our editors use to scale viral YouTube channels.',
    E'## Attention Is Won or Lost in the First 8 Seconds\n\nModern viewers decide whether to stay or click away almost instantaneously. YouTube''s recommendation engine rewards one metric above nearly all others: **sustained audience retention paired with strong click-through rate (CTR)**.\n\n### Our Proven Retention Editing Framework\n\n- **1. The Promise-First Cold Open**: Cut throat-clearing intros. Visually confirm the thumbnail''s promise in frame one and open a curiosity loop that only closes later in the story.\n- **2. Micro Pattern Interrupts Every 4–7 Seconds**: Subtle camera pushes, fresh B-roll layers, sound hits, or kinetic callouts reset viewer attention without feeling chaotic.\n- **3. Sound Design as Subconscious Pacing**: Whooshes, bass drops, ambient beds, and strategic silence carry emotion far better than visual cuts alone.\n- **4. Purposeful Motion Graphics**: Animated timelines, crisp charts, and 3D overlays turn complex ideas into memorable moments viewers rewind and share.\n- **5. J-Cuts & L-Cuts**: Letting dialogue or music bleed seamlessly across scene boundaries eliminates jarring dead air.\n- **6. High-CTR Thumbnail Alignment**: Editing and packaging should be planned together so the viewer experiences instant payoff.\n- **7. Ruthless Story Pruning**: Every second that does not raise stakes, entertain, or clarify gets cut.\n\n### Scaling Without Burnout\n\nCreators and brands who outsource post-production to a dedicated team reclaim 25+ hours per week while upgrading visual polish. Explore our [Video Editing & Motion Graphics services](/services/video-editing) or view real samples in our [Portfolio](/portfolio).',
    '/images/portfolio/vid-new3.webp',
    'Video Editing',
    now() - interval '6 days'
  ),
  (
    'Technical SEO & Core Web Vitals Checklist to Rank #1 on Google',
    'technical-seo-core-web-vitals-checklist',
    'Technical SEO & Core Web Vitals Checklist | AHT VISION',
    'A practical developer-grade SEO checklist covering Next.js App Router metadata, JSON-LD schema, sitemaps, image optimization, and 90+ Lighthouse scores.',
    E'## Great Content Fails Without a Fast, Crawlable Foundation\n\nGoogle does not merely read your copy—it evaluates how fast your site paints, how cleanly search bots discover every route, and whether structured data unambiguously explains your business.\n\n### The Mandatory Launch Checklist\n\n1. **Unique Metadata per URL**: Every service page, portfolio case study, and blog article needs its own `<title>`, meta description, canonical URL, and OpenGraph/Twitter social card.\n2. **Dynamic `sitemap.xml` & `robots.txt`**: Automatically expose new projects and blog posts to crawlers while blocking private dashboards like `/admin`.\n3. **JSON-LD Structured Data**: Implement `Organization`, `ProfessionalService`, `Service`, `VideoObject`, and `BlogPosting` schemas so Google displays rich results.\n4. **Core Web Vitals Engineering**: Serve WebP/AVIF images via Next.js `<Image>`, self-host fonts with `next/font`, lazy-load heavy YouTube/Vimeo embeds behind click-to-play facades, and keep JavaScript bundles lean.\n5. **Semantic Heading Hierarchy**: Exactly one `<h1>` per page, logical `<h2>` and `<h3>` sections, descriptive anchor text, and high-contrast accessible UI.\n\n### Turning Rankings Into Revenue\n\nPairing elite site speed with high-converting landing pages lowers your paid ad CPCs while compounding organic leads every month. Check out our [SEO & Site Ranking division](/services/seo-site-ranking) and [Web Development services](/services/web-development).',
    '/images/portfolio/gfx-1.webp',
    'SEO & Web',
    now() - interval '11 days'
  ),
  (
    'Meta Ads vs. Google Ads: Where Should Growing Brands Invest First?',
    'meta-ads-vs-google-ads-roas-guide',
    'Meta Ads vs Google Ads: Complete ROAS Guide | AHT VISION',
    'Compare intent capture on Google Search PPC vs demand creation on Facebook & Instagram Ads—and learn how combining both drives 4x+ blended ROAS.',
    E'## Stop Treating Paid Traffic Like an Either/Or Gamble\n\nOne of the most common mistakes founders make is pouring their entire acquisition budget into a single ad platform before matching channel strengths to buyer intent.\n\n### Google Ads: Capture High-Intent Demand Today\n\nWhen a prospect types *"AI movie studio near me"* or *"hire Next.js agency"*, they are actively ready to hire. **Search, Display, and YouTube PPC** excel at converting bottom-of-funnel buyers searching right now.\n\n### Meta Ads: Manufacture Desire at Scale\n\nFacebook and Instagram are visual discovery engines. Pair scroll-stopping **video creatives and motion graphics** with crisp landing pages, and you can generate demand, lower customer acquisition cost, and retarget warm visitors relentlessly.\n\n### The Full-Funnel Agency Advantage\n\nMost agencies split creative production from media buying—and performance suffers. At AHT VISION, our video editors, motion designers, web engineers, and ad strategists sit inside one integrated workflow:\n\n- **Week 1**: Hook scripting, cinematic video ad variations, conversion tracking, and fast landing page setup.\n- **Week 2–3**: Rapid creative testing on Meta paired with exact-match Google Search campaigns.\n- **Week 4+**: Scale winning creatives, prune wasted spend, and retarget high-intent site visitors across both ecosystems.\n\nWant a custom paid growth roadmap? Explore [Google Ads](/services/google-ads) and [Meta Ads](/services/meta-ads), or [request a free audit](/contact?service=meta-ads).',
    '/images/portfolio/gfx-2.webp',
    'Paid Growth',
    now() - interval '16 days'
  )
on conflict (slug) do nothing;
