import SectionHeading from "./SectionHeading.jsx";
import sectionLine from "../assets/section-line-resume.svg";
import arrow from "../assets/resume-arrow.svg";
import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <SectionHeading line={sectionLine}>Resume</SectionHeading>
      <div className="resume-card">
        <a
          className="resume-download"
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          target="_blank"
          rel="noreferrer"
        >
          Resume (in pdf)
        </a>
        <img className="resume-arrow" src={arrow} alt="" />
        <p className="resume-note">Open my resume :D</p>
      </div>
    </section>
  );
}
