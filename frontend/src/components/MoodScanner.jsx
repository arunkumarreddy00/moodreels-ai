import { useCallback, useEffect, useRef, useState } from "react";
import { MOOD_MODEL } from "../config.js";
import {
  MOOD_ERROR_COPY,
  estimateFromVideo,
  formatBytes,
  loadEstimator,
  moodLabel,
  openCamera,
  stopStream,
} from "../lib/mood.js";
import Icon from "./Icons.jsx";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const CONSENT_TEXT =
  "Allow one camera frame to pick a reel? The camera turns off before playback starts.";

/**
 * Camera preview and one-frame estimate.
 * Camera starts only after the user taps "Allow camera".
 * The track is stopped on result, on error, on cancel and on page leave.
 */
export default function MoodScanner({ onPickByHand, onEstimate }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const modelRef = useRef(null);
  const abortRef = useRef(null);
  const busyRef = useRef(false);
  const aliveRef = useRef(true);

  const [phase, setPhase] = useState("idle"); // idle | starting | model | preview | estimating | result | noface | error
  const [progress, setProgress] = useState({
    stage: "download",
    ratio: 0,
    loaded: 0,
    total: MOOD_MODEL.approxBytes,
  });
  const [result, setResult] = useState(null);
  const [errorCode, setErrorCode] = useState(null);

  const releaseCamera = useCallback(() => {
    stopStream(streamRef.current);
    streamRef.current = null;
    const video = videoRef.current;
    if (video) {
      try {
        video.pause();
      } catch {
        /* ignore */
      }
      video.srcObject = null;
    }
  }, []);

  // Stop everything when the user leaves the page.
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      try {
        abortRef.current?.abort();
      } catch {
        /* ignore */
      }
      releaseCamera();
    };
  }, [releaseCamera]);

  const runEstimate = useCallback(async (signal) => {
    const model = modelRef.current;
    const video = videoRef.current;
    if (!model || !video) {
      releaseCamera();
      setErrorCode("frame");
      setPhase("error");
      return;
    }

    setPhase("estimating");

    // Wait for the first frames, then give auto-exposure a moment.
    const started = performance.now();
    while (video.readyState < 2 && performance.now() - started < 2500) {
      await sleep(100);
    }
    await sleep(650);
    if (!aliveRef.current || signal.aborted) return;

    try {
      const out = estimateFromVideo(model, video);
      // The estimate is done: the camera is no longer needed.
      releaseCamera();
      if (out.reason === "no-face") {
        setResult(null);
        setPhase("noface");
        return;
      }
      setResult(out);
      setPhase("result");
      // Apply it as an estimate. The user can change it at any time.
      onEstimate(out.label, { source: "camera", confidence: out.confidence });
    } catch (error) {
      releaseCamera();
      setErrorCode(error?.code || "frame");
      setPhase("error");
    }
  }, [onEstimate, releaseCamera]);

  const start = useCallback(async () => {
    if (busyRef.current) return;
    busyRef.current = true;

    try {
      abortRef.current?.abort();
    } catch {
      /* ignore */
    }
    abortRef.current = new AbortController();
    const { signal } = abortRef.current;

    setErrorCode(null);
    setResult(null);
    setProgress({ stage: "download", ratio: 0, loaded: 0, total: MOOD_MODEL.approxBytes });
    setPhase("starting");

    // 1. Ask for the camera. The browser shows its own permission prompt.
    let stream;
    try {
      stream = await openCamera();
    } catch (error) {
      if (signal.aborted) return;
      busyRef.current = false;
      if (!aliveRef.current) return;
      setErrorCode(error?.code || "camera-error");
      setPhase("error");
      return;
    }

    if (!aliveRef.current || signal.aborted) {
      stopStream(stream);
      return;
    }

    streamRef.current = stream;
    const video = videoRef.current;
    if (video) {
      video.srcObject = stream;
      try {
        await video.play();
      } catch {
        /* autoplay of a muted live stream is allowed; ignore a late rejection */
      }
    }

    // 2. Download the model on first use (lazy, with progress).
    if (signal.aborted) return;
    setPhase("model");
    try {
      const model = await loadEstimator({
        signal,
        onProgress: (next) => {
          if (!signal.aborted && aliveRef.current) setProgress((prev) => ({ ...prev, ...next }));
        },
      });
      if (signal.aborted) return;
      modelRef.current = model;
    } catch (error) {
      if (signal.aborted) return;
      busyRef.current = false;
      releaseCamera();
      if (!aliveRef.current) return;
      if (error?.name === "AbortError") {
        setPhase("idle");
        return;
      }
      setErrorCode(error?.code || "model-download");
      setPhase("error");
      return;
    }

    if (!aliveRef.current) {
      busyRef.current = false;
      releaseCamera();
      return;
    }

    // 3. One frame, one estimate, camera off.
    setPhase("preview");
    busyRef.current = false;
    await runEstimate(signal);
  }, [releaseCamera, runEstimate]);

  const cancel = useCallback(() => {
    try {
      abortRef.current?.abort();
    } catch {
      /* ignore */
    }
    busyRef.current = false;
    releaseCamera();
    setPhase("idle");
  }, [releaseCamera]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && (busyRef.current || streamRef.current)) cancel();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [cancel]);

  const errorCopy = errorCode ? MOOD_ERROR_COPY[errorCode] || MOOD_ERROR_COPY["camera-error"] : null;
  const live = phase === "preview" || phase === "estimating";
  const percent = Math.round((progress.ratio || 0) * 100);
  const resultInfo = result ? moodLabel(result.label) : null;

  return (
    <div className="glass glass--glow scanner" data-phase={phase}>
      <div className="scanner__head">
        <div>
          <span className="eyebrow">AI Mood camera</span>
          <h2 className="h3" style={{ marginTop: 8 }}>
            One frame. On your device.
          </h2>
        </div>
        <span className={`pill ${phase === "result" ? "pill--live" : phase === "error" ? "pill--off" : "pill--soon"}`}>
          <span className="dot" />
          {phase === "idle" && "Camera off"}
          {phase === "starting" && "Waiting for permission"}
          {phase === "model" && "Preparing model"}
          {phase === "preview" && "Camera on"}
          {phase === "estimating" && "Reading one frame"}
          {phase === "result" && "Estimate ready · camera off"}
          {phase === "noface" && "No face seen · camera off"}
          {phase === "error" && "Camera off"}
        </span>
      </div>

      <div className="scanner__stage">
        {/* The video element stays mounted so the stream always has a target. */}
        <video
          ref={videoRef}
          className={`scanner__video ${live ? "is-live" : ""}`}
          playsInline
          muted
          autoPlay
          aria-label="Camera preview (your device only)"
        />

        {phase === "idle" && (
          <div className="scanner__panel">
            <div className="scanner__art" aria-hidden="true">
              <Icon name="camera" size={34} />
            </div>
            <p className="scanner__consent">{CONSENT_TEXT}</p>
            <ul className="scanner__facts">
              <li>One frame is read. The result is one of four labels: smiling, neutral, surprised, tired-looking.</li>
              <li>The result is an estimate, not a reading of how you feel.</li>
              <li>The frame and the label are not stored and not sent anywhere.</li>
            </ul>
            <div className="row" style={{ justifyContent: "center", marginTop: 6 }}>
              <button type="button" className="btn btn--primary" onClick={start}>
                <Icon name="camera" size={18} /> Allow camera &amp; play
              </button>
              <button type="button" className="btn btn--ghost" onClick={onPickByHand}>
                Pick a mood by hand
              </button>
            </div>
            <p className="dim scanner__size">
              First use downloads the face model ({MOOD_MODEL.sizeLabel}). The download starts
              only after you allow the camera.
            </p>
          </div>
        )}

        {phase === "starting" && (
          <div className="scanner__panel" role="status">
            <div className="scanner__spinner" aria-hidden="true" />
            <h3 className="card__title" style={{ marginBottom: 4 }}>
              Waiting for camera permission
            </h3>
            <p className="scanner__consent">Tap “Allow” in your browser prompt. No frame is read until you do.</p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={cancel}>
              Cancel
            </button>
          </div>
        )}

        {phase === "model" && (
          <div className="scanner__panel" role="status" aria-live="polite">
            <div className="scanner__art" aria-hidden="true">
              <Icon name="download" size={30} />
            </div>
            <h3 className="card__title" style={{ marginBottom: 4 }}>
              {progress.stage === "init" ? "Starting the model on this device…" : "Downloading the face model…"}
            </h3>
            <div
              className="progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              aria-label="Model download progress"
            >
              <span style={{ width: `${percent}%` }} />
            </div>
            <p className="dim scanner__size" style={{ marginTop: 8 }}>
              {percent}% · {formatBytes(progress.loaded)} of {formatBytes(progress.total)} · first use only,
              your browser may keep a copy
            </p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={cancel}>
              Cancel
            </button>
          </div>
        )}

        {phase === "estimating" && (
          <div className="scanner__scan" aria-hidden="true">
            <span />
          </div>
        )}

        {(phase === "preview" || phase === "estimating") && (
          <p className="scanner__hint" role="status">
            {phase === "estimating"
              ? "Reading one frame on your device…"
              : "Camera is on. The estimate starts in a moment."}
          </p>
        )}

        {phase === "result" && resultInfo && (
          <div className="scanner__panel scanner__panel--result" role="status">
            <span className="pill pill--live">
              <span className="dot" /> Estimate only
            </span>
            <div className="scanner__emoji" aria-hidden="true">
              <Icon name={resultInfo.icon} size={54} />
            </div>
            <h3 className="scanner__result-title">
              Looks <span className="grad-text">{resultInfo.label.toLowerCase()}</span>
            </h3>
            <p className="scanner__consent">
              Confidence {Math.round((result.confidence || 0) * 100)}%. This is a visual estimate
              from one frame — it does not know how you feel. The camera is now off.
            </p>
            <p className="dim" style={{ fontSize: "0.8rem" }}>
              Applied as your mood for this visit. Change it below if it is wrong.
            </p>
            <div className="row" style={{ justifyContent: "center", marginTop: 6 }}>
              <button type="button" className="btn btn--ghost btn--sm" onClick={start}>
                Estimate again
              </button>
              <button type="button" className="btn btn--primary btn--sm" onClick={onPickByHand}>
                Change the label
              </button>
            </div>
          </div>
        )}

        {phase === "noface" && (
          <div className="scanner__panel" role="alert">
            <div className="scanner__art" aria-hidden="true">
              <Icon name="scan" size={30} />
            </div>
            <h3 className="card__title">We could not see a face</h3>
            <p className="scanner__consent">
              The camera opened, but no face was in the frame. The camera is now off and nothing
              was saved.
            </p>
            <p className="dim" style={{ fontSize: "0.82rem" }}>
              Next step: move into brighter light, look toward the camera, then try again. Or
              pick a label by hand.
            </p>
            <div className="row" style={{ justifyContent: "center", marginTop: 6 }}>
              <button type="button" className="btn btn--primary btn--sm" onClick={start}>
                Try again
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={onPickByHand}>
                Pick a label by hand
              </button>
            </div>
          </div>
        )}

        {phase === "error" && errorCopy && (
          <div className="scanner__panel" role="alert">
            <div className="scanner__art scanner__art--warn" aria-hidden="true">
              <Icon name="alert" size={30} />
            </div>
            <h3 className="card__title">{errorCopy.title}</h3>
            <p className="scanner__consent">{errorCopy.body}</p>
            <p className="dim" style={{ fontSize: "0.82rem", maxWidth: "46ch" }}>
              Next step: {errorCopy.next}
            </p>
            <div className="row" style={{ justifyContent: "center", marginTop: 6 }}>
              <button type="button" className="btn btn--primary btn--sm" onClick={start}>
                {errorCode === "model-download" ? "Retry model download" : "Allow camera"}
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={onPickByHand}>
                Pick a label by hand
              </button>
            </div>
            <p className="dim" style={{ fontSize: "0.72rem", marginTop: 4 }}>
              Error code: <code>{errorCode}</code>
            </p>
          </div>
        )}
      </div>

      <p className="scanner__foot">
        <Icon name="lock" size={14} /> No frame, image or label leaves this device. The camera
        track stops when the estimate ends or when you leave this page.
      </p>
    </div>
  );
}
