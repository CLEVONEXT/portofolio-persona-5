-- ============================================================================
--  PORTFOLIO ARSYIL — SEED DATA
--  Jalankan SETELAH supabase/01-schema.sql berhasil.
--  SQL Editor → New query → paste → Run
--
--  Catatan: image/src memakai path relatif ke folder public/.
--  Kalau nanti kamu upload lewat admin panel, nilainya akan menjadi URL
--  Supabase Storage (https://...supabase.co/storage/v1/object/public/...).
-- ============================================================================

-- ---------- PROFILE (1 baris) ----------
insert into public.profile (id, name, role, school, bio, photo_url, cutout_url, dialogues)
values (
  1,
  'M. Arsyil Afif Madani',
  'Software Engineering',
  'SMK Krian 1 Sidoarjo',
  'Pelajar SMK Krian 1 Sidoarjo yang sedang membangun kemampuan di dunia web development, satu proyek kecil setiap minggu, menggunakan HTML, CSS, dan JavaScript.',
  '/assetporto/arsyil.jpeg',
  '/assetporto/arsyil-cutout.png',
  array[
    'Selamat datang! Saya M. Arsyil Afif Madani, pelajar SMK Krian 1 Sidoarjo. Ini adalah ruang arsip proyek dan keahlianku.',
    'Fokus utamaku ada pada integrasi sistem cerdas melalui Mobile Robotics serta pengembangan Software dan Website.',
    'Saat ini saya juga mendalami arsitektur Cloud Computing untuk membangun sistem yang modern dan skalabel.',
    'Misi saya adalah menciptakan rekayasa teknologi yang solutif dan berdampak. Silakan jelajahi portofolio saya!'
  ]
)
on conflict (id) do nothing;

-- ---------- PROJECTS ----------
insert into public.projects (title, description, tags, image, demo_url, repo_url, sort_order)
select * from (values
  ('Game Bomskuy',
   'Game interaktif berbasis web menggunakan HTML, CSS, dan JavaScript. Pemain harus menghindari bom yang terus bermunculan di layar permainan.',
   array['HTML','CSS','JavaScript'],
   '/assetporto/bomskuy.png', '#', 'https://github.com/CLEVONEXT', 1),
  ('Aplikasi Bill Splitter',
   'Aplikasi kalkulasi untuk membagi tagihan pembayaran secara akurat, cepat, dan adil antara beberapa orang.',
   array['HTML','CSS','JavaScript'],
   '/assetporto/split.png', '#', 'https://github.com/CLEVONEXT', 2),
  ('Game TetrIs',
   'Game susun balok klasik Tetris berbasis web dengan logika collision detection, skoring real-time, dan manipulasi grid.',
   array['HTML','CSS','JavaScript'],
   '/assetporto/Tetris.png', '#', 'https://github.com/CLEVONEXT', 3)
) as v(title, description, tags, image, demo_url, repo_url, sort_order)
where not exists (select 1 from public.projects);

-- ---------- CERTIFICATES ----------
insert into public.certificates (title, description, image, sort_order)
select * from (values
  ('Sertifikat Fiksi', 'Juara 3 Tingkat Kabupaten Cabang Ajang Rencana Usaha Teknologi Digital', '/sertifikat/Sertifikat Fiksi.jpg', 1),
  ('Sertifikat Gamelab', 'Game Edukasi Construct', '/sertifikat/Sertifikat Gamelab.jpg', 2),
  ('Sertifikat Mmo', 'HTML Fundamentals', '/sertifikat/Sertifikat Mmo.jpg', 3),
  ('Sertifikat Sololearn', 'Introduction to HTML', '/sertifikat/Sertifikat Sololearn 1.jpg', 4),
  ('Sertifikat Sololearn', 'Introduction to CSS', '/sertifikat/Sertifikat Sololearn 2.jpg', 5),
  ('Sertifikat Sololearn', 'Introduction to JavaScript', '/sertifikat/Sertifikat Sololearn 3.jpg', 6),
  ('Sertifikat Dicoding', 'Belajar Dasar Pemrograman Web', '/sertifikat/sertifikat dicoding 1.jpg', 7),
  ('Sertifikat Dicoding', 'Belajar Dasar AI', '/sertifikat/sertifikat dicoding 2.jpg', 8),
  ('Sertifikat Dicoding', 'Financial Literacy', '/sertifikat/sertifikat dicoding 3.jpg', 9),
  ('Sertifikat Dicoding', 'Belajar Dasar Pengembangan Diri', '/sertifikat/sertifikat dicoding 4.jpg', 10),
  ('Sertifikat Dicoding', 'Belajar Dasar Pemrograman JavaScript', '/sertifikat/sertifikat dicoding 5.jpg', 11),
  ('Sertifikat Dicoding', 'Belajar Membuat Frontend Web untuk Pemula', '/sertifikat/sertifikat dicoding 6.jpg', 12)
) as v(title, description, image, sort_order)
where not exists (select 1 from public.certificates);

-- ---------- TIMELINE ----------
insert into public.timeline (year, title, description, sort_order)
select * from (values
  ('2025 - SEKARANG', 'Memasuki SMK Krian 1 Sidoarjo',
   'Masuk jurusan Rekayasa Perangkat Lunak / Teknologi Informasi dan mulai fokus mendalami web architecture.', 1),
  ('2025', 'Sertifikasi players google cloud arcade 2025',
   'Menyelesaikan rangkaian modul pelatihan intensif mengenai cloud computing, termasuk learning path, hands-on labs, dan mendapat merchandise eksklusif milestone 1.', 2),
  ('2026', 'festival inovasi dan kewirausahaan siswa indonesia (FIKSI) 2026',
   'mengikuti kompetisi Festival Inovasi dan Kewirausahaan Siswa Indonesia (FIKSI) 2026 pada bidang teknologi digital dan berhasil mendapatkan sertifikasi juara 3 tingkat kabupaten sidoarjo bidang teknologi digital.', 3),
  ('2026', 'sertifikasi fasilitator dicoding x google cloud arcade 2026',
   'menyelesaikan pelatihan fasilitator dicoding x google cloud arcade 2026, dan membimbing peserta lain dalam memahami konsep cloud computing dan implementasinya, dan saya berhasil masuk nominasi 101 fasilitator pada posisi 44 dari 101+ fasilitator lainnya dan berhasil membimbing peserta sebanyak 180 peserta dan berhasil mendapatkan merchandise esklusif milestone 1 fasilitator.', 4),
  ('2026', 'sertifikasi kompetisi sumobot undika 2026',
   'mengikuti kompetisi sumobot di universitas dinamika surabaya (undika) 2026 dan berhasil memasuki babak final dari 20+ tim.', 5)
) as v(year, title, description, sort_order)
where not exists (select 1 from public.timeline);

-- ---------- SKILLS ----------
insert into public.skills (name, icon, percent, radar_value, radar_sub, sort_order)
select * from (values
  ('HTML', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', 85, 85, 'HTML / CSS', 1),
  ('CSS', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', 75, 0, '', 2),
  ('JAVASCRIPT', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', 65, 65, 'JAVASCRIPT', 3),
  ('ARDUINO', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg', 0, 0, '', 4),
  ('ROBOTICS', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', 85, 75, 'IOT & SYSTEMS', 5),
  ('GOOGLE CLOUD', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', 60, 0, '', 6),
  ('GITHUB', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', 0, 0, '', 7),
  ('MYSQL', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', 50, 50, 'PHP / SQL', 8),
  ('PHP', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', 50, 0, '', 9),
  ('UI / CREATIVITY', '', 0, 80, 'DESIGN SENSE', 10)
) as v(name, icon, percent, radar_value, radar_sub, sort_order)
where not exists (select 1 from public.skills);

-- ---------- MUSIC ----------
insert into public.music (title, artist, src, sort_order)
select * from (values
  ('Color Your Night', 'Lotus Juice, Azumi Takahashi', '/assetporto/music/cyn.mp3', 1),
  ('Fly-Day Chinatown', 'Yasuha', '/assetporto/music/flyday.mp3', 2),
  ('アイドル', 'YOASOBI', '/assetporto/music/idol.mp3', 3),
  ('廻廻奇譚', 'Eve', '/assetporto/music/kaikitan.mp3', 4),
  ('Phantom', 'Shoji Meguro', '/assetporto/music/phantom.mp3', 5),
  ('Walk', 'Pantera', '/assetporto/music/Pantera - Walk.mp3', 6),
  ('Sonne', 'Rammstein', '/assetporto/music/Sonne.mp3', 7),
  ('Fantasy', '', '/assetporto/music/Fantasy.mp3', 8)
) as v(title, artist, src, sort_order)
where not exists (select 1 from public.music);
