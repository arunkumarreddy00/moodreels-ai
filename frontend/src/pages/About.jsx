import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import PhaseTimeline from "../components/PhaseTimeline.jsx";
import Icon from "../components/Icons.jsx";

const VALUES = [
  {
    icon: "target",
    title: "Language is not a filter",
    body: "A Telugu viewer is not an English viewer with a translation. Search terms, creators and categories are tuned per language.",
  },
  {
    icon: "shield",
    title: "No emotion claims",
    body: "We show a visual expression label and call it an estimate. We never tell you what you feel.",
  },
  {
    icon: "lock",
    title: "Private by construction",
    body: "Face data stays on the device. There is no server endpoint that accepts a face frame, so it cannot leak.",
  },
  {
    icon: "scale",
    title: "Creators keep their rights",
    body: "We embed. We link. We never download, re-host or re-upload someone else's video.",
  },
];

export default function About() {
  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">About us</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              A feed that speaks <span className="grad-text">your language</span>.
            </h1>
            <p className="lead">
              MOODREELS AI is an entertainment recommender built for the way India watches:
              many languages, short videos, quick switches between comedy and calm. It is being
              built in public, phase by phase.
            </p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container split">
          <Reveal>
            <h2 className="h2">Why we started</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Most short-video feeds treat language as an afterthought. They mix Hindi, English
              and Tamil in one stream and hope watch time sorts it out. That works badly for a
              viewer in Vijayawada who wants Telugu comedy at lunch and relaxing videos at
              night.
            </p>
            <p className="lead" style={{ marginTop: 14 }}>
              MOODREELS AI puts the choice first. You pick the languages and the categories. An
              optional on-device expression estimate adds a small nudge. Your likes, hides and
              watch time do the rest.
            </p>
          </Reveal>

          <Reveal delay={120} className="glass card glass--glow">
            <span className="eyebrow">Product principles</span>
            <ul className="checklist" style={{ marginTop: 18 }}>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Show real status, never fake progress.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Ask before using the camera. Always.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Keep every page usable on a cheap phone and a slow connection.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Respect YouTube and Instagram terms, even when a shortcut is tempting.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="What we stand for"
            title="Four rules we do not bend"
            lead="These decisions shape the architecture, not only the copy."
          />
          <div className="value-grid">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 80} className="glass card card--hover">
                <div className="card__icon" aria-hidden="true">
                  <Icon name={value.icon} size={22} />
                </div>
                <h3 className="card__title">{value.title}</h3>
                <p className="card__body">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="Where we are"
            title="Eight phases, in order"
            lead="Phase 1 is this website. Everything else follows on the same track."
          />
          <Reveal>
            <PhaseTimeline />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <h2>Questions, partnerships, or a bug?</h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              We answer every message. Press, creators and early testers are welcome.
            </p>
            <div className="row">
              <Link to="/contact" className="btn btn--primary">
                Contact us <Icon name="arrow" size={18} />
              </Link>
              <Link to="/privacy" className="btn btn--ghost">
                Privacy policy
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
