import { useState } from "react";
import chevron from "../assets/chevron-a.svg";
import { projects } from "../data/projects.js";
import "./ProjectList.css";

export default function ProjectList() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="project-list">
      <h2 className="project-list-title">Additionally Worked On:</h2>
      <ul>
        {projects.map((project, index) => {
          const isOpen = openIndex === index;
          return (
            <li key={project.title} className="project-row">
              <button
                type="button"
                className="project-row-header"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <div>
                  <h3>{project.title}</h3>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span className="project-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <img
                  className={`project-chevron ${isOpen ? "open" : ""}`}
                  src={chevron}
                  alt=""
                />
              </button>
              {isOpen && (
                <div className="project-row-details">
                  More details about this project coming soon.
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
