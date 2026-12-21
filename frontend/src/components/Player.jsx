import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { category, language, mediaUrl, watchUrl } from "../lib/feed.js";
import SpokenRoast from "./SpokenRoast.jsx";
import { prepareVoice } from "../lib/voice.js";
import Icon from "./Icons.jsx";

let apiPromise;
function youtubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      script.remove();
      apiPromise = null;
      reject(new Error("YouTube unavailable"));
    };
    const timeout = setTimeout(fail, 14000);
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeout);
      resolve(window.YT);
    };
    script.onerror = () => { clearTimeout(timeout); fail(); };
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);
  });
  return apiPromise;
}

export function Reaction({ item, kind = "favourites", compact = false }) {
  const prefs = usePreferences();
  const active = prefs[kind].includes(item.id);
  const like = kind === "likes";
  const label = like ? (active ? "Liked" : "Like") : (active ? "Saved" : "Save");
  const action = like ? (active ? "Unlike" : "Like") : (active ? "Remove from favourites" : "Save to favourites");
  return (
    <button className={"reaction " + (compact ? "circle" : "action")} data-kind={kind}
      type="button" aria-label={action + " · " + item.title} title={action}
      onClick={() => prefs.toggleReaction(kind, item.id)} aria-pressed={active}>
      <Icon name={like ? "heart" : "bookmark"} fill={active ? "currentColor" : "none"} size={20} />
      {!compact && label}
    </button>
  );
}

function InstagramPlayback({ item }) {
  const { recordPlay } = usePreferences();
  const opened = useRef(false);
  return <>
    <p className="cinema-caption" lang="te">{item.caption}</p>
    <iframe className="ig-frame" title={"Instagram Reel by " + item.creator}
      src={watchUrl(item) + "embed/"} allow="fullscreen; encrypted-media; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => {
        if (!opened.current) recordPlay(item);
        opened.current = true;
      }} />
    <div className="ig-help">Tap the Reel for play and sound. Use the arrows to switch clips.{" "}
      <a href={watchUrl(item)} target="_blank" rel="noopener noreferrer">Open on Instagram ↗</a>
    </div>
  </>;
}

function Playback({ item, onEnded, muted, setMuted, autoNext, onMuteChoice }) {
  const video = useRef(null);
  const embed = useRef(null);
  const latest = useRef(null);
  latest.current = { muted, onEnded };
  const [blocked, setBlocked] = useState(false);
  const { recordPlay } = usePreferences();
  const root = useRef(null);
  const played = useRef(false);
  const triedMuted = useRef(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(!item.src);
  const [delayed, setDelayed] = useState(false);
  const onPlay = () => {
    setDelayed(false);
    setBlocked(false);
    if (played.current) return;
    played.current = true;
    recordPlay(item);
  };

  useEffect(() => {
    if (failed && autoNext) {
      const timeout = setTimeout(() => latest.current.onEnded(), 3500);
      return () => clearTimeout(timeout);
    }
  }, [failed, autoNext]);

  useEffect(() => {
    const pauseWhenHidden = () => {
      if (!document.hidden) return;
      video.current?.pause();
      embed.current?.pauseVideo?.();
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  useEffect(() => {
    if (item.src) {
      const el = video.current;
      el.muted = latest.current.muted;
      if (!document.hidden) el.play().catch(() => setBlocked(true));
      return () => el.pause();
    }
    let disposed = false;
    let player;
    const timer = setTimeout(() => { if (!played.current) setDelayed(true); }, 16000);
    youtubeApi().then(YT => {
      if (disposed) return;
      const node = document.createElement("div");
      // Only YouTube owns this subtree. Status text stays outside the mount point
      // so React can safely replace the player after an embed error.
      root.current.replaceChildren(node);
      setLoading(false);
      player = new YT.Player(node, {
        width: "100%", height: "100%", videoId: item.youtube || item.id,
        host: "https://www.youtube-nocookie.com",
        playerVars: { autoplay: 0, playsinline: 1, origin: window.location.origin, rel: 0,
          ...(item.end ? { end: item.end } : {}) },
        events: {
          onReady(event) {
            if (disposed) return;
            clearTimeout(timer);
            setDelayed(false);
            event.target.getIframe().title = item.title;
            embed.current = event.target;
            if (latest.current.muted) event.target.mute();
            else event.target.unMute();
            if (!document.hidden) event.target.playVideo();
          },
          onStateChange(event) {
            if (disposed) return;
            if (event.data === YT.PlayerState.PLAYING) {
              const silent = event.target?.isMuted?.();
              if (typeof silent === "boolean") setMuted(silent);
              onPlay();
            }
            if (event.data === YT.PlayerState.ENDED && played.current) latest.current.onEnded();
          },
          onAutoplayBlocked() {
            if (disposed || document.hidden) return;
            if (!latest.current.muted && !triedMuted.current && embed.current) {
              triedMuted.current = true;
              embed.current.mute();
              setMuted(true);
              embed.current.playVideo();
            } else setBlocked(true);
          },
          onError() {
            if (disposed) return;
            clearTimeout(timer);
            setDelayed(false);
            setFailed(true);
          },
        },
      });
    }).catch(() => {
      clearTimeout(timer);
      if (!disposed) setFailed(true);
    });
    return () => {
      disposed = true;
      clearTimeout(timer);
      embed.current = null;
      player?.destroy();
    };
  }, [item, recordPlay]);

  return <>
    {item.caption && <p className="cinema-caption" lang="te">{item.caption}</p>}
    <div className={"screen" + (item.original ? " vertical" : item.caption ? " cinema-short" : "")}>
      {failed ? <div className="play-failed" role="status">
        <p>Playback is unavailable here. {autoNext ? "Skipping to the next video…" : ""}</p>
        <a className="action solid" href={watchUrl(item)} target="_blank" rel="noopener">
          {item.original || item.custom && item.src ? "Open video" : item.src ? "Open NASA" : "Open YouTube"} <Icon name="arrow" />
        </a>
      </div> : item.src ?
        <video ref={video} aria-label={item.title} src={mediaUrl(item, "src")} controls muted={muted} playsInline
          poster={mediaUrl(item, "poster")} onPlaying={onPlay} onError={() => setFailed(true)}
          onEnded={onEnded} onVolumeChange={e => setMuted(e.currentTarget.muted)} /> :
        <>
          {loading && <div className="play-failed" role="status">Loading YouTube…</div>}
          <div ref={root} className="embed" />
        </>}
    </div>
    {!failed && <div className="playback-tools">
      <button className="audio-switch" onClick={() => {
        const value = !muted;
        if (video.current) video.current.muted = value;
        if (value) embed.current?.mute();
        else if (embed.current) {
          embed.current.unMute();
          if (blocked) embed.current.playVideo();
        }
        setMuted(value);
        onMuteChoice(value);
      }}>{muted ? (item.caption ? "Tap for Telugu audio" : "Turn sound on") : "Mute sound"}</button>
      {blocked && <button className="action solid" onClick={() => {
        video.current?.play().catch(() => setBlocked(true));
        embed.current?.playVideo();
      }}>Tap to play</button>}
    </div>}
    {delayed && !failed && <p role="status">Taking a while? Open the original video below.</p>}
  </>;
}

export default function Player({ queue, current, onSelect, close, mix, reaction }) {
  const [muted, setMuted] = useState(() => !queue[current].caption);
  const [autoplay, setAutoplay] = useState(true);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [scanFinished, setScanFinished] = useState(false);
  const [finishedIntro, setFinishedIntro] = useState(null);
  const canAdvance = autoplay && current + 1 < queue.length && !queue[current + 1]?.reel;
  const dialog = useRef(null);
  const [copied, setCopied] = useState("");
  const item = queue[current];
  const intro = item.voice && finishedIntro !== item.id;
  const finishIntro = () => {
    setMuted(voiceMuted);
    setFinishedIntro(item.id);
  };
  useEffect(() => {
    setCopied("");
    setFinishedIntro(null);
    // After a switch, bring the new punchline back into view on short screens.
    dialog.current.scrollTop = 0;
  }, [item.id]);
  const move = direction => {
    onSelect((current + direction + queue.length) % queue.length);
  };
  useEffect(() => {
    const modal = dialog.current;
    const previous = document.body.style.overflow;
    modal.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      modal.close();
    };
  }, []);
  const arrows = queue.length > 1 && <div className="actions">
    <button className="circle" aria-label="Previous video" onClick={() => move(-1)}><Icon name="prev" /></button>
    <button className="circle" aria-label="Next video" onClick={() => move(1)}><Icon name="next" /></button>
  </div>;
  const copy = async () => {
    const url = new URL(import.meta.env.BASE_URL, window.location.origin);
    url.searchParams.set("watch", item.id);
    try {
      await navigator.clipboard.writeText(url.href);
      setCopied("Link copied");
    } catch { setCopied(url.href); }
  };
  return createPortal(
    <dialog ref={dialog} className="cinema" aria-label={"Watching " + item.title}
      onCancel={e => { e.preventDefault(); close(); }}
      onClick={e => { if (e.target === dialog.current) close(); }}>
      <div className="cinema-inner">
        <div className="between">
          <div className="playing-label"><i /> {item.mature ? "18+ comedy" : mix || "Now playing"} {queue.length > 1 && <span>{current + 1} / {queue.length}</span>}</div>
          {queue.length > 1 && !item.reel && <label className="auto-next"><input type="checkbox" checked={autoplay}
            onChange={e => setAutoplay(e.target.checked)} /> Auto-next</label>}
          {item.reel && arrows}
          <button className="circle" aria-label="Close player" onClick={close}><Icon name="close" /></button>
        </div>
        {scanFinished ? <div className="scan-finished">
          <p className="cinema-caption" lang="te">{item.caption}</p>
          <button type="button" className="action solid" onClick={close}><Icon name="scan" size={18}/> Back to scan</button>
        </div> : intro ? <SpokenRoast key={item.voice.src} item={item} finish={finishIntro}
            muted={voiceMuted} toggleMute={() => setVoiceMuted(value => !value)} />
          : item.reel ? <InstagramPlayback key={item.id} item={item}/> :
          <Playback key={item.id} item={item} muted={muted} setMuted={setMuted} onMuteChoice={setVoiceMuted}
            autoNext={canAdvance} onEnded={() => {
              if (reaction) setScanFinished(true);
              else if (canAdvance && !document.hidden) move(1);
            }} />}
        {item.voice && !intro && !reaction && <button className="textbtn repeat-voice" type="button"
          onClick={() => { prepareVoice(); setVoiceMuted(false); setFinishedIntro(null); }}>Replay Telugu roast</button>}
        <div className="between title-line">
          <div>
            <h2>{intro && !reaction ? "Up next · " + item.title : item.title}</h2>
            {reaction && <span className="reaction-tag">{reaction} · {item.reel ? "Reel" : "Telugu roast"}</span>}
            <p>{item.creator} · {language(item.lang)} · {item.reel ? "Instagram" : item.custom && item.src ? "Local video" : item.caption ? "YouTube" : category(item.categories[0])}</p>
          </div>
          {!item.reel && arrows}
        </div>
        <div className="actions player-actions">
          <Reaction item={item} kind="likes" />
          <Reaction item={item} />
          <button className="circle" onClick={copy} aria-label="Copy video link" title="Copy link"><Icon name="share" /></button>
          {!item.reel && <a href={watchUrl(item)} target="_blank" rel="noopener" className="original">{item.original || item.custom && item.src ? "Open video" : item.src ? "Open on NASA" : "Open on YouTube"} ↗</a>}
        </div>
        {copied && <p role="status" className="copy-note">{copied}</p>}
      </div>
    </dialog>, document.body
  );
}
