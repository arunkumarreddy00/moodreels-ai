import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import PhaseTimeline from "../components/PhaseTimeline.jsx";
import Icon from "../components/Icons.jsx";

export default function Download() {
  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Download app</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              The Android app is <span className="grad-text">in build</span>.
            </h1>
            <p className="lead">
              There is no APK to download yet, and this page will not offer a fake one. The
              Flutter app is Phase 6. Testing is Phase 7. The signed file appears here in Phase
              8, after it passes the test checklist.
            </p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <Reveal className="glass download-card">
            <div>
              <span className="pill pill--soon">
                <span className="dot" /> APK not available
              </span>
              <h2 className="h2" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
                Android app · Flutter
              </h2>
              <p className="muted" style={{ marginTop: 12, maxWidth: "48ch" }}>
                The app uses the same design system as this website: dark glass surfaces, the
                same purple and blue gradients, the same five tabs. It will be tested on a
                low-end Android device before release.
              </p>

              <div className="row" style={{ marginTop: 22 }}>
                <button type="button" className="btn btn--primary" aria-disabled="true" disabled>
                  <Icon name="download" size={18} /> APK coming in Phase 8
                </button>
                <Link to="/how-it-works" className="btn btn--ghost">
                  See the plan
                </Link>
              </div>
              <p className="dim" style={{ fontSize: "0.78rem", marginTop: 12 }}>
                The button is disabled on purpose. It becomes a real download link only after
                the app is built and tested.
              </p>
            </div>

            <div className="download-card__panel">
              <h3 className="card__title" style={{ fontSize: "0.95rem" }}>
                Planned release facts
              </h3>
              <div className="spec-list">
                <div>
                  <span>Platform</span>
                  <span>Android 8.0 and newer</span>
                </div>
                <div>
                  <span>Framework</span>
                  <span>Flutter (Dart)</span>
                </div>
                <div>
                  <span>Size target</span>
                  <span>Under 40 MB</span>
                </div>
                <div>
                  <span>Expression model</span>
                  <span>Bundled, runs on device</span>
                </div>
                <div>
                  <span>Permissions</span>
                  <span>Internet, camera (optional)</span>
                </div>
                <div>
                  <span>Status</span>
                  <span>Phase 6 · not built</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="Roadmap"
            title="What is done and what comes next"
            lead="Phases run in order. Each one is finished and checked before the next starts."
          />
          <Reveal>
            <PhaseTimeline />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <h2>Use the website while the app is built.</h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              The website is live and it will keep the same features as the app. Nothing
              important will be app-only.
            </p>
            <div className="row">
              <Link to="/explore" className="btn btn--primary">
                Open Explore <Icon name="arrow" size={18} />
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Ask about the release
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
