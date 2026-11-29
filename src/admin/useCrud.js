import { useCallback } from "react";
import { supabase, uploadImage } from "../lib/supabase";

/**
 * Hook CRUD generik untuk satu tabel Supabase.
 * Semua operasi tulis otomatis ditolak oleh RLS kalau bukan admin login.
 */
export function useCrud(table, { onChanged } = {}) {
  const list = useCallback(
    async (orderBy = "sort_order") => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order(orderBy, { ascending: true });
      if (error) throw error;
      return data || [];
    },
    [table]
  );

  const create = useCallback(
    async (payload) => {
      const { data, error } = await supabase.from(table).insert(payload).select().single();
      if (error) throw error;
      onChanged?.();
      return data;
    },
    [table, onChanged]
  );

  const update = useCallback(
    async (id, payload) => {
      const { data, error } = await supabase
        .from(table)
        .update(payload)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      onChanged?.();
      return data;
    },
    [table, onChanged]
  );

  const remove = useCallback(
    async (id) => {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw error;
      onChanged?.();
    },
    [table, onChanged]
  );

  const reorder = useCallback(
    async (rows) => {
      // rows: array { id, sort_order }
      const updates = rows.map((r) =>
        supabase.from(table).update({ sort_order: r.sort_order }).eq("id", r.id)
      );
      const results = await Promise.all(updates);
      const failed = results.find((r) => r.error);
      if (failed) throw failed.error;
      onChanged?.();
    },
    [table, onChanged]
  );

  return { list, create, update, remove, reorder, uploadImage };
}

/**
 * Normalisasi error Supabase jadi pesan yang bisa dibaca admin.
 */
export function friendlyError(err) {
  const msg = String(err?.message || err || "");
  if (/row-level security/i.test(msg)) {
    return "Ditolak oleh Row Level Security. Pastikan kamu sudah login sebagai admin.";
  }
  if (/duplicate key/i.test(msg)) {
    return "Data dengan kunci yang sama sudah ada.";
  }
  if (/JWT|token/i.test(msg)) {
    return "Sesi login kedaluwarsa. Silakan login ulang.";
  }
  if (/relation .* does not exist|could not find the table/i.test(msg)) {
    return "Tabel belum ada di database. Jalankan file SQL di folder supabase/ lewat SQL Editor Supabase.";
  }
  return msg || "Terjadi kesalahan.";
}
