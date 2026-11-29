-- ============================================================================
--  PORTFOLIO ARSYIL — SUPABASE SCHEMA
--  Cara pakai:
--    1. Buka https://supabase.com/dashboard → pilih project kamu
--    2. Menu "SQL Editor" (kiri) → "New query"
--    3. Copy-paste SELURUH isi file ini → klik "Run"
--
--  Setelah ini jalankan juga:
--    supabase/02-seed.sql      (data awal dari portofolio sekarang)
--    supabase/03-auth-setup.md (cara membuat akun admin)
-- ============================================================================

-- ---------- 0. Helper: trigger updated_at ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ============================================================================
--  1. PROJECTS
-- ============================================================================
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  title       text        not null,
  description text        not null default '',
  tags        text[]      not null default '{}',
  image       text        not null default '',
  demo_url    text        not null default '',
  repo_url    text        not null default '',
  sort_order  integer     not null default 0,
  is_published boolean    not null default true,
  created_at  timestamptz not null default timezone('utc', now()),
  updated_at  timestamptz not null default timezone('utc', now())
);

create index if not exists projects_sort_idx on public.projects (sort_order, created_at desc);

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ============================================================================
--  2. CERTIFICATES
-- ============================================================================
create table if not exists public.certificates (
  id          uuid primary key default gen_random_uuid(),
  title       text        not null,
  description text        not null default '',
  image       text        not null default '',
  sort_order  integer     not null default 0,
  is_published boolean    not null default true,
  created_at  timestamptz not null default timezone('utc', now()),
  updated_at  timestamptz not null default timezone('utc', now())
);

create index if not exists certificates_sort_idx on public.certificates (sort_order, created_at desc);

drop trigger if exists certificates_set_updated_at on public.certificates;
create trigger certificates_set_updated_at
  before update on public.certificates
  for each row execute function public.set_updated_at();

-- ============================================================================
--  3. GALLERY  (foto/arsip tambahan di halaman Gallery)
-- ============================================================================
create table if not exists public.gallery (
  id          uuid primary key default gen_random_uuid(),
  title       text        not null default '',
  description text        not null default '',
  image       text        not null default '',
  category    text        not null default 'lainnya',  -- 'proyek' | 'sertifikat' | 'lainnya'
  sort_order  integer     not null default 0,
  is_published boolean    not null default true,
  created_at  timestamptz not null default timezone('utc', now()),
  updated_at  timestamptz not null default timezone('utc', now())
);

create index if not exists gallery_sort_idx on public.gallery (sort_order, created_at desc);

drop trigger if exists gallery_set_updated_at on public.gallery;
create trigger gallery_set_updated_at
  before update on public.gallery
  for each row execute function public.set_updated_at();

-- ============================================================================
--  4. TIMELINE
-- ============================================================================
create table if not exists public.timeline (
  id          uuid primary key default gen_random_uuid(),
  year        text        not null,
  title       text        not null,
  description text        not null default '',
  sort_order  integer     not null default 0,
  is_published boolean    not null default true,
  created_at  timestamptz not null default timezone('utc', now()),
  updated_at  timestamptz not null default timezone('utc', now())
);

create index if not exists timeline_sort_idx on public.timeline (sort_order, created_at desc);

drop trigger if exists timeline_set_updated_at on public.timeline;
create trigger timeline_set_updated_at
  before update on public.timeline
  for each row execute function public.set_updated_at();

-- ============================================================================
--  5. SKILLS
-- ============================================================================
create table if not exists public.skills (
  id          uuid primary key default gen_random_uuid(),
  name        text        not null,
  icon        text        not null default '',   -- URL ikon (mis. devicon)
  percent     integer     not null default 0 check (percent between 0 and 100),
  radar_value integer     not null default 0 check (radar_value between 0 and 100),
  radar_sub   text        not null default '',   -- label kecil di radar, mis. "HTML / CSS"
  sort_order  integer     not null default 0,
  is_published boolean    not null default true,
  created_at  timestamptz not null default timezone('utc', now()),
  updated_at  timestamptz not null default timezone('utc', now())
);

create index if not exists skills_sort_idx on public.skills (sort_order, created_at asc);

drop trigger if exists skills_set_updated_at on public.skills;
create trigger skills_set_updated_at
  before update on public.skills
  for each row execute function public.set_updated_at();

-- ============================================================================
--  6. MUSIC
-- ============================================================================
create table if not exists public.music (
  id          uuid primary key default gen_random_uuid(),
  title       text        not null,
  artist      text        not null default '',
  src         text        not null,              -- URL file .mp3
  sort_order  integer     not null default 0,
  is_published boolean    not null default true,
  created_at  timestamptz not null default timezone('utc', now()),
  updated_at  timestamptz not null default timezone('utc', now())
);

create index if not exists music_sort_idx on public.music (sort_order, created_at asc);

drop trigger if exists music_set_updated_at on public.music;
create trigger music_set_updated_at
  before update on public.music
  for each row execute function public.set_updated_at();

-- ============================================================================
--  7. PROFILE  (satu baris saja: info diri, foto, dialog)
-- ============================================================================
create table if not exists public.profile (
  id          integer primary key default 1 check (id = 1),  -- paksa 1 baris
  name        text        not null default '',
  role        text        not null default '',
  school      text        not null default '',
  bio         text        not null default '',
  photo_url   text        not null default '',
  cutout_url  text        not null default '',
  dialogues   text[]      not null default '{}',  -- teks dialog di halaman About
  updated_at  timestamptz not null default timezone('utc', now())
);

drop trigger if exists profile_set_updated_at on public.profile;
create trigger profile_set_updated_at
  before update on public.profile
  for each row execute function public.set_updated_at();

-- ============================================================================
--  8. ROW LEVEL SECURITY
--     Publik boleh BACA. Hanya user login (admin) boleh TULIS.
-- ============================================================================
alter table public.projects     enable row level security;
alter table public.certificates enable row level security;
alter table public.gallery      enable row level security;
alter table public.timeline     enable row level security;
alter table public.skills       enable row level security;
alter table public.music        enable row level security;
alter table public.profile      enable row level security;

-- ---- SELECT: siapa saja ----
drop policy if exists "public read projects"     on public.projects;
drop policy if exists "public read certificates" on public.certificates;
drop policy if exists "public read gallery"      on public.gallery;
drop policy if exists "public read timeline"     on public.timeline;
drop policy if exists "public read skills"       on public.skills;
drop policy if exists "public read music"        on public.music;
drop policy if exists "public read profile"      on public.profile;

create policy "public read projects"     on public.projects     for select using (true);
create policy "public read certificates" on public.certificates for select using (true);
create policy "public read gallery"      on public.gallery      for select using (true);
create policy "public read timeline"     on public.timeline     for select using (true);
create policy "public read skills"       on public.skills       for select using (true);
create policy "public read music"        on public.music        for select using (true);
create policy "public read profile"      on public.profile      for select using (true);

-- ---- WRITE: hanya user yang login (authenticated) ----
drop policy if exists "admin write projects"     on public.projects;
drop policy if exists "admin write certificates" on public.certificates;
drop policy if exists "admin write gallery"      on public.gallery;
drop policy if exists "admin write timeline"     on public.timeline;
drop policy if exists "admin write skills"       on public.skills;
drop policy if exists "admin write music"        on public.music;
drop policy if exists "admin write profile"      on public.profile;

create policy "admin write projects"     on public.projects     for all to authenticated using (true) with check (true);
create policy "admin write certificates" on public.certificates for all to authenticated using (true) with check (true);
create policy "admin write gallery"      on public.gallery      for all to authenticated using (true) with check (true);
create policy "admin write timeline"     on public.timeline     for all to authenticated using (true) with check (true);
create policy "admin write skills"       on public.skills       for all to authenticated using (true) with check (true);
create policy "admin write music"        on public.music        for all to authenticated using (true) with check (true);
create policy "admin write profile"      on public.profile      for all to authenticated using (true) with check (true);

-- ============================================================================
--  9. STORAGE BUCKET untuk upload gambar
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do update set public = true;

-- Publik boleh melihat file
drop policy if exists "public read portfolio files" on storage.objects;
create policy "public read portfolio files"
  on storage.objects for select
  using (bucket_id = 'portfolio');

-- Hanya admin login yang boleh upload / ganti / hapus
drop policy if exists "admin write portfolio files" on storage.objects;
create policy "admin write portfolio files"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'portfolio')
  with check (bucket_id = 'portfolio');

-- ============================================================================
--  10. THEME  (warna situs — diatur dari panel admin)
-- ============================================================================
create table if not exists public.theme (
  id           integer primary key default 1 check (id = 1),
  accent       text not null default '#d90429',
  accent_light text not null default '#ef233c',
  accent_dark  text not null default '#9c0320',
  background   text not null default '#0b090a',
  foreground   text not null default '#ffffff',
  updated_at   timestamptz not null default timezone('utc', now())
);

insert into public.theme (id) values (1) on conflict (id) do nothing;

alter table public.theme enable row level security;

drop policy if exists "public read theme" on public.theme;
create policy "public read theme" on public.theme for select using (true);

drop policy if exists "admin write theme" on public.theme;
create policy "admin write theme" on public.theme for all to authenticated using (true) with check (true);

drop trigger if exists theme_set_updated_at on public.theme;
create trigger theme_set_updated_at
  before update on public.theme
  for each row execute function public.set_updated_at();
