import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { SITE_CONFIG, getSiteUrl } from '@/lib/site';
import { createPublicClient } from '@/lib/supabase/public';
import type { Post } from '@/types/database';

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
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .not('published_at', 'is', null)
    .lte('published_at', new Date().toISOString())
    .single();

  if (!data) return {};
  const post = data as Post;
  const title = post.meta_title || `${post.title} | ${SITE_CONFIG.name}`;
  const description = post.meta_description || post.content.slice(0, 155);
  const coverAbs = post.cover_image
    ? post.cover_image.startsWith('http')
      ? post.cover_image
      : `${getSiteUrl()}${post.cover_image}`
    : `${getSiteUrl()}${SITE_CONFIG.ogImage}`;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${getSiteUrl()}/blog/${post.slug}`,
      publishedTime: post.published_at || undefined,
      images: [{ url: coverAbs, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [coverAbs],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createPublicClient();
  if (!supabase) notFound();

  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .not('published_at', 'is', null)
    .lte('published_at', new Date().toISOString())
    .single();

  if (!data) notFound();
  const post = data as Post;
  const wordCount = post.content.split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(2, Math.ceil(wordCount / 200));
  const siteUrl = getSiteUrl();
  const coverAbs = post.cover_image
    ? post.cover_image.startsWith('http')
      ? post.cover_image
      : `${siteUrl}${post.cover_image}`
    : `${siteUrl}${SITE_CONFIG.ogImage}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.meta_description || post.content.slice(0, 155),
    image: [coverAbs],
    datePublished: post.published_at || post.created_at,
    dateModified: post.published_at || post.created_at,
    articleSection: post.category,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/favicon.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.slug}`,
    },
  };

  return (
    <>
      <JsonLd data={schema} />

      <article className="pt-28 sm:pt-36 pb-20 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Insights
          </Link>

          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 font-bold">
                {post.category}
              </span>
              {post.published_at && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {new Date(post.published_at).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {readTime} min read
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
              {post.title}
            </h1>

            {post.meta_description && (
              <p className="text-lg text-zinc-300 leading-relaxed">
                {post.meta_description}
              </p>
            )}
          </header>

          {post.cover_image && (
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 bg-zinc-900">
              <Image
                src={post.cover_image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          )}

          <div className="pt-2">
            <MarkdownRenderer content={post.content} />
          </div>

          <div className="mt-12 rounded-3xl bg-gradient-to-r from-rose-900/25 via-[#0c0c12] to-cyan-900/25 border border-white/15 p-8 text-center space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Need AHT VISION to Execute This for Your Brand?
            </h2>
            <p className="text-sm text-zinc-300 max-w-lg mx-auto">
              Book a free discovery quote with our AI cinema, web, and growth specialists.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white text-black px-7 py-3.5 text-xs font-black uppercase tracking-wider hover:bg-cyan-400 transition"
            >
              Get a Free Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
