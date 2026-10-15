import redSquiggles from "../assets/red-squiggles.svg";
import "./NavBar.css";

const LINKS = ["Works", "Resume", "Contact"];

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <h1 className="navbar-name">
          Hyunjin Baek
          <img className="navbar-squiggle" src={redSquiggles} alt="" />
        </h1>
        <nav className="navbar-links" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}>
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
