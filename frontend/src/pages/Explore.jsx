import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Icon from "../components/Icons.jsx";
import Player, { Reaction } from "../components/Player.jsx";
import { useMood } from "../context/MoodContext.jsx";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { VIDEOS } from "../data/videos.js";
import { byId, category, language, moods, collection, discover, mediaUrl, moodQueue } from "../lib/feed.js";

const features = [
  ["nasa-31281", "Watch the aurora ripple across Earth from the International Space Station."],
  ["4_eEgJhsBMo", "Step into the courtyard with NTR and Ram Charan for RRR’s dance number."],
  ["JaV6UCa5ld0", "Drift above the rolling green hills of Kerala with a view from the clouds."],
  ["hFZFjoX2cGg", "Can a backyard obstacle course outsmart the squirrels at Mark Rober’s bird feeder?"],
];
const tabs = [["favourites", "Saved", "bookmark"], ["likes", "Liked", "heart"], ["history", "History", "history"]];

function Artwork({ item, hero = false }) {
  const [retry, setRetry] = useState(false);
  const [missing, setMissing] = useState(false);
  if (missing) return <div className="no-art"><Icon name="film" size={45} /> {item.creator}</div>;
  const size = hero && !retry ? "maxresdefault" : "hqdefault";
  return <img className={item.src || size === "maxresdefault" ? "" : "yt-art"} alt=""
    loading={hero ? "eager" : "lazy"}
    src={mediaUrl(item, "poster") || "https://i.ytimg.com/vi/" + item.id + "/" + size + ".jpg"}
    onLoad={event => { if (event.currentTarget.naturalWidth <= 120 && size === "maxresdefault") setRetry(true); }}
    onError={() => { if (item.src || retry || !hero) setMissing(true); else setRetry(true); }} />;
}

function Spotlight({ play }) {
  const [index, setIndex] = useState(0);
  const [id, description] = features[index];
  const item = byId.get(id);
  const shift = n => setIndex((index + n + features.length) % features.length);
  return <section className="spotlight" aria-label="Featured videos">
    <div className="spot-art"><Artwork item={item} key={id} hero /></div>
    <div className="spot-body" aria-live="polite">
      <div className="spot-tag"><Icon name="spark" size={17} /> Spotlight <span/> {item.creator}</div>
      <h1>{item.title}</h1>
      <p>{description}</p>
      <div className="actions">
        <button className="action solid" onClick={() => play(item, features.map(([key]) => byId.get(key)))}>
          <Icon name="play" fill="currentColor" size={19} /> Watch now
        </button>
        <Link className="action scan-cta" to="/mood"><Icon name="scan" size={18} /> Scan &amp; play</Link>
      </div>
    </div>
    <div className="spot-pager">
      <div className="spot-dots">{features.map(([key], i) =>
        <button key={key} aria-label={"Feature " + byId.get(key).title} aria-pressed={i === index}
          onClick={() => setIndex(i)}><span /></button>)}</div>
      <button className="circle" onClick={() => shift(-1)} aria-label="Previous feature"><Icon name="prev" /></button>
      <button className="circle" onClick={() => shift(1)} aria-label="Next feature"><Icon name="next" /></button>
    </div>
  </section>;
}

function Card({ item, open }) {
  return <article className="tile">
    <button className="tile-play" onClick={open} aria-label={"Play " + item.title}>
      <div className="tile-art">
        <Artwork item={item} />
        <span className="tile-source">{item.original ? "Original" : item.src ? "NASA" : "YouTube"}</span>
        <span className="tile-icon"><Icon name="play" size={18} fill="currentColor" /></span>
      </div>
      <div className="tile-title">{item.title}</div>
      <div className="tile-meta">{language(item.lang)} · {category(item.categories[0])}</div>
      <div className="tile-by">{item.creator}</div>
    </button>
    <div className="tile-buttons">
      <Reaction item={item} kind="likes" compact />
      <Reaction item={item} compact />
    </div>
  </article>;
}

export default function Explore({ library = false, home = false }) {
  const { preferences, ready, storageKind } = usePreferences();
  const { label, chooseMood, clearMood } = useMood();
  const [params, setParams] = useSearchParams();
  const tab = tabs.some(([k]) => k === params.get("list")) ? params.get("list") : "favourites";
  const [lang, setLang] = useState("");
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(home ? 12 : 24);
  const [queue, setQueue] = useState(null);
  const current = byId.get(params.get("watch"));
  const results = library ? collection(preferences, tab) :
    discover(preferences, { mood: label, lang, topic, query });
  const playbackQueue = queue?.includes(current) ? queue : VIDEOS;
  const change = (key, value, replace = false) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace, preventScrollReset: true });
  };
  const play = (item, list) => {
    setQueue(list);
    change("watch", item.id);
  };
  const playMood = id => {
    if (label === id) return clearMood();
    chooseMood(id);
    const list = moodQueue(preferences, id, { lang, topic, query });
    if (list.length) play(list[0], list);
  };
  const reset = () => {
    setLang("");
    setTopic("");
    setQuery("");
    clearMood();
  };
  const filtering = !!(lang || topic || label || query);

  return <div className="container hub">
    {home && <Spotlight play={play} />}
    <div className="between hub-head">
      {home ? <h2>For you</h2> : <h1>{library ? "Your favourites" : "Explore"}</h1>}
      {home ? <Link className="sub-link" to="/explore">Explore all <Icon name="arrow" size={17} /></Link> :
        library ? <Link className="sub-link" to="/explore">Find videos <Icon name="arrow" size={17} /></Link> :
        <label className="search-field"><Icon name="search" size={19} /><input type="search"
          autoFocus={params.has("search")} placeholder="Search titles, creators, topics"
          value={query} aria-label="Search videos" onChange={e => setQuery(e.target.value)} /></label>}
    </div>
    {library ? <>
      <div className="filter-bar" aria-label="Library collections">
        {tabs.map(([key, title, icon]) =>
          <button key={key} aria-pressed={tab === key} onClick={() => change("list", key, true)}>
            <Icon name={icon} size={17} />{title} <span>{collection(preferences, key).length}</span>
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
          <Link className="scan-link" to="/mood"><Icon name="scan" size={19} /> Scan & play</Link>
        </div>
        <div className="selectors">
          <select value={lang} onChange={e => setLang(e.target.value)} aria-label="Language">
            <option value="">All languages</option>
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
            <option value="all">Visuals</option>
          </select>
          <select value={topic} onChange={e => setTopic(e.target.value)} aria-label="Category">
            <option value="">All categories</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>
      <div className="feed-count between" role="status">
        <span>{results.length} {results.length === 1 ? "video" : "videos"}{label && " · " + moods.find(m => m.id === label)?.name}
          {!filtering && " · Prioritising " + preferences.languages.map(language).join(", ")}</span>
        {filtering ? <button onClick={reset}>Clear filters</button> : <Link to="/welcome">Tune your feed</Link>}
      </div>
    </>}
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
        "Videos appear here when playback starts." : tab === "likes" ? "Tap the heart on any video to add it here." :
        "Tap the bookmark on a video to come back to it later."}</p>
      {library ? <Link className="action solid" to="/explore">Explore videos</Link> :
        <button className="action solid" onClick={reset}>Show all videos</button>}
    </div>}
    {current && <Player queue={playbackQueue} current={playbackQueue.indexOf(current)}
      onSelect={i => change("watch", playbackQueue[i].id, true)} close={() => change("watch", null, true)} />}
  </div>;
}
