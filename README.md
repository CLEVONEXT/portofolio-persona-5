# clevonext — Portfolio (Persona 5 Style)

Portofolio **M. Arsyil Afif Madani (clevonext)** — React + Vite dengan tema Persona 5,
dilengkapi **panel admin** dan **database Supabase**.

- Instagram: [@arzyuanx](https://www.instagram.com/arzyuanx)
- GitHub: [CLEVONEXT](https://github.com/CLEVONEXT)
- LinkedIn: [moharsyilafifmadani](https://www.linkedin.com/in/moharsyilafifmadani)
- Email: mozartvincode01@gmail.com

## Menjalankan

```bash
npm install
npm run dev
```

## Struktur penting

```
src/
  views/            halaman publik + AdminLoginView + AdminDashboardView
  admin/            komponen & definisi field panel admin (+ ThemePanel)
  context/          SoundContext, AuthContext (Supabase Auth), PortfolioContext (data)
  lib/supabase.js   client Supabase, helper upload & resolve URL
  lib/theme.js      preset warna + applyTheme()
  data/             data lokal (fallback kalau DB belum siap)
supabase/
  01-schema.sql     tabel + RLS + storage bucket
  02-seed.sql       data awal
  03-auth-setup.md  panduan membuat akun admin
  04-theme.sql      tabel theme (kalau database sudah terlanjur dibuat)
```

## Setup database

Ikuti `supabase/03-auth-setup.md`. Ringkasnya:

1. Jalankan `01-schema.sql` lalu `02-seed.sql` di SQL Editor Supabase
2. Buat user admin di **Authentication → Users → Add user** (centang *Auto Confirm User*)
3. Isi `.env.local`:

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxxx
```

4. Restart dev server

### Menghapus proyek dan sertifikat lama

Data lokal proyek dan sertifikat sudah dikosongkan. Untuk menghapus juga semua
baris yang sudah tersimpan di Supabase, jalankan `supabase/06-clear-projects-certificates.sql`
satu kali melalui SQL Editor Supabase. Tindakan ini menghapus seluruh proyek
dan sertifikat di database secara permanen.

## Admin

Klik **★ ADMIN** di halaman awal → login dengan email & password Supabase.

Bisa mengelola: Profile, **Tema Warna**, Projects, Certificates, Gallery, Timeline,
Skills, Music — termasuk tambah, edit, hapus, urutkan, upload gambar, dan
sembunyikan item.

### Tema Warna

Menu **TEMA WARNA** di panel admin menyediakan preset siap pakai
(Merah, Biru & Putih, Biru Terang, Hitam & Merah, Hijau, Ungu) plus pengaturan
warna kustom. Pratinjau langsung muncul di panel; klik **SIMPAN TEMA** untuk
menerapkannya ke seluruh situs.

Warna disimpan di tabel `theme` dan dipasang sebagai CSS variable di `<html>`,
jadi tidak perlu mengubah file CSS.

## Tanpa database

Kalau `.env.local` kosong, situs otomatis memakai `src/data/portfolioData.js`
dan tombol admin menampilkan pesan bahwa database belum dikonfigurasi.

## Deploy

Tambahkan `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` sebagai environment
variable di hosting (Vercel / GitHub Actions), lalu redeploy.

### Vercel

1. Import repo `CLEVONEXT/portofolio-persona-5`
2. Framework: **Vite** (otomatis terdeteksi)
3. Sebelum deploy, buka **Settings → Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - Pilih target **Production** (tambahkan **Preview** juga jika ingin menguji preview deployment).
4. Simpan variabel, lalu deploy atau redeploy agar nilainya tersedia saat proses build.

`vercel.json` sudah berisi rewrite SPA agar refresh di `/projects` tidak 404.

> Tanpa environment variable di hosting, situs produksi akan memakai data lokal
> dan panel admin menampilkan pesan "database belum dikonfigurasi".