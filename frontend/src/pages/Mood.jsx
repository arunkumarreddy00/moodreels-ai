import { useRef } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import MoodScanner from "../components/MoodScanner.jsx";
import Icon from "../components/Icons.jsx";
import { MOOD_LABELS } from "../lib/mood.js";
import { MOOD_MODEL } from "../config.js";
import { useMood } from "../context/MoodContext.jsx";

export default function Mood() {
  const { mood, chooseMood, clearMood } = useMood();
  const labelsRef = useRef(null);

  const scrollToLabels = () => {
    labelsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    const first = labelsRef.current?.querySelector("button");
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 350);
  };

  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">AI Mood · Phase 3</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              An <span className="grad-text">estimate</span>, not a mind reader.
            </h1>
            <p className="lead">
              The AI Mood tab can read one frame of your face on this device and suggest one of
              four labels. You decide what to use. The camera stays off until you tap “Allow
              camera”, and you can skip it completely.
            </p>
          </Reveal>
          <Reveal delay={100} className="pagehead__meta">
            <span className="pill pill--live">
              <span className="dot" /> Works on this device
            </span>
            <span className="pill">Model downloads on first use, {MOOD_MODEL.sizeLabel}</span>
            <Link to="/privacy#camera" className="pill">
              Privacy details
            </Link>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container mood-layout">
          <Reveal>
            <MoodScanner onPickByHand={scrollToLabels} />
          </Reveal>

          <div className="stack" ref={labelsRef}>
            <Reveal delay={80} className="glass card glass--glow">
              <span className="eyebrow">Your mood</span>
              <h2 className="card__title" style={{ marginTop: 12, fontSize: "1.15rem" }}>
                Pick a label. It wins over the camera.
              </h2>
              <p className="card__body">
                Choose any of the four labels by hand. It replaces the camera estimate in the
                planner and the Explore request at once.
              </p>

              <div className="mood-labels" role="group" aria-label="Choose a mood label">
                {MOOD_LABELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="mood-label"
                    aria-pressed={mood?.label === item.id}
                    onClick={() => chooseMood(item.id, { source: "manual" })}
                  >
                    <span className="mood-label__icon" aria-hidden="true">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span className="mood-label__name">{item.label}</span>
                    <span className="mood-label__about">{item.about}</span>
                  </button>
                ))}
              </div>

              <div className="mood-current" role="status" aria-live="polite">
                {mood ? (
                  <>
                    <span className="pill pill--live">
                      <span className="dot" /> Mood in use: {MOOD_LABELS.find((l) => l.id === mood.label)?.label}
                    </span>
                    <span className="dim" style={{ fontSize: "0.78rem" }}>
                      {mood.source === "camera"
                        ? `From the camera estimate${
                            mood.confidence != null ? ` (confidence ${Math.round(mood.confidence * 100)}%)` : ""
                          }${mood.confidence != null && mood.confidence < 0.5 ? " — low confidence" : ""}`
                        : "Chosen by you"}
                    </span>
                    <button type="button" className="textbtn" onClick={clearMood}>
                      Clear mood
                    </button>
                  </>
                ) : (
                  <span className="dim" style={{ fontSize: "0.82rem" }}>
                    No mood set. The request uses languages and categories only.
                  </span>
                )}
              </div>

              <p className="dim" style={{ fontSize: "0.78rem", marginTop: 14 }}>
                Your mood stays in memory for this visit. It is not saved and not sent anywhere.
              </p>
              <Link to="/explore" className="link-arrow" style={{ marginTop: 14 }}>
                See it in the Explore request <Icon name="arrow" size={16} />
              </Link>
            </Reveal>

            <Reveal delay={140} className="glass card">
              <h2 className="card__title" style={{ fontSize: "1rem" }}>
                What the camera does — and does not do
              </h2>
              <ul className="checklist checklist--plain">
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✓
                  </span>
                  Runs only after your tap. No background camera.
                </li>
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✓
                  </span>
                  Reads one frame and stops the camera when it is done.
                </li>
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✓
                  </span>
                  Never saves or uploads the frame, the landmarks or the label.
                </li>
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✕
                  </span>
                  Does not know how you feel. Never say or imply that it does.
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
