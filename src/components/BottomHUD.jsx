import React, { useEffect, useState } from "react";
import { useSound } from "../context/SoundContext";

export default function BottomHUD({ isHome = false }) {
  const { isMuted, toggleMute } = useSound();

  const [timeStr, setTimeStr] = useState("--:--:--");
  const [dateStr, setDateStr] = useState("---");

  useEffect(() => {
    const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    function updateClock() {
      const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
      const hours = String(now.getHours()).padStart(2, "0");
      const mins = String(now.getMinutes()).padStart(2, "0");
      const secs = String(now.getSeconds()).padStart(2, "0");
      setTimeStr(`${hours}:${mins}:${secs}`);

      const dayName = days[now.getDay()];
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const date = String(now.getDate()).padStart(2, "0");
      setDateStr(`${dayName} ${month}/${date}`);
    }

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p5-hud-bottom-bar">
      <div className="hints hud-controls-left">
        <span aria-hidden="true"><kbd>↑↓</kbd> SELECT</span>
        <span aria-hidden="true"><kbd>ENTER</kbd> CONFIRM</span>
        {!isHome && <span aria-hidden="true"><kbd>ESC</kbd> BACK</span>}
        <button
          type="button"
          className={`sfx-toggle ${isMuted ? "is-off" : ""}`}
          onClick={toggleMute}
          aria-pressed={!isMuted}
          aria-label={`Efek suara: ${isMuted ? "mati" : "aktif"} (tekan M untuk mengubah)`}
        >
          <kbd>M</kbd> SFX: <b className="sfx-state">{isMuted ? "OFF" : "ON"}</b>
        </button>
      </div>
      <div className="status" aria-hidden="true">
        <span>{timeStr}</span>
        <span className="wib">WIB</span>
        <span className="dash">—</span>
        <span>{dateStr}</span>
      </div>
    </div>
  );
}
