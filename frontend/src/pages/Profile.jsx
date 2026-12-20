import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { MAX_LANGUAGES } from "../lib/plan.js";
import LanguageChip from "../components/LanguageChip.jsx";

const ACTIVITY = [
  {
    key: "history",
    title: "Watch history",
    note: "Filled when the feed plays videos in Phase 4.",
    empty: "No videos watched yet.",
  },
  {
    key: "likes",
    title: "Liked videos",
    note: "Likes train the ranking in Phase 5.",
    empty: "No likes yet.",
  },
  {
    key: "dislikes",
    title: "Disliked videos",
    note: "Dislikes lower similar videos in Phase 5.",
    empty: "No dislikes yet.",
  },
  {
    key: "hidden",
    title: "Hidden items",
    note: "Hidden videos stay out of your feed.",
    empty: "Nothing hidden yet.",
  },
];

export default function Profile() {
  const {
    ready,
    error,
    languages,
    categories,
    cameraOptIn,
    onboarded,
    history,
    likes,
    dislikes,
    hidden,
    updatedAt,
    requestParams,
    storageKind,
    toggleLanguage,
    toggleCategory,
    setCameraOptIn,
    clearCollection,
    resetAll,
    deleteStoredData,
  } = usePreferences();

  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!confirmReset && !confirmDelete) return;
    const timer = setTimeout(() => {
      setConfirmReset(false);
      setConfirmDelete(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [confirmReset, confirmDelete]);

  const counts = { history: history.length, likes: likes.length, dislikes: dislikes.length, hidden: hidden.length };
  const savedAt = updatedAt ? new Date(updatedAt).toLocaleString() : "not saved yet";

  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Profile and settings</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Your <span className="grad-text">preferences</span>.
            </h1>
            <p className="lead">
              These choices are saved on this device. Change a language and every request on
              Explore changes with it.
            </p>
          </Reveal>
          <Reveal delay={100} className="pagehead__meta">
            <span className={`pill ${storageKind === "localStorage" ? "pill--live" : "pill--soon"}`}>
              <span className="dot" />
              {storageKind === "localStorage" ? "Saved in this browser" : "Memory only this visit"}
            </span>
            <span className="pill">Last saved: {ready ? savedAt : "loading…"}</span>
            <span className="pill">{onboarded ? "Setup complete" : "Setup not finished"}</span>
          </Reveal>
          {error && (
            <Reveal delay={140} className="notice notice--info" style={{ marginTop: 18 }}>
              <span className="notice__icon" aria-hidden="true">
                i
              </span>
              <span>{error}</span>
            </Reveal>
          )}
        </div>
      </div>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container pref-grid">
          {/* Languages */}
          <Reveal className="glass card pref-card">
            <div className="pref-card__head">
              <div>
                <h2 className="card__title" style={{ marginBottom: 2 }}>
                  Languages
                </h2>
                <p className="dim" style={{ fontSize: "0.8rem" }}>
                  {languages.length} of {MAX_LANGUAGES} on. First on the list sets the search
                  language.
                </p>
              </div>
              <Link to="/welcome" className="link-arrow" style={{ fontSize: "0.82rem" }}>
                Setup <Icon name="arrow" size={14} />
              </Link>
            </div>
            <div className="planner__chips">
              {LANGUAGES.map((lang) => (
                <LanguageChip
                  key={lang.code}
                  lang={lang}
                  pressed={languages.includes(lang.code)}
                  onClick={() => toggleLanguage(lang.code)}
                />
              ))}
            </div>
            <p className="dim" style={{ fontSize: "0.76rem", marginTop: 12 }}>
              One language must stay on.
            </p>
          </Reveal>

          {/* Categories */}
          <Reveal delay={80} className="glass card pref-card">
            <div className="pref-card__head">
              <div>
                <h2 className="card__title" style={{ marginBottom: 2 }}>
                  Categories
                </h2>
                <p className="dim" style={{ fontSize: "0.8rem" }}>
                  {categories.length ? `${categories.length} selected` : "None yet — pick at least one for a request"}
                </p>
              </div>
            </div>
            <div className="planner__chips">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="chip"
                  aria-pressed={categories.includes(cat.id)}
                  onClick={() => toggleCategory(cat.id)}
                  title={cat.hint}
                >
                  <Icon name={cat.icon} size={16} /> {cat.name}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Camera */}
          <Reveal className="glass card pref-card">
            <div className="pref-card__head">
              <div>
                <h2 className="card__title" style={{ marginBottom: 2 }}>
                  Camera estimate
                </h2>
                <p className="dim" style={{ fontSize: "0.8rem" }}>
                  Your saved choice for AI Mood. The camera still asks before every scan.
                </p>
              </div>
              <span className="pill pill--live" style={{ fontSize: "0.68rem" }}>
                AI Mood
              </span>
            </div>
            <div className="row" style={{ gap: 14, marginTop: 4 }}>
              <button
                type="button"
                role="switch"
                aria-checked={cameraOptIn}
                aria-label="Allow the camera for the expression estimate"
                className={`switch ${cameraOptIn ? "is-on" : ""}`}
                onClick={() => setCameraOptIn(!cameraOptIn)}
              >
                <span className="switch__knob" />
              </button>
              <span style={{ fontSize: "0.9rem" }}>
                {cameraOptIn ? "Allowed — turns on only after a tap" : "Off — pick your mood by hand"}
              </span>
            </div>
            <p className="dim" style={{ fontSize: "0.78rem", marginTop: 12 }}>
              Saving this choice starts no camera. Changing it here never opens the camera. The
              camera runs only after a tap on the AI Mood tab.
            </p>
          </Reveal>

          {/* Request preview */}
          <Reveal delay={80} className="glass card pref-card">
            <h2 className="card__title">Request from your preferences</h2>
            <p className="dim" style={{ fontSize: "0.8rem", marginBottom: 12 }}>
              This is what Explore sends to the backend in Phase 4.
            </p>
            <dl className="planner__query" style={{ fontSize: "0.78rem" }}>
              <div>
                <dt>languages</dt>
                <dd>{requestParams.languages}</dd>
              </div>
              <div>
                <dt>categories</dt>
                <dd>{requestParams.categories || "(none selected)"}</dd>
              </div>
            </dl>
            <Link to="/explore" className="link-arrow" style={{ marginTop: 14 }}>
              Open Explore <Icon name="arrow" size={16} />
            </Link>
          </Reveal>

          {/* Activity */}
          <Reveal className="glass card pref-card pref-card--wide">
            <div className="pref-card__head">
              <div>
                <h2 className="card__title" style={{ marginBottom: 2 }}>
                  Activity
                </h2>
                <p className="dim" style={{ fontSize: "0.8rem" }}>
                  Real stored lists. They are empty until the feed exists.
                </p>
              </div>
              {note && <span className="pill pill--live">{note}</span>}
            </div>
            <div className="activity-grid">
              {ACTIVITY.map((item) => (
                <div key={item.key} className="activity">
                  <div className="activity__top">
                    <span className="activity__title">{item.title}</span>
                    <span className="activity__count">{counts[item.key]}</span>
                  </div>
                  <p className="dim" style={{ fontSize: "0.78rem" }}>
                    {counts[item.key] ? "Stored in this browser." : item.empty}
                  </p>
                  <p className="dim" style={{ fontSize: "0.74rem", marginTop: 4 }}>
                    {item.note}
                  </p>
                  <button
                    type="button"
                    className="textbtn"
                    style={{ marginTop: 8, color: counts[item.key] ? "var(--cyan)" : "var(--dim)" }}
                    disabled={!counts[item.key]}
                    onClick={() => {
                      clearCollection(item.key);
                      setNote(`${item.title} cleared.`);
                    }}
                  >
                    Clear {item.title.toLowerCase()}
                  </button>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Danger zone */}
          <Reveal delay={80} className="glass card pref-card pref-card--wide danger">
            <div className="pref-card__head">
              <div>
                <h2 className="card__title" style={{ marginBottom: 2 }}>
                  Data controls
                </h2>
                <p className="dim" style={{ fontSize: "0.8rem" }}>
                  Both actions work on this browser only. No server copy exists.
                </p>
              </div>
            </div>
            <div className="row">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  if (!confirmReset) {
                    setConfirmReset(true);
                    setNote("");
                    return;
                  }
                  resetAll();
                  setConfirmReset(false);
                  setNote("Preferences reset to Telugu only.");
                }}
              >
                {confirmReset ? "Tap again to reset" : "Reset preferences"}
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  if (!confirmDelete) {
                    setConfirmDelete(true);
                    setNote("");
                    return;
                  }
                  deleteStoredData();
                  setConfirmDelete(false);
                  setNote("Saved data deleted.");
                }}
              >
                {confirmDelete ? "Tap again to delete" : "Delete saved data"}
              </button>
              <Link to="/privacy#languages" className="link-arrow">
                How this is stored <Icon name="arrow" size={16} />
              </Link>
            </div>
            {note && (
              <p className="pill pill--live" role="status" style={{ marginTop: 14 }}>
                {note}
              </p>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
