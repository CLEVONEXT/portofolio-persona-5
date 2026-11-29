/**
 * Supabase client + konfigurasi.
 *
 * Kalau environment variable belum diisi, `supabase` bernilai null dan
 * aplikasi otomatis memakai data lokal (src/data/portfolioData.js).
 * Jadi situs TIDAK akan error walau database belum disiapkan.
 */
import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
      // Realtime tidak dipakai di aplikasi ini -> matikan agar WebSocket
      // client tidak ikut masuk bundle awal.
      realtime: {
        params: { eventsPerSecond: 0 },
      },
      global: { headers: { "x-application-name": "clevonext-portfolio" } },
    })
  : null;

/** Nama bucket Storage untuk gambar. */
export const STORAGE_BUCKET = "portfolio";

/**
 * Ubah path relatif dari DB menjadi URL yang bisa dipakai <img src>.
 * - Path lokal ("/assetporto/x.png") -> ditambah BASE_URL (supaya jalan di GitHub Pages)
 * - URL absolut ("https://...")      -> dibiarkan
 */
export function resolveAssetUrl(value) {
  if (!value) return "";
  if (/^(https?:)?\/\//i.test(value) || value.startsWith("data:")) return value;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${value.startsWith("/") ? "" : "/"}${value}`;
}

/** Upload file gambar ke Supabase Storage, kembalikan URL publiknya. */
export async function uploadImage(file, folder = "uploads") {
  if (!supabase) throw new Error("Supabase belum dikonfigurasi.");

  const ext = (file.name.split(".").pop() || "png").toLowerCase();
  const safeName = `${folder}/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(safeName, file, { cacheControl: "3600", upsert: false });

  if (error) throw error;

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(safeName);
  return data.publicUrl;
}
