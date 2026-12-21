import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MOOD_MODEL } from "../config.js";
import {
  MOOD_ERROR_COPY,
  estimateFromPhoto,
  estimateFromVideo,
  formatBytes,
  loadEstimator,
  openCamera,
  stopStream,
  validatePhoto,
} from "../lib/mood.js";
import { prepareVoice } from "../lib/voice.js";
import Icon from "./Icons.jsx";

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function readCamera(model, video, signal) {
  const started = performance.now();
  while (!signal.aborted && video.readyState < 2 && performance.now() - started < 2500) {
    await sleep(100);
  }
  // Allow auto-exposure to settle, then read just one frame.
  await sleep(650);
  if (!signal.aborted) return estimateFromVideo(model, video);
}

export default function MoodScanner({ onPickByHand, onEstimate }) {
  const videoRef = useRef(null);
  const picker = useRef(null);
  const streamRef = useRef(null);
  const request = useRef(null);
  // A user can change the playlist while the model downloads.
  const playMatch = useRef(onEstimate);
  playMatch.current = onEstimate;
  const [phase, setPhase] = useState("idle");
  const [photo, setPhoto] = useState(false);
  const [progress, setProgress] = useState(null);
  const [errorCode, setErrorCode] = useState(null);

  const releaseCamera = useCallback(() => {
    if (!streamRef.current) return;
    stopStream(streamRef.current);
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const stop = useCallback(() => {
    request.current?.abort();
    request.current = null;
    releaseCamera();
  }, [releaseCamera]);

  const cancel = useCallback(() => {
    stop();
    setPhase("idle");
    setPhoto(false);
  }, [stop]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && request.current) cancel();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, [cancel, stop]);

  const start = async file => {
    if (request.current) return;
    prepareVoice();
    const source = file ? "photo" : "camera";
    const controller = new AbortController();
    request.current = controller;
    const { signal } = controller;
    setPhoto(Boolean(file));
    setErrorCode(null);
    setProgress(null);
    let result;
    try {
      if (file) {
        validatePhoto(file);
      } else {
        setPhase("starting");
        const stream = await openCamera();
        if (signal.aborted) {
          stopStream(stream);
          return;
        }
        streamRef.current = stream;
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        if (signal.aborted) return;
      }

      setPhase("model");
      const model = await loadEstimator({
        signal,
        onProgress: p => { if (!signal.aborted) setProgress(p); },
      });
      if (signal.aborted) return;

      setPhase("estimating");
      result = file
        ? await estimateFromPhoto(model, file, signal)
        : await readCamera(model, videoRef.current, signal);
    } catch (error) {
      if (signal.aborted) return;
      setErrorCode(error?.code || (file ? "photo" : "camera-error"));
      setPhase("error");
      return;
    } finally {
      // A late permission response must never stop a newer scan.
      if (request.current === controller) {
        releaseCamera();
        request.current = null;
      }
    }
    if (signal.aborted) return;
    if (!result?.label) {
      setPhase("noface");
      return;
    }
    setPhase("idle");
    setPhoto(false);
    playMatch.current(result.label, { source, confidence: result.confidence });
  };

  const live = !photo && phase === "estimating";
  const percent = Math.round((progress?.ratio || 0) * 100);
  const status = {
    model: "Preparing model",
    estimating: photo ? "Reading photo" : "Reading one frame",
    starting: "Waiting for permission",
  }[phase] || "Camera off";
  const error = MOOD_ERROR_COPY[errorCode] || MOOD_ERROR_COPY[photo ? "photo" : "camera-error"];
  const retry = phase === "noface" || phase === "error";
  const pickByHand = () => { cancel(); onPickByHand(); };
  return (
    <div className="glass glass--glow scanner" data-phase={phase}>
      <div className="scanner__head">
        <div>
          <span className="eyebrow">On this device</span>
          <h2 className="h3" style={{ marginTop: 8 }}>Face scan</h2>
        </div>
        <span className={"pill " + (live ? "pill--live" : "pill--soon")}>
          <span className="dot" />{status}
        </span>
      </div>
      <input hidden ref={picker} type="file" aria-label="Choose a selfie"
        accept="image/jpeg,image/png,image/webp" onChange={event => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (file) start(file);
        }} />
      <div className="scanner__stage">
        <video ref={videoRef} className={"scanner__video" + (live ? " is-live" : "")}
          playsInline muted autoPlay aria-label="Camera preview on this device" />

        {phase === "idle" && (
          <div className="scanner__panel">
            <div className="scanner__art" aria-hidden="true"><Icon name="scan" size={34} /></div>
            <p className="scanner__consent">
              Scan one frame or choose a selfie. Hear your roast, then watch the reaction. The camera stops before playback.
            </p>
            <div className="scanner__actions">
              <button type="button" className="btn btn--primary" onClick={() => start()}>
                <Icon name="camera" size={18} /> Scan my face
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => { prepareVoice(); picker.current.click(); }}>
                <Icon name="image" size={18} /> Choose a selfie
              </button>
              <span className="dim scanner__size">JPG, PNG or WebP up to 10 MB</span>
            </div>
            <p className="muted scanner__size">
              Photos stay on your device.
              The first scan downloads the model ({MOOD_MODEL.sizeLabel}).
            </p>
            <button type="button" className="textbtn" onClick={pickByHand}>Try without a camera</button>
          </div>
        )}

        {(phase === "model" || phase === "starting") && (
          <div className="scanner__panel" role="status">
            {phase === "starting" ? <>
              <div className="scanner__spinner" aria-hidden="true" />
              <h3 className="card__title">Waiting for camera permission</h3>
              <p className="scanner__consent">Tap “Allow” in your browser to start.</p>
            </> : <>
              <div className="scanner__art" aria-hidden="true"><Icon name="download" size={30} /></div>
              <h3 className="card__title">{progress?.stage === "init" ?
                "Starting the model on this device…" : "Downloading the face model…"}</h3>
              <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100}
                aria-valuenow={percent} aria-label="Model download progress">
                <span style={{ width: percent + "%" }} />
              </div>
              <p className="dim scanner__size">
                {percent}% · {formatBytes(progress?.loaded)} of {formatBytes(progress?.total || MOOD_MODEL.approxBytes)}
              </p>
            </>}
            <button type="button" className="btn btn--ghost btn--sm" onClick={cancel}>Cancel</button>
          </div>
        )}

        {phase === "estimating" && <>
          <div className="scanner__scan" aria-hidden="true"><span /></div>
          <p className="scanner__hint" role="status">{status} on your device…</p>
        </>}

        {retry && (
          <div className="scanner__panel" role="alert">
            <div className="scanner__art scanner__art--warn" aria-hidden="true">
              <Icon name="alert" size={30} />
            </div>
            <h3 className="card__title">{phase === "noface" ? "We couldn’t see a face" : error.title}</h3>
            <p className="scanner__consent">{phase === "noface"
              ? "Try a well-lit selfie with one face in view, or try without a camera."
              : error.body}</p>
            {phase === "error" && <p className="dim scanner__size">{error.next}</p>}
            <div className="scanner__actions">
              <button type="button" className="btn btn--primary btn--sm"
                onClick={() => photo ? picker.current.click() : start()}>
                {photo ? "Choose another photo" : "Try camera again"}
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={cancel}>Back to scan options</button>
              <button type="button" className="textbtn" onClick={pickByHand}>Try without a camera</button>
            </div>
          </div>
        )}
      </div>
      <p className="scanner__foot">
        <Icon name="lock" size={14} />
        <span>Your expression gives a suggestion. Only you know how you feel. Reloading clears the suggestion.{" "}
          <Link to="/privacy#camera">Scan privacy</Link>
        </span>
      </p>
    </div>
  );
}
