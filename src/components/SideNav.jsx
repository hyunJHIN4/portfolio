import { useEffect, useRef, useState } from "react";
import "./SideNav.css";

const SECTIONS = [
  { id: "works", label: "Works" },
  { id: "cv", label: "CV" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function SideNav() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const activeRatios = useRef({});

  useEffect(() => {
    const elements = SECTIONS.map((section) => document.getElementById(section.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          activeRatios.current[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });

        const mostVisibleId = Object.entries(activeRatios.current).sort((a, b) => b[1] - a[1])[0]?.[0];

        if (mostVisibleId && activeRatios.current[mostVisibleId] > 0) {
          setActiveId(mostVisibleId);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="floater" aria-label="Section navigation">
      <ul>
        {SECTIONS.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} className={activeId === section.id ? "active" : ""}>
              <span className="floater-bar" />
              <span className="floater-label">{section.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
