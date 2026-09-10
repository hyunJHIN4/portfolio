import "./CV.css";

const EXPERIENCE = [
  { role: "UX Designer & Researcher", org: "Freelance / Independent", period: "2023 — Present" },
  { role: "Data Analyst Intern", org: "University Research Lab", period: "2022 — 2023" },
];

const EDUCATION = [{ degree: "B.S. in Human-Computer Interaction", school: "State University", period: "2019 — 2023" }];

export default function CV() {
  return (
    <section id="cv" className="cv">
      <h2 className="section-title">CV</h2>
      <div className="cv-columns">
        <div>
          <h3>Experience</h3>
          <ul>
            {EXPERIENCE.map((item) => (
              <li key={item.role}>
                <strong>{item.role}</strong>
                <span>
                  {item.org} · {item.period}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Education</h3>
          <ul>
            {EDUCATION.map((item) => (
              <li key={item.degree}>
                <strong>{item.degree}</strong>
                <span>
                  {item.school} · {item.period}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
