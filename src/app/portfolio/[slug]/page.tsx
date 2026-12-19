import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { VideoShowcase } from '@/components/VideoShowcaseCard';
import {
  SITE_CONFIG,
  extractYouTubeId,
  getSiteUrl,
  getWhatsAppLink,
} from '@/lib/site';
import { createPublicClient } from '@/lib/supabase/public';
import { PROJECT_CATEGORY_LABELS, type Project } from '@/types/database';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = createPublicClient();
  if (!supabase) return {};

  const { data } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();

  if (!data) return {};
  const project = data as Project;
  const thumbAbs = project.thumbnail_url.startsWith('http')
    ? project.thumbnail_url
    : `${getSiteUrl()}${project.thumbnail_url}`;

  return {
    title: `${project.title} | ${SITE_CONFIG.name} Portfolio`,
    description: project.description.slice(0, 160),
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description.slice(0, 160),
      type: 'article',
      url: `${getSiteUrl()}/portfolio/${project.slug}`,
      images: [{ url: thumbAbs, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createPublicClient();
  if (!supabase) notFound();

  const { data } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();

  if (!data) notFound();
  const project = data as Project;
  const siteUrl = getSiteUrl();
  const ytId = extractYouTubeId(project.video_url);
  const thumbAbs = project.thumbnail_url.startsWith('http')
    ? project.thumbnail_url
    : `${siteUrl}${project.thumbnail_url}`;

  const schema = project.video_url
    ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: project.title,
        description: project.description,
        thumbnailUrl: [thumbAbs],
        uploadDate: project.created_at,
        contentUrl: project.video_url,
        embedUrl: ytId ? `https://www.youtube.com/embed/${ytId}` : project.video_url,
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: siteUrl,
        },
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        image: thumbAbs,
        datePublished: project.created_at,
        creator: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: siteUrl,
        },
      };

  return (
    <>
      <JsonLd data={schema} />

      <article className="pt-28 sm:pt-36 pb-20 px-5 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="space-y-4">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
              {PROJECT_CATEGORY_LABELS[project.category]}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
              {project.title}
            </h1>
          </div>

          <div className="rounded-3xl p-2 bg-gradient-to-br from-rose-500/30 via-white/10 to-cyan-500/30">
            <VideoShowcase
              title={project.title}
              thumbnailUrl={project.thumbnail_url}
              videoUrl={project.video_url}
              priority
            />
          </div>

          {project.client_results && (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-6">
              <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
                Key Client Result
              </div>
              <div className="font-display text-xl sm:text-2xl font-bold text-white">
                {project.client_results}
              </div>
            </div>
          )}

          <div className="prose prose-invert max-w-none">
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-cyan-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:brightness-110 transition"
            >
              Start a Similar Project
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppLink(`Hi AHT VISION, I want to discuss a project like "${project.title}".`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-7 py-3.5 text-sm font-bold text-emerald-300 hover:bg-emerald-500 hover:text-black transition"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
