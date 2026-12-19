import type { MetadataRoute } from 'next';
import { SERVICES } from '@/data/services';
import { getSiteUrl } from '@/lib/site';
import { createPublicClient } from '@/lib/supabase/public';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  let projectRoutes: MetadataRoute.Sitemap = [];
  let postRoutes: MetadataRoute.Sitemap = [];

  const supabase = createPublicClient();
  if (supabase) {
    const [projectsRes, postsRes] = await Promise.all([
      supabase.from('projects').select('slug, created_at').eq('published', true),
      supabase
        .from('posts')
        .select('slug, published_at')
        .not('published_at', 'is', null)
        .lte('published_at', now.toISOString()),
    ]);

    if (projectsRes.data) {
      projectRoutes = projectsRes.data.map((p) => ({
        url: `${baseUrl}/portfolio/${p.slug}`,
        lastModified: new Date(p.created_at),
        changeFrequency: 'monthly',
        priority: 0.75,
      }));
    }

    if (postsRes.data) {
      postRoutes = postsRes.data.map((p) => ({
        url: `${baseUrl}/blog/${p.slug}`,
        lastModified: p.published_at ? new Date(p.published_at) : now,
        changeFrequency: 'monthly',
        priority: 0.75,
      }));
    }
  }

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...postRoutes];
}
