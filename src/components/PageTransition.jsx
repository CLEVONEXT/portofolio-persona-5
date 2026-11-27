import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const P5_TRANSITION_MS = 550;
const P5_ENTER_ORIGIN = { x: 0, y: 100 }; // bottom left

export default function PageTransition() {
  const location = useLocation();
  const overlayRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (calm) {
      overlay.style.visibility = "hidden";
      return;
    }

    // On initial mount or route change:
    // Enter animation: circle(150% at 0% 100%) -> circle(0% at 0% 100%)
    overlay.classList.remove("is-animating");
    overlay.style.visibility = "visible";
    overlay.style.pointerEvents = "none";
    overlay.style.clipPath = `circle(150% at ${P5_ENTER_ORIGIN.x}% ${P5_ENTER_ORIGIN.y}%)`;

    void overlay.offsetWidth; // force reflow

    const timerRaf = requestAnimationFrame(() => {
      overlay.classList.add("is-animating");
      overlay.style.clipPath = `circle(0% at ${P5_ENTER_ORIGIN.x}% ${P5_ENTER_ORIGIN.y}%)`;
    });

    const timerEnd = setTimeout(() => {
      overlay.classList.remove("is-animating");
      overlay.style.visibility = "hidden";
    }, P5_TRANSITION_MS + 60);

    isFirstRender.current = false;

    return () => {
      cancelAnimationFrame(timerRaf);
      clearTimeout(timerEnd);
    };
  }, [location.pathname]);

  return (
    <div
      ref={overlayRef}
      className="p5-page-transition-overlay p5-fx-keep"
      aria-hidden="true"
    />
  );
}
