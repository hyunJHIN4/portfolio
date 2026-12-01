import { useEffect, useLayoutEffect, useRef, useState } from "react";
import redSquiggles from "../assets/red-squiggles.svg";
import "./NavBar.css";

// Header links. "href" starting with # jumps to a section on this page;
// a full web address opens in a new tab.
const LINKS = [
  { label: "Works", href: "#works" },
  { label: "Resume", href: "#resume" },
  { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/hyunjin-baek/" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  // Once the visitor scrolls down, the header gets smaller and gains a
  // background so the page stays readable underneath it.
  const [scrolled, setScrolled] = useState(false);
  // The header floats above the page, so an invisible block of the same
  // (full-size) height holds its place. That way the header shrinking or
  // growing never pushes the page content around.
  const headerRef = useRef(null);
  const [spaceHeight, setSpaceHeight] = useState(0);

  useLayoutEffect(() => {
    const header = headerRef.current;
    function measure() {
      if (!header.classList.contains("is-scrolled")) setSpaceHeight(header.offsetHeight);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      // Two different thresholds so the header doesn't flicker back and forth
      setScrolled((was) => (was ? y > 20 : y > 80));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <div className="navbar-space" style={{ height: spaceHeight }} aria-hidden="true" />
    <header ref={headerRef} className={`navbar${scrolled ? " is-scrolled" : ""}`}>
      <div className="navbar-inner">
        <h1 className="navbar-name">
          <a href="#top">
            Hyunjin Baek
            <img className="navbar-squiggle" src={redSquiggles} alt="" />
          </a>
        </h1>
        <nav className="navbar-links" aria-label="Primary">
          {LINKS.map(({ label, href }) =>
            href.startsWith("#") ? (
              <a key={label} href={href}>
                {label}
              </a>
            ) : (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            )
          )}
        </nav>
      </div>
      <div className="navbar-line diamond-line" aria-hidden="true" />
    </header>
    </>
  );
}
