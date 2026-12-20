import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import Logo from "../components/Logo.jsx";
import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { MAX_LANGUAGES } from "../lib/plan.js";
import LanguageChip from "../components/LanguageChip.jsx";

const STEP_LABELS = ["Welcome", "Languages", "Categories"];

export default function Welcome() {
  const navigate = useNavigate();
  const {
    ready,
    languages,
    categories,
    onboarded,
    toggleLanguage,
    toggleCategory,
    completeOnboarding,
    storageKind,
  } = usePreferences();
  const [step, setStep] = useState(1);

  // Deep link from the profile: open the right step for a returning user.
  useEffect(() => {
    if (ready && onboarded) setStep(2);
  }, [ready, onboarded]);

  const finish = () => {
    completeOnboarding();
    navigate("/explore");
  };

  return (
    <div className="onboard">
      <div className="container">
        <Reveal className="glass glass--glow onboard__card">
          <div className="onboard__top">
            <Logo />
            <span className="pill" style={{ fontSize: "0.72rem" }}>
              Step {step} of 3 · {STEP_LABELS[step - 1]}
            </span>
          </div>

          <div className="onboard__progress" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span key={n} className={n <= step ? "is-on" : ""} />
            ))}
          </div>

          {step === 1 && (
            <div className="onboard__body">
              <span className="eyebrow">Welcome</span>
              <h1 className="h1 onboard__title">
                Your Face. Your Language.
                <span className="grad-text"> Your Entertainment.</span>
              </h1>
              <p className="lead">
                Two short steps: pick the languages you speak, then the categories you enjoy.
                MOODREELS AI keeps them on this device and rebuilds your request every time you
                change them.
              </p>

              <ul className="checklist" style={{ marginTop: 22 }}>
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✓
                  </span>
                  No account needed. No camera needed.
                </li>
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✓
                  </span>
                  Saved in this browser with {storageKind}. Change it whenever you like.
                </li>
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✓
                  </span>
                  No face data is collected on this page.
                </li>
                <li>
                  <span className="checklist__icon" aria-hidden="true">
                    ✓
                  </span>
                  AI Mood is optional and lives on its own tab. This setup never asks for the
                  camera.
                </li>
              </ul>

              <div className="row" style={{ marginTop: 26 }}>
                <button type="button" className="btn btn--primary" onClick={() => setStep(2)}>
                  Get Started <Icon name="arrow" size={18} />
                </button>
                <Link to="/" className="btn btn--ghost">
                  Skip to home
                </Link>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="onboard__body">
              <span className="eyebrow">Languages</span>
              <h2 className="h2">Which languages do you watch in?</h2>
              <p className="lead" style={{ marginTop: 12 }}>
                Pick one or several. Telugu is selected for you. Keep at least one language on.
              </p>

              <div className="planner__chips" style={{ marginTop: 22 }}>
                {LANGUAGES.map((lang) => (
                  <LanguageChip
                    key={lang.code}
                    lang={lang}
                    large
                    pressed={languages.includes(lang.code)}
                    onClick={() => toggleLanguage(lang.code)}
                  />
                ))}
              </div>

              <p className="dim" style={{ fontSize: "0.8rem", marginTop: 14 }}>
                {languages.length} of {MAX_LANGUAGES} selected. Order follows the product list,
                and the first language sets the search language.
              </p>

              <div className="row" style={{ marginTop: 24 }}>
                <button type="button" className="btn btn--primary" onClick={() => setStep(3)}>
                  Continue <Icon name="arrow" size={18} />
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => setStep(1)}>
                  Back
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="onboard__body">
              <span className="eyebrow">Categories</span>
              <h2 className="h2">What do you enjoy?</h2>
              <p className="lead" style={{ marginTop: 12 }}>
                Optional. You can add or remove categories later in Profile.
              </p>

              <div className="planner__chips" style={{ marginTop: 22 }}>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className="chip chip--lg"
                    aria-pressed={categories.includes(cat.id)}
                    onClick={() => toggleCategory(cat.id)}
                    title={cat.hint}
                  >
                    <Icon name={cat.icon} size={16} /> {cat.name}
                  </button>
                ))}
              </div>

              <p className="dim" style={{ fontSize: "0.8rem", marginTop: 14 }}>
                {categories.length} selected. You can start with none.
              </p>

              <div className="row" style={{ marginTop: 24 }}>
                <button type="button" className="btn btn--primary" onClick={finish}>
                  Finish setup <Icon name="arrow" size={18} />
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    completeOnboarding();
                    navigate("/");
                  }}
                >
                  Finish without categories
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => setStep(2)}>
                  Back
                </button>
              </div>
            </div>
          )}
        </Reveal>

        <p className="center dim" style={{ fontSize: "0.78rem", marginTop: 18 }}>
          Your choices stay on this device.{" "}
          <Link to="/privacy#languages" style={{ color: "var(--cyan)" }}>
            Read how preferences are handled
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
