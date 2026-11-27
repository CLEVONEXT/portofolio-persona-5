import React, { useState } from "react";
import { Link } from "react-router-dom";
import SubpageHeader from "../components/SubpageHeader";
import BottomHUD from "../components/BottomHUD";
import RansomText from "../components/RansomText";
import ImageModal from "../components/ImageModal";
import { PROJECTS } from "../data/portfolioData";
import { useSound } from "../context/SoundContext";

export default function Projects() {
  const { playHover, playConfirm } = useSound();
  const [modalImage, setModalImage] = useState(null);

  return (
    <div className="p5-theme subpage-body">
      <div className="p5-halftone-bg" aria-hidden="true"></div>
      <SubpageHeader />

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
            {PROJECTS.map((item) => (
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
                    setModalImage(item.image);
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
            <Link
              to="/gallery?tab=proyek"
              className="p5-btn p5-btn-large"
              onClick={playConfirm}
              onMouseEnter={playHover}
            >
              <span className="p5-btn-text">BUKA SEMUA PROYEK DI GALERI ➔</span>
            </Link>
          </div>
        </div>
      </main>

      <ImageModal
        isOpen={Boolean(modalImage)}
        imageSrc={modalImage}
        onClose={() => setModalImage(null)}
      />

      <BottomHUD />
    </div>
  );
}
