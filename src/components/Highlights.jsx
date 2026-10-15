import ProjectCard from "./ProjectCard.jsx";
import { portfolioCards } from "../data/portfolioCards.js";
import "./Highlights.css";

export default function Highlights() {
  return (
    <section className="highlights">
      <h2 className="highlights-title">↓ Portfolio Highlights ↓</h2>
      <div className="highlights-cards">
        {portfolioCards.map((card, index) => (
          <ProjectCard key={card.title} {...card} priority={index === 0} />
        ))}
      </div>
    </section>
  );
}
