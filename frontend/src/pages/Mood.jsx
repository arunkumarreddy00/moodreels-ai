import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import MoodScanner from "../components/MoodScanner.jsx";
import Player from "../components/Player.jsx";
import Icon from "../components/Icons.jsx";
import { useMood } from "../context/MoodContext.jsx";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { moodQueue, moods } from "../lib/feed.js";

const descriptions = {
  smiling: "Comedy and high-energy music",
  neutral: "Everyday humour and easy viewing",
  surprised: "Unexpected twists and discoveries",
  tired: "Sleepy jokes and relaxing scenes",
};

export default function Mood() {
  const { mood, chooseMood, clearMood } = useMood();
  const { preferences, cameraOptIn } = usePreferences();
  const manual = useRef(null);
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const [empty, setEmpty] = useState(false);
  const start = (id, details = { source: "manual" }) => {
    chooseMood(id, details);
    const next = moodQueue(preferences, id);
    setIndex(0);
    setEmpty(!next.length);
    setQueue(next);
  };
  const selected = moods.find(m => m.id === mood?.label);
  return <div className="container hub">
    <div className="hub-head">
      <h1>Scan &amp; play</h1>
      <p className="muted" style={{marginTop: 12}}>Start a reel with one camera frame or choose your own mix.
        Playback starts muted. Turn on sound in the player.</p>
    </div>
    <div className="mood-layout">
      <div className="glass card" ref={manual} style={{order: cameraOptIn ? 1 : 0}}>
        <span className="eyebrow">No camera needed</span>
        <h2 className="card__title" style={{marginTop: 12}}>What do you feel like watching?</h2>
        <div className="mood-labels">
          {moods.map(m => <button key={m.id} type="button" className="mood-label"
            aria-pressed={m.id === mood?.label} onClick={() => start(m.id)}>
            <span className="mood-label__icon"><Icon name={m.icon}/></span>
            <span className="mood-label__name">{m.name} ▶</span>
            <span className="mood-label__about">{descriptions[m.id]}</span>
          </button>)}
        </div>
        {selected && <div className="mood-current">
          <span className="pill">{mood.source === "camera" ? "Camera suggestion" : "Your pick"} · {selected.name}</span>
          <button className="textbtn" onClick={() => {clearMood(); setEmpty(false);}}>Clear mood</button>
          <Link className="link-arrow" to="/explore">Browse this mix <Icon name="arrow"/></Link>
        </div>}
        {empty && <p role="status">No clips available for that mood. Choose another mix.</p>}
        <p className="card__body" style={{marginTop: 20}}>
          The camera estimates a facial expression. Only you know how you feel.
          Your image stays on this device and the mood clears when you reload.
        </p>
        <Link to="/privacy#camera" className="link-arrow" style={{marginTop: 16}}>Camera privacy</Link>
      </div>
      {!queue.length && <MoodScanner onEstimate={start} onPickByHand={() => {
        manual.current?.scrollIntoView({ block: "center" });
        manual.current?.querySelector("button")?.focus({ preventScroll: true });
      }} />}
    </div>
    {queue.length > 0 && <Player queue={queue} current={index} onSelect={setIndex}
      mix={selected?.name} close={() => setQueue([])} />}
  </div>;
}
