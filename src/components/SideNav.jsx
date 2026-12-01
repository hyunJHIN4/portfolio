import { useEffect, useRef, useState } from "react";
import "./SideNav.css";

// The little menu on the right edge of the screen. The bar for the section
// you're currently looking at grows and lights up. The "id" must match the
// id of a <section> on the page.
const SECTIONS = [
  { id: "works", label: "Works" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function SideNav() {
  const [activeId, setActiveId] = useState(null);
  const ratios = useRef({});

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.current[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });
        // Highlight whichever section takes up the most of the screen
        const [bestId, bestRatio] =
          Object.entries(ratios.current).sort((a, b) => b[1] - a[1])[0] ?? [];
        setActiveId(bestRatio > 0 ? bestId : null);
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sidenav" aria-label="Section navigation">
      <ul>
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeId === id ? "is-active" : ""}
              aria-current={activeId === id ? "location" : undefined}
            >
              <span className="sidenav-label">{label}</span>
              <span className="sidenav-bar" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
