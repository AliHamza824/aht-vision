import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Film,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { TestimonialsMarquee } from '@/components/TestimonialsMarquee';
import { VideoShowcase } from '@/components/VideoShowcaseCard';
import {
  NAV_DIVISIONS,
  SITE_CONFIG,
  getSiteUrl,
  getWhatsAppLink,
} from '@/lib/site';
import { createPublicClient } from '@/lib/supabase/public';
import { PROJECT_CATEGORY_LABELS, type Project } from '@/types/database';

export const revalidate = 60;

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — AI Movie Making, Web Development & Digital Growth Agency`,
  description: SITE_CONFIG.description,
  alternates: { canonical: '/' },
};

const DIVISION_META = [
  {
    id: 'ai-cinema',
    icon: Film,
    gradient: 'from-rose-500/20 via-rose-500/5 to-transparent',
    border: 'hover:border-rose-500/50',
    iconColor: 'text-rose-400 bg-rose-500/15 border-rose-500/30',
    summary:
      'Studio-grade AI films, trailers, retention-engineered YouTube editing, and 2D/3D motion graphics designed to stop the scroll.',
  },
  {
    id: 'web-tech',
    icon: Code2,
    gradient: 'from-cyan-500/20 via-cyan-500/5 to-transparent',
    border: 'hover:border-cyan-500/50',
    iconColor: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
    summary:
      'Custom Next.js platforms, SaaS dashboards, Supabase backends, and sub-second storefronts engineered for 90+ Lighthouse scores.',
  },
  {
    id: 'growth-ads',
    icon: TrendingUp,
    gradient: 'from-violet-500/20 via-violet-500/5 to-transparent',
    border: 'hover:border-violet-500/50',
    iconColor: 'text-violet-400 bg-violet-500/15 border-violet-500/30',
    summary:
      'Technical SEO, Google Search & YouTube PPC, high-ROAS Meta Ads, and done-for-you social media content systems.',
  },
] as const;

const STAT_STYLES = {
  cyan: { text: 'text-cyan-400', bar: 'from-cyan-500 to-cyan-300 w-[96%]' },
  rose: { text: 'text-rose-400', bar: 'from-rose-500 to-rose-300 w-[98%]' },
  violet: { text: 'text-violet-400', bar: 'from-violet-500 to-violet-300 w-[93%]' },
  emerald: { text: 'text-emerald-400', bar: 'from-emerald-500 to-emerald-300 w-[92%]' },
} as const;

export default async function HomePage() {
  const siteUrl = getSiteUrl();
  let featuredProjects: Project[] = [];

  const supabase = createPublicClient();
  if (supabase) {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(6);
    if (data) featuredProjects = data as Project[];
  }

  const orgSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: siteUrl,
      logo: `${siteUrl}/favicon.svg`,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.phone,
      foundingDate: SITE_CONFIG.founded,
      description: SITE_CONFIG.description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Wah Cantt, Taxila',
        addressCountry: 'PK',
      },
      sameAs: [getWhatsAppLink()],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: SITE_CONFIG.name,
      url: siteUrl,
      image: `${siteUrl}${SITE_CONFIG.ogImage}`,
      telephone: SITE_CONFIG.phone,
      priceRange: '$$',
      areaServed: 'Worldwide',
      description: SITE_CONFIG.description,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Agency Services',
        itemListElement: NAV_DIVISIONS.flatMap((d) =>
          d.items.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              url: `${siteUrl}${item.href}`,
            },
          }))
        ),
      },
    },
  ];

  return (
    <>
      <JsonLd data={orgSchema} />

      {/* ================= HERO WITH SHOWREEL ================= */}
      <section className="relative pt-28 sm:pt-36 pb-20 px-5 sm:px-6 overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-cinema-grid opacity-60" />
        <div className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-rose-600/18 blur-[130px]" />
        <div className="pointer-events-none absolute top-20 right-1/4 w-[480px] h-[480px] rounded-full bg-cyan-500/16 blur-[130px]" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
              AI Film Studio • Web Engineering • Growth
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.06] text-white">
              Create the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-violet-400 to-cyan-400 animate-gradient-text">
                Impossible.
              </span>{' '}
              Scale With AI &amp; Performance.
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              One elite full-stack agency delivering AI movie making, cinematic video
              editing, Next.js web platforms, technical SEO, and high-ROAS paid ad
              campaigns for ambitious brands worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-violet-600 to-cyan-600 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-rose-900/30 hover:brightness-110 transition"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 transition"
              >
                Explore Portfolio
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-zinc-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                238+ Projects Shipped
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                98% Client Satisfaction
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-rose-400" aria-hidden="true" />
                Trusted Since 2020
              </span>
            </div>
          </div>

          {/* Interactive Click-to-Play Showreel */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl p-2 bg-gradient-to-br from-rose-500/40 via-white/10 to-cyan-500/40 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
              <div className="rounded-2xl bg-[#0a0a0f] p-2">
                <VideoShowcase
                  title="AHT VISION 2026 Agency Showreel — AI Cinema & Motion Graphics"
                  thumbnailUrl={SITE_CONFIG.showreelThumb}
                  videoUrl={SITE_CONFIG.showreelVideoUrl}
                  priority
                />
              </div>
              <div className="mt-2 px-3 pb-1 flex items-center justify-between text-xs text-zinc-300">
                <span className="font-semibold">AHT VISION Flagship Showreel</span>
                <span className="text-cyan-400 font-bold uppercase tracking-wider">Click to Play</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3 CORE DIVISIONS ================= */}
      <section className="py-20 sm:py-24 px-5 sm:px-6 bg-[#07070b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Three Integrated Divisions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
              Everything Required to Dominate Your Market
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Skip juggling disconnected freelancers. Our cinema, engineering, and
              growth teams execute inside one unified workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {NAV_DIVISIONS.map((div) => {
              const meta = DIVISION_META.find((m) => m.id === div.id)!;
              const Icon = meta.icon;
              return (
                <div
                  key={div.id}
                  className={`rounded-3xl bg-gradient-to-b ${meta.gradient} bg-[#0c0c12] border border-white/10 ${meta.border} p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${meta.iconColor}`}>
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                      {div.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-black text-white mb-2">
                      {div.label}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{meta.summary}</p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-white/10 flex-grow">
                    {div.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="flex items-center justify-between rounded-xl px-3 py-2.5 -mx-3 hover:bg-white/5 text-sm font-semibold text-zinc-100 hover:text-cyan-300 transition-colors group"
                        >
                          <span>{item.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-cyan-300 transition-colors" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED PORTFOLIO ================= */}
      <section className="py-20 sm:py-24 px-5 sm:px-6 border-t border-white/5 bg-[#050507]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-rose-400 mb-2">
                Selected Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
                Featured Portfolio &amp; Case Studies
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-white transition-colors"
            >
              View full portfolio
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col rounded-2xl bg-[#0c0c12] border border-white/10 overflow-hidden hover:border-rose-500/40 transition-colors"
              >
                <div className="p-3 pb-0">
                  <VideoShowcase
                    title={project.title}
                    thumbnailUrl={project.thumbnail_url}
                    videoUrl={project.video_url}
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
                    {PROJECT_CATEGORY_LABELS[project.category]}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="hover:text-cyan-300 transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-zinc-400 line-clamp-2 flex-grow">
                    {project.description}
                  </p>
                  {project.client_results && (
                    <div className="text-xs font-semibold text-emerald-300 pt-2 border-t border-white/5">
                      {project.client_results}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRACK RECORD / STATS ================= */}
      <section className="py-20 sm:py-24 px-5 sm:px-6 border-t border-white/5 bg-[#07070b]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-400">
              <Award className="w-4 h-4" aria-hidden="true" />
              Proven Track Record
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
              Results Built on Craft &amp; Numbers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE_CONFIG.stats.map((stat) => {
              const style = STAT_STYLES[stat.accent];
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6 space-y-4"
                >
                  <div className={`font-display text-4xl font-black ${style.text}`}>
                    {stat.value}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{stat.label}</div>
                    <p className="text-xs text-zinc-400 mt-1">{stat.detail}</p>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${style.bar}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-20 sm:py-24 border-t border-white/5 bg-[#050507]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 text-center mb-12 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
            Client Love
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Trusted by Creators &amp; Brands Worldwide
          </h2>
          <p className="text-zinc-400 text-sm">
            Verified feedback from clients across the USA, UK, Canada, Australia, Germany, UAE &amp; Pakistan.
          </p>
        </div>
        <TestimonialsMarquee />
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-20 px-5 sm:px-6 border-t border-white/5 bg-[#07070b]">
        <div className="max-w-5xl mx-auto rounded-[2rem] bg-gradient-to-br from-rose-900/30 via-[#0c0c12] to-cyan-900/30 border border-white/15 p-10 sm:p-14 text-center space-y-6 relative overflow-hidden">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-white">
            Ready to Scale Your Brand?
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto">
            Get a custom strategy covering AI cinema, video production, Next.js web
            engineering, technical SEO, and paid growth—delivered in 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black px-8 py-4 text-sm font-black uppercase tracking-wider hover:bg-cyan-400 transition"
            >
              Get a Free Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppLink('Hi AHT VISION, I am ready to start a new project!')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-emerald-500 hover:text-black transition"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
