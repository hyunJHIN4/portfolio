import "./Starfield.css";

// Little decorative stars scattered across the whole page background.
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

const random = seededRandom(20261130);
const STARS = [];
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLUMNS; col++) {
    for (let k = 0; k < STARS_PER_CELL; k++) {
      const bright = random() < BRIGHT_SHARE;
      STARS.push({
        left: ((col + random()) / COLUMNS) * 100,
        top: ((row + random()) / ROWS) * 100,
        size: bright ? 1.8 + random() * 1.2 : 0.8 + random() * 0.9,
        opacity: bright ? 0.75 + random() * 0.25 : 0.3 + random() * 0.45,
        twinkle: random() < TWINKLE_SHARE,
        duration: 3 + random() * 4,
        delay: -random() * 7,
      });
    }
  }
}

export default function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {STARS.map((s, i) => (
        <span
          key={i}
          className={`starfield-star${s.twinkle ? " is-twinkling" : ""}`}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            "--star-opacity": s.opacity,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
