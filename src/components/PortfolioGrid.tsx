'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { VideoShowcase } from '@/components/VideoShowcaseCard';
import { getWhatsAppLink } from '@/lib/site';
import {
  PROJECT_CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
} from '@/types/database';

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ai-movies', label: 'AI Movies' },
  { id: 'video-editing', label: 'Video Editing' },
  { id: 'motion-graphics', label: 'Motion Graphics' },
  { id: 'web-dev', label: 'Web Dev' },
  { id: 'seo-ads', label: 'SEO & Ads' },
];

const BADGE_COLORS: Record<ProjectCategory, string> = {
  'ai-movies': 'text-rose-300 bg-rose-500/15 border-rose-500/30',
  'video-editing': 'text-amber-300 bg-amber-500/15 border-amber-500/30',
  'motion-graphics': 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-500/30',
  'web-dev': 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30',
  'seo-ads': 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
};

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<'all' | ProjectCategory>('all');

  const filtered =
    active === 'all'
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <div className="space-y-10">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter portfolio by category"
        className="flex flex-wrap justify-center gap-2.5"
      >
        {FILTERS.map((f) => {
          const isSelected = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(f.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                isSelected
                  ? 'bg-gradient-to-r from-rose-600 to-cyan-600 text-white border-transparent shadow-lg shadow-rose-900/25'
                  : 'bg-[#0c0c12] text-zinc-300 border-white/10 hover:border-cyan-400/50 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0c0c12] p-12 text-center text-zinc-400">
          No projects published in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-2xl bg-[#0c0c12] border border-white/10 overflow-hidden hover:border-cyan-500/40 transition-colors"
            >
              <div className="p-3 pb-0">
                <VideoShowcase
                  title={project.title}
                  thumbnailUrl={project.thumbnail_url}
                  videoUrl={project.video_url}
                />
              </div>

              <div className="p-5 flex flex-col flex-grow gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${BADGE_COLORS[project.category]}`}
                  >
                    {PROJECT_CATEGORY_LABELS[project.category]}
                  </span>
                  {project.featured && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Featured
                    </span>
                  )}
                </div>

                <h2 className="font-display text-lg font-bold text-white leading-snug">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2 flex-grow">
                  {project.description}
                </p>

                {project.client_results && (
                  <div className="text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3 py-2">
                    {project.client_results}
                  </div>
                )}

                <div className="pt-2 flex items-center gap-2.5">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition"
                  >
                    Case Study
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppLink(
                      `Hi AHT VISION, I want a similar project to "${project.title}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-4 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-black transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    Order
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
