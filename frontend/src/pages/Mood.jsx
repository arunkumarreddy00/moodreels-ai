import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import MoodScanner from "../components/MoodScanner.jsx";
import Player from "../components/Player.jsx";
import Icon from "../components/Icons.jsx";
import { useMood } from "../context/MoodContext.jsx";
import { useStudio } from "../context/StudioContext.jsx";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { moods, roastQueue } from "../lib/feed.js";
import { timeSlot } from "../lib/studio.js";
import { prepareVoice } from "../lib/voice.js";
import RoastStack from "../components/RoastStack.jsx";

const reactions = { smiling: "Smiling", neutral: "Poker face", surprised: "Shocked", tired: "Sleepy" };

export default function Mood({ embedded = false }) {
  const { chooseMood } = useMood();
  useStudio(); // Refresh discovery when the local library changes.
  const { preferences } = usePreferences();
  const [manual, setManual] = useState(false);
  const [session, setSession] = useState(null);
  const scans = useRef({});
  const start = (label, details = { source: "manual" }) => {
    prepareVoice();
    const { round = 0, last } = scans.current[label] || {};
    const clips = roastQueue(preferences, label, round, timeSlot(), last);
    if (clips.length) scans.current[label] = { round: round + 1, last: clips[0].id };
    chooseMood(label, details);
    setManual(false);
    setSession({ label, clips });
  };
  return <div className={embedded ? "scan-home" : "container hub scan-home"}>
    <div className="roast-layout">
      <section className="scan-intro">
        <div className="scan-notice"><Icon name="flame" size={18} /> 18+ only · Explicit Telugu roasts</div>
        <h1 lang="te">ఫేస్ నీది.<br /><span>పంచ్ మాది.</span></h1>
        <p>One scan, one Telugu roast. Your expression picks the meme.</p>
        <RoastStack />
      </section>
      {manual ? <div className="glass card manual-fallback">
        <h2>Try without a camera</h2>
        <div className="manual-reactions">
          {moods.map(({id, icon}) => <button key={id} className="action" type="button" onClick={() => start(id)}>
            <Icon name={icon} size={22} /> {reactions[id]}
          </button>)}
        </div>
        <button type="button" className="textbtn" onClick={() => setManual(false)}>Back to scan</button>
      </div> : <MoodScanner onEstimate={start} onPickByHand={() => setManual(true)} />}
    </div>
    {session && !session.clips.length && <p role="status">No Shorts available for this expression.</p>}
    <div className="scan-browse">
      <Link to="/explore?topic=reactions"><Icon name="flame" size={17} /> 18+ reactions</Link>
      <Link to="/explore?topic=creators"><Icon name="play" size={17} /> Creator Shorts</Link>
      <Link to="/explore?topic=cinema"><Icon name="film" size={17} /> Telugu cinema</Link>
      <Link to="/explore?topic=instagram"><Icon name="camera" size={17} /> Instagram Reels</Link>
    </div>
    {session?.clips.length > 0 && <Player queue={session.clips} current={0}
      mix="18+ · Telugu" reaction={reactions[session.label]} close={() => setSession(null)} />}
  </div>;
}
