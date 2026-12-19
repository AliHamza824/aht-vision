import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { createClient } from '@/lib/supabase/server';
import type { Lead, Post, Project } from '@/types/database';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard | AHT VISION',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const [projectsRes, postsRes, leadsRes] = await Promise.all([
    supabase.from('projects').select('*').order('created_at', { ascending: false }),
    supabase.from('posts').select('*').order('created_at', { ascending: false }),
    supabase.from('leads').select('*').order('created_at', { ascending: false }),
  ]);

  return (
    <AdminDashboard
      userEmail={user.email || 'admin'}
      initialProjects={(projectsRes.data as Project[]) || []}
      initialPosts={(postsRes.data as Post[]) || []}
      initialLeads={(leadsRes.data as Lead[]) || []}
    />
  );
}
