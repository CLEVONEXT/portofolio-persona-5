import React, { createContext, useContext, useEffect, useRef, useState } from "react";

const SoundContext = createContext(null);
const MUTE_KEY = "p5_sfx_muted";

export function SoundProvider({ children }) {
  const [isMuted, setIsMuted] = useState(() => {
    try {
      return localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      return false;
    }
  });

  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const noiseBufRef = useRef(null);
  const unlockedRef = useRef(false);
  const lastHoverRef = useRef(0);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  function ensureCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctxRef.current) {
      const ctx = window.__p5ctx || (window.__p5ctx = new AC());
      ctxRef.current = ctx;
      const master = ctx.createGain();
      master.gain.value = 1;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp);
      comp.connect(ctx.destination);
      masterRef.current = master;

      const noiseBuf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.3), ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noiseBufRef.current = noiseBuf;
    }
    return ctxRef.current;
  }

  function unlock() {
    const ctx = ensureCtx();
    if (!ctx) return;
    unlockedRef.current = true;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
  }

  function run(fn) {
    if (isMutedRef.current || !ctxRef.current) return;
    const ctx = ctxRef.current;
    if (ctx.state === "running") {
      fn(ctx.currentTime + 0.005);
    } else {
      ctx.resume().then(() => fn(ctx.currentTime + 0.005)).catch(() => {});
    }
  }

  function env(g, t, dur, vol) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(vol * 0.01, t + dur * 0.9);
    g.gain.linearRampToValueAtTime(0, t + dur);
  }

  function tone(type, f0, f1, t, dur, vol) {
    const ctx = ctxRef.current;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, dur, vol);
    o.connect(g);
    g.connect(masterRef.current);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noise(filterType, f0, f1, q, t, dur, vol) {
    const ctx = ctxRef.current;
    const s = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    s.buffer = noiseBufRef.current;
    f.type = filterType;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, dur, vol);
    s.connect(f);
    f.connect(g);
    g.connect(masterRef.current);
    s.start(t);
    s.stop(t + dur + 0.02);
  }

  function playHover() {
    unlock();
    const now = performance.now();
    if (now - lastHoverRef.current < 45) return;
    lastHoverRef.current = now;
    run((t) => {
      tone("square", 1500, 2500, t, 0.05, 0.16);
      noise("highpass", 5500, 7000, 0.7, t, 0.02, 0.12);
    });
  }

  function playConfirm() {
    unlock();
    run((t) => {
      noise("bandpass", 4500, 900, 1.1, t, 0.08, 0.4);
      tone("triangle", 987.77, 987.77, t + 0.02, 0.16, 0.26);
      tone("triangle", 1318.51, 1318.51, t + 0.075, 0.105, 0.26);
      tone("sine", 1975.53, 1975.53, t + 0.02, 0.1, 0.07);
    });
  }

  function playBack() {
    unlock();
    run((t) => {
      noise("bandpass", 2400, 300, 0.9, t, 0.14, 0.3);
      tone("triangle", 520, 170, t, 0.14, 0.22);
      tone("sawtooth", 330, 110, t, 0.12, 0.07);
    });
  }

  function playBlip() {
    unlock();
    run((t) => {
      tone("square", 560 + Math.random() * 180, 520, t, 0.03, 0.075);
    });
  }

  function toggleMute() {
    unlock();
    setIsMuted((prev) => {
      const next = !prev;
      if (next) playBack();
      else playConfirm();
      try {
        localStorage.setItem(MUTE_KEY, next ? "1" : "0");
      } catch {}
      return next;
    });
  }

  // Keyboard shortcut M to toggle SFX mute
  useEffect(() => {
    function onKeyDown(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        toggleMute();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Unlock audio on first user interaction
  useEffect(() => {
    const events = ["pointerdown", "keydown", "touchstart", "click"];
    function handleFirstGesture() {
      unlock();
    }
    events.forEach((ev) => document.addEventListener(ev, handleFirstGesture, { capture: true, passive: true }));
    return () => {
      events.forEach((ev) => document.removeEventListener(ev, handleFirstGesture, { capture: true }));
    };
  }, []);

  // Make globally accessible for any native elements or music player
  useEffect(() => {
    window.p5Sfx = {
      hover: playHover,
      confirm: playConfirm,
      back: playBack,
      blip: playBlip,
      toggle: toggleMute,
    };
  }, [isMuted]);

  return (
    <SoundContext.Provider
      value={{
        isMuted,
        toggleMute,
        playHover,
        playConfirm,
        playBack,
        playBlip,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error("useSound must be used within a SoundProvider");
  }
  return ctx;
}
