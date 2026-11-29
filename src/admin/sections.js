/**
 * Definisi section admin panel.
 * Satu entri = satu tabel Supabase = satu tab di dasbor admin.
 */

export const PROJECTS_SECTION = {
  key: "projects",
  table: "projects",
  label: "PROJECTS",
  titleKey: "title",
  subtitleKey: "description",
  fields: [
    { key: "title", label: "JUDUL", type: "text" },
    { key: "description", label: "DESKRIPSI", type: "textarea", rows: 4 },
    { key: "tags", label: "TAGS / TEKNOLOGI", type: "tags", hint: "pisahkan dengan koma" },
    { key: "image", label: "GAMBAR", type: "image", folder: "projects" },
    { key: "demo_url", label: "LINK DEMO", type: "text", hint: "opsional" },
    { key: "repo_url", label: "LINK REPO", type: "text", hint: "opsional" },
    { key: "sort_order", label: "URUTAN", type: "number", min: 0, max: 999 },
    {
      key: "is_published",
      label: "TAMPILKAN DI SITUS",
      type: "select",
      options: [
        { value: true, label: "Ya — tampil" },
        { value: false, label: "Tidak — sembunyikan" },
      ],
    },
  ],
  blank: {
    title: "",
    description: "",
    tags: [],
    image: "",
    demo_url: "",
    repo_url: "",
    sort_order: 0,
    is_published: true,
  },
};

export const CERTIFICATES_SECTION = {
  key: "certificates",
  table: "certificates",
  label: "CERTIFICATES",
  titleKey: "title",
  subtitleKey: "description",
  fields: [
    { key: "title", label: "JUDUL", type: "text" },
    { key: "description", label: "DESKRIPSI", type: "textarea", rows: 3 },
    { key: "image", label: "GAMBAR SERTIFIKAT", type: "image", folder: "certificates" },
    { key: "sort_order", label: "URUTAN", type: "number", min: 0, max: 999 },
    {
      key: "is_published",
      label: "TAMPILKAN DI SITUS",
      type: "select",
      options: [
        { value: true, label: "Ya — tampil" },
        { value: false, label: "Tidak — sembunyikan" },
      ],
    },
  ],
  blank: {
    title: "",
    description: "",
    image: "",
    sort_order: 0,
    is_published: true,
  },
};

export const GALLERY_SECTION = {
  key: "gallery",
  table: "gallery",
  label: "GALLERY",
  titleKey: "title",
  subtitleKey: "description",
  fields: [
    { key: "title", label: "JUDUL", type: "text" },
    { key: "description", label: "DESKRIPSI", type: "textarea", rows: 3 },
    { key: "image", label: "GAMBAR", type: "image", folder: "gallery" },
    {
      key: "category",
      label: "KATEGORI",
      type: "select",
      options: [
        { value: "proyek", label: "Proyek" },
        { value: "sertifikat", label: "Sertifikat" },
        { value: "lainnya", label: "Lainnya" },
      ],
    },
    { key: "sort_order", label: "URUTAN", type: "number", min: 0, max: 999 },
    {
      key: "is_published",
      label: "TAMPILKAN DI SITUS",
      type: "select",
      options: [
        { value: true, label: "Ya — tampil" },
        { value: false, label: "Tidak — sembunyikan" },
      ],
    },
  ],
  blank: {
    title: "",
    description: "",
    image: "",
    category: "lainnya",
    sort_order: 0,
    is_published: true,
  },
};

export const TIMELINE_SECTION = {
  key: "timeline",
  table: "timeline",
  label: "TIMELINE",
  titleKey: "title",
  subtitleKey: "year",
  fields: [
    { key: "year", label: "TAHUN / PERIODE", type: "text", hint: "mis. 2026 atau 2025 - SEKARANG" },
    { key: "title", label: "JUDUL", type: "text" },
    { key: "description", label: "DESKRIPSI", type: "textarea", rows: 4 },
    { key: "sort_order", label: "URUTAN", type: "number", min: 0, max: 999 },
    {
      key: "is_published",
      label: "TAMPILKAN DI SITUS",
      type: "select",
      options: [
        { value: true, label: "Ya — tampil" },
        { value: false, label: "Tidak — sembunyikan" },
      ],
    },
  ],
  blank: {
    year: "",
    title: "",
    description: "",
    sort_order: 0,
    is_published: true,
  },
};

export const SKILLS_SECTION = {
  key: "skills",
  table: "skills",
  label: "SKILLS",
  titleKey: "name",
  subtitleKey: "radar_sub",
  fields: [
    { key: "name", label: "NAMA SKILL", type: "text" },
    { key: "icon", label: "URL IKON", type: "text", hint: "mis. devicon SVG, opsional" },
    { key: "percent", label: "PROGRESS BAR (%)", type: "number", min: 0, max: 100, hint: "0 = tidak tampil di bar" },
    { key: "radar_value", label: "NILAI RADAR (%)", type: "number", min: 0, max: 100, hint: "0 = tidak tampil di radar" },
    { key: "radar_sub", label: "LABEL RADAR", type: "text", hint: "mis. HTML / CSS" },
    { key: "sort_order", label: "URUTAN", type: "number", min: 0, max: 999 },
    {
      key: "is_published",
      label: "TAMPILKAN DI SITUS",
      type: "select",
      options: [
        { value: true, label: "Ya — tampil" },
        { value: false, label: "Tidak — sembunyikan" },
      ],
    },
  ],
  blank: {
    name: "",
    icon: "",
    percent: 0,
    radar_value: 0,
    radar_sub: "",
    sort_order: 0,
    is_published: true,
  },
};

export const MUSIC_SECTION = {
  key: "music",
  table: "music",
  label: "MUSIC",
  titleKey: "title",
  subtitleKey: "artist",
  fields: [
    { key: "title", label: "JUDUL LAGU", type: "text" },
    { key: "artist", label: "ARTIS", type: "text" },
    { key: "src", label: "URL FILE MP3", type: "text", hint: "path lokal atau URL" },
    { key: "sort_order", label: "URUTAN", type: "number", min: 0, max: 999 },
    {
      key: "is_published",
      label: "TAMPILKAN DI SITUS",
      type: "select",
      options: [
        { value: true, label: "Ya — tampil" },
        { value: false, label: "Tidak — sembunyikan" },
      ],
    },
  ],
  blank: {
    title: "",
    artist: "",
    src: "",
    sort_order: 0,
    is_published: true,
  },
};

export const SECTIONS = [
  PROJECTS_SECTION,
  CERTIFICATES_SECTION,
  GALLERY_SECTION,
  TIMELINE_SECTION,
  SKILLS_SECTION,
  MUSIC_SECTION,
];

/** Field untuk tabel profile (satu baris, tanpa list). */
export const PROFILE_FIELDS = [
  { key: "name", label: "NAMA LENGKAP", type: "text" },
  { key: "role", label: "ROLE / JURUSAN", type: "text", hint: "mis. Software Engineering" },
  { key: "school", label: "SEKOLAH", type: "text" },
  { key: "bio", label: "BIO SINGKAT", type: "textarea", rows: 3 },
  { key: "photo_url", label: "FOTO PROFIL", type: "image", folder: "profile" },
  { key: "cutout_url", label: "FOTO CUTOUT (transparan)", type: "image", folder: "profile" },
  { key: "dialogues", label: "DIALOG HALAMAN ABOUT", type: "lines", hint: "satu baris = satu dialog" },
];
