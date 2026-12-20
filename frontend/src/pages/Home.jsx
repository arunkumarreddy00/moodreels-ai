import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import ReelPreview from "../components/ReelPreview.jsx";
import MoodPlanner from "../components/MoodPlanner.jsx";
import Icon from "../components/Icons.jsx";
import { LANGUAGES, CATEGORIES, FEATURES } from "../data/content.js";
import { usePreferences } from "../context/PreferencesContext.jsx";

const STATS = [
  { value: "8", label: "Indian and global languages, switch anytime" },
  { value: "10", label: "Content categories, mix them freely" },
  { value: "0", label: "Face images stored on any server" },
  { value: "On-device", label: "Expression estimate, never uploaded" },
];

export default function Home() {
  const { ready, onboarded, languages, categories } = usePreferences();

  const highlights = FEATURES.filter((f) =>
    ["Eight languages, one feed", "On-device expression check", "Feedback that changes results"].includes(
      f.title
    )
  );

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            {ready && !onboarded && (
              <Reveal className="setup-banner">
                <div>
                  <strong>Finish setup</strong>
                  <p className="dim" style={{ fontSize: "0.82rem" }}>
                    Choose your languages and categories. It takes a few seconds and saves in
                    this browser.
                  </p>
                </div>
                <Link to="/welcome" className="btn btn--ghost btn--sm">
                  Set up now
                </Link>
              </Reveal>
            )}

            <Reveal>
              <span className={`pill ${ready && onboarded ? "pill--live" : "pill--soon"} hero__badge`}>
                <span className="dot" />
                {ready && onboarded
                  ? `${languages.length} language${languages.length === 1 ? "" : "s"} · ${
                      categories.length || "no"
                    } categor${categories.length === 1 ? "y" : "ies"} saved`
                  : "Phase 2 live — preferences saved"}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="h1 hero__title">
                <span>Your Face.</span>
                <span>Your Language.</span>
                <span className="grad-text">Your Entertainment.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="lead">
                MOODREELS AI builds a short-video feed around the languages you speak, the
                categories you enjoy and an optional expression estimate that runs on your own
                device. You confirm the mood. You control the camera.
              </p>
            </Reveal>

            <Reveal delay={220} className="hero__actions">
              <Link to="/welcome" className="btn btn--primary">
                Get Started <Icon name="arrow" size={18} />
              </Link>
              <Link to="/how-it-works" className="btn btn--ghost">
                See how it works
              </Link>
            </Reveal>

            <Reveal delay={280} as="ul" className="hero__meta">
              <li>
                <Icon name="shield" size={15} /> No face data stored
              </li>
              <li>
                <Icon name="globe" size={15} /> 8 languages
              </li>
              <li>
                <Icon name="play" size={15} /> Official YouTube player
              </li>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <ReelPreview />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Language marquee ---------------- */}
      <section className="strip" aria-label="Supported languages">
        <div className="container">
          <div className="marquee">
            <div className="marquee__track">
              {[...LANGUAGES, ...LANGUAGES].map((lang, i) => (
                <span className="marquee__item" key={`${lang.code}-${i}`}>
                  {lang.name}
                  {lang.native !== lang.name && <span>{lang.native}</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Planner ---------------- */}
      <section className="section" id="planner">
        <div className="container">
          <SectionHead
            eyebrow="Try the logic"
            title="Pick a language and a category. See the exact request."
            lead="These controls work right now. They build the search request the backend will send in Phase 4 — so you can check the logic before any key exists."
          />
          <Reveal>
            <MoodPlanner />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="stats">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 70} className="stat">
                <div className="stat__value grad-text">{stat.value}</div>
                <div className="stat__label">{stat.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Highlights ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Why it feels different"
            title="Language first. Preferences second. Face last."
            lead="Most feeds guess from watch time alone. MOODREELS AI starts with what you tell us, then adds a light signal you can switch off."
            action={
              <Link to="/features" className="link-arrow">
                All features <Icon name="arrow" size={16} />
              </Link>
            }
          />
          <div className="feature-grid">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 90} className="glass card card--hover feature">
                <div className="card__icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </div>
                <h3 className="card__title">{item.title}</h3>
                <p className="card__body">{item.body}</p>
                <div className="feature__status">
                  <span className="pill pill--soon">{item.status}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Categories ---------------- */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="Ten categories"
            title="Comedy at breakfast. Relaxing videos at midnight."
            lead="Every category carries tuned search terms per language, so the feed is not a generic mix."
          />
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))" }}>
            {CATEGORIES.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 40} className="glass glass--soft card card--hover">
                <div className="row" style={{ gap: 10, flexWrap: "nowrap" }}>
                  <span aria-hidden="true" style={{ color: "var(--purple)" }}>
                    <Icon name={cat.icon} size={22} />
                  </span>
                  <div>
                    <h3 style={{ fontSize: "0.98rem" }}>{cat.name}</h3>
                    <p className="dim" style={{ fontSize: "0.78rem", lineHeight: 1.4 }}>
                      {cat.hint}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Privacy ---------------- */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Privacy by default</span>
            <h2 className="h2">The camera is a choice, not a requirement.</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Skip the camera and choose your mood by hand. If you allow it, one frame is read
              on your phone and thrown away. There is no upload and no recording.
            </p>
            <Link to="/privacy" className="link-arrow" style={{ marginTop: 20 }}>
              Read the privacy policy <Icon name="arrow" size={16} />
            </Link>
          </Reveal>

          <Reveal delay={120} className="glass card">
            <ul className="checklist">
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Camera starts only after your tap, never in the background.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Four visual labels only: smiling, neutral, surprised, tired-looking.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                No face image, video or face template saved anywhere.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                API keys live on the server, never in the browser or the app.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <h2>Start with your language and your mood.</h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              The website is live. The feed, the camera tool and the Android app arrive in the
              phases that follow, and each page says exactly what is ready.
            </p>
            <div className="row">
              <Link to="/explore" className="btn btn--primary">
                Open Explore <Icon name="arrow" size={18} />
              </Link>
              <Link to="/profile" className="btn btn--ghost">
                Your preferences
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
