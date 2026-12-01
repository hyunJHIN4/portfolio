import ProjectCard from "./ProjectCard.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { portfolioCards } from "../data/portfolioCards.js";
import sectionLine from "../assets/section-line-projects.svg";
import "./Highlights.css";

export default function Highlights() {
  return (
    <section id="works" className="highlights">
      <SectionHeading line={sectionLine}>UX Research Projects</SectionHeading>
      <div className="highlights-cards">
        {portfolioCards.map((card) => (
          <ProjectCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}
