import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSound } from "../context/SoundContext";

export default function SubpageHeader({ role = "ARSYIL · SOFTWARE ENGINEERING" }) {
  const navigate = useNavigate();
  const { playBack } = useSound();

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        // If modal is open, let modal handle it
        const hasOpenModal = document.querySelector('.p5-modal[style*="display: flex"]');
        if (!hasOpenModal) {
          playBack();
          navigate("/");
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate, playBack]);

  return (
    <header className="p5-subpage-header">
      <div className="subpage-header-container">
        <div className="header-left">
          <div className="tag tag-brand">PORTFOLIO <span>//</span> ARSYIL</div>
          <Link
            to="/"
            className="p5-back-button"
            title="Kembali ke Menu Utama [ESC]"
            onClick={() => playBack()}
          >
            <span className="back-arrow" aria-hidden="true"><i></i></span>
            <span className="back-label">BACK TO MENU</span>
            <kbd className="esc-badge">[ESC] BACK</kbd>
          </Link>
        </div>
        <div className="tag tag-role">{role}</div>
      </div>
    </header>
  );
}
