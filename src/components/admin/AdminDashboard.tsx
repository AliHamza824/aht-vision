'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import {
  ExternalLink,
  FileText,
  Film,
  Inbox,
  LogOut,
  Mail,
  MessageCircle,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  deleteLeadAction,
  deletePostAction,
  deleteProjectAction,
  savePostAction,
  saveProjectAction,
  signOutAction,
  updateLeadStatusAction,
} from '@/app/admin/actions';
import { slugify } from '@/lib/site';
import {
  PROJECT_CATEGORY_LABELS,
  type Lead,
  type LeadStatus,
  type Post,
  type Project,
  type ProjectCategory,
} from '@/types/database';

interface AdminDashboardProps {
  userEmail: string;
  initialProjects: Project[];
  initialPosts: Post[];
  initialLeads: Lead[];
}

type Tab = 'projects' | 'posts' | 'leads';

const LEAD_STATUSES: LeadStatus[] = ['new', 'contacted', 'qualified', 'won', 'archived'];

const LEAD_BADGES: Record<LeadStatus, string> = {
  new: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  contacted: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  qualified: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
  won: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  archived: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/40',
};

export function AdminDashboard({
  userEmail,
  initialProjects,
  initialPosts,
  initialLeads,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<Tab>('leads');
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  // Project form state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [pTitle, setPTitle] = useState('');
  const [pSlug, setPSlug] = useState('');
  const [pCategory, setPCategory] = useState<ProjectCategory>('ai-movies');
  const [pDesc, setPDesc] = useState('');
  const [pVideo, setPVideo] = useState('');
  const [pThumb, setPThumb] = useState('/images/portfolio/vid-new1.webp');
  const [pResults, setPResults] = useState('');
  const [pFeatured, setPFeatured] = useState(false);
  const [pPublished, setPPublished] = useState(true);

  // Post form state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [bTitle, setBTitle] = useState('');
  const [bSlug, setBSlug] = useState('');
  const [bMetaTitle, setBMetaTitle] = useState('');
  const [bMetaDesc, setBMetaDesc] = useState('');
  const [bCategory, setBCategory] = useState('AI Cinema');
  const [bCover, setBCover] = useState('/images/portfolio/vid-new1.webp');
  const [bContent, setBContent] = useState('');
  const [bPublish, setBPublish] = useState(true);

  function notify(type: 'ok' | 'err', msg: string) {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 4500);
  }

  function resetProjectForm() {
    setEditingProjectId(null);
    setPTitle('');
    setPSlug('');
    setPCategory('ai-movies');
    setPDesc('');
    setPVideo('');
    setPThumb('/images/portfolio/vid-new1.webp');
    setPResults('');
    setPFeatured(false);
    setPPublished(true);
  }

  function loadProjectForEdit(p: Project) {
    setEditingProjectId(p.id);
    setPTitle(p.title);
    setPSlug(p.slug);
    setPCategory(p.category);
    setPDesc(p.description);
    setPVideo(p.video_url || '');
    setPThumb(p.thumbnail_url);
    setPResults(p.client_results || '');
    setPFeatured(p.featured);
    setPPublished(p.published);
    setTab('projects');
  }

  function resetPostForm() {
    setEditingPostId(null);
    setBTitle('');
    setBSlug('');
    setBMetaTitle('');
    setBMetaDesc('');
    setBCategory('AI Cinema');
    setBCover('/images/portfolio/vid-new1.webp');
    setBContent('');
    setBPublish(true);
  }

  function loadPostForEdit(post: Post) {
    setEditingPostId(post.id);
    setBTitle(post.title);
    setBSlug(post.slug);
    setBMetaTitle(post.meta_title || '');
    setBMetaDesc(post.meta_description || '');
    setBCategory(post.category);
    setBCover(post.cover_image || '');
    setBContent(post.content);
    setBPublish(Boolean(post.published_at));
    setTab('posts');
  }

  function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveProjectAction({
        id: editingProjectId || undefined,
        title: pTitle,
        slug: pSlug || slugify(pTitle),
        category: pCategory,
        description: pDesc,
        video_url: pVideo || null,
        thumbnail_url: pThumb,
        client_results: pResults || null,
        featured: pFeatured,
        published: pPublished,
      });
      if ('error' in res && res.error) {
        notify('err', res.error);
        return;
      }
      if ('data' in res && res.data) {
        const saved = res.data as Project;
        setProjects((prev) =>
          editingProjectId
            ? prev.map((x) => (x.id === saved.id ? saved : x))
            : [saved, ...prev]
        );
        resetProjectForm();
        notify('ok', editingProjectId ? 'Project updated.' : 'Project published.');
      }
    });
  }

  function handleDeleteProject(id: string) {
    if (!confirm('Delete this portfolio project?')) return;
    startTransition(async () => {
      const res = await deleteProjectAction(id);
      if ('error' in res && res.error) {
        notify('err', res.error);
        return;
      }
      setProjects((prev) => prev.filter((x) => x.id !== id));
      notify('ok', 'Project deleted.');
    });
  }

  function handleSavePost(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await savePostAction({
        id: editingPostId || undefined,
        title: bTitle,
        slug: bSlug || slugify(bTitle),
        meta_title: bMetaTitle || null,
        meta_description: bMetaDesc || null,
        category: bCategory,
        cover_image: bCover || null,
        content: bContent,
        publishNow: bPublish,
      });
      if ('error' in res && res.error) {
        notify('err', res.error);
        return;
      }
      if ('data' in res && res.data) {
        const saved = res.data as Post;
        setPosts((prev) =>
          editingPostId
            ? prev.map((x) => (x.id === saved.id ? saved : x))
            : [saved, ...prev]
        );
        resetPostForm();
        notify('ok', editingPostId ? 'Post updated.' : 'Post saved.');
      }
    });
  }

  function handleDeletePost(id: string) {
    if (!confirm('Delete this blog post?')) return;
    startTransition(async () => {
      const res = await deletePostAction(id);
      if ('error' in res && res.error) {
        notify('err', res.error);
        return;
      }
      setPosts((prev) => prev.filter((x) => x.id !== id));
      notify('ok', 'Post deleted.');
    });
  }

  function handleLeadStatus(id: string, status: LeadStatus) {
    startTransition(async () => {
      const res = await updateLeadStatusAction(id, status);
      if ('error' in res && res.error) {
        notify('err', res.error);
        return;
      }
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      notify('ok', `Lead marked as ${status}.`);
    });
  }

  function handleDeleteLead(id: string) {
    if (!confirm('Delete this lead permanently?')) return;
    startTransition(async () => {
      const res = await deleteLeadAction(id);
      if ('error' in res && res.error) {
        notify('err', res.error);
        return;
      }
      setLeads((prev) => prev.filter((l) => l.id !== id));
      notify('ok', 'Lead deleted.');
    });
  }

  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const publishedPostsCount = posts.filter((p) => Boolean(p.published_at)).length;

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-gradient-to-tr from-rose-600 via-violet-600 to-cyan-500 flex items-center justify-center font-black text-xs text-white">
              AT
            </span>
            <div>
              <div className="font-display font-black text-sm sm:text-base text-white leading-tight">
                AHT VISION Admin
              </div>
              <div className="text-[11px] text-zinc-400">{userEmail}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:text-white hover:bg-white/10 transition"
            >
              View Site
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/15 px-3.5 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500 hover:text-white transition"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-6 py-8 space-y-8">
        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm font-medium ${
              feedback.type === 'ok'
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
            }`}
          >
            {feedback.msg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6">
            <div className="text-xs font-bold uppercase tracking-widest text-rose-400">
              New Client Leads
            </div>
            <div className="font-display text-4xl font-black text-white mt-2">
              {newLeadsCount}
            </div>
            <div className="text-xs text-zinc-400 mt-1">{leads.length} total inquiries</div>
          </div>
          <div className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6">
            <div className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Portfolio Projects
            </div>
            <div className="font-display text-4xl font-black text-white mt-2">
              {projects.length}
            </div>
            <div className="text-xs text-zinc-400 mt-1">
              {projects.filter((p) => p.published).length} live on site
            </div>
          </div>
          <div className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6">
            <div className="text-xs font-bold uppercase tracking-widest text-violet-400">
              SEO Blog Posts
            </div>
            <div className="font-display text-4xl font-black text-white mt-2">
              {publishedPostsCount}
            </div>
            <div className="text-xs text-zinc-400 mt-1">{posts.length} total articles</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {[
            { id: 'leads' as Tab, label: `Leads (${leads.length})`, icon: Inbox },
            { id: 'projects' as Tab, label: `Portfolio (${projects.length})`, icon: Film },
            { id: 'posts' as Tab, label: `Blog Posts (${posts.length})`, icon: FileText },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                tab === item.id
                  ? 'bg-gradient-to-r from-rose-600 to-cyan-600 text-white'
                  : 'bg-[#0c0c12] border border-white/10 text-zinc-300 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>

        {/* ================= LEADS TAB ================= */}
        {tab === 'leads' && (
          <section className="space-y-4">
            {leads.length === 0 ? (
              <div className="rounded-2xl bg-[#0c0c12] border border-white/10 p-10 text-center text-zinc-400 text-sm">
                No incoming leads yet. Share your /contact page to start capturing quotes.
              </div>
            ) : (
              <div className="space-y-4">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-2xl bg-[#0c0c12] border border-white/10 p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="font-display text-lg font-bold text-white">
                            {lead.name}
                          </h2>
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${LEAD_BADGES[lead.status]}`}>
                            {lead.status}
                          </span>
                        </div>
                        <div className="text-xs text-zinc-400 mt-1">
                          {lead.service_needed} • {lead.budget || 'Budget TBD'} •{' '}
                          {new Date(lead.created_at).toLocaleString()}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          disabled={isPending}
                          onChange={(e) => handleLeadStatus(lead.id, e.target.value as LeadStatus)}
                          className="rounded-lg bg-[#050507] border border-white/15 px-3 py-1.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s} className="bg-[#0c0c12]">
                              {s}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead.id)}
                          aria-label={`Delete lead ${lead.name}`}
                          className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-300 hover:bg-rose-500 hover:text-white transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-300 bg-[#050507] border border-white/5 rounded-xl p-4 whitespace-pre-wrap">
                      {lead.message}
                    </p>

                    <div className="flex flex-wrap gap-3 text-xs">
                      <a
                        href={`mailto:${lead.email}`}
                        className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-white transition"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        {lead.email}
                      </a>
                      {lead.phone && (
                        <a
                          href={`https://wa.me/${lead.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-white transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {lead.phone}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= PROJECTS TAB ================= */}
        {tab === 'projects' && (
          <section className="grid lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveProject}
              className="lg:col-span-5 rounded-2xl bg-[#0c0c12] border border-white/10 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                  <Plus className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  {editingProjectId ? 'Edit Project' : 'Add Portfolio Project'}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={resetProjectForm}
                    className="text-xs text-zinc-400 hover:text-white"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <input
                required
                placeholder="Project Title"
                value={pTitle}
                onChange={(e) => {
                  setPTitle(e.target.value);
                  if (!editingProjectId) setPSlug(slugify(e.target.value));
                }}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                required
                placeholder="url-slug"
                value={pSlug}
                onChange={(e) => setPSlug(slugify(e.target.value))}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-zinc-300 font-mono focus:border-cyan-400 focus:outline-none"
              />
              <select
                value={pCategory}
                onChange={(e) => setPCategory(e.target.value as ProjectCategory)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                {(Object.keys(PROJECT_CATEGORY_LABELS) as ProjectCategory[]).map((cat) => (
                  <option key={cat} value={cat} className="bg-[#0c0c12]">
                    {PROJECT_CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
              <input
                placeholder="YouTube / Vimeo / MP4 URL (optional)"
                value={pVideo}
                onChange={(e) => setPVideo(e.target.value)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                required
                placeholder="Thumbnail URL (e.g. /images/portfolio/vid-new1.webp)"
                value={pThumb}
                onChange={(e) => setPThumb(e.target.value)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                placeholder="Client Results (e.g. +42% Retention • 1.2M Views)"
                value={pResults}
                onChange={(e) => setPResults(e.target.value)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <textarea
                required
                rows={3}
                placeholder="Project Description"
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <div className="flex items-center gap-6 text-xs text-zinc-300">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={pFeatured} onChange={(e) => setPFeatured(e.target.checked)} />
                  Featured on Home
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={pPublished} onChange={(e) => setPPublished(e.target.checked)} />
                  Published
                </label>
              </div>
              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-gradient-to-r from-rose-600 to-cyan-600 py-3 text-xs font-bold uppercase tracking-wider text-white hover:brightness-110 transition disabled:opacity-60"
              >
                {editingProjectId ? 'Update Project' : 'Save Project'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#0c0c12] border border-white/10 p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-cyan-400">
                        {PROJECT_CATEGORY_LABELS[p.category]}
                      </span>
                      {!p.published && <span className="text-[11px] text-amber-400">(Draft)</span>}
                      {p.featured && <span className="text-[11px] text-rose-400">★ Featured</span>}
                    </div>
                    <div className="font-bold text-sm text-white truncate">{p.title}</div>
                    <div className="text-xs text-zinc-500 truncate">/portfolio/{p.slug}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => loadProjectForEdit(p)}
                      aria-label={`Edit ${p.title}`}
                      className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-cyan-300 transition"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p.id)}
                      aria-label={`Delete ${p.title}`}
                      className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-300 hover:bg-rose-500 hover:text-white transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= BLOG POSTS TAB ================= */}
        {tab === 'posts' && (
          <section className="grid lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSavePost}
              className="lg:col-span-5 rounded-2xl bg-[#0c0c12] border border-white/10 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                  <Plus className="w-4 h-4 text-violet-400" aria-hidden="true" />
                  {editingPostId ? 'Edit Blog Post' : 'Publish SEO Article'}
                </h2>
                {editingPostId && (
                  <button
                    type="button"
                    onClick={resetPostForm}
                    className="text-xs text-zinc-400 hover:text-white"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <input
                required
                placeholder="Article Title"
                value={bTitle}
                onChange={(e) => {
                  setBTitle(e.target.value);
                  if (!editingPostId) setBSlug(slugify(e.target.value));
                }}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                required
                placeholder="article-slug"
                value={bSlug}
                onChange={(e) => setBSlug(slugify(e.target.value))}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-zinc-300 font-mono focus:border-cyan-400 focus:outline-none"
              />
              <input
                placeholder="SEO Meta Title (optional)"
                value={bMetaTitle}
                onChange={(e) => setBMetaTitle(e.target.value)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                placeholder="SEO Meta Description (150-160 chars)"
                value={bMetaDesc}
                onChange={(e) => setBMetaDesc(e.target.value)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Category"
                  value={bCategory}
                  onChange={(e) => setBCategory(e.target.value)}
                  className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
                <input
                  placeholder="Cover Image URL"
                  value={bCover}
                  onChange={(e) => setBCover(e.target.value)}
                  className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <textarea
                required
                rows={7}
                placeholder="Write article in Markdown (## Headings, - Lists, **Bold**, [Links](/contact))..."
                value={bContent}
                onChange={(e) => setBContent(e.target.value)}
                className="w-full rounded-xl bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
              />
              <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input type="checkbox" checked={bPublish} onChange={(e) => setBPublish(e.target.checked)} />
                Publish immediately (visible in blog &amp; sitemap.xml)
              </label>
              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 py-3 text-xs font-bold uppercase tracking-wider text-white hover:brightness-110 transition disabled:opacity-60"
              >
                {editingPostId ? 'Update Article' : 'Save Article'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl bg-[#0c0c12] border border-white/10 p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-violet-400">{post.category}</span>
                      {post.published_at ? (
                        <span className="text-emerald-400">Published</span>
                      ) : (
                        <span className="text-amber-400">Draft</span>
                      )}
                    </div>
                    <div className="font-bold text-sm text-white truncate">{post.title}</div>
                    <div className="text-xs text-zinc-500 truncate">/blog/{post.slug}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => loadPostForEdit(post)}
                      aria-label={`Edit ${post.title}`}
                      className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-cyan-300 transition"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePost(post.id)}
                      aria-label={`Delete ${post.title}`}
                      className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-300 hover:bg-rose-500 hover:text-white transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
