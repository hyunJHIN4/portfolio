import { useState } from "react";
import "./Contact.css";

const SOCIALS = [
  { label: "Email", href: "mailto:hello@hyunjinbaek.com" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "GitHub", href: "https://github.com/" },
];

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqpkwnvg";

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
      <h2 className="section-title">Contact</h2>
      <p>Have a project in mind or just want to say hi? Reach out below.</p>

      <div className="contact-socials">
        {SOCIALS.map((social) => (
          <a key={social.label} className="contact-pill" href={social.href} target="_blank" rel="noreferrer">
            {social.label}
          </a>
        ))}
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" name="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="4" required />
        </label>
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        {status === "success" && <p className="contact-confirmation">Thanks! Your message has been sent.</p>}
        {status === "error" && <p className="contact-error">Something went wrong — please try again or email me directly.</p>}
      </form>
    </section>
  );
}
