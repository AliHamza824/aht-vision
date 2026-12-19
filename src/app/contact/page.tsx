import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { QuoteForm } from '@/components/QuoteForm';
import { SITE_CONFIG, getWhatsAppLink } from '@/lib/site';

export const metadata: Metadata = {
  title: `Contact & Get a Quote | ${SITE_CONFIG.name}`,
  description:
    'Request a free project quote for AI movie making, video editing, motion graphics, Next.js web development, technical SEO, Google Ads, or Meta Ads.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
            Start Your Project
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            Get a Free <span className="text-rose-400">Project Quote</span>
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Share your vision below or message us directly on WhatsApp. We respond with
            scope, timeline, and transparent pricing within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <QuoteForm defaultService={service} />
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#0c0c12] border border-emerald-500/30 p-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-white">Instant WhatsApp Chat</h2>
                  <p className="text-xs text-zinc-400">Fastest response for urgent projects</p>
                </div>
              </div>
              <a
                href={getWhatsAppLink(
                  service
                    ? `Hi AHT VISION, I would like a quote for ${service}.`
                    : 'Hi AHT VISION, I would like to discuss a new project.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 text-black px-5 py-3.5 text-sm font-black uppercase tracking-wider hover:bg-emerald-400 transition"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Message {SITE_CONFIG.phone}
              </a>
            </div>

            <div className="rounded-3xl bg-[#0c0c12] border border-white/10 p-7 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">Direct Contact</h2>
              <div className="space-y-3 text-sm text-zinc-300">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  {SITE_CONFIG.email}
                </a>
                <div className="flex items-center gap-3 text-zinc-400">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                  {SITE_CONFIG.location}
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <Clock className="w-4 h-4 text-violet-400 shrink-0" aria-hidden="true" />
                  Serving Global Timezones • 24h Reply SLA
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  Protected by Supabase RLS &amp; NDA Friendly
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
