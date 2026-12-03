import { useEffect, useRef, useState } from "react";
import { CONSTELLATIONS } from "../data/constellations.js";
import { API, getJSON, loadStars } from "../data/spaceCatalog.js";
import "./SkyMap.css";

// A live map of the sky above Atlanta.
//
// Where the data comes from: the SpaceCatalog API (spacecatalog.org) —
//   • the ~600 brightest stars: positions + brightness (downloaded once,
//     then remembered in the browser for a week)
//   • the Sun, Moon and planets: where they are right now (every 5 minutes)
//   • the Moon's phase (every hour)
// Between downloads, the map turns the sky every second using Earth's
// rotation, so the stars drift smoothly in step with the clock.
//
// The circle is the whole sky as if you were lying on your back looking up:
// the center is straight overhead and the edge is the horizon. North is at
// the top and east is on the LEFT (the sky is a mirror image of a ground map).
const PLACE = { name: "Atlanta, GA", fullName: "Atlanta, Georgia", lat: 33.749, lon: -84.388, timeZone: "America/New_York" };

const RAD = Math.PI / 180;
const sin = (d) => Math.sin(d * RAD);
const cos = (d) => Math.cos(d * RAD);
const norm = (d) => ((d % 360) + 360) % 360;

// ---------- Getting the data ----------

// Sun, Moon and planets currently above the horizon
async function loadSolarSystem() {
  const data = await getJSON(`${API}/visible?lat=${PLACE.lat}&lon=${PLACE.lon}&min_alt=0&limit=100`);
  return {
    sunAlt: data.sun.altitude_deg,
    bodies: data.objects
      .filter((o) => o.ephemeris)
      .map((o) => ({ slug: o.slug, name: o.name, mag: o.mag, ra: o.ra_deg, dec: o.dec_deg })),
  };
}

async function loadMoonPhase() {
  const data = await getJSON(`${API}/ephemeris?object=moon&lat=${PLACE.lat}&lon=${PLACE.lon}&window=24h&step_min=120`);
  return {
    lit: data.moon.illumination,
    waxing: data.moon.phase_deg < 180,
    name: data.moon.phase_name,
  };
}

// Runs a loader now and then every `everyMs`; keeps the last good result
function useRefreshing(loader, everyMs) {
  const [state, setState] = useState({ data: null, error: null });
  useEffect(() => {
    let alive = true;
    const run = () =>
      loader()
        .then((data) => alive && setState({ data, error: null }))
        .catch((error) => alive && setState((s) => ({ data: s.data, error })));
    run();
    const id = everyMs ? setInterval(run, everyMs) : null;
    return () => {
      alive = false;
      if (id) clearInterval(id);
    };
  }, [loader, everyMs]);
  return state;
}

// ---------- Turning sky positions into a picture ----------

// Sky angle overhead right now at our longitude (local sidereal time), degrees
function localSiderealDeg(date) {
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545.0;
  return norm(280.46061837 + 360.98564736629 * d + PLACE.lon);
}

// Sky position (RA/Dec, degrees) → altitude/azimuth above Atlanta
function toHorizon(ra, dec, lst) {
  const lat = PLACE.lat;
  const ha = lst - ra;
  const alt = Math.asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(ha)) / RAD;
  const az = norm(Math.atan2(-sin(ha) * cos(dec), cos(lat) * sin(dec) - sin(lat) * cos(dec) * cos(ha)) / RAD);
  return { alt, az };
}

// "ink" is the color of the star dots, lines and names: dark navy on the
// bright daytime sky so they stay readable, pale lilac/white at night.
const NIGHT_INK = { ink: "226, 202, 255", starColor: "#fffdf6" };

function skyLook(sunAlt) {
  if (sunAlt > 0) return { top: "#5b8fd6", edge: "#a9c8ef", starAlpha: 0.8, ink: "22, 30, 72", starColor: "#18204d", day: true, label: "Daytime — the stars are up there, hidden by sunlight" };
  if (sunAlt > -6) return { top: "#24386e", edge: "#d08a6a", starAlpha: 0.45, ...NIGHT_INK, label: "Twilight" };
  if (sunAlt > -12) return { top: "#121a45", edge: "#3a3f78", starAlpha: 0.75, ...NIGHT_INK, label: "Evening twilight" };
  if (sunAlt > -18) return { top: "#0b1030", edge: "#232659", starAlpha: 0.9, ...NIGHT_INK, label: "Night" };
  return { top: "#060920", edge: "#1b1d48", starAlpha: 1, ...NIGHT_INK, label: "Night" };
}

const PLANET_COLORS = {
  mercury: "#d9cfc4",
  venus: "#fff3d6",
  mars: "#ff9c7a",
  jupiter: "#ffe2b8",
  saturn: "#f3dca0",
  uranus: "#bfeef0",
  neptune: "#9ab8ff",
};

// Distance from the circle's center to the nearest point of a box
function distanceToBox(cx, cy, box) {
  const x = Math.min(Math.max(cx, box.left), box.right);
  const y = Math.min(Math.max(cy, box.top), box.bottom);
  return Math.hypot(cx - x, cy - y);
}

// Draws the map. Returns true when the status text along the bottom would run
// across the sky if it were on one line, so it should be split into lines.
function drawSky(canvas, { stars, bodies, moonPhase, lst, look }) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return false;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // When the title and clock are stacked on top of the map (narrow box),
  // keep the circle below them and above the footer text.
  const box = canvas.parentElement;
  const caption = box.querySelector(".skymap-when");
  const footer = box.querySelector(".skymap-footer");
  const stacked = caption && getComputedStyle(caption).position === "absolute" && caption.offsetLeft < w / 2;
  const top = stacked ? caption.offsetTop + caption.offsetHeight + 6 : 0;
  const bottom = stacked ? h - footer.offsetTop + 4 : 0;
  const cx = w / 2;
  const cy = top + (h - top - bottom) / 2;
  let R = Math.min(w, h - top - bottom) / 2 - 26;

  // Status text in the bottom-left corner. Work out where it would sit as a
  // single line; if that crosses the sky, it gets split into short lines.
  const note = box.querySelector(".skymap-note");
  let splitNote = false;
  if (note && !stacked && getComputedStyle(footer).position === "absolute") {
    const canvasRect = canvas.getBoundingClientRect();
    const noteRect = note.getBoundingClientRect();
    const cs = getComputedStyle(note);
    const measure = canvas.getContext("2d");
    measure.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const oneLineWidth = measure.measureText(note.dataset.full ?? note.textContent).width;
    const lineHeight = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
    const left = noteRect.left - canvasRect.left;
    const noteBottom = noteRect.bottom - canvasRect.top;
    const oneLine = {
      left,
      right: Math.min(left + oneLineWidth, footer.offsetLeft + footer.offsetWidth),
      top: noteBottom - lineHeight,
      bottom: noteBottom,
    };
    splitNote = distanceToBox(cx, cy, oneLine) < R + 4;
    // Once split, shrink the circle a little if the lines still touch it
    if (note.classList.contains("is-split")) {
      const lines = {
        left,
        right: noteRect.right - canvasRect.left,
        top: noteRect.top - canvasRect.top,
        bottom: noteBottom,
      };
      R = Math.min(R, distanceToBox(cx, cy, lines) - 6);
    }
  }

  // Altitude/azimuth → point inside the circle (north up, east left)
  const project = ({ alt, az }) => {
    const r = (R * (90 - alt)) / 90;
    return [cx - r * sin(az), cy - r * cos(az)];
  };

  // Sky dome
  const dome = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  dome.addColorStop(0, look.top);
  dome.addColorStop(0.75, look.top);
  dome.addColorStop(1, look.edge);
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = dome;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  // Faint rings at 30° and 60° above the horizon
  ctx.strokeStyle = `rgba(${look.ink}, ${look.day ? 0.14 : 0.08})`;
  ctx.lineWidth = 1;
  for (const alt of [30, 60]) {
    ctx.beginPath();
    ctx.arc(cx, cy, (R * (90 - alt)) / 90, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (stars) {
    const placed = new Map();
    for (const star of stars) placed.set(star.slug, { ...star, ...toHorizon(star.ra, star.dec, lst) });

    // Constellation lines
    ctx.strokeStyle = `rgba(${look.ink}, ${(look.day ? 0.45 : 0.32) * look.starAlpha})`;
    ctx.lineWidth = 1;
    for (const chain of CONSTELLATIONS) {
      for (let i = 0; i < chain.length - 1; i++) {
        const a = placed.get(chain[i]);
        const b = placed.get(chain[i + 1]);
        if (!a || !b || a.alt < -3 || b.alt < -3) continue;
        const [x1, y1] = project(a);
        const [x2, y2] = project(b);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    // Stars (bigger = brighter)
    const labels = [];
    for (const star of placed.values()) {
      if (star.alt < 0) continue;
      const [x, y] = project(star);
      const size = Math.max(0.6, (4.6 - star.mag) * 0.62);
      ctx.globalAlpha = look.starAlpha;
      if (star.mag < 1.5 && !look.day) {
        const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 3.2);
        glow.addColorStop(0, "rgba(255, 255, 255, 0.35)");
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = look.starColor;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      if (star.mag < 1.0 || star.slug === "polaris") labels.push({ x, y, size, mag: star.mag, name: star.name });
    }
    ctx.globalAlpha = 1;

    // Names of the brightest stars. Some bright "stars" are really pairs
    // listed separately (like Capella), so only the brighter one is named.
    ctx.font = '500 11px "Inter", system-ui, sans-serif';
    ctx.fillStyle = `rgba(${look.ink}, ${Math.max(0.35, look.starAlpha * (look.day ? 1 : 0.85))})`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    const named = [];
    for (const label of labels.sort((a, b) => a.mag - b.mag)) {
      if (named.some((n) => Math.hypot(n.x - label.x, n.y - label.y) < 14)) continue;
      named.push(label);
      ctx.fillText(label.name, label.x + label.size + 5, label.y);
    }
  }

  for (const body of bodies) {
    const where = toHorizon(body.ra, body.dec, lst);
    if (where.alt < 0) continue;
    const [x, y] = project(where);

    if (body.slug === "sun") {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 28);
      glow.addColorStop(0, "rgba(255, 236, 170, 0.9)");
      glow.addColorStop(1, "rgba(255, 236, 170, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff4cc";
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
    } else if (body.slug === "moon") {
      const r = 9;
      const lit = moonPhase?.lit ?? 1;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
      glow.addColorStop(0, `rgba(240, 236, 255, ${0.35 * lit})`);
      glow.addColorStop(1, "rgba(240, 236, 255, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, r * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(70, 64, 100, 0.9)"; // dark part of the Moon
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      // Lit part: half the disc on the sunny side, plus or minus an ellipse
      const side = moonPhase && !moonPhase.waxing ? -1 : 1;
      const offset = side * r * (1 - 2 * lit);
      ctx.fillStyle = "#f4f0ff";
      ctx.beginPath();
      ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, side < 0);
      ctx.ellipse(x, y, Math.abs(offset), r, 0, Math.PI / 2, -Math.PI / 2, offset > 0);
      ctx.fill();
    } else {
      // Planets: a small colored dot with its name
      ctx.globalAlpha = Math.max(0.5, look.starAlpha);
      ctx.fillStyle = PLANET_COLORS[body.slug] ?? "#ffffff";
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, Math.PI * 2);
      ctx.fill();
      if (look.day) {
        // dark outline + dark name so the pale planet colors show on blue sky
        ctx.strokeStyle = `rgb(${look.ink})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = `rgb(${look.ink})`;
      }
      ctx.font = '600 11px "Inter", system-ui, sans-serif';
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      ctx.fillText(body.name, x + 8, y);
      ctx.globalAlpha = 1;
    }
  }

  ctx.restore();

  // Horizon edge + compass letters
  ctx.strokeStyle = "rgba(197, 173, 231, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = '600 12px "Inter", system-ui, sans-serif';
  ctx.fillStyle = "#e2caff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const [letter, az] of [["N", 0], ["E", 90], ["S", 180], ["W", 270]]) {
    ctx.fillText(letter, cx - (R + 14) * sin(az), cy - (R + 14) * cos(az));
  }
  return splitNote;
}

// ---------- The component ----------

const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: PLACE.timeZone,
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});
const clockFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: PLACE.timeZone,
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  timeZoneName: "short",
});

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function SkyMap({ className = "" }) {
  const canvasRef = useRef(null);
  const [now, setNow] = useState(() => new Date());
  const [splitNote, setSplitNote] = useState(false);

  const stars = useRefreshing(loadStars, 0);
  const solar = useRefreshing(loadSolarSystem, 5 * 60 * 1000);
  const moon = useRefreshing(loadMoonPhase, 60 * 60 * 1000);

  // Clock ticks every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const lst = localSiderealDeg(now);
  const bodies = solar.data?.bodies ?? [];
  const sun = bodies.find((b) => b.slug === "sun");
  const sunAlt = sun ? toHorizon(sun.ra, sun.dec, lst).alt : solar.data?.sunAlt ?? -90;
  const look = skyLook(sunAlt);
  const moonBody = bodies.find((b) => b.slug === "moon");
  const moonUp = moonBody && toHorizon(moonBody.ra, moonBody.dec, lst).alt > 0;
  const planetsUp = bodies
    .filter((b) => b.slug !== "sun" && b.slug !== "moon" && toHorizon(b.ra, b.dec, lst).alt > 0)
    .map((b) => b.name);

  // Redraw every tick and whenever the box changes size
  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = { stars: stars.data, bodies, moonPhase: moon.data, lst, look };
    const draw = () => setSplitNote(drawSky(canvas, scene));
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }); // runs after every render (once a second)

  const failed = (!stars.data && stars.error) || (!solar.data && solar.error);
  const loading = !failed && (!stars.data || !solar.data);

  // The status is made of short pieces: one line, or one piece per line
  let statusParts;
  if (failed) statusParts = ["Couldn’t reach the star catalog right now — try refreshing in a minute"];
  else if (loading) statusParts = ["Loading tonight’s sky…"];
  else {
    const moonNote = moonUp
      ? `${moon.data ? capitalize(moon.data.name) : "The Moon"} is up`
      : "Moon is below the horizon";
    statusParts = [look.label, moonNote];
    if (planetsUp.length) statusParts.push(`${planetsUp.join(", ")} visible`);
  }
  const status = statusParts.join(" · ");

  return (
    <div className={`skymap ${className}`}>
      <canvas
        ref={canvasRef}
        className="skymap-canvas"
        role="img"
        aria-label={`Live map of the sky above ${PLACE.name} on ${dateFormat.format(now)}. ${status}.`}
      />
      <p className="skymap-place">
        The sky above me right now in:
        <br />
        {PLACE.fullName}
      </p>
      <div className="skymap-when">
        <p className="skymap-date">{dateFormat.format(now)}</p>
        <p className="skymap-time">{clockFormat.format(now)}</p>
      </div>
      <div className="skymap-footer">
        <p className={`skymap-note${splitNote ? " is-split" : ""}`} data-full={status}>
          {splitNote
            ? statusParts.map((part) => (
                <span key={part} className="skymap-note-line">
                  {part}
                </span>
              ))
            : status}
        </p>
        <p className="skymap-credit">
          Sky data:{" "}
          <a href="https://spacecatalog.org" target="_blank" rel="noreferrer">
            SpaceCatalog
          </a>{" "}
          (HYG Database, CC BY-SA 4.0)
        </p>
      </div>
    </div>
  );
}
