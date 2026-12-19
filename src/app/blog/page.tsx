import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site';
import { createPublicClient } from '@/lib/supabase/public';
import type { Post } from '@/types/database';

export const revalidate = 60;

export const metadata: Metadata = {
  title: `Blog & Growth Insights — AI Cinema, SEO & Paid Ads | ${SITE_CONFIG.name}`,
  description:
    'Actionable playbooks on AI movie making, YouTube audience retention, Next.js technical SEO, Core Web Vitals, Google Ads, and high-ROAS Meta Ads.',
  alternates: { canonical: '/blog' },
};

export default async function BlogPage() {
  let posts: Post[] = [];
  const supabase = createPublicClient();
  if (supabase) {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .not('published_at', 'is', null)
      .lte('published_at', new Date().toISOString())
      .order('published_at', { ascending: false });
    if (data) posts = data as Post[];
  }

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400">
            Organic Growth Hub
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            AHT VISION <span className="text-cyan-400">Insights</span>
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Deep dives into AI filmmaking, viral video retention, full-stack web
            engineering, technical SEO, and paid media scaling.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl bg-[#0c0c12] border border-white/10 p-12 text-center text-zinc-400">
            New articles coming soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl bg-[#0c0c12] border border-white/10 overflow-hidden hover:border-cyan-500/40 transition-colors flex flex-col"
              >
                {post.cover_image && (
                  <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-zinc-900">
                    <Image
                      src={post.cover_image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                )}

                <div className="p-6 sm:p-7 flex flex-col flex-grow gap-4">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 font-bold">
                      {post.category}
                    </span>
                    {post.published_at && (
                      <span className="inline-flex items-center gap-1.5 text-zinc-400">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {new Date(post.published_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-cyan-300 transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-zinc-400 leading-relaxed flex-grow">
                    {post.meta_description || post.content.slice(0, 150) + '...'}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-white transition-colors pt-2"
                  >
                    Read Article
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
