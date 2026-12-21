import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { studioRoot, studioRequest, useStudio } from "../context/StudioContext.jsx";
import { studioVideo } from "../lib/studio.js";
import Icon from "../components/Icons.jsx";
import Admin from "./Admin.jsx";

function closeSession(token) {
  if (token) studioRequest("logout", { token, body: "{}", keepalive: true }).catch(() => {});
}

export default function Owner() {
  const { reload: refreshFeed } = useStudio();
  const [configured, setConfigured] = useState(null);
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const session = useRef(null);
  const mounted = useRef(false);
  const version = useRef(0);

  const lock = useCallback((message = "") => {
    const previous = session.current;
    session.current = null;
    version.current++;
    clearTimeout(previous?.timer);
    closeSession(previous?.token);
    if (mounted.current) {
      setRows(null);
      setBusy(false);
      setError(message);
    }
  }, []);

  const checkSetup = useCallback(async () => {
    const request = ++version.current;
    try {
      const status = await studioRequest("owner");
      if (request !== version.current) return;
      setConfigured(status.configured);
      setError("");
    } catch (e) {
      if (request === version.current) setError(e.message);
    }
  }, []);

  const load = useCallback(async body => {
    const owner = session.current;
    if (!owner) return;
    const request = ++version.current;
    try {
      const records = await studioRequest("library", { token: owner.token, body });
      if (body) refreshFeed();
      if (request !== version.current) return;
      setRows(records.map(row => studioVideo(row, studioRoot)));
      setError("");
    } catch (e) {
      if (request !== version.current) return;
      if (e.status === 401) lock("Your session ended. Sign in again.");
      else if (body) throw e;
      else lock(e.message);
    }
  }, [lock, refreshFeed]);

  useEffect(() => {
    mounted.current = true;
    checkSetup();
    const onHide = () => lock();
    window.addEventListener("pagehide", onHide);
    return () => {
      window.removeEventListener("pagehide", onHide);
      mounted.current = false;
      lock();
    };
  }, [checkSetup, lock]);

  useEffect(() => {
    const onFocus = () => {
      if (!session.current && !configured && !busy) checkSetup();
      if (session.current && Date.now() >= session.current.end) lock("Your session expired.");
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [configured, busy, checkSetup, lock]);

  const signIn = async e => {
    e.preventDefault();
    if (busy) return;
    const input = e.currentTarget.elements.password;
    const body = JSON.stringify({ password: input.value });
    input.value = "";
    const request = ++version.current;
    setBusy(true);
    setError("");
    try {
      const { token, lifetime } = await studioRequest("login", { body });
      if (version.current !== request) return closeSession(token);
      session.current = {
        token, end: Date.now() + lifetime,
        timer: setTimeout(() => lock("Your 15-minute session ended. Sign in again."), lifetime),
      };
      await load();
    } catch (err) {
      if (request === version.current) setError(err.message);
    } finally {
      if (mounted.current) setBusy(false);
    }
  };

  if (rows) {
    const commit = (action, entry, file) => {
      const data = new FormData();
      data.set("entry", JSON.stringify({ ...entry, action }));
      if (file) data.set("file", file);
      return load(data);
    };
    const readPaused = async item => {
      const owner = session.current;
      if (!owner || !item.file || item.active) throw new Error("Sign in again.");
      const response = await fetch(studioRoot + "media/" + item.id, {
        headers: { Authorization: "Bearer " + owner.token }, cache: "no-store", redirect: "error",
      });
      if (!response.ok) throw new Error("Could not open this paused video. Sign in again.");
      return response.blob();
    };
    return <Admin rows={rows} commit={commit} readPaused={readPaused} signOut={() => lock()} />;
  }
  return <div className="container hub studio owner-page">
    <section className="studio-card owner-box" aria-labelledby="owner-heading">
      <div className="studio-eyebrow"><Icon name="lock" size={17}/> Owner only</div>
      <h1 id="owner-heading">Admin sign-in</h1>
      {configured ? <form onSubmit={signIn}>
        <p className="studio-help">Sign in to manage the meme library on this PC.</p>
        <label>Owner password<input name="password" type="password" required maxLength={256}
          autoComplete="current-password" disabled={busy} /></label>
        <button disabled={busy} className="action solid studio-save">{busy ? "Signing in…" : "Sign in"}</button>
        <small>You'll be signed out after 15 minutes or when you leave this page.</small>
      </form> : configured === false ? <>
        <h2>Editing is locked</h2>
        <p className="studio-help">Open <strong>Set MoodReels Password.cmd</strong> next to Start MoodReels.cmd on your PC. Choose your password there, then return here.</p>
      </> : !error && <p className="studio-help" role="status">Checking owner setup…</p>}
      {error && <p role="alert" className="studio-alert">{error}</p>}
      {!configured && (error || configured === false) && <button type="button" className="action studio-save" onClick={checkSetup}>Check again</button>}
      <Link className="owner-back" to="/">Back to MoodReels</Link>
    </section>
  </div>;
}
