# Setup Supabase — Panduan Lengkap

Ikuti urutan ini. Total sekitar 10 menit.

---

## 1. Buat project Supabase

1. Buka **https://supabase.com** → **Start your project** (gratis)
2. Login pakai GitHub/Google
3. **New project**
   - Name: `portfolio-arsyil`
   - Database Password: **simpan baik-baik** (ini password DATABASE, bukan password login admin)
   - Region: `Southeast Asia (Singapore)` — paling dekat
4. Tunggu ~2 menit sampai project siap

---

## 2. Jalankan SQL schema

1. Di dashboard project → menu kiri **SQL Editor**
2. **New query**
3. Buka file `supabase/01-schema.sql` dari folder proyek → **copy semua** → paste → **Run**
4. Ulangi untuk `supabase/02-seed.sql`

Kalau berhasil, di menu **Table Editor** kamu akan melihat tabel:
`projects`, `certificates`, `gallery`, `timeline`, `skills`, `music`, `profile` — semuanya sudah terisi data.

---

## 3. Buat akun admin (login admin)

1. Menu kiri → **Authentication** → **Users**
2. Klik **Add user** → **Create new user**
3. Isi:
   - **Email**: mis. `arsyil@portfolio.dev` (email bebas, tidak perlu benar-benar ada)
   - **Password**: password admin kamu (minimal 6 karakter)
   - **Auto Confirm User**: ✅ **WAJIB dicentang**
     (kalau tidak, login akan gagal karena email belum terverifikasi)
4. Klik **Create user**

> Akun inilah yang dipakai login. Password-nya di-hash oleh Supabase dan
> **tidak pernah** dikirim ke browser.

### ⚠️ Penting — jangan pakai menu "Sign Up"

Project kamu punya setelan `mailer_autoconfirm: false`, artinya akun baru dari
halaman Sign Up **harus dikonfirmasi lewat email** (dan itu sering tidak masuk).

Pakai **Add user** seperti di atas, dan **pastikan centang "Auto Confirm User"**.
Itulah cara termudah dan paling andal.

---

## 4. Ambil kredensial API

1. Menu kiri → **Project Settings** (ikon gerigi) → **API**
2. Copy dua nilai ini:

| Nama di dashboard | Dipakai jadi |
|---|---|
| **Project URL** | `VITE_SUPABASE_URL` |
| **anon / public** key | `VITE_SUPABASE_ANON_KEY` |

⚠️ **JANGAN pakai `service_role` key.** Key itu bisa bypass semua keamanan.
Yang dipakai hanya **anon public**.

---

## 5. Isi file `.env.local`

Buat file `.env.local` di root proyek (sebelah `package.json`):

```env
VITE_SUPABASE_URL=https://abcdefghijk.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9....
```

Restart dev server (`npm run dev`) setelah mengubah `.env.local`.

> File `.env.local` sudah masuk `.gitignore` jadi tidak akan ter-commit.

---

## 6. Untuk deploy (Vercel / GitHub Pages)

Vite memasukkan nilai environment variable ke aplikasi pada saat proses build.
Karena itu, setelah menambahkan atau mengubah variabel, jalankan deploy ulang.

- **Vercel**: Project → Settings → Environment Variables → tambah `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`. Pilih target **Production** (dan **Preview** jika diperlukan), simpan, lalu **Redeploy**.
- **GitHub Pages**: Repo → Settings → Secrets and variables → Actions → tambah kedua variabel → sesuaikan `.github/workflows/deploy.yml`

`.env.local` hanya untuk menjalankan aplikasi di komputer lokal; file tersebut tidak otomatis tersedia di Vercel.

---

## 7. Login ke admin panel

1. Buka situs → klik tombol **ADMIN** di halaman awal
2. Masuk dengan email + password dari langkah 3
3. Selesai — semua section bisa diedit

---

## Tanpa Supabase pun situs tetap jalan

Kalau `.env.local` belum diisi, situs otomatis memakai data lokal
(`src/data/portfolioData.js`) dan tombol ADMIN akan menampilkan pesan bahwa
database belum dikonfigurasi. Jadi tidak akan error.

---

## Keamanan — kenapa cara ini aman

| Ancaman | Penanganan |
|---|---|
| Password dicuri lewat DevTools | Password tidak pernah dikirim ke browser; Supabase Auth memverifikasi di server |
| Orang asing mengubah data | RLS: publik hanya boleh `SELECT`, `INSERT/UPDATE/DELETE` hanya untuk user login |
| Upload file sembarangan | Storage policy: hanya admin login yang bisa upload ke bucket `portfolio` |
| anon key tersebar | Aman — anon key justru memang untuk publik; yang membatasi adalah RLS, bukan key-nya |
