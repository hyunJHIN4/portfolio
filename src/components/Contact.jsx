import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import sectionLine from "../assets/section-line-contact.svg";
import "./Contact.css";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqpkwnvg";
const LINKEDIN_URL = "https://www.linkedin.com/in/hyunjin-baek/";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");

    const form = event.target;
    const data = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="contact">
      <SectionHeading line={sectionLine}>Contact</SectionHeading>
      <div className="contact-card">
        <div className="contact-intro">
          <p className="contact-title">Get in touch! :)</p>
          <p>Interested? Questions? Comments?</p>
          <p>
            I’d love to have the chance to connect with you :D Please feel free to contact me via email or a
            message via LinkedIn.
          </p>
          <a className="contact-linkedin" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" name="email" required />
        </label>
        <label className="contact-field-short">
          Name
          <input type="text" name="name" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="7" required />
        </label>
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        <div aria-live="polite">
          {status === "success" && <p className="contact-confirmation">Thanks! Your message has been sent.</p>}
          {status === "error" && <p className="contact-error">Something went wrong — please try again or email me directly.</p>}
        </div>
      </form>
      </div>
    </section>
  );
}
