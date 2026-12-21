import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import { PRIVACY_SECTIONS } from "../data/content.js";
import { CONTACT_EMAIL } from "../config.js";

export default function Privacy() {
  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Privacy policy</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Plain words about your <span className="grad-text">face</span> and your data.
            </h1>
            <p className="lead">
              See what stays in your browser and which services load when you watch a video.
            </p>
          </Reveal>
          <Reveal delay={100} className="pagehead__meta">
            <span className="pill">Updated 21 December 2026</span>
            <span className="pill">MoodReels website</span>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="prose">
            <Reveal>
              <nav className="privacynav" aria-label="Policy sections">
                {PRIVACY_SECTIONS.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>
            </Reveal>

            <Reveal delay={60}>
              <h2 id="summary">Summary in five lines</h2>
              <ul>
                <li>The camera is optional and never starts by itself.</li>
                <li>MoodReels processes a photo or one camera frame on your device without storing or uploading the image.</li>
                <li>Each scan uses one of four expression estimates to pick a single Telugu meme.</li>
                <li>You control your languages, categories, history and camera permission.</li>
                <li>The website loads media from YouTube, Instagram and NASA.</li>
              </ul>
            </Reveal>

            {PRIVACY_SECTIONS.map((section, i) => (
              <Reveal key={section.id} delay={i * 40}>
                <h2 id={section.id}>{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
            ))}

            <Reveal>
              <p>Read the <a href="https://policies.google.com/privacy">Google Privacy Policy</a> and
                the <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a> for details about YouTube playback.</p>
              <h2 id="children">Children</h2>
              <p>
                The service is not directed at children under 13. If you believe a child gave
                us personal data, contact us and we will delete it.
              </p>

              <h2 id="changes">Changes to this policy</h2>
              <p>
                We update this page when a phase changes how data is handled. The date at the
                top always shows the last change. Material changes are also noted in the
                project documentation.
              </p>

              <h2 id="contact-details">Contact</h2>
              <p>
                Write to <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--cyan)" }}>{CONTACT_EMAIL}</a>{" "}
                for any privacy question or deletion request. We reply within a reasonable time.
              </p>
            </Reveal>
          </div>

          <Reveal delay={80} className="glass card glass--glow" style={{ position: "sticky", top: 100 }}>
            <span className="eyebrow">Camera, in short</span>
            <ul className="checklist" style={{ marginTop: 16 }}>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Off unless you tap Allow.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                One frame read in memory, then dropped.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                No face image, video, template or embedding stored.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Revoke permission and everything else keeps working.
              </li>
            </ul>
            <Link to="/contact" className="link-arrow" style={{ marginTop: 18 }}>
              Ask a privacy question <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
