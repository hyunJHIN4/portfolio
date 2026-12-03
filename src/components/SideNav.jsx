import { useEffect, useRef, useState } from "react";
import "./SideNav.css";

// The little menu on the right edge of the screen. The bar for the section
// you're currently looking at grows and lights up. The "id" must match the
// id of a <section> on the page. Other pages can pass their own list.
const HOME_SECTIONS = [
  { id: "works", label: "Works" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function SideNav({ sections = HOME_SECTIONS }) {
  const [activeId, setActiveId] = useState(null);
  const frame = useRef(0);

  useEffect(() => {
    // Highlight the section under the reading line (a third of the way down
    // the screen). At the very bottom of the page, the last section on screen
    // wins, since it may never reach that line.
    function update() {
      frame.current = 0;
      const readingLine = window.innerHeight / 3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = null;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (atBottom ? r.top < window.innerHeight && r.bottom > 0 : r.top <= readingLine) current = id;
      }
      setActiveId(current);
    }
    function schedule() {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame.current);
    };
  }, [sections]);

  return (
    <nav className="sidenav" aria-label="Section navigation">
      <ul>
        {sections.map(({ id, label }) => (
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
