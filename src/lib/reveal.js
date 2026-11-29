/**
 * Pengganti ringan untuk AOS (~1 KB vs ~14 KB).
 *
 * Membaca atribut `data-aos` yang sudah dipakai di seluruh komponen
 * (fade, fade-up, fade-right, fade-left, zoom-in) lalu memicu animasi
 * saat elemen masuk viewport.
 *
 * CSS-nya ada di bawah (disuntik sekali), jadi tidak perlu file terpisah.
 */

const STYLE_ID = "p5-reveal-styles";

const CSS = `
[data-aos] {
  opacity: 0;
  transition-property: opacity, transform;
  transition-duration: 700ms;
  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: opacity, transform;
}
[data-aos="fade-up"]    { transform: translateY(26px); }
[data-aos="fade-down"]  { transform: translateY(-26px); }
[data-aos="fade-right"] { transform: translateX(-30px); }
[data-aos="fade-left"]  { transform: translateX(30px); }
[data-aos="zoom-in"]    { transform: scale(0.94); }
[data-aos="fade"]       { transform: none; }

[data-aos].aos-revealed {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  [data-aos] {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
`;

let observer = null;
let started = false;

function ensureStyles() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
}

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        const delay = Number(el.dataset.aosDelay || 0);
        const duration = Number(el.dataset.aosDuration || 0);
        if (duration) el.style.transitionDuration = `${duration}ms`;
        if (delay) {
          setTimeout(() => el.classList.add("aos-revealed"), delay);
        } else {
          el.classList.add("aos-revealed");
        }
        observer.unobserve(el);
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
  );
  return observer;
}

/** Amati semua elemen [data-aos] yang belum ter-reveal. */
export function refreshReveal() {
  if (typeof window === "undefined") return;
  ensureStyles();

  const els = document.querySelectorAll("[data-aos]:not(.aos-revealed)");
  if (!els.length) return;

  // Kalau IntersectionObserver tidak didukung, tampilkan semua
  if (typeof IntersectionObserver === "undefined") {
    els.forEach((el) => el.classList.add("aos-revealed"));
    return;
  }

  const io = getObserver();
  els.forEach((el) => io.observe(el));
}

/**
 * Amati perubahan DOM supaya elemen yang muncul belakangan
 * (mis. halaman lazy-load via React.lazy/Suspense) tetap ter-reveal.
 */
function startMutationWatch() {
  if (typeof MutationObserver === "undefined") return;
  if (startMutationWatch.started) return;
  startMutationWatch.started = true;

  let queued = false;
  const mo = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      refreshReveal();
    });
  });

  mo.observe(document.body, { childList: true, subtree: true });

  // Jaring pengaman: apa pun yang belum ter-reveal setelah 1.5s ditampilkan.
  // Konten tidak boleh pernah tersembunyi permanen karena animasi.
  setTimeout(() => {
    document
      .querySelectorAll("[data-aos]:not(.aos-revealed)")
      .forEach((el) => {
        const b = el.getBoundingClientRect();
        // hanya yang berada di dalam / di atas viewport
        if (b.top < window.innerHeight * 1.5) el.classList.add("aos-revealed");
      });
  }, 1500);
}

/** Inisialisasi sekali (idempoten). */
export function initReveal() {
  if (started) {
    refreshReveal();
    return;
  }
  started = true;
  ensureStyles();
  startMutationWatch();
  refreshReveal();
}
