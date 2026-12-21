import { useEffect, useRef, useState } from "react";
import { prepareVoice } from "../lib/voice.js";
import Icon from "./Icons.jsx";

const faces = { smiling: "😂", neutral: "😐", surprised: "😳", tired: "😴" };

// A separate, explicitly credited intro. Never talk over an embedded video.
export default function SpokenRoast({ item, finish, muted, toggleMute }) {
  const { setup, punch, cue, duration, src } = item.voice;
  const [status, setStatus] = useState("loading");
  const [take, setTake] = useState(0);
  const [second, setSecond] = useState(false);
  const volume = useRef(null);
  const latest = useRef();
  latest.current = { finish, muted };
  useEffect(() => {
    if (volume.current) volume.current.gain.value = muted ? 0 : 1;
  }, [muted]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let source, step, fallback;
    const done = () => { if (!signal.aborted) latest.current.finish(); };
    const pause = () => {
      if (!document.hidden) return;
      controller.abort();
      if (source) { source.onended = null; source.stop(); source = null; }
      clearTimeout(step);
      clearTimeout(fallback);
      setStatus("paused");
    };
    document.addEventListener("visibilitychange", pause);
    const start = async () => {
      setSecond(false);
      setStatus("loading");
      if (document.hidden) { pause(); return; }
      const ctx = prepareVoice();
      if (!ctx) throw new Error("Audio unavailable");
      const response = await fetch(import.meta.env.BASE_URL + src, { signal });
      if (!response.ok) throw new Error("Voice track unavailable");
      const buffer = await ctx.decodeAudioData(await response.arrayBuffer());
      if (signal.aborted) return;
      if (ctx.state !== "running") { setStatus("blocked"); return; }
      source = ctx.createBufferSource();
      source.buffer = buffer;
      const gain = ctx.createGain();
      volume.current = gain;
      gain.gain.value = latest.current.muted ? 0 : 1;
      source.connect(gain).connect(ctx.destination);
      source.onended = done;
      source.start();
      setStatus("playing");
      step = setTimeout(() => setSecond(true), cue * 1000);
    };
    start().catch(() => {
      if (signal.aborted) return;
      setStatus("silent");
      setSecond(true);
      fallback = setTimeout(done, duration * 1000);
    });
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", pause);
      clearTimeout(step);
      clearTimeout(fallback);
      if (source) { source.onended = null; source.stop(); source.disconnect(); }
      volume.current?.disconnect();
      volume.current = null;
    };
  }, [src, cue, duration, take]);

  const resume = () => { prepareVoice(); setTake(n => n + 1); };
  return <>
    <div className="spoken" data-mood={item.mood} data-active={status === "playing"}>
      <div className="voice-mark"><Icon name="flame" size={17}/> {item.explicit ? "18+ · Telugu roast" : "MoodReels · Telugu voice"}</div>
      <div className="voice-face" aria-hidden="true">{faces[item.mood]}</div>
      <div className="roast-lines" lang="te" aria-live="polite">
        <p>{setup}</p>
        <p className={second ? "punch ready" : "punch"} aria-hidden={!second}>{punch}</p>
      </div>
      {status === "paused" || status === "blocked" ?
        <button className="action solid" type="button" onClick={resume}>
          <Icon name="play" size={16}/> {status === "paused" ? "Resume roast" : "Play Telugu roast"}
        </button> : status === "silent" ? <span>Voice unavailable · Read the roast</span> :
          <div className="voice-bars" aria-hidden="true">
            {[5,10,18,13,24,32,16,22,36,19,15,29,18,8,5].map((h,i) =>
              <i key={i} style={{ height: h, animationDelay: (-i * .14) + "s" }} />)}
          </div>}
      {status === "playing" && <span key={take} className="voice-progress" style={{animationDuration: duration + "s"}} />}
    </div>
    <div className="playback-tools voice-tools">
      <button type="button" className="audio-switch" onClick={toggleMute}>{muted ? "Turn sound on" : "Mute sound"}</button>
      <button type="button" className="reel-link" onClick={finish}>Skip to clip <Icon name="next" size={16}/></button>
    </div>
  </>;
}
