import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { VideoShowcase } from '@/components/VideoShowcaseCard';
import { SERVICES, getServiceBySlug } from '@/data/services';
import { SITE_CONFIG, getSiteUrl, getWhatsAppLink } from '@/lib/site';
import { createPublicClient } from '@/lib/supabase/public';
import type { Project } from '@/types/database';

export const revalidate = 60;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const url = `${getSiteUrl()}/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      type: 'website',
      images: [{ url: service.featuredThumb, width: 960, height: 576, alt: service.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.featuredThumb],
    },
  };
}

const ACCENT_MAP = {
  rose: { text: 'text-rose-400', badge: 'bg-rose-500/15 border-rose-500/30 text-rose-300', check: 'text-rose-400' },
  cyan: { text: 'text-cyan-400', badge: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300', check: 'text-cyan-400' },
  violet: { text: 'text-violet-400', badge: 'bg-violet-500/15 border-violet-500/30 text-violet-300', check: 'text-violet-400' },
  emerald: { text: 'text-emerald-400', badge: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300', check: 'text-emerald-400' },
} as const;

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const accent = ACCENT_MAP[service.accent];
  const siteUrl = getSiteUrl();

  let relatedProjects: Project[] = [];
  const supabase = createPublicClient();
  if (supabase) {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .eq('category', service.portfolioCategory)
      .order('featured', { ascending: false })
      .limit(3);
    if (data) relatedProjects = data as Project[];
  }

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.metaDescription,
      serviceType: service.shortTitle,
      areaServed: 'Worldwide',
      url: `${siteUrl}/services/${service.slug}`,
      provider: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: siteUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Breadcrumb + Hero */}
          <section className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                <span>/</span>
                <span className={accent.text}>{service.shortTitle}</span>
              </div>

              <span className={`inline-flex px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border ${accent.badge}`}>
                {service.heroEyebrow}
              </span>

              <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-[1.08]">
                {service.heroHeadline}
              </h1>

              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                {service.heroSubheadline}
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-violet-600 to-cyan-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:brightness-110 transition"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppLink(`Hi AHT VISION, I need help with ${service.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-7 py-3.5 text-sm font-bold text-emerald-300 hover:bg-emerald-500 hover:text-black transition"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Direct
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                {service.stats.map((s) => (
                  <div key={s.label}>
                    <div className={`font-display text-2xl sm:text-3xl font-black ${accent.text}`}>
                      {s.value}
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl p-2 bg-gradient-to-br from-white/15 to-white/5 border border-white/10">
                <VideoShowcase
                  title={service.name}
                  thumbnailUrl={service.featuredThumb}
                  videoUrl={service.featuredVideoUrl}
                  priority
                />
              </div>
            </div>
          </section>

          {/* Deliverables */}
          <section className="space-y-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-black text-white mb-2">
                What&apos;s Included
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base">
                End-to-end execution built around measurable business outcomes.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6 flex items-start gap-4"
                >
                  <CheckCircle2 className={`w-6 h-6 shrink-0 mt-0.5 ${accent.check}`} aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4-Step Process */}
          <section className="space-y-8">
            <h2 className="font-display text-3xl font-black text-white">
              Our 4-Step Execution Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6 space-y-3"
                >
                  <span className={`font-display text-3xl font-black ${accent.text}`}>
                    {step.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Portfolio Samples */}
          {relatedProjects.length > 0 && (
            <section className="space-y-8">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-3xl font-black text-white">
                  Related Portfolio Work
                </h2>
                <Link
                  href="/portfolio"
                  className="text-sm font-bold text-cyan-400 hover:text-white transition-colors"
                >
                  All projects →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-2xl bg-[#0c0c12] border border-white/10 overflow-hidden flex flex-col"
                  >
                    <div className="p-3 pb-0">
                      <VideoShowcase
                        title={project.title}
                        thumbnailUrl={project.thumbnail_url}
                        videoUrl={project.video_url}
                      />
                    </div>
                    <div className="p-5 space-y-2 flex-grow flex flex-col">
                      <h3 className="font-display text-lg font-bold text-white">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="hover:text-cyan-300 transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-zinc-400 line-clamp-2 flex-grow">
                        {project.description}
                      </p>
                      {project.client_results && (
                        <div className="text-xs font-semibold text-emerald-300 pt-2">
                          {project.client_results}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          <section className="space-y-6 max-w-4xl">
            <h2 className="font-display text-3xl font-black text-white">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6 space-y-2"
                >
                  <h3 className="font-display text-lg font-bold text-white">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="rounded-3xl bg-gradient-to-r from-rose-900/25 via-[#0c0c12] to-cyan-900/25 border border-white/15 p-10 text-center space-y-5">
            <h2 className="font-display text-3xl font-black text-white">
              Ready to Launch {service.shortTitle}?
            </h2>
            <p className="text-zinc-300 max-w-xl mx-auto text-sm sm:text-base">
              Share your goals and timeline—our team will respond with a tailored plan and transparent quote.
            </p>
            <Link
              href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-black px-8 py-4 text-sm font-black uppercase tracking-wider hover:bg-cyan-400 transition"
            >
              Get Your Custom Proposal
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
