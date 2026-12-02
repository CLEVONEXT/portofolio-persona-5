import React from "react";
import RansomText from "../components/RansomText";
import { usePortfolio } from "../context/PortfolioContext";
import { useSound } from "../context/SoundContext";

export default function ProjectsView({ navigateTo, onOpenModal }) {
  const { playHover, playConfirm } = useSound();
  const { projects: PROJECTS } = usePortfolio();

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
            <div className="section-tag-badge">MISSION LOG #03</div>
            <h1 className="section-title">
              <RansomText text="PROJECTS" className="ransom-target" seed={77} />
            </h1>
            <div className="section-tape">TARGET CLEARED</div>
          </div>
          <p className="section-subtitle" data-aos="fade">
            Hasil eksperimen dan latihan coding yang telah diselesaikan.
          </p>

          <div id="proyek-list" className="p5-cards-grid">
            {PROJECTS.length === 0 ? (
              <p className="section-subtitle">Belum ada proyek yang ditampilkan.</p>
            ) : PROJECTS.map((item) => (
              <div
                key={item.id}
                className="project-card p5-box"
                data-aos="zoom-in"
                onMouseEnter={playHover}
              >
                <div className="card-top-bar">
                  <span>TARGET MISSION</span>
                  <span className="card-stamp-mini">CLEARED</span>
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
                </div>
              </div>
            ))}
          </div>

          <div className="section-action-center" data-aos="fade-up">
            <button
              type="button"
              className="p5-btn p5-btn-large"
              onClick={() => navigateTo("gallery", "proyek")}
              onMouseEnter={playHover}
            >
              <span className="p5-btn-text">BUKA SEMUA PROYEK DI GALERI ➔</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
