import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import { setLocalClips } from "../lib/feed.js";
import { onThisComputer, studioVideo } from "../lib/studio.js";

const Studio = createContext(null);
export const studioRoot = import.meta.env.BASE_URL + "_studio/";
export const useStudio = () => useContext(Studio);

export async function studioRequest(path, { token, body, keepalive } = {}) {
  const headers = { "X-MoodReels": "studio" };
  if (token) headers.Authorization = "Bearer " + token;
  if (typeof body === "string") headers["Content-Type"] = "application/json";
  const res = await fetch(studioRoot + path, {
    method: body === undefined ? "GET" : "POST", headers, body, keepalive, cache: "no-store", redirect: "error",
  });
  if (!res.headers.get("content-type")?.includes("application/json")) {
    throw new Error("Open the preview using Start MoodReels.cmd to use the local editor.");
  }
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.error || "Could not open the local library.");
    error.status = res.status;
    throw error;
  }
  return data;
}

// This context only contains active clips. Private records and credentials stay in the admin page.
export default function StudioProvider({ children }) {
  const [rows, setRows] = useState([]);
  const previous = useRef("");
  const generation = useRef(0);
  const reload = useCallback(async () => {
    const id = ++generation.current;
    let data;
    try { data = await studioRequest("feed"); }
    catch { data = []; }
    if (generation.current !== id || !Array.isArray(data)) return;
    const version = JSON.stringify(data);
    if (version !== previous.current) {
      previous.current = version;
      const items = data.map(row => studioVideo(row, studioRoot));
      setLocalClips(items);
      setRows(items);
    }
  }, []);
  useEffect(() => {
    if (!onThisComputer) return;
    reload();
    window.addEventListener("focus", reload);
    return () => { generation.current++; window.removeEventListener("focus", reload); };
  }, [reload]);
  return <Studio.Provider value={{ rows, reload }}>{children}</Studio.Provider>;
}
