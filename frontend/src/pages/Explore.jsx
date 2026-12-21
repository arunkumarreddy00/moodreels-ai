import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { withRoast } from "../data/scanRoasts.js";
import { prepareVoice } from "../lib/voice.js";
import Mood from "./Mood.jsx";
import Icon from "../components/Icons.jsx";
import Player, { Reaction } from "../components/Player.jsx";
import { useMood } from "../context/MoodContext.jsx";
import { useStudio } from "../context/StudioContext.jsx";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { byId, category, language, moods, collection, discover, mediaUrl, moodQueue, visibleVideo } from "../lib/feed.js";

const tabs = [["favourites", "Saved", "bookmark"], ["likes", "Liked", "heart"], ["history", "History", "history"]];

function Artwork({ item }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <div className="no-art"><Icon name="film" size={45} /> {item.creator}</div>;
  if (item.custom && item.src) return <video className="local-poster" muted playsInline preload="metadata" src={item.src + "#t=0.2"} />;
  if (item.reel) return <div className="reel-poster" data-mood={item.mood}>
    <Icon name="camera" size={30} /><span>{item.creator}</span>
  </div>;
  return <img className={item.src ? "" : "yt-art"} alt="" loading="lazy"
    src={mediaUrl(item, "poster") || "https://i.ytimg.com/vi/" + (item.youtube || item.id) + "/hqdefault.jpg"}
    onError={() => setMissing(true)} />;
}

function Card({ item, open }) {
  return <article className="tile">
    <button className="tile-play" onClick={open} aria-label={"Play " + item.title}>
      <div className="tile-art">
        <Artwork item={item} />
        <span className="tile-source">{item.reel ? "Instagram" : item.custom ? "My clip" : item.reactionClip ? "18+ · Voice roast" : item.mature ? "18+ comedy" : item.caption ? "తెలుగు" : item.original ? "Original" : item.src ? "NASA" : "YouTube"}</span>
        <span className="tile-icon"><Icon name="play" size={18} fill="currentColor" /></span>
      </div>
      <div className="tile-title" lang={item.caption ? "te" : "en"}>{item.caption || item.title}</div>
      {item.caption && <div className="tile-by">{item.title}</div>}
      <div className="tile-meta">{language(item.lang)} · {category(item.categories[0])}</div>
      <div className="tile-by">{item.creator}</div>
    </button>
    <div className="tile-buttons">
      <Reaction item={item} kind="likes" compact />
      <Reaction item={item} compact />
    </div>
  </article>;
}

function AdultOption() {
  const { adultComedy, setAdultComedy } = useMood();
  const [confirm, setConfirm] = useState(false);
  if (confirm) return <div className="age-confirm" role="group" aria-label="Confirm adult comedy">
    <p>Include double-meaning jokes for this visit? Only continue if you are 18 or older. A scan never checks your age.</p>
    <div className="actions">
      <button className="action solid" onClick={() => { setAdultComedy(true); setConfirm(false); }}>I’m 18+ · Enable</button>
      <button className="action" onClick={() => setConfirm(false)}>Cancel</button>
    </div>
  </div>;
  return <button className="action adult-option" aria-pressed={adultComedy} type="button"
    onClick={() => adultComedy ? setAdultComedy(false) : setConfirm(true)}>
    <Icon name="lock" size={15} /> 18+ comedy · {adultComedy ? "On" : "Off"}
  </button>;
}

export default function Explore({ library = false, home = false }) {
  useStudio(); // Refresh discovery when the local library changes.
  const { preferences, ready, storageKind } = usePreferences();
  const { label, chooseMood, clearMood, adultComedy } = useMood();
  const [params, setParams] = useSearchParams();
  const tab = tabs.some(([k]) => k === params.get("list")) ? params.get("list") : "favourites";
  const [lang, setLang] = useState("");
  const topic = CATEGORIES.find(c => c.id === params.get("topic"))?.id || "";
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(home ? 12 : 24);
  const [queue, setQueue] = useState(null);
  const watch = params.get("watch");
  const current = visibleVideo(watch, adultComedy);
  const results = library ? collection(preferences, tab, adultComedy)
    : discover(preferences, { mood: label, lang, topic, query, shortsOnly: home,
      adultComedy: adultComedy && topic === "cinema" && !home });
  const playbackQueue = useMemo(() => queue?.includes(current)
    ? queue.filter(item => !item.mature || adultComedy)
    : current ? [current] : [], [current, queue, adultComedy]);
  const change = (key, value, replace = false) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace, preventScrollReset: true });
  };
  const play = (item, list) => {
    if (item.reactionClip) prepareVoice();
    setQueue(list);
    change("watch", item.id);
  };
  // The URL still shares only a public video ID, never a scan label or voice selection.
  const pairedQueue = useMemo(() => playbackQueue.map((item, i) =>
    item.reactionClip || item.custom ? withRoast(item, i) : item), [playbackQueue]);
  const cinema = !home && !library && topic === "cinema";
  const popular = cinema ? discover(preferences, { topic: "cinema" })
    .filter(item => item.viewsK > 0).sort((a, b) => b.viewsK - a.viewsK) : [];
  const playMood = id => {
    if (label === id) return clearMood();
    chooseMood(id);
    const list = moodQueue(preferences, id, { lang, topic, query, adultComedy: adultComedy && topic === "cinema" });
    if (list.length) play(list[0], list);
  };
  const reset = () => {
    setLang("");
    if (topic) change("topic", null, true);
    setQuery("");
    clearMood();
  };
  const filtering = !!(lang || topic || label || query);

  return <div className="container hub">
    {home && <Mood embedded />}
    <div className="between hub-head">
      {home ? <h2>Telugu Shorts</h2> : <h1>{library ? "Your favourites" : "Explore"}</h1>}
      {home ? <Link className="sub-link" to="/explore">Explore all <Icon name="arrow" size={17} /></Link> :
        library ? <Link className="sub-link" to="/explore">Find videos <Icon name="arrow" size={17} /></Link> :
        <label className="search-field"><Icon name="search" size={19} /><input type="search"
          autoFocus={params.has("search")} placeholder="Search titles, creators, topics"
          value={query} aria-label="Search videos" onChange={e => setQuery(e.target.value)} /></label>}
    </div>
    {home ? label && <div className="feed-count between">
      <span>Shorts for your expression</span>
      <button onClick={clearMood}>Show all Shorts</button>
    </div> : library ? <>
      <div className="filter-bar" aria-label="Library collections">
        {tabs.map(([key, title, icon]) =>
          <button key={key} aria-pressed={tab === key} onClick={() => change("list", key, true)}>
            <Icon name={icon} size={17} />{title} <span>{collection(preferences, key, adultComedy).length}</span>
          </button>)}
      </div>
      <p className="feed-count">{storageKind === "memory" ? "Available for this visit only." : "Saved in this browser on this device."}</p>
    </> : <>
      <div className="discovery">
        <div className="filter-bar" role="group" aria-label="Filter by mood">
          <button aria-pressed={!label} onClick={clearMood}>All moods</button>
          {moods.map(m => <button key={m.id} aria-pressed={label === m.id}
            onClick={() => playMood(m.id)}>
            <Icon name={m.icon} size={18} />{m.name}
          </button>)}
          <Link className="scan-link" to="/mood"><Icon name="scan" size={19} /> Scan my face</Link>
        </div>
        <div className="selectors">
          <select value={lang} onChange={e => setLang(e.target.value)} aria-label="Language">
            <option value="">All languages</option>
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
            <option value="all">Visuals</option>
          </select>
          <select value={topic} onChange={e => change("topic", e.target.value, true)} aria-label="Category">
            <option value="">All categories</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>
      {cinema && <div className="cinema-picks">
        <AdultOption />
        {popular.length > 0 && <button type="button" className="action" onClick={() => play(popular[0], popular)}>
          <Icon name="play" size={16} /> December 2026 picks
        </button>}
      </div>}
      <div className="feed-count between" role="status">
        <span>{results.length} {results.length === 1 ? "video" : "videos"}{label && " · " + moods.find(m => m.id === label)?.name}
          {!filtering && " · Prioritising " + preferences.languages.map(language).join(", ")}</span>
        {filtering ? <button onClick={reset}>Clear filters</button> : <Link to="/welcome">Tune your feed</Link>}
      </div>
    </>}
    {byId.get(watch)?.mature && !adultComedy && <p className="feed-count" role="status">
      This clip contains adult humour. <Link to="/explore?topic=cinema">Review the 18+ comedy option</Link>
    </p>}
    {!ready ? <p role="status">Loading videos…</p> : results.length ? <>
      <section className="tile-grid" aria-label="Videos">
        {results.slice(0, limit).map(item => <Card key={item.id} item={item} open={() => play(item, results)} />)}
      </section>
      {limit < results.length && <div className="more">
        <button className="action" onClick={() => setLimit(n => n + 12)}>Show more videos</button>
      </div>}
    </> : <div className="empty">
      <Icon name={library ? "bookmark" : "search"} size={40} />
      <h2>{library ? ({ favourites: "Save your first video", likes: "Nothing liked yet", history: "No plays yet" })[tab] : "No matches for these filters"}</h2>
      <p>{!library ? "Try another language, category or mood." : tab === "history" ?
        "Videos appear here when they play. Instagram Reels appear when opened." : tab === "likes" ? "Tap the heart on any video to add it here." :
        "Tap the bookmark on a video to come back to it later."}</p>
      {library ? <Link className="action solid" to="/explore">Explore videos</Link> :
        <button className="action solid" onClick={reset}>Show all videos</button>}
    </div>}
    {current && <Player queue={pairedQueue} current={playbackQueue.indexOf(current)}
      onSelect={i => change("watch", playbackQueue[i].id, true)} close={() => change("watch", null, true)} />}
  </div>;
}
