-- Hapus semua proyek dan sertifikat lama dari database.
-- Jalankan satu kali melalui Supabase SQL Editor setelah schema tersedia.
begin;

delete from public.projects;
delete from public.certificates;

commit;
