import React, { useState, useEffect } from "react";
import RansomText from "../components/RansomText";
import { usePortfolio } from "../context/PortfolioContext";
import { useSound } from "../context/SoundContext";

export default function GalleryView({ navigateTo, initialTab = "semua", onOpenModal }) {
  const { playHover, playConfirm } = useSound();
  const { certificates: CERTIFICATES, projects: PROJECTS, gallery: GALLERY } = usePortfolio();
  const [activeTab, setActiveTab] = useState(initialTab || "semua");

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const setTab = (cat) => {
    playConfirm();
    setActiveTab(cat);
  };

  const allItems = [...CERTIFICATES, ...PROJECTS, ...GALLERY];
  const filteredItems =
    activeTab === "semua"
      ? allItems
      : allItems.filter((item) => item.category === activeTab);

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

      {/* Main Gallery Section */}
      <main className="subpage-content-wrap gallery-page">
        <div className="section-container">
          <div className="gallery-page-head">
            <div className="section-tag-badge" data-aos="fade">
              DATABASE // ALL RECORDS
            </div>
            <h1
              className="section-title gallery-main-title"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <RansomText text="GALLERY" className="ransom-target" seed={112} />
            </h1>
            <p className="section-subtitle" data-aos="fade">
              Koleksi lengkap sertifikat pencapaian dan proyek inovasi dalam satu antarmuka terpadu.
            </p>
          </div>

          {/* Filter Tab Buttons */}
          <div className="gallery-tabs-wrap" data-aos="fade-up">
            <div className="p5-tabs-bar">
              <button
                type="button"
                className={`p5-tab-btn ${activeTab === "semua" ? "active" : ""}`}
                onClick={() => setTab("semua")}
                onMouseEnter={playHover}
              >
                <span className="tab-text">SEMUA ARSIP [ALL]</span>
              </button>
              <button
                type="button"
                className={`p5-tab-btn ${activeTab === "sertifikat" ? "active" : ""}`}
                onClick={() => setTab("sertifikat")}
                onMouseEnter={playHover}
              >
                <span className="tab-text">SERTIFIKAT [LOOT]</span>
              </button>
              <button
                type="button"
                className={`p5-tab-btn ${activeTab === "proyek" ? "active" : ""}`}
                onClick={() => setTab("proyek")}
                onMouseEnter={playHover}
              >
                <span className="tab-text">PROYEK [MISSIONS]</span>
              </button>
            </div>
          </div>

          {/* Gallery Full Grid */}
          <div
            id="fullGalleryGrid"
            className="p5-cards-grid gallery-full-grid"
            data-aos="zoom-in"
            data-aos-duration="800"
          >
            {filteredItems.length === 0 ? (
              <p className="section-subtitle">Belum ada item untuk ditampilkan.</p>
            ) : filteredItems.map((item) => (
              <div
                key={item.id}
                className={`${item.category === "sertifikat" ? "cert-card" : "project-card"} p5-box`}
                data-aos="zoom-in"
                onMouseEnter={playHover}
              >
                <div className="card-top-bar">
                  <span>{item.category === "sertifikat" ? "LOOT ARCHIVE" : "TARGET MISSION"}</span>
                  <span className="card-stamp-mini">
                    {item.category === "sertifikat" ? "VERIFIED" : "CLEARED"}
                  </span>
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
                  {item.tags && item.tags.length > 0 && (
                    <div className="card-tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {item.category === "proyek" && (
                    <div className="card-actions">
                      <a
                        className="p5-action p5-action-demo"
                        href={item.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (item.demoUrl === "#") e.preventDefault();
                          playConfirm();
                        }}
                      >
                        <span>PLAY DEMO ▶</span>
                      </a>
                      <a
                        className="p5-action p5-action-repo"
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playConfirm()}
                      >
                        <span>GITHUB ↗</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
