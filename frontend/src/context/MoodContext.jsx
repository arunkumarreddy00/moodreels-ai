import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MOOD_LABEL_IDS } from "../lib/mood.js";

/**
 * Session mood. Deliberately NOT persisted: the owner's rule is that the expression
 * label is never stored. It lives in memory for this visit only and feeds the
 * planner and the Explore request. A reload clears it.
 */

const MoodContext = createContext(null);

export function useMood() {
  const value = useContext(MoodContext);
  if (!value) throw new Error("useMood must be used inside MoodProvider");
  return value;
}

export function MoodProvider({ children }) {
  const [mood, setMood] = useState(null); // { label, source, confidence }
  const [adultComedy, setAdultComedy] = useState(false); // explicit opt-in, memory only

  const chooseMood = useCallback((label, options = {}) => {
    if (!MOOD_LABEL_IDS.includes(label)) return;
    setMood({
      label,
      source: ["camera", "photo"].includes(options.source) ? options.source : "manual",
      confidence: Number.isFinite(options.confidence) ? options.confidence : null,
    });
  }, []);

  const clearMood = useCallback(() => setMood(null), []);

  const value = useMemo(
    () => ({ mood, label: mood?.label || null, source: mood?.source || null,
      chooseMood, clearMood, adultComedy, setAdultComedy }),
    [mood, chooseMood, clearMood, adultComedy]
  );

  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}
