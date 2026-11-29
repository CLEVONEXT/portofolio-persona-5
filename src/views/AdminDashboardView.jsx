import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import { usePortfolio } from "../context/PortfolioContext";
import { useSound } from "../context/SoundContext";
import { useCrud, friendlyError } from "../admin/useCrud";
import { EntityEditor, EntityList } from "../admin/AdminFields";
import { SECTIONS, PROFILE_FIELDS } from "../admin/sections";
import ThemePanel from "../admin/ThemePanel";

export default function AdminDashboardView({ navigateTo }) {
  const { playHover, playConfirm } = useSound();
  const { user, signOut } = useAuth();
  const { reload } = usePortfolio();

  const [activeKey, setActiveKey] = useState("profile");
  const [status, setStatus] = useState(null); // { type: 'ok'|'err', msg }

  function notify(type, msg) {
    setStatus({ type, msg });
    setTimeout(() => setStatus(null), 4000);
  }

  async function handleSignOut() {
    playConfirm();
    await signOut();
  }

  const activeSection = SECTIONS.find((s) => s.key === activeKey);

  return (
    <div className="subpage-view-container admin-page">
      <header className="p5-subpage-header">
        <div className="subpage-header-container">
          <div className="header-left">
            <div className="tag tag-brand">ADMIN <span>//</span> CONSOLE</div>
            <button
              type="button"
              className="p5-back-button"
              onClick={() => navigateTo("home")}
              onMouseEnter={playHover}
            >
              <span className="back-arrow" aria-hidden="true"><i></i></span>
              <span className="back-label">BACK TO SITE</span>
              <kbd className="esc-badge">[ESC] BACK</kbd>
            </button>
          </div>
          <div className="admin-user-bar">
            <span className="admin-user-email" title={user?.email}>
              {user?.email}
            </span>
            <button
              type="button"
              className="admin-logout-btn"
              onClick={handleSignOut}
              onMouseEnter={playHover}
            >
              LOGOUT
            </button>
          </div>
        </div>
      </header>

      <main className="subpage-content-wrap">
        <div className="admin-shell">
          <aside className="admin-sidebar">
            <p className="admin-sidebar-title">SECTIONS</p>
            <button
              type="button"
              className={`admin-nav-btn ${activeKey === "profile" ? "is-active" : ""}`}
              onClick={() => setActiveKey("profile")}
              onMouseEnter={playHover}
            >
              PROFILE
            </button>
            <button
              type="button"
              className={`admin-nav-btn ${activeKey === "theme" ? "is-active" : ""}`}
              onClick={() => setActiveKey("theme")}
              onMouseEnter={playHover}
            >
              TEMA WARNA
            </button>
            {SECTIONS.map((s) => (
              <button
                key={s.key}
                type="button"
                className={`admin-nav-btn ${activeKey === s.key ? "is-active" : ""}`}
                onClick={() => setActiveKey(s.key)}
                onMouseEnter={playHover}
              >
                {s.label}
              </button>
            ))}
          </aside>

          <section className="admin-main">
            {status && (
              <div className={`admin-toast ${status.type === "ok" ? "is-ok" : "is-err"}`}>
                {status.msg}
              </div>
            )}

            {activeKey === "profile" ? (
              <ProfilePanel notify={notify} onSaved={reload} />
            ) : activeKey === "theme" ? (
              <ThemePanel notify={notify} onSaved={reload} />
            ) : (
              <SectionPanel
                key={activeSection.key}
                section={activeSection}
                notify={notify}
                onSaved={reload}
              />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

/* ============================ PROFILE (1 baris) ============================ */

function ProfilePanel({ notify, onSaved }) {
  const crud = useCrud("profile");
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    crud
      .list("id")
      .then((rows) => {
        if (!alive) return;
        setForm(
          rows[0] || {
            id: 1,
            name: "",
            role: "",
            school: "",
            bio: "",
            photo_url: "",
            cutout_url: "",
            dialogues: [],
          }
        );
      })
      .catch((e) => notify("err", friendlyError(e)));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save() {
    if (!form || busy) return;
    setBusy(true);
    try {
      const { id, updated_at, ...payload } = form;
      const { error } = await supabase
        .from("profile")
        .upsert({ id: 1, ...payload }, { onConflict: "id" });
      if (error) throw error;
      notify("ok", "Profile tersimpan.");
      onSaved?.();
    } catch (e) {
      notify("err", friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  if (!form) return <p className="adm-empty">Memuat profile…</p>;

  return (
    <div className="admin-panel">
      <h2 className="admin-panel-title">PROFILE</h2>
      <p className="admin-panel-sub">
        Info diri, foto, dan dialog halaman About. Perubahan langsung terlihat di situs.
      </p>

      <EntityEditor fields={PROFILE_FIELDS} value={form} onChange={setForm} />

      <div className="admin-actions">
        <button type="button" className="p5-btn admin-save-btn" onClick={save} disabled={busy}>
          <span className="p5-btn-text">{busy ? "MENYIMPAN…" : "SIMPAN PERUBAHAN"}</span>
        </button>
      </div>
    </div>
  );
}

/* ============================ SECTION CRUD ============================ */

function SectionPanel({ section, notify, onSaved }) {
  const crud = useCrud(section.table);
  const [rows, setRows] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await crud.list();
      setRows(data);
    } catch (e) {
      notify("err", friendlyError(e));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section.table]);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section.table]);

  function selectRow(id) {
    const row = rows.find((r) => r.id === id);
    setSelectedId(id);
    setIsNew(false);
    setForm(row ? { ...row } : null);
  }

  function addNew() {
    const maxSort = rows.reduce((m, r) => Math.max(m, r.sort_order ?? 0), 0);
    setSelectedId(null);
    setIsNew(true);
    setForm({ ...section.blank, sort_order: maxSort + 1 });
  }

  async function save() {
    if (!form || busy) return;
    setBusy(true);
    try {
      const payload = { ...form };
      delete payload.id;
      delete payload.created_at;
      delete payload.updated_at;

      if (isNew) {
        const created = await crud.create(payload);
        notify("ok", `${section.label}: data baru ditambahkan.`);
        setIsNew(false);
        setSelectedId(created.id);
        setForm({ ...created });
      } else if (selectedId) {
        const updated = await crud.update(selectedId, payload);
        notify("ok", `${section.label}: perubahan tersimpan.`);
        setForm({ ...updated });
      }
      await refresh();
      onSaved?.();
    } catch (e) {
      notify("err", friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  async function removeRow(row) {
    if (!row) return;
    const label = row[section.titleKey] || "(tanpa judul)";
    if (!window.confirm(`Hapus "${label}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    try {
      await crud.remove(row.id);
      notify("ok", `${section.label}: "${label}" dihapus.`);
      if (selectedId === row.id) {
        setSelectedId(null);
        setForm(null);
      }
      await refresh();
      onSaved?.();
    } catch (e) {
      notify("err", friendlyError(e));
    }
  }

  async function move(row, dir) {
    const sorted = [...rows].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    const idx = sorted.findIndex((r) => r.id === row.id);
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;

    const a = sorted[idx];
    const b = sorted[swapIdx];
    const aSort = a.sort_order ?? 0;
    const bSort = b.sort_order ?? 0;

    try {
      await crud.reorder([
        { id: a.id, sort_order: bSort === aSort ? aSort + dir : bSort },
        { id: b.id, sort_order: aSort === bSort ? bSort - dir : aSort },
      ]);
      await refresh();
      onSaved?.();
    } catch (e) {
      notify("err", friendlyError(e));
    }
  }

  return (
    <div className="admin-panel">
      <h2 className="admin-panel-title">{section.label}</h2>
      <p className="admin-panel-sub">
        {rows.length} data. Pilih item untuk mengedit, atau tambah baru.
      </p>

      <div className="admin-split">
        <div className="admin-col-list">
          {loading ? (
            <p className="adm-empty">Memuat…</p>
          ) : (
            <>
              <EntityList
                items={[...rows].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))}
                titleKey={section.titleKey}
                subtitleKey={section.subtitleKey}
                selectedId={selectedId}
                onSelect={selectRow}
                onAdd={addNew}
                onDelete={removeRow}
                emptyText="Belum ada data."
              />
              {rows.length > 1 && selectedId && (
                <div className="adm-reorder">
                  <button
                    type="button"
                    className="adm-move-btn"
                    onClick={() => move(rows.find((r) => r.id === selectedId), -1)}
                  >
                    ▲ NAIK
                  </button>
                  <button
                    type="button"
                    className="adm-move-btn"
                    onClick={() => move(rows.find((r) => r.id === selectedId), 1)}
                  >
                    ▼ TURUN
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <div className="admin-col-editor">
          {!form ? (
            <p className="adm-empty">Pilih item di kiri, atau klik “+ TAMBAH” untuk membuat baru.</p>
          ) : (
            <>
              <div className="admin-editor-head">
                <span className="admin-editor-badge">{isNew ? "BARU" : "EDIT"}</span>
              </div>

              <EntityEditor fields={section.fields} value={form} onChange={setForm} />

              <div className="admin-actions">
                <button
                  type="button"
                  className="p5-btn admin-save-btn"
                  onClick={save}
                  disabled={busy}
                >
                  <span className="p5-btn-text">
                    {busy ? "MENYIMPAN…" : isNew ? "TAMBAHKAN" : "SIMPAN"}
                  </span>
                </button>
                {!isNew && (
                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={() => {
                      setForm(null);
                      setSelectedId(null);
                    }}
                  >
                    BATAL
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
