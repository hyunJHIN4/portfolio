import redSquiggles from "../assets/red-squiggles.svg";
import "./NavBar.css";

const LINKS = ["Works", "CV", "Resume", "Contact"];

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-name">
          Hyunjin Baek
          <img className="navbar-squiggle" src={redSquiggles} alt="" />
        </div>
        <nav className="navbar-links">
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
