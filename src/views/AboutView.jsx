import React, { useState, useEffect, useRef } from "react";
import RansomText from "../components/RansomText";
import { usePortfolio } from "../context/PortfolioContext";
import { useSound } from "../context/SoundContext";

const FALLBACK_DIALOGUES = ["Selamat datang di portofolio saya."];

export default function AboutView({ navigateTo }) {
  const { playHover, playBlip, playConfirm } = useSound();
  const { profile } = usePortfolio();
  const dialogues =
    profile?.dialogues && profile.dialogues.length ? profile.dialogues : FALLBACK_DIALOGUES;
  const JRPG_DIALOGUES = dialogues;
  const [lineIndex, setLineIndex] = useState(0);
  const [charPos, setCharPos] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const timerRef = useRef(null);
  const countRef = useRef(0);

  // reset kalau dialog dari database berubah jumlahnya
  useEffect(() => {
    if (lineIndex >= dialogues.length) {
      setLineIndex(0);
      setCharPos(0);
      setIsTyping(true);
    }
  }, [dialogues.length, lineIndex]);

  const currentLine = JRPG_DIALOGUES[lineIndex] ?? JRPG_DIALOGUES[0] ?? "";

  useEffect(() => {
    // Jangan mulai mengetik sebelum teks benar-benar ada (data masih dimuat)
    if (!currentLine) return undefined;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) {
      setCharPos(currentLine.length);
      setIsTyping(false);
      return undefined;
    }

    setCharPos(0);
    setIsTyping(true);
    countRef.current = 0;

    let index = 0;
    function tick() {
      index++;
      setCharPos(index);
      const ch = currentLine[index - 1];
      if (ch && ch !== " " && ++countRef.current % 2 === 0) {
        playBlip();
      }

      if (index < currentLine.length) {
        timerRef.current = setTimeout(tick, /[.,!?:]/.test(ch) ? 150 : 26);
      } else {
        setIsTyping(false);
      }
    }

    timerRef.current = setTimeout(tick, 120);
    return () => clearTimeout(timerRef.current);
  }, [lineIndex, currentLine, playBlip]);

  const advanceDialogue = () => {
    if (isTyping) {
      clearTimeout(timerRef.current);
      setCharPos(currentLine.length);
      setIsTyping(false);
    } else {
      playConfirm();
      setLineIndex((prev) => (prev + 1) % JRPG_DIALOGUES.length);
    }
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
            <div className="section-tag-badge">PROFILE FILE #01</div>
            <h1 className="section-title">
              <RansomText text="ABOUT" className="ransom-target" seed={88} />
            </h1>
            <div className="section-tape">CONFIDENTIAL INTEL</div>
          </div>

          {/* JRPG Dialogue Box */}
          <div className="jrpg-dialog" id="jrpgDialog" data-aos="fade-up">
            <div className="jrpg-portrait" aria-hidden="true">
              <span className="jrpg-frame"></span>
              <img src={profile.cutout} alt="M. Arsyil Afif M." />
            </div>
            <div className="jrpg-name">ARSYIL // CLEVONEXT DEV</div>
            <div
              className={`jrpg-box ${!isTyping ? "is-done" : ""}`}
              role="button"
              tabIndex={0}
              aria-label="Lanjutkan dialog"
              onClick={advanceDialogue}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  advanceDialogue();
                }
              }}
            >
              <p className="jrpg-text" id="jrpgText" aria-live="polite">
                {currentLine.slice(0, charPos)}
              </p>
              <div className="jrpg-foot">
                <span className="jrpg-page" id="jrpgPage">
                  {lineIndex + 1}/{JRPG_DIALOGUES.length}
                </span>
                <button
                  type="button"
                  className="jrpg-next"
                  id="jrpgNext"
                  onClick={(e) => {
                    e.stopPropagation();
                    advanceDialogue();
                  }}
                  onMouseEnter={playHover}
                >
                  {!isTyping && lineIndex === JRPG_DIALOGUES.length - 1 ? "REPLAY ↺" : "NEXT ▶"}
                </button>
              </div>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-card p5-box" data-aos="fade">
              <p className="about-bio">
                Saya <strong>M.ARSYIL AFIF M.</strong>, seorang pelajar <em>SMK Krian 1 Sidoarjo</em> 
                 a technology enthusiast and student at SMK Krian 1 Sidoarjo, 
                 specializing in Mobile Robotics, Software & Web Development, and Cloud Computing. Focused on bridging hardware 
                 automation with scalable software architecture, I am committed to engineering efficient, reliable,
                  and impactful digital solutions.
              </p>
            </div>

            <div className="about-highlights-col" data-aos="fade-left">
              <div className="highlight-item p5-box" onMouseEnter={playHover}>
                <div className="highlight-icon"></div>
                <div className="highlight-info">
                  <span className="highlight-label">INSTITUSI</span>
                  <span className="highlight-val">SMK Krian 1 Sidoarjo</span>
                </div>
              </div>

              <div className="highlight-item p5-box" onMouseEnter={playHover}>
                <div className="highlight-icon"></div>
                <div className="highlight-info">
                  <span className="highlight-label">CORE STACK</span>
                  <span className="highlight-val">MOBILE ROBOTICS • WEBSITE DEVELOPMENT • CLOUD COMPUTING</span>
                </div>
              </div>

              <div className="highlight-item p5-box" onMouseEnter={playHover}>
                <div className="highlight-icon"></div>
                <div className="highlight-info">
                  <span className="highlight-label">MAIN FOCUS</span>
                  <span className="highlight-val">Creative Web Development & ROBOTIC EMBEDDING</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
