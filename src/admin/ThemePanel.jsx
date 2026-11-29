import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useCrud, friendlyError } from "./useCrud";
import { THEME_PRESETS, DEFAULT_THEME, applyTheme, matchPreset } from "../lib/theme";

const COLOR_FIELDS = [
  { key: "accent", label: "WARNA UTAMA" },
  { key: "accent_light", label: "WARNA UTAMA (TERANG)" },
  { key: "accent_dark", label: "WARNA UTAMA (GELAP)" },
  { key: "background", label: "LATAR BELAKANG" },
  { key: "foreground", label: "WARNA TEKS" },
];

export default function ThemePanel({ notify, onSaved }) {
  const crud = useCrud("theme");
  const [form, setForm] = useState(DEFAULT_THEME);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activePreset, setActivePreset] = useState("merah");

  useEffect(() => {
    let alive = true;
    crud
      .list("id")
      .then((rows) => {
        if (!alive) return;
        const row = rows[0];
        const theme = row
          ? {
              accent: row.accent,
              accent_light: row.accent_light,
              accent_dark: row.accent_dark,
              background: row.background,
              foreground: row.foreground,
            }
          : DEFAULT_THEME;
        setForm(theme);
        setActivePreset(matchPreset(theme));
        // pratinjau langsung
        applyTheme(theme);
      })
      .catch((e) => notify("err", friendlyError(e)))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pickPreset(preset) {
    setForm({ ...preset.theme });
    setActivePreset(preset.key);
    applyTheme(preset.theme); // pratinjau langsung tanpa simpan
  }

  function changeColor(key, value) {
    const next = { ...form, [key]: value };
    setForm(next);
    setActivePreset(matchPreset(next));
    applyTheme(next);
  }

  function resetToDefault() {
    pickPreset(THEME_PRESETS[0]);
  }

  async function save() {
    if (busy) return;
    setBusy(true);
    try {
      const { error } = await supabase
        .from("theme")
        .upsert({ id: 1, ...form }, { onConflict: "id" });
      if (error) throw error;
      notify("ok", "Tema tersimpan. Situs sekarang memakai warna baru.");
      onSaved?.();
    } catch (e) {
      notify("err", friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    setBusy(true);
    try {
      const rows = await crud.list("id");
      const row = rows[0];
      const theme = row
        ? {
            accent: row.accent,
            accent_light: row.accent_light,
            accent_dark: row.accent_dark,
            background: row.background,
            foreground: row.foreground,
          }
        : DEFAULT_THEME;
      setForm(theme);
      setActivePreset(matchPreset(theme));
      applyTheme(theme);
    } catch (e) {
      notify("err", friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <p className="adm-empty">Memuat tema…</p>;

  return (
    <div className="admin-panel">
      <h2 className="admin-panel-title">TEMA WARNA</h2>
      <p className="admin-panel-sub">
        Pilih preset, atau atur warna sendiri. Pratinjau langsung terlihat di
        halaman ini — klik <strong>SIMPAN</strong> untuk menerapkan ke seluruh situs.
      </p>

      <h3 className="admin-subhead">PRESET</h3>
      <div className="theme-presets">
        {THEME_PRESETS.map((p) => (
          <button
            key={p.key}
            type="button"
            className={`theme-preset ${activePreset === p.key ? "is-active" : ""}`}
            onClick={() => pickPreset(p)}
          >
            <span className="theme-swatch" aria-hidden="true">
              {p.swatch.map((c, i) => (
                <i key={i} style={{ background: c }} />
              ))}
            </span>
            <span className="theme-preset-label">{p.label}</span>
          </button>
        ))}
      </div>

      {activePreset === "custom" && (
        <p className="theme-custom-note">Warna kustom (tidak cocok dengan preset mana pun)</p>
      )}

      <h3 className="admin-subhead">WARNA KUSTOM</h3>
      <div className="theme-colors">
        {COLOR_FIELDS.map((f) => (
          <label key={f.key} className="theme-color-field">
            <span className="adm-label">{f.label}</span>
            <span className="theme-color-inputs">
              <input
                type="color"
                className="theme-color-picker"
                value={form[f.key]}
                onChange={(e) => changeColor(f.key, e.target.value)}
                aria-label={f.label}
              />
              <input
                type="text"
                className="adm-input theme-hex"
                value={form[f.key]}
                onChange={(e) => changeColor(f.key, e.target.value)}
                spellCheck={false}
              />
            </span>
          </label>
        ))}
      </div>

      <h3 className="admin-subhead">PRATINJAU</h3>
      <div className="theme-preview">
        <div className="theme-preview-card">
          <span className="theme-preview-tag">PORTFOLIO // ARSYIL</span>
          <h4 className="theme-preview-title">CONTOH JUDUL</h4>
          <p className="theme-preview-text">
            Beginilah tampilan teks, panel, dan tombol dengan tema yang dipilih.
          </p>
          <span className="theme-preview-btn">TOMBOL AKSI ➔</span>
        </div>
      </div>

      <div className="admin-actions">
        <button
          type="button"
          className="p5-btn admin-save-btn"
          onClick={save}
          disabled={busy}
        >
          <span className="p5-btn-text">{busy ? "MENYIMPAN…" : "SIMPAN TEMA"}</span>
        </button>
        <button type="button" className="admin-cancel-btn" onClick={cancel} disabled={busy}>
          BATAL
        </button>
        <button type="button" className="admin-cancel-btn" onClick={resetToDefault} disabled={busy}>
          RESET KE DEFAULT
        </button>
      </div>
    </div>
  );
}
