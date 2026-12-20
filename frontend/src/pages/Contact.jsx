import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import { CONTACT_EMAIL } from "../config.js";
import { FAQ } from "../data/content.js";

const TOPICS = ["General question", "Privacy question", "Creator or press", "Bug report", "Early testing"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSent(false);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 12) next.message = "Please write at least a short sentence.";
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);

    if (Object.keys(next).length) {
      // Keep what the user typed and put the cursor on the first field to fix.
      const firstInvalid = Object.keys(next)[0];
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    // No server inbox exists yet, so the form hands the message to your mail app.
    const subject = `[MOODREELS AI] ${form.topic} — ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n—\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${form.topic}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Tell us what you <span className="grad-text">need</span>.
            </h1>
            <p className="lead">
              This form writes your message into your own mail app and sends it from your
              address. There is no server inbox in Phase 1, so nothing is silently stored.
            </p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container contact-grid">
          <Reveal className="glass card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="stack">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Asha Rao"
                    value={form.name}
                    onChange={update("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span className="field__error" id="name-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={update("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span className="field__error" id="email-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="topic">Topic</label>
                  <select id="topic" name="topic" value={form.topic} onChange={update("topic")}>
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us what you want to see in MOODREELS AI."
                    value={form.message}
                    onChange={update("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <span className="field__error" id="message-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn--primary btn--block">
                  <Icon name="mail" size={18} /> Compose message
                </button>

                {sent && (
                  <div className="notice notice--ok" role="status">
                    <span className="notice__icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      Your mail app should open with the message ready. Press send there to
                      deliver it. If nothing opened, write to{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#fff" }}>
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <p className="dim" style={{ fontSize: "0.78rem" }}>
                  Your text stays in your browser until you send it. We do not log form input.
                </p>
              </div>
            </form>
          </Reveal>

          <div>
            <Reveal delay={80} className="glass card">
              <h2 className="card__title">Direct details</h2>
              <ul className="contact-info">
                <li>
                  <span className="contact-info__icon" aria-hidden="true">
                    <Icon name="mail" size={18} />
                  </span>
                  <div>
                    <h3>Email</h3>
                    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  </div>
                </li>
                <li>
                  <span className="contact-info__icon" aria-hidden="true">
                    <Icon name="camera" size={18} />
                  </span>
                  <div>
                    <h3>Privacy requests</h3>
                    <p>Use the same address with the topic “Privacy question”.</p>
                  </div>
                </li>
                <li>
                  <span className="contact-info__icon" aria-hidden="true">
                    <Icon name="globe" size={18} />
                  </span>
                  <div>
                    <h3>Languages we answer in</h3>
                    <p>English and Telugu today. More as the team grows.</p>
                  </div>
                </li>
              </ul>
              <div className="notice notice--info" style={{ marginTop: 16 }}>
                <span className="notice__icon" aria-hidden="true">
                  i
                </span>
                <span>
                  Messages go to {CONTACT_EMAIL}. You can change the address with{" "}
                  <code>VITE_CONTACT_EMAIL</code>.
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2 className="h2">Common questions</h2>
            </div>
          </Reveal>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
