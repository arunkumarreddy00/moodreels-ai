import { PHASES } from "../data/content.js";
import { CURRENT_PHASE } from "../config.js";

const labelFor = (phase) => {
  if (phase.state === "done") return { text: "Done", cls: "pill--live" };
  if (phase.n === CURRENT_PHASE + 1) return { text: "Next", cls: "pill--soon" };
  return { text: "Planned", cls: "" };
};

export default function PhaseTimeline() {
  return (
    <div className="timeline">
      {PHASES.map((phase) => {
        const badge = labelFor(phase);
        return (
          <div
            key={phase.n}
            className={`timeline__item ${phase.state === "done" ? "is-done" : ""} ${
              phase.state === "next" ? "is-next" : ""
            }`}
          >
            <span className="timeline__num">{String(phase.n).padStart(2, "0")}</span>
            <div className="timeline__body">
              <h3>{phase.title}</h3>
              <p>{phase.detail}</p>
            </div>
            <span className={`pill ${badge.cls}`}>{badge.text}</span>
          </div>
        );
      })}
    </div>
  );
}
