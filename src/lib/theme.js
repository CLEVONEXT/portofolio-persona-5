/**
 * Tema warna situs.
 *
 * Warna dipasang sebagai CSS variable di <html>, sehingga menimpa
 * :root di home.css & style.css tanpa mengubah file CSS sama sekali.
 */

export const THEME_PRESETS = [
  {
    key: "merah",
    label: "MERAH — KLASIK P5",
    swatch: ["#d90429", "#0b090a", "#ffffff"],
    theme: {
      accent: "#d90429",
      accent_light: "#ef233c",
      accent_dark: "#9c0320",
      background: "#0b090a",
      foreground: "#ffffff",
    },
  },
  {
    key: "terang",
    label: "PUTIH — TERANG PENUH",
    swatch: ["#d90429", "#ffffff", "#111111"],
    theme: {
      accent: "#d90429",
      accent_light: "#ef233c",
      accent_dark: "#9c0320",
      background: "#f5f5f7",
      foreground: "#111114",
    },
  },
  {
    key: "biru-putih",
    label: "BIRU & PUTIH — BERSIH",
    swatch: ["#1d4ed8", "#0b1220", "#ffffff"],
    theme: {
      accent: "#1d4ed8",
      accent_light: "#3b82f6",
      accent_dark: "#1e3a8a",
      background: "#0b1220",
      foreground: "#ffffff",
    },
  },
  {
    key: "biru-terang",
    label: "BIRU TERANG — CERAH",
    swatch: ["#2563eb", "#f1f5fb", "#0b1220"],
    theme: {
      accent: "#2563eb",
      accent_light: "#60a5fa",
      accent_dark: "#1e40af",
      background: "#f1f5fb",
      foreground: "#0b1220",
    },
  },
  {
    key: "hitam-merah",
    label: "HITAM & MERAH — GELAP",
    swatch: ["#e11d2e", "#000000", "#f5f5f5"],
    theme: {
      accent: "#e11d2e",
      accent_light: "#ff3348",
      accent_dark: "#8f0c19",
      background: "#000000",
      foreground: "#f5f5f5",
    },
  },
  {
    key: "hijau",
    label: "HIJAU — MATRIX",
    swatch: ["#16a34a", "#06120a", "#ffffff"],
    theme: {
      accent: "#16a34a",
      accent_light: "#22c55e",
      accent_dark: "#14532d",
      background: "#06120a",
      foreground: "#ffffff",
    },
  },
  {
    key: "ungu",
    label: "UNGU — NEON",
    swatch: ["#7c3aed", "#0d0718", "#ffffff"],
    theme: {
      accent: "#7c3aed",
      accent_light: "#a855f7",
      accent_dark: "#4c1d95",
      background: "#0d0718",
      foreground: "#ffffff",
    },
  },
];

export const DEFAULT_THEME = THEME_PRESETS[0].theme;

/**
 * Terapkan tema ke <html> sebagai CSS variable.
 * `background`/`foreground` juga mengatur --black/--white supaya
 * semua komponen yang memakainya ikut berubah.
 */
export function applyTheme(theme) {
  if (typeof document === "undefined") return;
  const t = { ...DEFAULT_THEME, ...(theme || {}) };
  const root = document.documentElement;

  root.style.setProperty("--red", t.accent);
  root.style.setProperty("--red-light", t.accent_light);
  root.style.setProperty("--red-dark", t.accent_dark);
  root.style.setProperty("--red-stripe", t.accent_dark);

  root.style.setProperty("--black", t.background);
  root.style.setProperty("--white", t.foreground);

  // SVG shards berwarna merah tertanam -> putar hue agar ikut warna aksen
  root.style.setProperty("--shards-filter", `hue-rotate(${hueForAccent(t.accent)}deg)`);

  // variabel tambahan agar halaman yang meng-hardcode warna ikut konsisten
  root.style.setProperty("--theme-bg", t.background);
  root.style.setProperty("--theme-fg", t.foreground);

  root.setAttribute("data-theme-accent", t.accent);
  root.setAttribute("data-theme-mode", isLight(t.background) ? "light" : "dark");
  root.style.colorScheme = isLight(t.background) ? "light" : "dark";
}

/**
 * Hitung rotasi hue dari merah (#d90429) ke warna aksen target.
 */
export function hueForAccent(hex) {
  const hsl = hexToHsl(hex);
  if (!hsl) return 0;
  const baseHue = 353; // hue warna merah default SVG
  let delta = hsl.h - baseHue;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return Math.round(delta);
}

function hexToHsl(hex) {
  if (!hex || typeof hex !== "string") return null;
  const h = hex.replace("#", "");
  if (h.length !== 6) return null;
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let hue = 0;
  if (max !== min) {
    const d = max - min;
    if (max === r) hue = ((g - b) / d) % 6;
    else if (max === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return { h: hue, s: (max === min ? 0 : (l > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min))), l };
}

export function isLight(hex) {
  if (!hex || typeof hex !== "string") return false;
  const h = hex.replace("#", "");
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  // luminance relatif kasar
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

/** Cari preset yang cocok dengan nilai tema (untuk menandai pilihan aktif). */
export function matchPreset(theme) {
  if (!theme) return null;
  const hit = THEME_PRESETS.find(
    (p) =>
      p.theme.accent.toLowerCase() === String(theme.accent || "").toLowerCase() &&
      p.theme.background.toLowerCase() === String(theme.background || "").toLowerCase()
  );
  return hit ? hit.key : "custom";
}
