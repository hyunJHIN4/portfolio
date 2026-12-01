import "./SectionHeading.css";

// A section title followed by a thin line that fills the rest of the row.
export default function SectionHeading({ children, line }) {
  return (
    <div className="section-heading">
      <h2 className="section-heading-text">{children}</h2>
      <img className="section-heading-line" src={line} alt="" />
    </div>
  );
}
