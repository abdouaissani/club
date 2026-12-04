-- ============================================================================
-- WARDENCLYFFE CLUB — SUPABASE DATABASE SCHEMA & RLS POLICIES
-- Run this SQL inside your Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists "uuid-ossp";

-- 1. Site Content (About, Mission, Vision, Values, Stats)
create table if not exists public.site_content (
  id text primary key default 'main',
  club_name text not null default 'WARDENCLYFFE',
  tagline text not null default 'THE DIGITAL UNIVERSE',
  slogan_primary text not null default 'Explore. Learn. Innovate.',
  slogan_secondary text not null default 'Think Beyond. Build Beyond.',
  about_title text not null default 'Where Curiosity Becomes Engineering',
  about_description text not null,
  mission text not null,
  vision text not null,
  values jsonb not null default '[]'::jsonb,
  stats jsonb not null default '{"members": 0, "projects": 0, "workshops": 0, "domains": 7}'::jsonb,
  contact_email text default 'wardenclyffetowerclub@gmail.com',
  location text default 'WARDENCLYFFE Club Headquarters',
  social_links jsonb default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Club Members
create table if not exists public.members (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  role text not null,
  specialty text not null,
  domain text not null default 'Innovation',
  gender text not null default 'male', -- male | female
  is_core_member boolean not null default false,
  bio text default '',
  skills jsonb not null default '[]'::jsonb,
  avatar_url text default '',
  github_url text default '',
  linkedin_url text default '',
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Innovation Lab Projects
create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  domain text not null default 'Electronics',
  status text not null default 'Active',
  summary text not null,
  details text not null default '',
  tech_stack jsonb not null default '[]'::jsonb,
  lead_member text default '',
  image_url text default '',
  video_url text default '',
  demo_url text default '',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Events & Activities + Media Gallery
create table if not exists public.events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  category text not null default 'Workshop', -- Workshop | Competition | Training | Event
  event_date text not null,
  location text default 'Wardenclyffe Main Lab',
  description text not null default '',
  media_url text default '',
  media_type text not null default 'image', -- image | video
  is_upcoming boolean not null default true,
  highlight_in_event_mode boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Join Requests
create table if not exists public.join_requests (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  email text not null,
  academic_level text default '',
  preferred_domain text not null default 'Electronics',
  skills text default '',
  motivation text not null,
  status text not null default 'pending', -- pending | approved | archived
  created_at timestamptz not null default now()
);

-- 6. Admin Users Allowlist (links to Supabase Auth users)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- Helper function to check admin privilege
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- Enable Row Level Security
alter table public.site_content enable row level security;
alter table public.members enable row level security;
alter table public.projects enable row level security;
alter table public.events enable row level security;
alter table public.join_requests enable row level security;
alter table public.admin_users enable row level security;

-- Public Read Policies
create policy "Public read site_content" on public.site_content for select using (true);
create policy "Public read members" on public.members for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read events" on public.events for select using (true);

-- Public Insert for Join Requests
create policy "Public submit join_requests" on public.join_requests for insert with check (true);

-- Admin Write Policies
create policy "Admin manage site_content" on public.site_content for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage members" on public.members for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage events" on public.events for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage join_requests" on public.join_requests for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin read admin_users" on public.admin_users for select using (auth.uid() = user_id);

-- Storage Bucket for Club Media (Images & Videos)
insert into storage.buckets (id, name, public)
values ('wardenclyffe-media', 'wardenclyffe-media', true)
on conflict (id) do nothing;

create policy "Public view media" on storage.objects
  for select using (bucket_id = 'wardenclyffe-media');

create policy "Admin upload media" on storage.objects
  for insert with check (bucket_id = 'wardenclyffe-media' and public.is_admin());

create policy "Admin delete media" on storage.objects
  for delete using (bucket_id = 'wardenclyffe-media' and public.is_admin());
