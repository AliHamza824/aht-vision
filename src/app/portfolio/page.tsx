import type { Metadata } from 'next';
import { PortfolioGrid } from '@/components/PortfolioGrid';
import { SITE_CONFIG } from '@/lib/site';
import { createPublicClient } from '@/lib/supabase/public';
import type { Project } from '@/types/database';

export const revalidate = 60;

export const metadata: Metadata = {
  title: `Portfolio — AI Movies, Video Editing, Motion Graphics & Web | ${SITE_CONFIG.name}`,
  description:
    'Browse AHT VISION client work across AI movie making, YouTube video editing, 2D/3D motion graphics, Next.js web development, and high-ROAS SEO/ad case studies.',
  alternates: { canonical: '/portfolio' },
};

export default async function PortfolioPage() {
  let projects: Project[] = [];
  const supabase = createPublicClient();
  if (supabase) {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false });
    if (data) projects = data as Project[];
  }

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-400">
            Live Agency Showcase
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            AHT VISION <span className="text-cyan-400">Portfolio</span>
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Real deliverables across AI cinema, retention editing, motion graphics,
            full-stack web apps, and paid growth campaigns.
          </p>
        </div>

        <PortfolioGrid projects={projects} />
      </div>
    </div>
  );
}
