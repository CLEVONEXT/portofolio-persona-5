import React from "react";
import RansomText from "../components/RansomText";
import { usePortfolio } from "../context/PortfolioContext";
import { useSound } from "../context/SoundContext";

export default function TimelineView({ navigateTo }) {
  const { playHover } = useSound();
  const { timeline: TIMELINE_EVENTS } = usePortfolio();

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
            <div className="section-tag-badge">CHRONOLOGY #05</div>
            <h1 className="section-title">
              <RansomText text="TIMELINE" className="ransom-target" seed={54} />
            </h1>
            <div className="section-tape">HEIST RECORDS</div>
          </div>

          <div className="timeline" id="timelineContainer">
            {TIMELINE_EVENTS.map((event) => (
              <div
                key={event.title}
                className="timeline-item"
                data-aos="fade-up"
                onMouseEnter={playHover}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{event.year}</span>
                  <h4>{event.title}</h4>
                  <p>{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
