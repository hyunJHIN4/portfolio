import NavBar from "./components/NavBar.jsx";
import SideNav from "./components/SideNav.jsx";
import Starfield from "./components/Starfield.jsx";
import Hero from "./components/Hero.jsx";
import Highlights from "./components/Highlights.jsx";
import Resume from "./components/Resume.jsx";
import Contact from "./components/Contact.jsx";
import powerLines from "./assets/power-lines.svg";
import "./App.css";

export default function App() {
  return (
    <div className="page" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Starfield />
      <NavBar />
      <SideNav />
      <main className="page-content" id="main-content">
        <div className="page-wide">
          <Hero />
        </div>
        <a className="scroll-cue" href="#works">
          <span aria-hidden="true">↓</span> Projects <span aria-hidden="true">↓</span>
        </a>
        <div className="page-sections">
          <Highlights />
          <Resume />
          <Contact />
        </div>
      </main>
      <div className="page-bottom-line diamond-line" aria-hidden="true" />
      <img className="page-power-lines" src={powerLines} alt="" />
    </div>
  );
}
