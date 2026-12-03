import { useEffect, useMemo, useRef } from "react";
import "./Starfield.css";

// Little decorative stars scattered across the whole page background.
// They're painted onto one canvas the size of the window (not thousands of
// separate page elements), so scrolling stays smooth even on long pages.
// They're placed by a fixed "random" recipe (same seed every time), so the
// pattern looks random but never jumps around between visits or refreshes.
//
// To avoid empty patches, the page is divided into a grid of small cells and
// each cell gets its own stars at a random spot inside it.
const COLUMNS = 36; // cells across
const ROWS = 90; // cells down (the page is tall)
const STARS_PER_CELL = 1; // raise for an even denser sky
const BRIGHT_SHARE = 0.08; // portion of slightly larger, brighter stars
const TWINKLE_SHARE = 0.2; // portion of stars that slowly twinkle

function seededRandom(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function makeStars(rows) {
  const random = seededRandom(20261130);
  const stars = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      for (let k = 0; k < STARS_PER_CELL; k++) {
        const bright = random() < BRIGHT_SHARE;
        stars.push({
          left: ((col + random()) / COLUMNS) * 100,
          top: ((row + random()) / rows) * 100,
          size: bright ? 1.8 + random() * 1.2 : 0.8 + random() * 0.9,
          opacity: bright ? 0.75 + random() * 0.25 : 0.3 + random() * 0.45,
          twinkle: random() < TWINKLE_SHARE,
          duration: 3 + random() * 4,
          delay: -random() * 7,
        });
      }
    }
  }
  return stars;
}

const MAIN_PAGE_STARS = makeStars(ROWS);
const TWINKLE_FPS = 20; // how often twinkling stars update (plenty for a slow fade)

// "rows" can be lowered or raised so long and short pages get the same density
export default function Starfield({ rows = ROWS }) {
  const stars = useMemo(() => (rows === ROWS ? MAIN_PAGE_STARS : makeStars(rows)), [rows]);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const page = canvas.parentElement; // stars are spread over this element
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let lastDraw = 0;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now) {
      lastDraw = now;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const box = page.getBoundingClientRect();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fffaf0";
      const seconds = now / 1000;
      for (const s of stars) {
        const y = box.top + (s.top / 100) * box.height;
        if (y < -6 || y > h + 6) continue; // only stars currently on screen
        const x = box.left + (s.left / 100) * box.width;
        let alpha = s.opacity;
        if (s.twinkle && !still) {
          // fades down to a quarter brightness and back, like the old animation
          const phase = ((seconds - s.delay) / s.duration) * Math.PI * 2;
          alpha *= 1 - 0.75 * (0.5 - 0.5 * Math.cos(phase));
        }
        const r = s.size / 2;
        ctx.globalAlpha = alpha * 0.35; // soft glow
        ctx.beginPath();
        ctx.arc(x, y, r + 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Redraw right away when scrolling/resizing; otherwise ~20 times a second for the twinkle
    function loop(now) {
      if (now - lastDraw >= 1000 / TWINKLE_FPS) draw(now);
      frame = still ? 0 : requestAnimationFrame(loop);
    }
    function redrawNow() {
      draw(performance.now());
    }
    function onResize() {
      resize();
      redrawNow();
    }

    resize();
    redrawNow();
    if (!still) frame = requestAnimationFrame(loop);
    window.addEventListener("scroll", redrawNow, { passive: true });
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(redrawNow); // page grows (e.g. images load)
    observer.observe(page);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", redrawNow);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [stars]);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
