import React, { useState } from "react";
import { uploadImage } from "../lib/supabase";
import { friendlyError } from "./useCrud";

/** Field teks */
export function Field({ label, hint, children }) {
  return (
    <label className="adm-field">
      <span className="adm-label">
        {label}
        {hint && <em className="adm-hint">{hint}</em>}
      </span>
      {children}
    </label>
  );
}

export function TextInput({ value, onChange, ...rest }) {
  return (
    <input
      className="adm-input"
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
    />
  );
}

export function TextArea({ value, onChange, rows = 3, ...rest }) {
  return (
    <textarea
      className="adm-input adm-textarea"
      rows={rows}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
    />
  );
}

/**
 * Input gambar: bisa ketik URL/path, atau upload file ke Supabase Storage.
 */
export function ImageInput({ value, onChange, folder = "uploads", label = "GAMBAR" }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr("");
    setBusy(true);
    try {
      const url = await uploadImage(file, folder);
      onChange(url);
    } catch (uploadErr) {
      setErr(friendlyError(uploadErr));
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  return (
    <Field label={label} hint="URL/path atau upload file">
      <div className="adm-image-row">
        <TextInput value={value} onChange={onChange} placeholder="/assetporto/gambar.png" />
        <label className={`adm-upload ${busy ? "is-busy" : ""}`}>
          {busy ? "UPLOAD…" : "UPLOAD"}
          <input type="file" accept="image/*" onChange={handleFile} disabled={busy} hidden />
        </label>
      </div>
      {value && (
        <div className="adm-thumb">
          <img src={value} alt="preview" />
        </div>
      )}
      {err && <span className="adm-inline-error">{err}</span>}
    </Field>
  );
}

/** Editor generik berbasis skema field. */
export function EntityEditor({ fields, value, onChange }) {
  return (
    <div className="adm-form-grid">
      {fields.map((f) => {
        const v = value[f.key];

        if (f.type === "textarea") {
          return (
            <Field key={f.key} label={f.label} hint={f.hint}>
              <TextArea value={v} onChange={(nv) => onChange({ ...value, [f.key]: nv })} rows={f.rows} />
            </Field>
          );
        }

        if (f.type === "image") {
          return (
            <ImageInput
              key={f.key}
              label={f.label}
              folder={f.folder}
              value={v}
              onChange={(nv) => onChange({ ...value, [f.key]: nv })}
            />
          );
        }

        if (f.type === "number") {
          return (
            <Field key={f.key} label={f.label} hint={f.hint}>
              <TextInput
                type="number"
                min={f.min ?? 0}
                max={f.max ?? 100}
                value={v ?? 0}
                onChange={(nv) => onChange({ ...value, [f.key]: Number(nv) || 0 })}
              />
            </Field>
          );
        }

        if (f.type === "tags") {
          return (
            <Field key={f.key} label={f.label} hint="pisahkan dengan koma">
              <TextInput
                value={Array.isArray(v) ? v.join(", ") : v || ""}
                onChange={(nv) =>
                  onChange({
                    ...value,
                    [f.key]: nv
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
            </Field>
          );
        }

        if (f.type === "lines") {
          return (
            <Field key={f.key} label={f.label} hint="satu baris = satu dialog">
              <TextArea
                rows={6}
                value={Array.isArray(v) ? v.join("\n") : v || ""}
                onChange={(nv) =>
                  onChange({
                    ...value,
                    [f.key]: nv.split("\n").map((s) => s.trim()).filter(Boolean),
                  })
                }
              />
            </Field>
          );
        }

        if (f.type === "select") {
          return (
            <Field key={f.key} label={f.label} hint={f.hint}>
              <select
                className="adm-input"
                value={v ?? f.options[0].value}
                onChange={(e) => onChange({ ...value, [f.key]: e.target.value })}
              >
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
          );
        }

        return (
          <Field key={f.key} label={f.label} hint={f.hint}>
            <TextInput value={v} onChange={(nv) => onChange({ ...value, [f.key]: nv })} />
          </Field>
        );
      })}
    </div>
  );
}

/** Daftar item + tombol tambah/edit/hapus. */
export function EntityList({ items, titleKey, subtitleKey, selectedId, onSelect, onAdd, onDelete, emptyText }) {
  return (
    <div className="adm-list">
      <button type="button" className="adm-add-btn" onClick={onAdd}>
        + TAMBAH {emptyText ? "" : "BARU"}
      </button>

      {items.length === 0 && <p className="adm-empty">{emptyText || "Belum ada data."}</p>}

      {items.map((item) => (
        <div
          key={item.id}
          className={`adm-list-item ${selectedId === item.id ? "is-active" : ""}`}
          onClick={() => onSelect(item.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelect(item.id);
          }}
        >
          <div className="adm-list-main">
            <span className="adm-list-title">{item[titleKey] || "(tanpa judul)"}</span>
            {subtitleKey && item[subtitleKey] && (
              <span className="adm-list-sub">{String(item[subtitleKey]).slice(0, 90)}</span>
            )}
          </div>
          <button
            type="button"
            className="adm-del-btn"
            title="Hapus"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item);
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
