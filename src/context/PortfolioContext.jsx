/**
 * Sumber data portofolio.
 *
 * Urutan:
 *   1. Kalau Supabase dikonfigurasi -> baca tabel dari Supabase
 *   2. Kalau belum / gagal / tabel kosong -> pakai data lokal (portfolioData.js)
 *
 * Ini membuat situs tetap tampil normal sebelum database disiapkan.
 */
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { resolveAssetUrl } from "../lib/supabase";
import { DEFAULT_THEME, applyTheme } from "../lib/theme";
import {
  PROJECTS as LOCAL_PROJECTS,
  CERTIFICATES as LOCAL_CERTIFICATES,
  TIMELINE_EVENTS as LOCAL_TIMELINE,
  SKILLS_LIST as LOCAL_SKILLS,
  SKILL_METERS as LOCAL_METERS,
  SKILL_RADAR as LOCAL_RADAR,
  PLAYLIST as LOCAL_PLAYLIST,
  JRPG_DIALOGUES as LOCAL_DIALOGUES,
  PROFILE_PHOTO as LOCAL_PHOTO,
  PROFILE_CUTOUT as LOCAL_CUTOUT,
} from "../data/portfolioData";

/* ---------- mapper: baris DB -> bentuk yang dipakai komponen ---------- */

const mapProject = (r, i) => ({
  id: r.id,
  category: "proyek",
  title: r.title,
  description: r.description || "",
  tags: r.tags || [],
  image: resolveAssetUrl(r.image),
  demoUrl: r.demo_url || "#",
  repoUrl: r.repo_url || "",
  sort: r.sort_order ?? i,
});

const mapCertificate = (r, i) => ({
  id: r.id,
  category: "sertifikat",
  title: r.title,
  description: r.description || "",
  image: resolveAssetUrl(r.image),
  sort: r.sort_order ?? i,
});

const mapGallery = (r, i) => ({
  id: r.id,
  category: r.category || "lainnya",
  title: r.title || "",
  description: r.description || "",
  image: resolveAssetUrl(r.image),
  sort: r.sort_order ?? i,
});

const mapTimeline = (r) => ({
  id: r.id,
  year: r.year,
  title: r.title,
  desc: r.description || "",
});

const mapSkill = (r, i) => ({
  id: r.id,
  name: r.name,
  icon: r.icon || "",
  percent: r.percent ?? 0,
  radarValue: r.radar_value ?? 0,
  radarSub: r.radar_sub || "",
  delay: (i + 1) * 50,
});

const mapMusic = (r) => ({
  id: r.id,
  title: r.title,
  artist: r.artist || "",
  src: resolveAssetUrl(r.src),
});

/* ---------- data lokal sebagai fallback ---------- */

const LOCAL_STATE = {
  projects: LOCAL_PROJECTS,
  certificates: LOCAL_CERTIFICATES,
  gallery: [],
  timeline: LOCAL_TIMELINE,
  skills: LOCAL_SKILLS,
  meters: LOCAL_METERS,
  radar: LOCAL_RADAR,
  music: LOCAL_PLAYLIST,
  profile: {
    name: "M.Arsyil Afif M.",
    role: "Software Engineering",
    school: "SMK Krian 1 Sidoarjo",
    bio: "",
    photo: LOCAL_PHOTO,
    cutout: LOCAL_CUTOUT,
    cutoutSm: LOCAL_CUTOUT.replace(/(\.[a-z]+)$/i, "-sm$1"),
    dialogues: LOCAL_DIALOGUES,
  },
  theme: DEFAULT_THEME,
  live: false,
};

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [state, setState] = useState(LOCAL_STATE);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setState(LOCAL_STATE);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [projects, certificates, gallery, timeline, skills, music, profile, theme] =
        await Promise.all([
          supabase.from("projects").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("certificates").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("gallery").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("timeline").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("skills").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("music").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("profile").select("*").eq("id", 1).maybeSingle(),
          supabase.from("theme").select("*").eq("id", 1).maybeSingle(),
        ]);

      const firstError =
        projects.error ||
        certificates.error ||
        gallery.error ||
        timeline.error ||
        skills.error ||
        music.error ||
        profile.error;
      if (firstError) throw firstError;

      const profileRow = profile.data;
      const themeRow = theme.data;

      setState({
        projects: projects.data?.length
          ? projects.data.map(mapProject)
          : LOCAL_PROJECTS,
        certificates: certificates.data?.length
          ? certificates.data.map(mapCertificate)
          : LOCAL_CERTIFICATES,
        gallery: (gallery.data || []).map(mapGallery),
        timeline: timeline.data?.length
          ? timeline.data.map(mapTimeline)
          : LOCAL_TIMELINE,
        skills: skills.data?.length ? skills.data.map(mapSkill) : LOCAL_SKILLS,
        meters: skills.data?.length
          ? skills.data.filter((s) => s.percent > 0).map((s) => ({ name: s.name, percent: s.percent }))
          : LOCAL_METERS,
        radar: skills.data?.length
          ? skills.data
            .filter((s) => s.radar_value > 0)
            .map((s) => ({ name: s.name, sub: s.radar_sub, v: s.radar_value }))
          : LOCAL_RADAR,
        music: music.data?.length ? music.data.map(mapMusic) : LOCAL_PLAYLIST,
        profile: profileRow
          ? {
            name: profileRow.name,
            role: profileRow.role,
            school: profileRow.school,
            bio: profileRow.bio,
            photo: resolveAssetUrl(profileRow.photo_url) || LOCAL_PHOTO,
            cutout: resolveAssetUrl(profileRow.cutout_url) || LOCAL_CUTOUT,
            cutoutSm: `${resolveAssetUrl(profileRow.cutout_url) || LOCAL_CUTOUT}`.replace(
              /(\.[a-z]+)$/i,
              "-sm$1"
            ),
            dialogues: profileRow.dialogues?.length
              ? profileRow.dialogues
              : LOCAL_DIALOGUES,
          }
          : LOCAL_STATE.profile,
        theme: themeRow
          ? {
            accent: themeRow.accent || DEFAULT_THEME.accent,
            accent_light: themeRow.accent_light || DEFAULT_THEME.accent_light,
            accent_dark: themeRow.accent_dark || DEFAULT_THEME.accent_dark,
            background: themeRow.background || DEFAULT_THEME.background,
            foreground: themeRow.foreground || DEFAULT_THEME.foreground,
          }
          : DEFAULT_THEME,
        live: true,
      });
    } catch (err) {
      console.warn("[Portfolio] Gagal memuat dari Supabase, memakai data lokal:", err);
      setError(err.message || String(err));
      setState(LOCAL_STATE);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Terapkan tema setiap kali berubah
  useEffect(() => {
    applyTheme(state.theme);
  }, [state.theme]);

  return (
    <PortfolioContext.Provider value={{ ...state, loading, error, reload: load }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio harus dipakai di dalam <PortfolioProvider>");
  return ctx;
}
