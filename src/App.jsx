import NavBar from "./components/NavBar.jsx";
import SideNav from "./components/SideNav.jsx";
import Hero from "./components/Hero.jsx";
import Highlights from "./components/Highlights.jsx";
import Resume from "./components/Resume.jsx";
import Contact from "./components/Contact.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SideNav />
      <NavBar />
      <main className="page-content" id="main-content">
        <Hero />
        <section id="works">
          <Highlights />
        </section>
        <Resume />
        <Contact />
      </main>
    </div>
  );
}
