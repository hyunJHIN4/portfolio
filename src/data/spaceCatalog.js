// Shared star data from the SpaceCatalog API (spacecatalog.org), used by both
// the live sky map in the intro card and the starry page background.
// Downloaded once, then remembered in the visitor's browser for a week.
import { EXTRA_STARS } from "./constellations.js";

export const API = "https://spacecatalog.org/api/v1";
const STAR_CACHE_KEY = "skymap-stars-v2";
const STAR_CACHE_DAYS = 7;

export async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`SpaceCatalog request failed (${res.status})`);
  return res.json();
}

// Keep only what the site needs from a star record
const slimStar = (o) => ({
  slug: o.slug,
  name: o.name,
  mag: o.mag,
  ra: o.epoch_ra_deg ?? o.ra_deg,
  dec: o.epoch_dec_deg ?? o.dec_deg,
  distanceLy: o.distance_ly,
  type: (o.class || "")[0], // first letter of the star type: o b a f g k m (hot blue → cool red)
});

async function downloadStars() {
  try {
    const saved = JSON.parse(localStorage.getItem(STAR_CACHE_KEY));
    if (saved && Date.now() - saved.savedAt < STAR_CACHE_DAYS * 86400000) return saved.stars;
  } catch {
    // no saved copy (or storage is blocked) — download instead
  }

  const list = `${API}/objects?category=star&sort=mag&order=asc&limit=200&epoch=now&frame=date`;
  const pages = await Promise.all([0, 200, 400].map((offset) => getJSON(`${list}&offset=${offset}`)));
  const extras = await Promise.all(EXTRA_STARS.map((slug) => getJSON(`${API}/objects/${slug}?epoch=now&frame=date`)));
  const stars = [...pages.flatMap((page) => page.objects), ...extras]
    .filter((o) => o.ra_deg != null && o.mag != null)
    .map(slimStar);

  try {
    localStorage.setItem(STAR_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), stars }));
  } catch {
    // storage full or blocked — fine, we'll just download again next visit
  }
  return stars;
}

// Both the sky map and the background ask for the stars; this makes sure
// they share a single download.
let pending = null;
export function loadStars() {
  if (!pending) pending = downloadStars().catch((error) => {
    pending = null; // allow a retry later
    throw error;
  });
  return pending;
}
