'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { slugify } from '@/lib/site';
import type { LeadStatus, ProjectCategory } from '@/types/database';

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    throw new Error('Unauthorized. Please sign in.');
  }
  return supabase;
}

function revalidateAllPublic() {
  revalidatePath('/');
  revalidatePath('/portfolio');
  revalidatePath('/blog');
  revalidatePath('/sitemap.xml');
  revalidatePath('/admin');
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

// ================= PROJECTS CRUD =================
export interface ProjectInput {
  id?: string;
  title: string;
  slug?: string;
  category: ProjectCategory;
  description: string;
  video_url?: string | null;
  thumbnail_url: string;
  client_results?: string | null;
  featured: boolean;
  published: boolean;
}

export async function saveProjectAction(input: ProjectInput) {
  const supabase = await requireAuth();
  const cleanSlug = slugify(input.slug || input.title);
  if (!input.title.trim() || !cleanSlug || !input.thumbnail_url.trim()) {
    return { error: 'Title, slug, and thumbnail URL are required.' };
  }

  const payload = {
    title: input.title.trim(),
    slug: cleanSlug,
    category: input.category,
    description: input.description.trim(),
    video_url: input.video_url?.trim() || null,
    thumbnail_url: input.thumbnail_url.trim(),
    client_results: input.client_results?.trim() || null,
    featured: Boolean(input.featured),
    published: Boolean(input.published),
  };

  const result = input.id
    ? await supabase.from('projects').update(payload).eq('id', input.id).select().single()
    : await supabase.from('projects').insert(payload).select().single();

  if (result.error) {
    return { error: result.error.message };
  }

  revalidateAllPublic();
  revalidatePath(`/portfolio/${cleanSlug}`);
  return { data: result.data };
}

export async function deleteProjectAction(id: string) {
  const supabase = await requireAuth();
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) return { error: error.message };
  revalidateAllPublic();
  return { ok: true };
}

// ================= BLOG POSTS CRUD =================
export interface PostInput {
  id?: string;
  title: string;
  slug?: string;
  meta_title?: string | null;
  meta_description?: string | null;
  content: string;
  cover_image?: string | null;
  category: string;
  publishNow: boolean;
}

export async function savePostAction(input: PostInput) {
  const supabase = await requireAuth();
  const cleanSlug = slugify(input.slug || input.title);
  if (!input.title.trim() || !cleanSlug || !input.content.trim()) {
    return { error: 'Title, slug, and content are required.' };
  }

  const payload = {
    title: input.title.trim(),
    slug: cleanSlug,
    meta_title: input.meta_title?.trim() || null,
    meta_description: input.meta_description?.trim() || null,
    content: input.content.trim(),
    cover_image: input.cover_image?.trim() || null,
    category: input.category.trim() || 'Insights',
    published_at: input.publishNow ? new Date().toISOString() : null,
  };

  const result = input.id
    ? await supabase.from('posts').update(payload).eq('id', input.id).select().single()
    : await supabase.from('posts').insert(payload).select().single();

  if (result.error) {
    return { error: result.error.message };
  }

  revalidateAllPublic();
  revalidatePath(`/blog/${cleanSlug}`);
  return { data: result.data };
}

export async function deletePostAction(id: string) {
  const supabase = await requireAuth();
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) return { error: error.message };
  revalidateAllPublic();
  return { ok: true };
}

// ================= LEADS MANAGEMENT =================
export async function updateLeadStatusAction(id: string, status: LeadStatus) {
  const supabase = await requireAuth();
  const { error } = await supabase.from('leads').update({ status }).eq('id', id);
  if (error) return { error: error.message };
  revalidatePath('/admin');
  return { ok: true };
}

export async function deleteLeadAction(id: string) {
  const supabase = await requireAuth();
  const { error } = await supabase.from('leads').delete().eq('id', id);
  if (error) return { error: error.message };
  revalidatePath('/admin');
  return { ok: true };
}
