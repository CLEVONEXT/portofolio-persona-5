import React, { useState } from "react";
import { Link } from "react-router-dom";
import SubpageHeader from "../components/SubpageHeader";
import BottomHUD from "../components/BottomHUD";
import RansomText from "../components/RansomText";
import ImageModal from "../components/ImageModal";
import { CERTIFICATES } from "../data/portfolioData";
import { useSound } from "../context/SoundContext";

export default function Certificates() {
  const { playHover, playConfirm } = useSound();
  const [modalImage, setModalImage] = useState(null);

  return (
    <div className="p5-theme subpage-body">
      <div className="p5-halftone-bg" aria-hidden="true"></div>
      <SubpageHeader />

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
            {CERTIFICATES.map((item) => (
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
                </div>
              </div>
            ))}
          </div>

          <div className="section-action-center" data-aos="fade-up">
            <Link
              to="/gallery?tab=sertifikat"
              className="p5-btn p5-btn-large"
              onClick={playConfirm}
              onMouseEnter={playHover}
            >
              <span className="p5-btn-text">LIHAT SEMUA SERTIFIKAT DI GALERI ➔</span>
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
