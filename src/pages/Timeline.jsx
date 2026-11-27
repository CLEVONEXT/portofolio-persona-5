import React from "react";
import SubpageHeader from "../components/SubpageHeader";
import BottomHUD from "../components/BottomHUD";
import RansomText from "../components/RansomText";
import { TIMELINE_EVENTS } from "../data/portfolioData";
import { useSound } from "../context/SoundContext";

export default function Timeline() {
  const { playHover } = useSound();

  return (
    <div className="p5-theme subpage-body timeline-page">
      <div className="p5-halftone-bg" aria-hidden="true"></div>
      <SubpageHeader />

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

      <BottomHUD />
    </div>
  );
}
