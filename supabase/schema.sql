-- ============================================================================
-- Action For Youth Rights (AFY) — Schéma PostgreSQL & Storage Supabase
-- Exécuter ce script dans Supabase → SQL Editor → Run
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Utilisateurs éditoriaux (Super Admin & Chargés de publications)
create table if not exists public.afy_users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  role text not null default 'publisher' check (role in ('super_admin', 'publisher')),
  password_hash text,
  password_setup_done boolean not null default false,
  invite_token_hash text,
  invite_expires_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_afy_users_email on public.afy_users (lower(email));
create index if not exists idx_afy_users_invite on public.afy_users (invite_token_hash);

-- 2. Publications & Actualités
create table if not exists public.afy_publications (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  status text not null default 'published' check (status in ('published', 'draft')),
  published_at date default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  author text not null,
  author_id text,
  cover_image_path text,
  cover_image_alt text,
  excerpt text not null,
  paragraphs jsonb not null default '[]'::jsonb
);

create index if not exists idx_afy_publications_status_created
  on public.afy_publications (status, created_at desc);

-- 3. Soumissions de formulaires (Contact, Partenaires, Bénévoles)
create table if not exists public.afy_submissions (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  kind text not null check (kind in ('contact', 'partners', 'volunteers')),
  payload jsonb not null,
  received_at timestamptz not null default now()
);

create index if not exists idx_afy_submissions_kind
  on public.afy_submissions (kind, received_at desc);

-- Sécurité : activer RLS sans politique publique (accès uniquement côté serveur via service_role)
alter table public.afy_users enable row level security;
alter table public.afy_publications enable row level security;
alter table public.afy_submissions enable row level security;

-- 4. Bucket Supabase Storage pour les photos des actualités
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'afy-media',
  'afy-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

-- Lecture publique des images d'actualités dans le bucket afy-media
drop policy if exists "Lecture publique afy-media" on storage.objects;
create policy "Lecture publique afy-media"
  on storage.objects
  for select
  to public
  using (bucket_id = 'afy-media');
