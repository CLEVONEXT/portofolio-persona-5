import React, { useState } from "react";
import RansomText from "../components/RansomText";
import { useSound } from "../context/SoundContext";

export default function ContactView({ navigateTo }) {
  const { playHover, playConfirm, playBack } = useSound();
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "mozartvincode01@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email).then(() => {
      playConfirm();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="subpage-view-container">
      {/* Top Action Bar */}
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
          <div className="tag tag-role">ARSYIL <span>·</span> SOFTWARE ENGINEERING</div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="subpage-content-wrap">
        <div className="section-container">
          <div className="section-header" data-aos="fade-right">
            <div className="section-tag-badge">TRANSMISSION #06</div>
            <h1 className="section-title">
              <RansomText text="CONTACT" className="ransom-target" seed={120} />
            </h1>
            <div className="section-tape">SEND CALLING CARD</div>
          </div>

          <div className="calling-card-box p5-box" data-aos="fade">
            <div className="calling-card-top">
              <span className="star-mark">★ ★ ★</span>
              <span className="calling-card-title">OFFICIAL CALLING CARD</span>
              <span className="star-mark">★ ★ ★</span>
            </div>

            <p className="calling-card-msg">
              Tertarik untuk berkolaborasi, memberikan tantangan proyek, atau ingin berdiskusi
              seputar web development? Kirimkan pesan melalui kanal di bawah ini!
            </p>

            <div className="contact-icons-row">
              <button
                type="button"
                id="openEmailModal"
                className="p5-icon-button"
                title="Kirim Email"
                onClick={() => {
                  playConfirm();
                  setIsEmailModalOpen(true);
                }}
                onMouseEnter={playHover}
              >
                <img
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/gmail.svg"
                  alt="Email"
                  loading="lazy"
                  decoding="async"
                />
                <span className="icon-caption">EMAIL</span>
              </button>

              <a
                href="https://www.instagram.com/arzyuanx"
                target="_blank"
                rel="noopener noreferrer"
                className="p5-icon-button"
                title="Instagram"
                onClick={playConfirm}
                onMouseEnter={playHover}
              >
                <img
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg"
                  alt="Instagram"
                  loading="lazy"
                  decoding="async"
                />
                <span className="icon-caption">INSTAGRAM</span>
              </a>

              <a
                href="https://www.tiktok.com/@clev0next_"
                target="_blank"
                rel="noopener noreferrer"
                className="p5-icon-button"
                title="TikTok"
                onClick={playConfirm}
                onMouseEnter={playHover}
              >
                <img
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tiktok.svg"
                  alt="TikTok"
                  loading="lazy"
                  decoding="async"
                />
                <span className="icon-caption">TIKTOK</span>
              </a>

              <a
                href="https://github.com/CLEVONEXT"
                target="_blank"
                rel="noopener noreferrer"
                className="p5-icon-button"
                title="GitHub"
                onClick={playConfirm}
                onMouseEnter={playHover}
              >
                <img
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg"
                  alt="GitHub"
                  loading="lazy"
                  decoding="async"
                />
                <span className="icon-caption">GITHUB</span>
              </a>

              <a
                href="https://www.linkedin.com/in/moharsyilafifmadani"
                target="_blank"
                rel="noopener noreferrer"
                className="p5-icon-button"
                title="LinkedIn"
                onClick={playConfirm}
                onMouseEnter={playHover}
              >
                <img
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg"
                  alt="LinkedIn"
                  loading="lazy"
                  decoding="async"
                />
                <span className="icon-caption">LINKEDIN</span>
              </a>
            </div>
          </div>

          <div className="footer-sign">
            <p className="footer-note">
              // TAKE YOUR TIME • TERIMA KASIH TELAH MENGUNJUNGI PORTOFOLIO SAYA //
            </p>
          </div>
        </div>
      </main>

      {/* Modal Email */}
      {isEmailModalOpen && (
        <div
          id="emailModal"
          className="p5-modal"
          style={{ display: "flex" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              playBack();
              setIsEmailModalOpen(false);
            }
          }}
        >
          <div className="p5-modal-dialog email-dialog p5-box">
            <button
              type="button"
              className="p5-close-btn"
              onClick={() => {
                playBack();
                setIsEmailModalOpen(false);
              }}
              title="Close [ESC]"
            >
              &times;
            </button>
            <div className="p5-dialog-header">
              <span className="p5-dialog-tag">COMMUNICATION</span>
              <h3>HUBUNGI LEWAT EMAIL</h3>
            </div>
            <p>Silakan hubungi saya secara langsung melalui alamat email di bawah ini:</p>
            <div className="email-field-box">
              <span id="emailText">{email}</span>
              <button
                id="copyEmailBtn"
                type="button"
                className="p5-btn p5-btn-small"
                onClick={handleCopyEmail}
                onMouseEnter={playHover}
              >
                <span className="p5-btn-text">{copied ? "TERKIRIM!" : "SALIN"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
