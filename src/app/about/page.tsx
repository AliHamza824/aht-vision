import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Code2, Film, TrendingUp } from 'lucide-react';
import { TestimonialsMarquee } from '@/components/TestimonialsMarquee';
import { TEAM_MEMBERS } from '@/data/team';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: `About Us — Leadership, Team & Story Since 2020 | ${SITE_CONFIG.name}`,
  description:
    'Meet the creative directors, AI filmmakers, Next.js engineers, and growth strategists behind AHT VISION—powering brands worldwide since 2020.',
  alternates: { canonical: '/about' },
};

const TEAM_ACCENT = {
  rose: 'border-rose-500/40 text-rose-400',
  cyan: 'border-cyan-500/40 text-cyan-400',
  violet: 'border-violet-500/40 text-violet-400',
} as const;

export default function AboutPage() {
  const founder = TEAM_MEMBERS.find((m) => m.founder)!;

  return (
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-400">
            Established in {SITE_CONFIG.founded}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            About <span className="text-cyan-400">{SITE_CONFIG.name}</span>
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Born to bridge bold creative imagination with measurable digital engineering—now
            operating as a full-stack AI Cinema, Web Development &amp; Growth Agency.
          </p>
        </div>

        {/* Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#0c0c12] border border-white/10 p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-white border-l-4 border-cyan-400 pl-4">
              Our Journey &amp; Mission
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              AHT VISION launched in 2020 with one obsession: deliver world-class digital
              production to ambitious creators and businesses without bloated traditional
              agency pricing. Over 238 completed projects later, our multidisciplinary team
              serves brands across North America, Europe, the Middle East, and Asia.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-rose-900/20 via-[#0c0c12] to-cyan-900/20 border border-white/10 p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-white border-l-4 border-rose-400 pl-4">
              Why Brands Stay With Us
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Most businesses waste months coordinating separate video editors, web
              developers, SEO freelancers, and ad buyers. At AHT VISION, cinema-grade
              storytelling, fast Next.js code, and performance marketing run inside one
              accountable studio with transparent turnaround and strict quality standards.
            </p>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: Film, label: 'AI Cinema & Video', desc: 'AI movies, trailers, retention edits, 2D/3D VFX', color: 'text-rose-400' },
            { icon: Code2, label: 'Web & Tech', desc: 'Next.js apps, Supabase backends, 90+ speed', color: 'text-cyan-400' },
            { icon: TrendingUp, label: 'Growth & Ads', desc: 'Technical SEO, Google PPC, Meta Ads & SMM', color: 'text-violet-400' },
          ].map((p) => (
            <div key={p.label} className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6 text-center space-y-2">
              <p.icon className={`w-7 h-7 mx-auto ${p.color}`} aria-hidden="true" />
              <div className="font-display font-bold text-white">{p.label}</div>
              <p className="text-xs text-zinc-400">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Founder Spotlight */}
        <div className="rounded-3xl bg-[#0c0c12] border border-white/15 p-8 sm:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-8 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-rose-600/15 blur-[80px]" />
          <div className="relative w-28 h-28 rounded-full border-2 border-rose-500 p-1 shrink-0 overflow-hidden">
            <Image
              src={founder.image}
              alt={`${founder.name} — Founder & CEO`}
              width={112}
              height={112}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="relative text-center sm:text-left space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Founder &amp; CEO
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              {founder.name}
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {founder.specialty} Committed to combining cutting-edge AI filmmaking with
              scalable web and growth systems that deliver real client ROI.
            </p>
          </div>
        </div>

        {/* Core Team */}
        <section className="space-y-8">
          <h2 className="font-display text-3xl font-black text-center text-white">
            Meet the <span className="text-rose-400">Core Team</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => {
              const accent = TEAM_ACCENT[member.accent];
              return (
                <div
                  key={member.name}
                  className="rounded-2xl bg-[#0c0c12] border border-white/10 p-7 text-center space-y-4 hover:border-white/25 transition-colors"
                >
                  <div className={`w-22 h-22 mx-auto rounded-full border-2 p-1 ${accent.split(' ')[0]}`}>
                    {member.name === 'Malik Ghulam Haider' ? (
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center font-display text-xl font-black text-white">
                        {member.initials}
                      </div>
                    ) : (
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={88}
                        height={88}
                        className="w-full h-full rounded-full object-cover"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{member.name}</h3>
                    <p className={`text-xs font-bold uppercase tracking-wider mt-1 ${accent.split(' ')[1]}`}>
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{member.specialty}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Testimonials */}
      <section className="border-t border-white/5 pt-16 space-y-8">
        <h2 className="font-display text-3xl font-black text-center text-white px-5">
          What Our <span className="text-cyan-400">Clients Say</span>
        </h2>
        <TestimonialsMarquee />
      </section>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center space-y-5">
        <h2 className="font-display text-3xl font-black text-white">
          Let&apos;s Build Something Unforgettable
        </h2>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-cyan-600 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white hover:brightness-110 transition"
        >
          Start a Conversation
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
