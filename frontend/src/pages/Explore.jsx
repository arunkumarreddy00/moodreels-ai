import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import LanguageChip from "../components/LanguageChip.jsx";
import useBackendHealth from "../hooks/useBackendHealth.js";
import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { MOOD_LABELS } from "../lib/mood.js";
import { buildPlan, MAX_LANGUAGES } from "../lib/plan.js";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { useMood } from "../context/MoodContext.jsx";

export default function Explore() {
  const {
    ready,
    languages,
    categories,
    toggleLanguage,
    toggleCategory,
    resetAll,
    onboarded,
  } = usePreferences();
  const { mood, chooseMood, clearMood } = useMood();
  const [copied, setCopied] = useState("");

  const health = useBackendHealth();
  const plan = useMemo(
    () => buildPlan({ languages, categories, mood }),
    [languages, categories, mood]
  );

  const youtubeSearchUrl = plan
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(
        plan.params.find(([key]) => key === "q")[1]
      )}`
    : null;

  const copyPlan = async () => {
    if (!plan) return;
    const text = [
      plan.endpoint,
      ...plan.params.map(([key, value]) => `  ${key}=${value}`),
      "",
      "our feed request:",
      ...plan.feedParams.map(([key, value]) => `  ${key}=${value}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied("Request copied to the clipboard.");
    } catch {
      setCopied("The browser blocked clipboard access. Select the text manually.");
    }
    setTimeout(() => setCopied(""), 4000);
  };

  const resetFilters = () => {
    resetAll();
    clearMood();
    setCopied("");
  };

  const healthLabel = {
    checking: { cls: "pill--soon", text: "Checking backend…" },
    online: { cls: "pill--live", text: "Backend reachable" },
    offline: { cls: "pill--off", text: "Backend not reachable" },
  }[health.state];

  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Explore videos</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Build the feed <span className="grad-text">request</span>.
            </h1>
            <p className="lead">
              These filters read your saved preferences and your current mood. A change here is
              saved at once and is also used by the planner on the home page. The video grid is
              not connected yet: it opens in Phase 4.
            </p>
          </Reveal>
          <Reveal delay={100} className="pagehead__meta">
            <span className={`pill ${ready ? "pill--live" : "pill--soon"}`}>
              <span className="dot" /> {ready ? "Preferences loaded" : "Loading preferences…"}
            </span>
            <span className="pill">
              {languages.length} language{languages.length === 1 ? "" : "s"} · {categories.length}{" "}
              categor{categories.length === 1 ? "y" : "ies"} ·{" "}
              {mood ? `mood: ${mood.label}` : "no mood"}
            </span>
            <Link to="/mood" className="pill">
              AI Mood
            </Link>
            <Link to="/profile" className="pill">
              Edit in Profile
            </Link>
            {!onboarded && (
              <Link to="/welcome" className="pill pill--soon">
                Finish setup
              </Link>
            )}
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container explore__layout">
          {/* ---------- Filters ---------- */}
          <aside className="explore__aside">
            <Reveal className="glass filterpanel">
              <div className="filterpanel__head">
                <h3>Languages</h3>
                <button type="button" className="textbtn" onClick={resetFilters}>
                  Reset all
                </button>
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
                Up to {MAX_LANGUAGES}. The first language sets <code>relevanceLanguage</code>.
                Saved automatically.
              </p>
            </Reveal>

            <Reveal delay={80} className="glass filterpanel">
              <div className="filterpanel__head">
                <h3>Categories</h3>
                <span className="dim" style={{ fontSize: "0.76rem" }}>
                  {categories.length} on
                </span>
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
              {!categories.length && (
                <p className="dim" style={{ fontSize: "0.76rem", marginTop: 12 }}>
                  Pick at least one category to build a request.
                </p>
              )}
            </Reveal>

            <Reveal delay={140} className="glass filterpanel">
              <div className="filterpanel__head">
                <h3>Mood filter</h3>
                <Link to="/mood" className="textbtn">
                  Open AI Mood
                </Link>
              </div>
              <div className="planner__chips">
                <button type="button" className="chip" aria-pressed={!mood} onClick={clearMood}>
                  Skip it
                </button>
                {MOOD_LABELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="chip"
                    aria-pressed={mood?.label === item.id}
                    onClick={() => chooseMood(item.id, { source: "manual" })}
                  >
                    <Icon name={item.icon} size={16} /> {item.label}
                  </button>
                ))}
              </div>
              <p className="dim" style={{ fontSize: "0.76rem", marginTop: 12 }}>
                {mood
                  ? `In use: ${mood.label} (${mood.source}). A choice here replaces the camera estimate.`
                  : "No mood selected. The camera estimate and manual choices appear here."}
              </p>
            </Reveal>
          </aside>

          {/* ---------- Results area ---------- */}
          <div>
            <Reveal className="glass resultpanel">
              <div className="resultpanel__art" aria-hidden="true">
                🎬
              </div>
              <h2 className="resultpanel__title">No live videos yet</h2>
              <p className="resultpanel__body">
                This page does not show invented videos. To stream results here, three things
                must be true. You can check the first one yourself with the status card below.
              </p>

              <ul className="reqlist">
                <li>
                  <span>Backend service answering</span>
                  <span className={`pill ${healthLabel.cls}`} style={{ fontSize: "0.72rem" }}>
                    <span className="dot" />{" "}
                    {health.state === "checking"
                      ? "checking"
                      : health.state === "online"
                      ? "online"
                      : "offline"}
                  </span>
                </li>
                <li>
                  <span>
                    YouTube Data API key on the server: <code>YOUTUBE_API_KEY</code>
                  </span>
                  <span className="pill" style={{ fontSize: "0.72rem" }}>
                    not provided
                  </span>
                </li>
                <li>
                  <span>
                    Feed endpoints from Phase 4: <code>GET /api/feed</code>
                  </span>
                  <span className="pill" style={{ fontSize: "0.72rem" }}>
                    Phase 4
                  </span>
                </li>
              </ul>

              {plan && (
                <div className="resultpanel__actions">
                  <a
                    className="btn btn--ghost btn--sm"
                    href={youtubeSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Preview this search on YouTube
                  </a>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={copyPlan}>
                    Copy request
                  </button>
                </div>
              )}

              {copied && (
                <p className="pill pill--live" role="status">
                  {copied}
                </p>
              )}

              <p className="dim" style={{ fontSize: "0.78rem", maxWidth: "54ch" }}>
                The YouTube button opens a normal YouTube search in a new tab. It is not our
                feed and it is not personalised by MOODREELS AI.
              </p>
            </Reveal>

            {/* Request preview + backend status */}
            <div className="grid" style={{ marginTop: 16, gridTemplateColumns: "1fr" }}>
              <Reveal delay={80} className="glass filterpanel">
                <div className="filterpanel__head">
                  <h3>Current request plan</h3>
                  <span className="dim" style={{ fontSize: "0.76rem" }}>
                    from your preferences and mood
                  </span>
                </div>

                {plan ? (
                  <>
                    <dl className="planner__query" style={{ fontSize: "0.78rem" }}>
                      {plan.params.map(([key, value]) => (
                        <div key={key}>
                          <dt>{key}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="planner__out-label" style={{ display: "block", margin: "16px 0 8px" }}>
                      Mood and language filter
                    </p>
                    <dl className="planner__query" style={{ fontSize: "0.78rem" }}>
                      {plan.feedParams.map(([key, value]) => (
                        <div key={key}>
                          <dt>{key}</dt>
                          <dd>
                            {value}
                            {key === "mood" && value === "none" ? " — no mood chosen" : ""}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="summary-tags">
                      {plan.summary.languages.map((l) => (
                        <span key={l} className="summary-tag">
                          {l}
                        </span>
                      ))}
                      {plan.summary.categories.map((c) => (
                        <span key={c} className="summary-tag">
                          {c}
                        </span>
                      ))}
                      <span className="summary-tag">mood: {plan.summary.mood}</span>
                    </div>
                  </>
                ) : (
                  <p className="planner__empty">
                    Choose at least one category. Languages are already saved
                    {languages.length ? `: ${languages.join(", ")}` : ""}.
                  </p>
                )}
              </Reveal>

              <Reveal delay={120} className="glass filterpanel">
                <div className="filterpanel__head">
                  <h3>Backend status</h3>
                  <button type="button" className="textbtn" onClick={health.retry}>
                    Check again
                  </button>
                </div>
                <div className="statusrow">
                  <span className={`pill ${healthLabel.cls}`}>
                    <span className="dot" /> {healthLabel.text}
                  </span>
                </div>
                <p className="dim" style={{ fontSize: "0.78rem", marginTop: 10 }}>
                  Request: <code>{health.baseUrl}/api/health</code>
                  {health.detail ? ` · ${health.detail}` : ""}
                </p>
                <p className="dim" style={{ fontSize: "0.78rem", marginTop: 8 }}>
                  The service is not started in this environment, so “offline” is the expected
                  result here. Start it with the commands in the README.
                </p>
              </Reveal>
            </div>

            <Reveal delay={60} className="notice notice--info" style={{ marginTop: 16 }}>
              <span className="notice__icon" aria-hidden="true">
                i
              </span>
              <span>
                <strong>Honest state.</strong> This page has no sample videos, no fake creators
                and no placeholder cards. It will show real results only after Phase 4 connects
                the YouTube Data API.
              </span>
            </Reveal>

            <div style={{ marginTop: 22 }}>
              <Link to="/how-it-works" className="link-arrow">
                How the feed will work <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
