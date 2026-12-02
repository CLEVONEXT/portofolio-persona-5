import React from "react";
import RansomText from "../components/RansomText";
import { usePortfolio } from "../context/PortfolioContext";
import { useSound } from "../context/SoundContext";

export default function CertificatesView({ navigateTo, onOpenModal }) {
  const { playHover, playConfirm } = useSound();
  const { certificates: CERTIFICATES } = usePortfolio();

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
            <div className="section-tag-badge">ACHIEVEMENTS #04</div>
            <h1 className="section-title">
              <RansomText text="CERTIFICATES" className="ransom-target" seed={95} />
            </h1>
            <div className="section-tape">CREDENTIALS REPUTATION</div>
          </div>

          <p className="section-subtitle" data-aos="fade">
            Pencapaian belajar yang sudah diselesaikan dari berbagai platform resmi.
          </p>

          <div id="sertifikat-list" className="p5-cards-grid">
            {CERTIFICATES.length === 0 ? (
              <p className="section-subtitle">Belum ada sertifikat yang ditampilkan.</p>
            ) : CERTIFICATES.map((item) => (
              <div
                key={item.id}
                className="cert-card p5-box"
                data-aos="zoom-in"
                onMouseEnter={playHover}
              >
                <div className="card-top-bar">
                  <span>LOOT ARCHIVE</span>
                  <span className="card-stamp-mini">VERIFIED</span>
                </div>
                <div
                  className="card-img-wrap"
                  onClick={() => {
                    playConfirm();
                    onOpenModal(item.image);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="card-body">
                  <div className="card-title">{item.title}</div>
                  {item.description && <div className="card-desc">{item.description}</div>}
                </div>
              </div>
            ))}
          </div>

          <div className="section-action-center" data-aos="fade-up">
            <button
              type="button"
              className="p5-btn p5-btn-large"
              onClick={() => navigateTo("gallery", "sertifikat")}
              onMouseEnter={playHover}
            >
              <span className="p5-btn-text">LIHAT SEMUA SERTIFIKAT DI GALERI ➔</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
