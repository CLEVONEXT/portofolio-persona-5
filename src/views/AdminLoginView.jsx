import React, { useState } from "react";
import RansomText from "../components/RansomText";
import { useAuth } from "../context/AuthContext";
import { useSound } from "../context/SoundContext";

export default function AdminLoginView({ navigateTo, onSuccess }) {
  const { playHover, playConfirm } = useSound();
  const { signIn, configured } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setError("");

    if (!configured) {
      setError(
        import.meta.env.PROD
          ? "Database belum dikonfigurasi. Tambahkan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di pengaturan Environment Variables Vercel, lalu redeploy."
          : "Database belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di .env.local."
      );
      return;
    }
    if (!email.trim() || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    setBusy(true);
    playConfirm();
    const { error: authError } = await signIn(email.trim(), password);
    setBusy(false);

    if (authError) {
      const msg = String(authError.message || "");
      if (/invalid login credentials/i.test(msg)) {
        setError("Email atau password salah.");
      } else if (/email not confirmed/i.test(msg)) {
        setError("Email belum dikonfirmasi. Di Supabase → Authentication → Users, aktifkan 'Auto Confirm User'.");
      } else {
        setError(msg);
      }
      return;
    }

    setPassword("");
    onSuccess?.();
  }

  return (
    <div className="subpage-view-container admin-login-page">
      <header className="p5-subpage-header">
        <div className="subpage-header-container">
          <div className="header-left">
            <div className="tag tag-brand">PORTFOLIO <span>//</span> ARSYIL</div>
            <button
              type="button"
              className="p5-back-button"
              title="Kembali ke Menu Utama [ESC]"
              onClick={() => navigateTo("home")}
              onMouseEnter={playHover}
            >
              <span className="back-arrow" aria-hidden="true"><i></i></span>
              <span className="back-label">BACK TO MENU</span>
              <kbd className="esc-badge">[ESC] BACK</kbd>
            </button>
          </div>
          <div className="tag tag-role">RESTRICTED <span>·</span> ADMIN ACCESS</div>
        </div>
      </header>

      <main className="subpage-content-wrap">
        <div className="admin-login-wrap">
          <div className="admin-login-card">
            <div className="admin-login-head">
              <div className="section-tag-badge">SECURITY #00</div>
              <h1 className="admin-login-title">
                <RansomText text="ADMIN" className="ransom-target" seed={210} />
              </h1>
              <p className="admin-login-sub">AUTHORIZATION REQUIRED</p>
            </div>

            {!configured && (
              <div className="admin-alert">
                <strong>Database belum terhubung.</strong>
                <span>
                  {import.meta.env.PROD ? (
                    <>
                      Tambahkan <code>VITE_SUPABASE_URL</code> dan{" "}
                      <code>VITE_SUPABASE_ANON_KEY</code> di{" "}
                      <code>Vercel → Project → Settings → Environment Variables</code>
                      {" "}dengan target <code>Production</code>, lalu redeploy.
                    </>
                  ) : (
                    <>
                      Isi <code>VITE_SUPABASE_URL</code> dan{" "}
                      <code>VITE_SUPABASE_ANON_KEY</code> di file{" "}
                      <code>.env.local</code>, lalu jalankan ulang server.
                    </>
                  )}{" "}
                  Panduan ada di{" "}
                  <code>supabase/03-auth-setup.md</code>.
                </span>
              </div>
            )}

            <form className="admin-login-form" onSubmit={handleSubmit} noValidate>
              <label className="admin-field">
                <span className="admin-field-label">EMAIL</span>
                <input
                  type="email"
                  className="admin-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  placeholder="admin@email.com"
                  disabled={busy}
                />
              </label>

              <label className="admin-field">
                <span className="admin-field-label">PASSWORD</span>
                <div className="admin-password-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="admin-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    disabled={busy}
                  />
                  <button
                    type="button"
                    className="admin-eye"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                    tabIndex={-1}
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </label>

              {error && (
                <div className="admin-error" role="alert">
                  ✕ {error}
                </div>
              )}

              <button
                type="submit"
                className="p5-btn p5-btn-large admin-submit"
                disabled={busy || !configured}
                onMouseEnter={playHover}
              >
                <span className="p5-btn-text">
                  {busy ? "VERIFYING…" : "LOGIN ➔"}
                </span>
              </button>
            </form>

            <p className="admin-login-foot">
              Password diverifikasi oleh Supabase Auth di server — tidak pernah
              dikirim dari browser.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
