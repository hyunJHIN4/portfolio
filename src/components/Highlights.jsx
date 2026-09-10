import "./Highlights.css";

export default function Highlights() {
  return (
    <section className="highlights">
      <h2 className="highlights-title">
        ↓ Portfolio Highlights ↓
        <span className="highlights-subtitle">(and more projects below)</span>
      </h2>
      <div className="highlights-placeholder" aria-hidden="true" />
    </section>
  );
}
