import { useState } from "react";
import "./Contact.css";

const SOCIALS = [
  { label: "Email", href: "mailto:hello@hyunjinbaek.com" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "GitHub", href: "https://github.com/" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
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
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Message
          <textarea name="message" rows="4" value={form.message} onChange={handleChange} required />
        </label>
        <button type="submit">Send</button>
        {sent && <p className="contact-confirmation">Thanks {form.name || "there"}! This demo form doesn't send yet — wire it up to an email service or backend when ready.</p>}
      </form>
    </section>
  );
}
