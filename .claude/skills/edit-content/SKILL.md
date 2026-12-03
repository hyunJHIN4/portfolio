---
name: edit-content
description: Use when the site's owner (Hyunjin, who is not a developer) asks to change anything on the portfolio site that isn't code structure or layout — wording, bio text, project cards, images, resume, contact links, nav labels, colors. Triggers on requests like "update my bio", "add a project", "change my resume", "swap this photo", "update my LinkedIn", "change the colors".
---

# Editing site content

This is a React + Vite portfolio site. The person asking for a change is
likely **not a developer** — they want their request handled, not a
tutorial. Make the edit yourself, then tell them in one or two plain
sentences what you changed. Don't explain React, Vite, or JSX unless they
ask.

After any content edit, run `npm run build` to confirm nothing broke, then
report success in plain terms (not "the build passed" — just confirm the
change is live/ready).

## Where things live

| They want to change... | Edit this |
|---|---|
| The greeting text in the big intro card at the top | `src/components/Hero.jsx` — plain text inside the `<p>` tags |
| The picture in the intro card | Drop the image into `public/images/`, then set `HERO_IMAGE` at the top of `src/components/Hero.jsx` to `"images/<filename>"` |
| Their name in the header | `src/components/NavBar.jsx` — the `<h1>` text |
| The "UX Research Projects" cards (title, description, tags, image, "Read more" link) | `src/data/portfolioCards.js` — a plain array, already commented for non-developers |
| A project's photo | Drop the image file into `public/images/`, then point `image:` at its filename in `src/data/portfolioCards.js` (no leading slash, e.g. `"images/my-project.jpg"`) |
| Adding or removing a project card | Add/remove an object in the `portfolioCards` array in `src/data/portfolioCards.js`, same shape as the existing ones |
| A project's case-study page (the page "Read more" opens, e.g. `/portfolio/TTRWebsite`) | `src/data/projectPages.js` — the summary facts and the sections (heading + paragraphs). The title, description, tags and picture at the top come from the card in `portfolioCards.js`. A brand-new project page also needs its own folder with an `index.html` (copy `TTRWebsite/index.html`) and an entry in `vite.config.js` |
| Their resume PDF | Replace `public/resume.pdf` with the new file, keeping the exact filename `resume.pdf` — no code changes needed |
| Contact links (LinkedIn, etc.) | `src/components/Contact.jsx` — the `LINKEDIN_URL` constant near the top (shown as a button under the intro text in the Contact section) |
| Where contact form submissions go | `src/components/Contact.jsx` — the `FORMSPREE_ENDPOINT` constant |
| Nav labels and links ("Works", "Resume", "Contact") | `src/components/NavBar.jsx` — the `LINKS` array (`label` is the text, `href` is where it goes) |
| Section headings (e.g. "UX Research Projects") | `src/components/Highlights.jsx`, `Resume.jsx`, `Contact.jsx` — the text inside each `<SectionHeading>` |
| Google Analytics ID (turn visitor tracking on/off) | `src/analytics.js` — the `GA_MEASUREMENT_ID` constant ("G-..."; empty turns it off) |
| The browser tab title | `index.html` — the `<title>` tag |
| Colors / overall palette | `src/index.css` — the `:root { --color-... }` block at the top. Every component references these tokens, so changing a value here updates it everywhere it's used |

## Images

- Real project photos go in `public/images/`. Keep them reasonably sized
  (aim for well under 500KB — resize/compress large phone photos before
  adding them) so the site stays fast. If a tool for resizing isn't
  available in the environment, say so rather than shipping a multi-MB
  image.
- Reference them from `src/data/portfolioCards.js` as `images/<filename>`
  (no leading slash) — the site is deployed under a subpath, so a leading
  slash will silently break the image.

## Guardrails

- Don't touch layout, component structure, or CSS positioning for a
  content-only request — only change the text/data/asset being asked
  about.
- If a request is ambiguous (e.g. "update my project" with no detail),
  ask what specifically should change rather than guessing.
- Always verify with `npm run build` before calling it done.
