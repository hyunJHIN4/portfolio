import { useEffect, useLayoutEffect, useRef, useState } from "react";
import NavBar from "./NavBar.jsx";
import Starfield from "./Starfield.jsx";
import SideNav from "./SideNav.jsx";
import powerLines from "../assets/power-lines.svg";
import "../App.css";
import "./ProjectPage.css";

const HOME = import.meta.env.BASE_URL; // the main portfolio page

// "Background and Problem" → "background-and-problem" (used for #links)
const toId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// A grid of screen previews. Clicking one opens a pop-up with the whole
// screen (scroll inside it for tall pages); arrows step through the set.
function Gallery({ title, addresses, images }) {
  const [open, setOpen] = useState(null); // index of the screen being shown
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    dialog.querySelector(".lightbox-scroll").scrollTop = 0;
    document.documentElement.classList.add("has-lightbox"); // stop the page behind from scrolling
    return () => document.documentElement.classList.remove("has-lightbox");
  }, [open]);

  const step = (by) => setOpen((i) => (i + by + images.length) % images.length);
  const current = open === null ? null : images[open];

  return (
    <div className="project-gallery">
      <h4 className="project-subheading">{title}</h4>
      {addresses && (
        <p className="project-gallery-addresses">
          <span>Design implication:</span> {addresses}
        </p>
      )}
      <ul className="project-gallery-grid">
        {images.map(({ image, caption }, i) => (
          <li key={image}>
            <a
              href={`${HOME}${image}`}
              aria-label={`${caption} (opens a larger view)`}
              onClick={(e) => {
                e.preventDefault();
                setOpen(i);
              }}
            >
              <img src={`${HOME}${image}`} alt="" loading="lazy" decoding="async" />
            </a>
            <span className="project-gallery-caption">{caption}</span>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? `${title}: ${current.caption}` : title}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)} // click outside closes
        onKeyDown={(e) => {
          if (images.length > 1 && e.key === "ArrowRight") step(1);
          if (images.length > 1 && e.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <div className="lightbox-panel">
            <div className="lightbox-bar">
              <p className="lightbox-caption">
                <strong>{title}</strong> · {current.caption}
                {images.length > 1 && (
                  <span className="lightbox-count">
                    {" "}
                    ({open + 1} of {images.length})
                  </span>
                )}
              </p>
              <button type="button" className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">
                ✕
              </button>
            </div>
            <div className="lightbox-scroll" tabIndex={0}>
              <img src={`${HOME}${current.image}`} alt={`${title}: ${current.caption}`} />
            </div>
            {images.length > 1 && (
              <>
                <button type="button" className="lightbox-arrow lightbox-prev" onClick={() => step(-1)} aria-label="Previous screen">
                  ‹
                </button>
                <button type="button" className="lightbox-arrow lightbox-next" onClick={() => step(1)} aria-label="Next screen">
                  ›
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}

// One piece of a section: see the list of kinds at the top of projectPages.js
function Block({ block }) {
  if (block.subheading) return <h4 className="project-subheading">{block.subheading}</h4>;
  if (block.text) return <p>{block.text}</p>;
  if (block.quote) return <p className="project-quote">{block.quote}</p>;
  if (block.note) return <p className="project-note">{block.note}</p>;

  if (block.list) {
    return (
      <ul className="project-list">
        {block.list.map((item, i) =>
          typeof item === "string" ? (
            <li key={i}>{item}</li>
          ) : (
            <li key={i}>
              <strong>{item.title}</strong>
              {item.tag && <span className="project-list-tag">{item.tag}</span>}
              {item.text && <> — {item.text}</>}
              {item.details?.map(({ label, text }) => (
                <span className="project-list-detail" key={label}>
                  <em>{label}:</em> {text}
                </span>
              ))}
            </li>
          )
        )}
      </ul>
    );
  }

  if (block.table) {
    const { columns, rows } = block.table;
    return (
      <table className="project-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    {cell}
                  </th>
                ) : (
                  // the column name is repeated on phones, where rows stack
                  <td key={i} data-label={columns[i]}>
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (block.gallery) return <Gallery {...block.gallery} />;

  if (block.figure) {
    const { title, image, caption } = block.figure;
    return (
      <figure className="project-figure">
        {image ? (
          <img src={`${HOME}${image}`} alt={title} loading="lazy" decoding="async" />
        ) : (
          <div className="project-figure-empty">Screenshot coming soon</div>
        )}
        <figcaption>
          <strong>{title}</strong>
          {caption}
        </figcaption>
      </figure>
    );
  }
  return null;
}

// A project's case-study page. The top part reuses the project's card info.
export default function ProjectPage({ card, page }) {
  // About one row of background stars per 42px of page height (like the home
  // page), so long case studies don't look sparse
  const [starRows, setStarRows] = useState(50);
  const menu = page
    ? [
        { id: "overview", label: "Overview" },
        ...page.sections.map((s) => ({ id: toId(s.heading), label: s.menuLabel ?? s.heading })),
      ]
    : [];
  useLayoutEffect(() => {
    setStarRows(Math.min(260, Math.max(30, Math.round(document.documentElement.scrollHeight / 42))));
  }, []);

  if (!card || !page) {
    return (
      <div className="page">
        <NavBar home={HOME} />
        <main className="project-page">
          <p>This project page couldn’t be found.</p>
          <a className="project-back" href={`${HOME}#works`}>← Back to all projects</a>
        </main>
      </div>
    );
  }

  return (
    <div className="page" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Starfield rows={starRows} />
      <NavBar home={HOME} />
      <SideNav sections={menu} />
      <main className="project-page" id="main-content">
        <a className="project-back" href={`${HOME}#works`}>
          <span aria-hidden="true">←</span> Back to all projects
        </a>

        <header className="project-intro" id="overview">
          <h2 className="project-title">{card.title}</h2>
          <p className="project-summary">{card.description}</p>
          <ul className="project-tags" aria-label="Tags">
            {card.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {card.image && (
            <img className="project-hero-image" src={`${HOME}${card.image}`} alt="" />
          )}
          <dl className="project-facts">
            {page.facts.map(({ label, value, items, link }) => (
              <div key={label} className={link ? "project-fact--wide" : undefined}>
                <dt>{label}</dt>
                <dd>
                  {value}
                  {link && (
                    <a className="project-facts-link" href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.text}
                    </a>
                  )}
                  {items && (
                    <ul className="project-facts-list">
                      {items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        {page.sections.map(({ heading, paragraphs = [], blocks = [] }) => (
          <section
            className={`project-section${page.cards ? " project-section--card" : ""}`}
            id={toId(heading)}
            key={heading}
          >
            <h3>{heading}</h3>
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            {blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </section>
        ))}

        <a className="project-back project-back--bottom" href={`${HOME}#works`}>
          <span aria-hidden="true">←</span> Back to all projects
        </a>
      </main>
      <div className="page-bottom-line diamond-line" aria-hidden="true" />
      <img className="page-power-lines" src={powerLines} alt="" />
    </div>
  );
}
