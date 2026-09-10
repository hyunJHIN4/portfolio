import ellipse from "../assets/ellipse.svg";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-avatar">
        <img src={ellipse} alt="" />
        <span className="hero-face">˙ ͜ʟ˙</span>
      </div>
      <div className="hero-text">
        <p>
          Hi there! <span className="hero-wave">👋</span>
        </p>
        <p>Nice to meet you.</p>
        <p>I'm a user experience (UX) designer, researcher, and data analyst.</p>
        <p>Below, you can see my UX and data projects</p>
      </div>
    </section>
  );
}
