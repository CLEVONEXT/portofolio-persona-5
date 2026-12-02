/**
 * ARSYIL Portfolio — Persona 5 Data Store
 */

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const PROFILE_PHOTO = `${BASE}/assetporto/arsyil.jpeg`;
export const PROFILE_CUTOUT = `${BASE}/assetporto/arsyil-cutout.png`;

export const PROJECTS = [];

export const CERTIFICATES = [];

export const SKILLS_LIST = [
  {
    name: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    delay: 50,
  },
  {
    name: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    delay: 100,
  },
  {
    name: "JAVASCRIPT",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    delay: 150,
  },
  {
    name: "ARDUINO",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg",
    delay: 200,
  },
  {
    name: "ROBOTICS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    delay: 250,
  },
  {
    name: "GOOGLE CLOUD",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    delay: 300,
  },
  {
    name: "GITHUB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    delay: 350,
  },
  {
    name: "MYSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    delay: 400,
  },
  {
    name: "PHP",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    delay: 450,
  },
];

export const SKILL_METERS = [
  { name: "HTML5", percent: 85 },
  { name: "CSS3", percent: 75 },
  { name: "JAVASCRIPT", percent: 65 },
  { name: "PHP", percent: 50 },
  { name: "MYSQL", percent: 50 },
  { name: "CLOUD COMPUTING", percent: 60 },
  { name: "ROBOTICS", percent: 85 },
];

export const SKILL_RADAR = [
  { name: "FRONTEND", sub: "HTML / CSS", v: 85 },
  { name: "LOGIC", sub: "JAVASCRIPT", v: 65 },
  { name: "BACKEND", sub: "PHP / SQL", v: 50 },
  { name: "ROBOTICS & CLOUD", sub: "IOT & SYSTEMS", v: 75 },
  { name: "UI / CREATIVITY", sub: "DESIGN SENSE", v: 80 },
];

export const JRPG_DIALOGUES = [
  "Selamat datang! Saya M. Arsyil Afif Madani, pelajar SMK Krian 1 Sidoarjo. Ini adalah ruang arsip proyek dan keahlianku.",
  "Fokus utamaku ada pada integrasi sistem cerdas melalui Mobile Robotics serta pengembangan Software dan Website.",
  "Saat ini saya juga mendalami arsitektur Cloud Computing untuk membangun sistem yang modern dan skalabel.",
  "Misi saya adalah menciptakan rekayasa teknologi yang solutif dan berdampak. Silakan jelajahi portofolio saya!",
];

export const TIMELINE_EVENTS = [
  {
    year: "2025 - SEKARANG",
    title: "Memasuki SMK Krian 1 Sidoarjo",
    desc: "Masuk jurusan Rekayasa Perangkat Lunak / Teknologi Informasi dan mulai fokus mendalami web architecture.",
  },
  {
    year: "2025",
    title: "Sertifikasi players google cloud arcade 2025",
    desc: "Menyelesaikan rangkaian modul pelatihan intensif mengenai cloud computing, termasuk learning path, hands-on labs, dan mendapat merchandise eksklusif milestone 1.",
  },
  {
    year: "2026",
    title: "festival inovasi dan kewirausahaan siswa indonesia (FIKSI) 2026",
    desc: "mengikuti kompetisi Festival Inovasi dan Kewirausahaan Siswa Indonesia (FIKSI) 2026 pada bidang teknologi digital dan berhasil mendapatkan sertifikasi juara 3 tingkat kabupaten sidoarjo bidang teknologi digital.",
  },
  {
    year: "2026",
    title: "sertifikasi fasilitator dicoding x google cloud arcade 2026",
    desc: "menyelesaikan pelatihan fasilitator dicoding x google cloud arcade 2026, dan membimbing peserta lain dalam memahami konsep cloud computing dan implementasinya, dan saya berhasil masuk nominasi 101 fasilitator pada posisi 44 dari 101+ fasilitator lainnya dan berhasil membimbing peserta sebanyak 180 peserta dan berhasil mendapatkan merchandise esklusif milestone 1 fasilitator. ",
  },
   {
    year: "2026",
    title: "sertifikasi kompetisi sumobot undika 2026",
    desc: "mengikuti kompetisi sumobot di universitas dinamika surabaya (undika) 2026 dan berhasil memasuki babak final dari 20+ tim. ",
  },
];

export const PLAYLIST = [
  {
    title: "Color Your Night",
    artist: "Lotus Juice, Azumi Takahashi",
    src: `${BASE}/assetporto/music/cyn.mp3`,
  },
  {
    title: "Fly-Day Chinatown",
    artist: "Yasuha",
    src: `${BASE}/assetporto/music/flyday.mp3`,
  },
  {
    title: "アイドル",
    artist: "YOASOBI",
    src: `${BASE}/assetporto/music/idol.mp3`,
  },
  {
    title: "廻廻奇譚",
    artist: "Eve",
    src: `${BASE}/assetporto/music/kaikitan.mp3`,
  },
  {
    title: "Phantom",
    artist: " Shoji Meguro ",
    src: `${BASE}/assetporto/music/phantom.mp3`,
  },
  {
    title: "Walk",
    artist: "Pantera",
    src: `${BASE}/assetporto/music/Pantera - Walk.mp3`,
  },
  {
    title: "Sonne",
    artist: "Rammstein",
    src: `${BASE}/assetporto/music/Sonne.mp3`,
  },
  {
    title: "Fantasy",
    artist: "",
    src: `${BASE}/assetporto/music/Fantasy.mp3`,
  },
];
