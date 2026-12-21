import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { EXPRESSIONS, WINDOWS, MAX_BYTES, validateEntry, parseVideoLink } from "../lib/studio.js";
import { withRoast, REACTIONS, MOMENTS } from "../data/scanRoasts.js";
import { prepareVoice } from "../lib/voice.js";
import Icon from "../components/Icons.jsx";
import Player from "../components/Player.jsx";

const blank = { link: "", title: "", creator: "", caption: "", mood: "smiling", slot: "any", spoken: true, active: true };
const sourceName = v => v.reel ? "Instagram" : v.file ? "On this PC" : "YouTube";
function checkFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.size || file.size > MAX_BYTES || !["video/mp4", "video/webm"].includes(file.type)) {
      reject(new Error("Select an MP4 or WebM video up to 50 MB."));
      return;
    }
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    const finish = message => {
      clearTimeout(timer);
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute("src");
      URL.revokeObjectURL(url);
      if (message) reject(new Error(message));
      else resolve();
    };
    const timer = setTimeout(() => finish("Video could not be read. Try another file."), 12000);
    video.preload = "metadata";
    video.onloadedmetadata = () => finish(video.videoWidth && video.duration > 0 && video.duration <= 60
      ? "" : "Choose a video up to 60 seconds long.");
    video.onerror = () => finish("This browser cannot play that file. Try an MP4 with H.264 video.");
    video.src = url;
  });
}

function Thumb({ row }) {
  if (row.file && !row.active) return <span className="studio-thumb"><Icon name="lock" size={21}/></span>;
  if (row.src) return <video className="studio-thumb" src={row.src + "#t=0.1"} preload="metadata" muted playsInline />;
  if (row.reel) return <span className="studio-thumb ig-thumb"><Icon name="camera" size={23}/></span>;
  return <img className="studio-thumb" alt="" loading="lazy" src={"https://i.ytimg.com/vi/" + (row.youtube || row.id) + "/hqdefault.jpg"} />;
}

export default function Admin({ rows, commit, readPaused, signOut }) {
  const [form, setForm] = useState(blank);
  const [upload, setUpload] = useState(false);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [notice, setNotice] = useState("");
  const [remove, setRemove] = useState("");
  const [preview, setPreview] = useState(null);
  const active = useRef(false);
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);
  useEffect(() => () => {
    if (preview?.src?.startsWith("blob:")) URL.revokeObjectURL(preview.src);
  }, [preview]);
  const play = async row => {
    prepareVoice();
    if (!row.file || row.active) return setPreview(withRoast(row, 0, true));
    setBusy(true);
    try {
      const file = await readPaused(row);
      if (active.current) setPreview(withRoast({ ...row, src: URL.createObjectURL(file) }, 0, true));
    } catch (err) { setProblem(err.message); }
    finally { setBusy(false); }
  };
  const [query, setQuery] = useState("");
  const [builtIn, setBuiltIn] = useState(false);
  const input = useRef(null);
  const fileInput = useRef(null);
  const edit = Boolean(form.id);
  const update = patch => { setForm(prev => ({...prev, ...patch})); setProblem(""); setNotice(""); };
  const clear = () => {
    setForm(blank); setUpload(false); setFile(null);
    if (fileInput.current) fileInput.current.value = "";
    setProblem(""); setRemove("");
  };
  const startEdit = item => {
    setForm({ ...item, link: item.link || "" }); setFile(null); setUpload(!!item.file);
    setNotice(""); setProblem(""); setRemove("");
    input.current?.scrollIntoView({ block: "start" });
    input.current?.querySelector("[name=title]")?.focus({ preventScroll: true });
  };
  const send = async (action, values, selectedFile) => {
    if (busy) return;
    setBusy(true); setProblem(""); setNotice("");
    try {
      if (action === "save") {
        validateEntry(values, !!(selectedFile || values.file));
        if (selectedFile) await checkFile(selectedFile);
      }
      await commit(action, values, selectedFile);
      if (action === "remove") {
        setNotice("Removed “" + values.title + "” from this computer’s library.");
      } else {
        setBuiltIn(false); setQuery("");
        setNotice("“" + values.title + "” " + (values.active ? "is active in the local feed." : "is paused."));
      }
      if (values === form || form.id === values.id) clear();
      setRemove("");
    } catch (err) { setProblem(err.message || "Could not save. Please try again."); }
    finally { setBusy(false); }
  };
  const submit = e => {
    e.preventDefault();
    if (upload && !form.file && !file) { setProblem("Select a short video first."); return; }
    send("save", form, upload ? file : null);
  };
  const list = builtIn ? [...REACTIONS, ...MOMENTS].map(clip => withRoast(clip, 0, true)) : rows;
  const filtered = list.filter(v => [v.title, v.creator, v.caption, EXPRESSIONS[v.mood], v.slot, sourceName(v)]
    .join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  let provider = "";
  if (form.link && !upload) {
    try { provider = parseVideoLink(form.link).reel ? "Instagram" : "YouTube"; } catch { provider = ""; }
  }
  return <div className="container hub studio">
    <div className="studio-head">
      <div><div className="studio-eyebrow"><i/> Signed in as owner</div>
        <h1>Meme library</h1><p>Only active additions appear in the viewer feed. Sign out before sharing this PC.</p>
      </div>
      <div className="owner-tools">
        <Link className="action" to="/mood" target="_blank" rel="noopener"><Icon name="scan" size={17}/> Try a scan</Link>
        <button type="button" className="action" onClick={signOut}><Icon name="lock" size={16}/> Sign out</button>
      </div>
    </div>
    <div className="studio-layout">
      <form className="studio-card" onSubmit={submit} ref={input}>
        <div className="between">
          <h2>{edit ? "Edit meme" : "Add a meme"}</h2>
          {edit && <button className="textbtn" type="button" onClick={clear}>Cancel edit</button>}
        </div>
        <fieldset disabled={busy}>
          {!edit && <div className="studio-tabs">
            <button type="button" aria-pressed={!upload} onClick={()=>{ setUpload(false); setFile(null); setProblem(""); }}>
              <Icon name="play" size={15}/> Paste link</button>
            <button type="button" aria-pressed={upload} onClick={()=>{ setUpload(true); setProblem(""); }}>
              <Icon name="film" size={16}/> Upload video</button>
          </div>}
          {upload ? form.file ? <p className="studio-help">File saved on this PC · {form.file.split(".").pop().toUpperCase()}</p> :
            <label>Video file<input ref={fileInput} type="file" accept="video/mp4,video/webm" required
              onChange={e=>{ const f=e.target.files[0]; setFile(f); if (f && !form.title) update({title:f.name.replace(/\.[^.]+$/, "").slice(0,85)}); }}/>
              <small>MP4 or WebM · Up to 60 seconds and 50 MB</small></label> :
            <label>YouTube Short or Instagram Reel<input value={form.link} required type="url" dir="ltr"
              placeholder="https://youtube.com/shorts/…" onChange={e=>update({link:e.target.value})} />
              {provider === "Instagram" && <small>Find this under Instagram Reels below the scanner. Tap the Reel to play.</small>}
              {provider === "YouTube" && <small>Shows in matching scans. YouTube playback is limited to 30 seconds.</small>}
            </label>}
          <div className="studio-pair">
            <label>Title<input name="title" value={form.title} onChange={e=>update({title:e.target.value})}
              placeholder="Morning tea" required maxLength={85}/></label>
            <label>Creator<input value={form.creator} onChange={e=>update({creator:e.target.value})}
              placeholder="@channel" maxLength={65}/></label>
          </div>
          <label>Punchline on the video<textarea rows={2} value={form.caption} required maxLength={185}
            onChange={e=>update({caption:e.target.value})} placeholder="మావా, ఆ నవ్వేంట్రా?" /></label>
          <div className="studio-pair">
            <label>Expression<select value={form.mood} onChange={e=>update({mood:e.target.value})}>
              {Object.entries(EXPRESSIONS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select></label>
            <label>When to show<select value={form.slot} onChange={e=>update({slot:e.target.value})}>
              {Object.entries(WINDOWS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select></label>
          </div>
          <label className="studio-check"><input type="checkbox" checked={form.spoken} onChange={e=>update({spoken:e.target.checked})}/>
            <span>Play a Telugu voice roast first<small>The voice uses a preset 18+ roast. Your punchline appears as text.</small></span>
          </label>
          <button className="action solid studio-save" type="submit">{busy ? "Saving…" : edit ? "Save changes" : "Add to library"}</button>
        </fieldset>
        {problem && <p role="alert" className="studio-alert">{problem}</p>}
        {notice && <p role="status" className="studio-notice">{notice}</p>}
      </form>
      <section className="studio-card shelf">
        <div className="between"><h2>Collection</h2><span className="studio-count">{rows.filter(v=>v.active).length} active</span></div>
        <div className="studio-tabs">
          <button aria-pressed={!builtIn} onClick={()=>{setBuiltIn(false);setQuery("");}}>My memes · {rows.length}</button>
          <button aria-pressed={builtIn} onClick={()=>{setBuiltIn(true);setQuery("");}}>Scan picks · {REACTIONS.length+MOMENTS.length}</button>
        </div>
        {list.length > 0 && <input type="search" aria-label="Search collection" placeholder="Find a title, creator or expression" value={query} onChange={e=>setQuery(e.target.value)}/>}
        {!list.length ?
          <div className="studio-empty">
            <Icon name="film" size={36}/><h3>Your first meme goes here</h3>
            <p>Add a link or video. You can preview, edit, pause and remove your own entries.</p>
            <button className="action" onClick={()=>setBuiltIn(true)}>View scan picks <Icon name="arrow" size={16}/></button>
          </div> : !filtered.length ? <p className="studio-help">No videos match this search.</p> :
          <div className="studio-list">{filtered.map(row=>
            <article key={row.id} className="studio-entry">
              <button className="studio-preview" aria-label={"Preview "+row.title} disabled={busy} onClick={()=>play(row)}><Thumb row={row}/><span><Icon name="play" size={15} fill="currentColor"/></span></button>
              <div className="entry-body">
                <h3>{row.title}</h3><p>{row.caption}</p>
                <small>{row.active===false && "Paused · "}{sourceName(row)} · {EXPRESSIONS[row.mood]} · {WINDOWS[row.slot || "any"].split(" · ")[0]}</small>
                {row.custom && <div className="entry-tools">
                  {remove === row.id ? <>
                    <span>Remove from this PC?</span>
                    <button className="danger" disabled={busy} onClick={()=>send("remove",row)}>Yes, remove</button>
                    <button onClick={()=>setRemove("")}>Cancel</button>
                  </> : <>
                    <button disabled={busy} onClick={()=>startEdit(row)}>Edit</button>
                    <button disabled={busy} onClick={()=>send("save",{...row,active:!row.active})}>{row.active?"Pause":"Enable"}</button>
                    <button disabled={busy} className="danger" onClick={()=>setRemove(row.id)}>Remove</button>
                  </>}
                </div>}
              </div>
            </article>)}</div>}
      </section>
    </div>
    {preview && <Player queue={[preview]} current={0} onSelect={()=>{}} close={()=>setPreview(null)} mix="Preview" />}
  </div>;
}
