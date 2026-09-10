import { useEffect } from "react";
import "./Contact.css";

const SOCIALS = [
  { label: "Email", href: "mailto:hello@hyunjinbaek.com" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "GitHub", href: "https://github.com/" },
];

const TALLY_SCRIPT_SRC = "https://tally.so/widgets/embed.js";
const TALLY_FORM_URL = "https://tally.so/embed/nGMV1O?alignLeft=1&hideTitle=1&transparentBackground=1";

export default function Contact() {
  useEffect(() => {
    if (window.Tally) {
      window.Tally.loadEmbeds();
      return;
    }

    const existingScript = document.querySelector(`script[src="${TALLY_SCRIPT_SRC}"]`);
    if (existingScript) {
      existingScript.addEventListener("load", () => window.Tally?.loadEmbeds());
      return;
    }

    const script = document.createElement("script");
    script.src = TALLY_SCRIPT_SRC;
    script.onload = () => window.Tally?.loadEmbeds();
    document.body.appendChild(script);
  }, []);

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Contact</h2>
      <p>Have a project in mind or just want to say hi? Reach out below.</p>

      <div className="contact-socials">
        {SOCIALS.map((social) => (
          <a key={social.label} className="contact-pill" href={social.href} target="_blank" rel="noreferrer">
            {social.label}
          </a>
        ))}
      </div>

      <div className="contact-form-embed">
        <iframe data-tally-src={TALLY_FORM_URL} loading="lazy" width="100%" height="400" title="Contact form" />
      </div>
    </section>
  );
}
