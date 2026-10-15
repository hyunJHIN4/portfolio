import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <h2 className="section-title">Resume</h2>
      <p>Want the full breakdown of my experience in one PDF?</p>
      <a className="resume-download" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
        Download Resume ↓
      </a>
    </section>
  );
}
