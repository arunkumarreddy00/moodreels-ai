import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { buildPlan, MAX_LANGUAGES } from "../lib/plan.js";
import { MOOD_LABELS } from "../lib/mood.js";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { useMood } from "../context/MoodContext.jsx";
import LanguageChip from "./LanguageChip.jsx";
import Icon from "./Icons.jsx";
import { Link } from "react-router-dom";

/**
 * Planner that reads and writes the saved preferences plus the session mood.
 * Language and category choices persist; the mood is memory-only by design.
 */
export default function MoodPlanner() {
  const { languages, categories, toggleLanguage, toggleCategory, storageKind } = usePreferences();
  const { mood, chooseMood, clearMood } = useMood();

  const plan = buildPlan({ languages, categories, mood });

  return (
    <div className="glass glass--glow planner">
      <div className="planner__form">
        <div className="planner__group">
          <div className="planner__group-head">
            <h3>1. Your languages</h3>
            <span>
              {languages.length} of {MAX_LANGUAGES} selected · saved
            </span>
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
          <p className="dim" style={{ fontSize: "0.76rem", marginTop: 10 }}>
            One language must stay on. Changes appear in Explore at once and survive a reload.
          </p>
        </div>

        <div className="planner__group">
          <div className="planner__group-head">
            <h3>2. Your categories</h3>
            <span>{categories.length} selected · saved</span>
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
          <p className="dim" style={{ fontSize: "0.76rem", marginTop: 10 }}>
            Pick at least one category to build a request. Nothing is fetched here.
          </p>
        </div>

        <div className="planner__group">
          <div className="planner__group-head">
            <h3>3. Your mood (optional)</h3>
            <span>AI Mood · not saved</span>
          </div>
          <div className="planner__chips">
            <button
              type="button"
              className="chip"
              aria-pressed={!mood}
              onClick={clearMood}
            >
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
          <p className="dim" style={{ fontSize: "0.76rem", marginTop: 10 }}>
            A hand-picked label wins over the camera estimate.{" "}
            <Link to="/mood" style={{ color: "var(--cyan)" }}>
              Open AI Mood
            </Link>
          </p>
        </div>
      </div>

      <div className="planner__out">
        <span className="planner__out-label">Planned request</span>

        {plan ? (
          <>
            <dl className="planner__query">
              {plan.params.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <span className="planner__out-label">Mood and language filter</span>
              <dl className="planner__query" style={{ marginTop: 8 }}>
                {plan.feedParams.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <span className="planner__out-label">Planned rank mix</span>
              <div className="stack-sm" style={{ marginTop: 8 }}>
                {plan.weights.map((w) => (
                  <div key={w.label} className="statusrow" style={{ justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.8rem" }}>{w.label}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text)" }}>{w.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="planner__note">
              Languages and categories are saved in this browser ({storageKind}). Your mood lasts
              for this visit only. No video is fetched: the YouTube call starts in Phase 4.
            </p>
          </>
        ) : (
          <p className="planner__empty">
            Choose at least one category. Your languages are already saved
            {languages.length ? `: ${languages.join(", ")}` : ""}. Then this panel shows the exact
            request the backend will send.
          </p>
        )}
      </div>
    </div>
  );
}
