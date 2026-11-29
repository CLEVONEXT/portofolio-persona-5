-- ============================================================================
--  PORTFOLIO ARSYIL — TABEL THEME (warna situs)
--  Jalankan di Supabase SQL Editor. Aman dijalankan berulang kali.
-- ============================================================================

create table if not exists public.theme (
  id         integer primary key default 1 check (id = 1),  -- 1 baris saja
  accent     text not null default '#d90429',  -- warna utama (merah)
  accent_light text not null default '#ef233c',
  accent_dark  text not null default '#9c0320',
  background text not null default '#0b090a',  -- hitam
  foreground text not null default '#ffffff',  -- putih
  updated_at timestamptz not null default timezone('utc', now())
);

-- Seed nilai default (tema merah-hitam Persona 5)
insert into public.theme (id) values (1) on conflict (id) do nothing;

-- ---------- RLS ----------
alter table public.theme enable row level security;

drop policy if exists "public read theme" on public.theme;
create policy "public read theme"
  on public.theme for select using (true);

drop policy if exists "admin write theme" on public.theme;
create policy "admin write theme"
  on public.theme for all to authenticated using (true) with check (true);

-- ---------- Auto updated_at ----------
drop trigger if exists theme_set_updated_at on public.theme;
create trigger theme_set_updated_at
  before update on public.theme
  for each row execute function public.set_updated_at();
