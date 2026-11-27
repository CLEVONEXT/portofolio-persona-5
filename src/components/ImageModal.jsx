import React, { useEffect } from "react";
import { useSound } from "../context/SoundContext";

export default function ImageModal({ isOpen, onClose, imageSrc, title = "Preview Gambar" }) {
  const { playBack } = useSound();

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        playBack();
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, playBack]);

  if (!isOpen || !imageSrc) return null;

  return (
    <div
      className="p5-modal"
      style={{ display: "flex" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playBack();
          onClose();
        }
      }}
    >
      <div className="p5-modal-dialog">
        <button
          type="button"
          className="p5-close-btn"
          onClick={() => {
            playBack();
            onClose();
          }}
          title="Close [ESC]"
        >
          &times;
        </button>
        <div className="p5-modal-content">
          <img
            src={imageSrc}
            alt={title}
            className="p5-modal-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
