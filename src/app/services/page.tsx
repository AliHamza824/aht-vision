import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Code2, Film, TrendingUp } from 'lucide-react';
import { NAV_DIVISIONS, SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: `Services — AI Cinema, Web Development & Digital Growth | ${SITE_CONFIG.name}`,
  description:
    'Explore all 8 specialized services across AI Cinema & Video, Web & Tech Engineering, and Growth & Paid Ads at AHT VISION.',
  alternates: { canonical: '/services' },
};

const ICONS = {
  'ai-cinema': Film,
  'web-tech': Code2,
  'growth-ads': TrendingUp,
} as const;

export default function ServicesOverviewPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
            Full-Stack Agency Capabilities
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            3 Divisions. 8 Growth Services.
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Every division operates seamlessly together so your creative, website,
            organic rankings, and paid ads multiply each other&apos;s ROI.
          </p>
        </div>

        <div className="space-y-14">
          {NAV_DIVISIONS.map((div) => {
            const Icon = ICONS[div.id as keyof typeof ICONS];
            return (
              <section key={div.id} className="space-y-6">
                <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                  <Icon className={`w-6 h-6 ${div.accentClass}`} aria-hidden="true" />
                  <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                    {div.label}
                  </h2>
                  <span className="ml-auto text-xs font-bold uppercase tracking-widest text-zinc-400">
                    {div.badge}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {div.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6 hover:border-cyan-500/50 transition-all hover:-translate-y-1 group flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400">
                        Explore Service
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
