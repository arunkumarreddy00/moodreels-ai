import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import Icon from "../components/Icons.jsx";
import { STEPS, EXPRESSIONS } from "../data/content.js";

const STACK = [
  { area: "Website", value: "React 18, Vite, React Router, hand-written CSS" },
  { area: "Mobile app", value: "Flutter and Dart, one design system with the web" },
  { area: "Backend", value: "Python FastAPI, caching layer, no keys in clients" },
  { area: "Expression estimate", value: "MediaPipe Face Landmarker, on device only" },
  { area: "Video discovery", value: "YouTube Data API v3, official embeds" },
  { area: "Instagram", value: "Official API and embeds for eligible public accounts" },
  { area: "Data", value: "PostgreSQL for preferences and feedback (Phase 5)" },
];

export default function HowItWorks() {
  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">How it works</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Six steps from <span className="grad-text">hello</span> to the right reel.
            </h1>
            <p className="lead">
              You choose the language and the categories. The expression estimate is optional
              and always confirmed by you. Feedback from watching does most of the work.
            </p>
          </Reveal>
          <Reveal delay={120} className="pagehead__meta">
            <span className="pill pill--live">
              <span className="dot" /> Website live
            </span>
            <span className="pill pill--soon">
              <span className="dot" /> Feed in Phase 4
            </span>
            <span className="pill pill--soon">
              <span className="dot" /> Camera tool in Phase 3
            </span>
          </Reveal>
        </div>
      </div>

      {/* Workflow */}
      <section className="section" id="workflow">
        <div className="container">
          <SectionHead
            eyebrow="The flow"
            title="What happens after you tap Get Started"
            lead="Each step below shows which phase builds it, so you always know what is real today."
          />
          <div className="steps">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 70} className="step">
                <span className="step__n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className="step__status">
                  <span
                    className={`pill ${
                      step.status === "Built on the website" ? "pill--live" : "pill--soon"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI mood */}
      <section className="section" id="mood">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">AI Mood · live now</span>
            <h2 className="h2">An expression estimate, not a mind reader.</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              A face landmark model on your device looks at one frame and returns a simple
              visual label. It cannot know how you feel, and it says so. You confirm or change
              the label before it affects anything.
            </p>
            <div className="notice notice--info" style={{ marginTop: 22 }}>
              <span className="notice__icon" aria-hidden="true">
                i
              </span>
              <span>
                <strong>Why we say “estimate”.</strong> A smiling face is not proof of joy, and
                a tired face is not proof of sadness. The label is one weak signal among many.
              </span>
            </div>
            <div className="row" style={{ marginTop: 22, gap: 16 }}>
              <Link to="/mood" className="link-arrow">
                Open AI Mood <Icon name="arrow" size={16} />
              </Link>
              <Link to="/privacy#camera" className="link-arrow">
                How the camera is handled <Icon name="arrow" size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              {EXPRESSIONS.map((exp) => (
                <div key={exp.id} className="glass card" style={{ textAlign: "center" }}>
                  <div className="value-icon" aria-hidden="true">
                    <Icon name={exp.icon} size={30} />
                  </div>
                  <h3 style={{ fontSize: "0.95rem", marginTop: 10 }}>{exp.label}</h3>
                </div>
              ))}
            </div>
            <p className="dim" style={{ fontSize: "0.82rem", marginTop: 14 }}>
              The four labels the model can output. The label is not stored and the camera track
              stops as soon as the estimate is done.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Favourites */}
      <section className="section" id="favourites">
        <div className="container split split--reverse">
          <Reveal delay={100} className="glass card">
            <ul className="checklist">
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ♥
                </span>
                <strong style={{ color: "var(--text)" }}>Like</strong> — raises similar videos
                and near-duplicate creators.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ★
                </span>
                <strong style={{ color: "var(--text)" }}>Save</strong> — keeps the video in
                Favourites, separate from the ranking.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✕
                </span>
                <strong style={{ color: "var(--text)" }}>Hide</strong> — removes the video and
                lowers that format for you.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ⟳
                </span>
                <strong style={{ color: "var(--text)" }}>Language change</strong> — the feed
                rebuilds on the spot, without a reload.
              </li>
            </ul>
          </Reveal>

          <Reveal>
            <span className="eyebrow">Favourites · Phase 4</span>
            <h2 className="h2">Your saves live in one place.</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Saving is not liking. Likes train the ranking. Saves are your own list, ready to
              watch later, and they never leave your account. This tab opens when the feed is
              connected.
            </p>
            <Link to="/profile" className="link-arrow" style={{ marginTop: 20 }}>
              Open your preferences <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Profile */}
      <section className="section" id="profile">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Profile · live now</span>
            <h2 className="h2">You can change your mind about everything.</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              The Profile page already holds your languages, categories and camera choice, plus
              reset and delete actions. Watch history controls arrive with the feed.
            </p>
            <ul className="checklist checklist--plain" style={{ marginTop: 20 }}>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Add or remove languages at any time.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Revoke camera permission and keep every other feature.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Clear history and feedback without deleting the account.
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120} className="glass card glass--glow">
            <h3 className="card__title">Settings shape, defined now</h3>
            <p className="card__body">
              The preference model is written before the screens so the website, the backend and
              the Flutter app share one definition in Phase 2.
            </p>
            <pre
              style={{
                marginTop: 16,
                padding: 16,
                borderRadius: 14,
                background: "rgba(0,0,0,0.4)",
                border: "1px solid var(--border)",
                overflowX: "auto",
                fontSize: "0.78rem",
                lineHeight: 1.6,
                color: "#c9b8ff",
              }}
            >
{`{
  "languages": ["te", "en"],
  "categories": ["comedy", "music"],
  "cameraOptIn": false,
  "expressionLastKnown": null
}`}
            </pre>
          </Reveal>
        </div>
      </section>

      {/* Stack */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="Under the hood"
            title="The stack chosen for this project"
            lead="Same structure in the website and the Android app, so the two look and behave the same."
          />
          <Reveal className="glass card">
            <div className="spec-list">
              {STACK.map((row) => (
                <div key={row.area}>
                  <span>{row.area}</span>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <h2>See the request your choices produce.</h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              The planner on the home page is live. Change a language and watch the planned
              query change with it.
            </p>
            <div className="row">
              <Link to="/#planner" className="btn btn--primary">
                Try the planner <Icon name="arrow" size={18} />
              </Link>
              <Link to="/features" className="btn btn--ghost">
                Browse features
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
