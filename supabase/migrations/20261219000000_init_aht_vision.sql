-- AHT VISION Agency Platform Schema & Strict Row Level Security (RLS)
-- Safe, idempotent creation for Free Tier Postgres

create extension if not exists "pgcrypto";

-- 1. Portfolio Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null check (category in ('ai-movies', 'video-editing', 'motion-graphics', 'web-dev', 'seo-ads')),
  description text not null,
  video_url text,
  thumbnail_url text not null,
  client_results text,
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_projects_slug on public.projects (slug);
create index if not exists idx_projects_category_published on public.projects (category, published);
create index if not exists idx_projects_featured on public.projects (featured, published, created_at desc);

-- 2. SEO Blog Posts
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  meta_title text,
  meta_description text,
  content text not null,
  cover_image text,
  category text not null default 'Insights',
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_posts_slug on public.posts (slug);
create index if not exists idx_posts_published_at on public.posts (published_at desc);

-- 3. Incoming Client Leads
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) >= 2),
  email text not null check (position('@' in email) > 1),
  phone text,
  service_needed text not null,
  budget text,
  message text not null check (char_length(trim(message)) >= 5),
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'won', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_leads_created_at on public.leads (created_at desc);
create index if not exists idx_leads_status on public.leads (status);

-- ==========================================
-- STRICT ROW LEVEL SECURITY (RLS)
-- ==========================================
alter table public.projects enable row level security;
alter table public.posts enable row level security;
alter table public.leads enable row level security;

-- Projects policies
drop policy if exists "Public can view published projects" on public.projects;
create policy "Public can view published projects"
  on public.projects for select
  to anon
  using (published = true);

drop policy if exists "Authenticated admin full access to projects" on public.projects;
create policy "Authenticated admin full access to projects"
  on public.projects for all
  to authenticated
  using (true)
  with check (true);

-- Posts policies
drop policy if exists "Public can view published posts" on public.posts;
create policy "Public can view published posts"
  on public.posts for select
  to anon
  using (published_at is not null and published_at <= now());

drop policy if exists "Authenticated admin full access to posts" on public.posts;
create policy "Authenticated admin full access to posts"
  on public.posts for all
  to authenticated
  using (true)
  with check (true);

-- Leads policies (public INSERT only, ZERO public SELECT/UPDATE/DELETE)
drop policy if exists "Public can submit leads" on public.leads;
create policy "Public can submit leads"
  on public.leads for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) >= 2
    and position('@' in email) > 1
    and char_length(trim(message)) >= 5
  );

drop policy if exists "Authenticated admin can read leads" on public.leads;
create policy "Authenticated admin can read leads"
  on public.leads for select
  to authenticated
  using (true);

drop policy if exists "Authenticated admin can update leads" on public.leads;
create policy "Authenticated admin can update leads"
  on public.leads for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete leads" on public.leads;
create policy "Authenticated admin can delete leads"
  on public.leads for delete
  to authenticated
  using (true);

-- Explicit privileges (defense in depth)
revoke all on public.leads from anon;
grant insert on public.leads to anon;
grant select on public.projects to anon;
grant select on public.posts to anon;
grant select, insert, update, delete on public.projects, public.posts, public.leads to authenticated;
