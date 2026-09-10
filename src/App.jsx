import NavBar from "./components/NavBar.jsx";
import SideNav from "./components/SideNav.jsx";
import Hero from "./components/Hero.jsx";
import Highlights from "./components/Highlights.jsx";
import ProjectList from "./components/ProjectList.jsx";
import CV from "./components/CV.jsx";
import Resume from "./components/Resume.jsx";
import Contact from "./components/Contact.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="page">
      <SideNav />
      <NavBar />
      <main className="page-content">
        <Hero />
        <section id="works">
          <Highlights />
          <ProjectList />
        </section>
        <CV />
        <Resume />
        <Contact />
      </main>
    </div>
  );
}
