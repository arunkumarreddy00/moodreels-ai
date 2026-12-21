import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  DEFAULT_PREFERENCES,
  clearPreferences,
  getStorageKind,
  normalizePreferences,
  readPreferences,
  subscribePreferences,
  writePreferences,
  sortByLanguageOrder,
  sortByCategoryOrder,
} from "../lib/preferences.js";

const PreferencesContext = createContext(null);

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error("usePreferences must be used inside PreferencesProvider");
  return value;
}

export function PreferencesProvider({ children }) {
  const [prefs, setPrefs] = useState(DEFAULT_PREFERENCES);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const prefsRef = useRef(prefs);

  const store = useCallback((next) => {
    const normalized = normalizePreferences(next);
    prefsRef.current = normalized;
    setPrefs(normalized);
    writePreferences(normalized).catch(() => {
      setError("This browser did not save your preferences. Changes apply for this visit only.");
    });
  }, []);

  // Load once, then follow changes from other tabs.
  useEffect(() => {
    let alive = true;
    readPreferences()
      .then((stored) => {
        if (!alive) return;
        prefsRef.current = stored;
        setPrefs(stored);
        setReady(true);
      })
      .catch(() => {
        if (!alive) return;
        setError("Saved preferences could not be read. Defaults are in use.");
        setReady(true);
      });

    const unsubscribe = subscribePreferences((next) => {
      if (!alive) return;
      prefsRef.current = next;
      setPrefs(next);
    });

    return () => {
      alive = false;
      unsubscribe();
    };
  }, []);

  const commit = useCallback(
    (partial) => {
      const current = prefsRef.current;
      const patch = typeof partial === "function" ? partial(current) : partial;
      store({ ...current, ...patch });
    },
    [store]
  );

  /* ---------------- languages ---------------- */

  const toggleLanguage = useCallback(
    (code) => {
      const current = prefsRef.current.languages;
      const next = current.includes(code)
        ? current.filter((item) => item !== code)
        : [...current, code];
      // A feed needs at least one language.
      if (!next.length) return;
      commit({ languages: sortByLanguageOrder(next) });
    },
    [commit]
  );

  const setLanguages = useCallback(
    (codes) => {
      const clean = sortByLanguageOrder(codes.filter((code) => typeof code === "string"));
      if (!clean.length) return;
      commit({ languages: clean });
    },
    [commit]
  );

  /* ---------------- categories ---------------- */

  const toggleCategory = useCallback(
    (id) => {
      const current = prefsRef.current.categories;
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      commit({ categories: sortByCategoryOrder(next) });
    },
    [commit]
  );

  const setCategories = useCallback(
    (ids) => commit({ categories: sortByCategoryOrder(ids) }),
    [commit]
  );

  /* ---------------- settings ---------------- */

  const setCameraOptIn = useCallback(
    (value) => commit({ cameraOptIn: value === true }),
    [commit]
  );

  const completeOnboarding = useCallback(
    () => commit({ onboarded: true }),
    [commit]
  );

  const clearCollection = useCallback(
    (name) => {
      if (!["history", "likes", "favourites", "dislikes", "hidden"].includes(name)) return;
      commit({ [name]: [] });
    },
    [commit]
  );

  const toggleReaction = useCallback((kind, id) => {
    if (!["likes", "favourites"].includes(kind)) return;
    commit((current) => {
      const list = current[kind];
      const next = list.includes(id) ? list.filter((item) => item !== id) : [id, ...list];
      return { [kind]: next };
    });
  }, [commit]);

  const recordPlay = useCallback((item) => {
    commit((current) => ({
      history: [{
        videoId: item.id, language: item.lang, category: item.categories[0],
        source: item.reel ? "instagram" : item.custom && item.src ? "local" : item.original ? "original" : item.src ? "nasa" : "youtube", watchedAt: new Date().toISOString(),
      }, ...current.history.filter((entry) => entry.videoId !== item.id)],
    }));
  }, [commit]);

  /** Restore the discovery settings while preserving the viewer's library. */
  const resetAll = useCallback(() => {
    commit({
      categories: [],
      cameraOptIn: false,
      languages: [...DEFAULT_PREFERENCES.languages],
      onboarded: true, // a reset is not a new install
    });
  }, [commit]);

  /** Full erase, used by the "delete saved data" action. */
  const deleteStoredData = useCallback(async () => {
    const defaults = await clearPreferences();
    prefsRef.current = defaults;
    setPrefs(defaults);
  }, []);

  /* ---------------- contract details for the UI ---------------- */

  const requestParams = useMemo(
    () => ({
      languages: prefs.languages.join(","),
      categories: prefs.categories.join(","),
    }),
    [prefs.languages, prefs.categories]
  );

  const value = useMemo(
    () => ({
      ready,
      error,
      preferences: prefs,
      languages: prefs.languages,
      categories: prefs.categories,
      cameraOptIn: prefs.cameraOptIn,
      onboarded: prefs.onboarded,
      history: prefs.history,
      likes: prefs.likes,
      favourites: prefs.favourites,
      toggleReaction,
      recordPlay,
      dislikes: prefs.dislikes,
      hidden: prefs.hidden,
      updatedAt: prefs.updatedAt,
      requestParams,
      storageKind: getStorageKind(),
      toggleLanguage,
      setLanguages,
      toggleCategory,
      setCategories,
      setCameraOptIn,
      completeOnboarding,
      clearCollection,
      resetAll,
      deleteStoredData,
    }),
    [
      ready,
      error,
      prefs,
      requestParams,
      toggleLanguage,
      toggleReaction,
      recordPlay,
      setLanguages,
      toggleCategory,
      setCategories,
      setCameraOptIn,
      completeOnboarding,
      clearCollection,
      resetAll,
      deleteStoredData,
    ]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
