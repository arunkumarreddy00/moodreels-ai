import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { MAX_LANGUAGES } from "../lib/plan.js";
import LanguageChip from "../components/LanguageChip.jsx";

const ACTIVITY = [
  { key: "favourites", title: "Saved videos", note: "Videos you bookmarked.", empty: "No saves yet." },
  { key: "likes", title: "Liked videos", note: "Likes boost related topics.", empty: "No likes yet." },
  { key: "history", title: "Watch history", note: "Videos you started playing.", empty: "No videos watched yet." },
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
    favourites,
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

  const counts = { history: history.length, likes: likes.length, favourites: favourites.length };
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
              These choices are saved on this device. Your languages and topics help sort the feed.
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
                  {languages.length} of {MAX_LANGUAGES} on. Selected languages come first.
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
                  {categories.length ? `${categories.length} selected` : "All topics"}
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
                  Show the camera first when opening AI Mood.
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
                aria-label="Show camera first on AI Mood"
                className={`switch ${cameraOptIn ? "is-on" : ""}`}
                onClick={() => setCameraOptIn(!cameraOptIn)}
              >
                <span className="switch__knob" />
              </button>
              <span style={{ fontSize: "0.9rem" }}>
                {cameraOptIn ? "Show the scan first" : "Show manual picks first"}
              </span>
            </div>
            <p className="dim" style={{ fontSize: "0.78rem", marginTop: 12 }}>
              Saving this choice starts no camera. Changing it here never opens the camera. The
              camera runs only after a tap on the AI Mood tab.
            </p>
          </Reveal>

          {/* Request preview */}
          <Reveal delay={80} className="glass card pref-card">
            <h2 className="card__title">Your feed</h2>
            <p className="dim" style={{ fontSize: "0.8rem", marginBottom: 12 }}>
              These preferences help rank the videos you see first.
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
                  Your activity is private to this browser.
                </p>
              </div>
              {note && <span className="pill pill--live">{note}</span>}
            </div>
            <div className="activity-grid">
              {ACTIVITY.map((item) => (
                <div key={item.key} className="activity">
                  <div className="activity__top">
                    <Link className="activity__title" to={"/favourites?list=" + item.key}>{item.title} ↗</Link>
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
                  Reset keeps your library. Delete removes preferences, likes, saved videos and history.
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
