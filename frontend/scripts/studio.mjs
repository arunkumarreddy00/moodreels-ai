import { randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, readFile, rename, stat, unlink, writeFile } from "node:fs/promises";
import { localFolder, ownerAccess, readOwner } from "./owner.mjs";
import { join } from "node:path";
import { MAX_BYTES, validateEntry } from "../src/lib/studio.js";

const send = (res, code, value) => {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(value));
};
async function readLibrary(path) {
  try {
    const result = JSON.parse(await readFile(path, "utf8"));
    if (!Array.isArray(result)) throw new Error();
    return result;
  } catch (e) {
    if (e.code === "ENOENT") return [];
    throw new Error("Cannot read the library. Your existing file has been left alone.");
  }
}

async function readLogin(req) {
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") return null;
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 2048) return null;
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8"))?.password; }
  catch { return null; }
}

function publicClip({ id, title, creator, caption, mood, slot, spoken, active, youtube, link, reel, file }) {
  return { id, title, creator, caption, mood, slot, spoken, active, youtube, link, reel, localFile: !!file };
}

async function readForm(req) {
  const limit = MAX_BYTES + 32768;
  const type = req.headers["content-type"];
  if (!type?.startsWith("multipart/form-data;") || Number(req.headers["content-length"]) > limit) {
    throw new Error("Expected a form with at most 50 MB of video.");
  }
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > limit) throw new Error("This file is larger than 50 MB.");
    chunks.push(chunk);
  }
  const form = await new Response(Buffer.concat(chunks), { headers: { "Content-Type": type } }).formData();
  const values = JSON.parse(form.get("entry"));
  const file = form.get("file");
  if (!file) return { values };
  if (!file.size || file.size > MAX_BYTES) throw new Error("Choose a short video under 50 MB.");
  const bytesIn = Buffer.from(await file.arrayBuffer());
  const ext = bytesIn.toString("ascii", 4, 8) === "ftyp" ? "mp4"
    : bytesIn.subarray(0, 4).toString("hex") === "1a45dfa3" ? "webm" : null;
  if (!ext) throw new Error("This file is not an MP4 or WebM video.");
  return { values, upload: { ext, bytesIn } };
}

async function streamVideo(req, res, directory, record) {
  if (!record?.file || !/^local-[a-f0-9-]{36}\.(mp4|webm)$/.test(record.file)) return send(res, 404, {});
  const path = join(directory, record.file);
  const { size } = await stat(path);
  const part = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
  const start = part ? Number(part[1]) : 0;
  const end = part?.[2] ? Math.min(Number(part[2]),size - 1) : size - 1;
  if (start > end || start >= size) {
    res.writeHead(416, { "Content-Range": "bytes */" + size });
    return res.end();
  }
  res.writeHead(part ? 206 : 200, {
    "Content-Type": record.file.endsWith(".mp4") ? "video/mp4" : "video/webm",
    "Content-Length": end - start + 1,
    "Accept-Ranges": "bytes",
    ...(part ? { "Content-Range": "bytes " + start + "-" + end + "/" + size } : {}),
  });
  if (req.method === "HEAD") return res.end();
  const stream = createReadStream(path, { start, end });
  stream.on("error", () => res.destroy());
  res.on("close", () => stream.destroy());
  stream.pipe(res);
}

// Mount only on a preview explicitly bound to loopback. Never write to dist
// or expose an upload folder through the public build.
export function studioHandler(base, directory = localFolder) {
  const access = ownerAccess(directory);
  const prefix = base + "_studio/";
  const path = join(directory, "library.json");
  let writing = false;
  return async (req, res, next) => {
    const route = req.url.split("?")[0];
    if (!route.startsWith(prefix)) return next();
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    res.setHeader("X-Content-Type-Options", "nosniff");
    const host = req.headers.host;
    const origin = req.headers.origin;
    const local = ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress);
    if (!local || !/^(localhost|127\.0\.0\.1):\d+$/.test(host) ||
        (origin && origin !== "http://" + host) ||
        (req.headers["sec-fetch-site"] && !["same-origin", "none"].includes(req.headers["sec-fetch-site"]))) {
      return send(res, 403, { error: "This editor is local to MoodReels." });
    }
    let locked = false;
    try {
      const action = route.slice(prefix.length);
      if (action.startsWith("media/") && ["GET","HEAD"].includes(req.method)) {
        const row = (await readLibrary(path)).find(v => v.id === action.slice(6));
        if (!row?.active && !await access.authorized(req.headers.authorization)) return send(res, 404, {});
        return await streamVideo(req, res, directory, row);
      }
      if (req.headers["x-moodreels"] !== "studio") return send(res, 404, {});
      if (req.method === "GET" && action === "feed") {
        return send(res, 200, (await readLibrary(path)).filter(row => row.active).map(publicClip));
      }
      if (req.method === "GET" && action === "owner") {
        return send(res, 200, { configured: !!await readOwner(directory) });
      }
      if (req.method === "POST" && origin !== "http://" + host) return send(res, 403, {});
      if (req.method === "POST" && action === "login") {
        const [status, data] = await access.login(await readLogin(req));
        return send(res, status, data);
      }
      if (action !== "library" && action !== "logout") return send(res, 404, {});
      const denied = () => send(res, 401, { error: "Sign in as the owner to manage the library." });
      if (!await access.authorized(req.headers.authorization)) return denied();
      if (action === "logout") {
        if (req.method !== "POST") return send(res, 405, {});
        access.logout();
        return send(res, 200, { ok: true });
      }
      if (req.method === "GET") return send(res, 200, await readLibrary(path));
      if (req.method !== "POST") return send(res, 405, {});
      if (writing) return send(res, 409, { error: "A save is in progress. Try again shortly." });
      writing = locked = true;
      const { values, upload } = await readForm(req);
      if (!await access.authorized(req.headers.authorization)) return denied();
      const rows = await readLibrary(path);
      const old = rows.find(v => v.id === values.id);
      if (values.id && !old) throw new Error("This entry is no longer in the library. Refresh and try again.");
      if (old && values.version !== old.version) throw new Error("Another window changed this entry. Refresh before editing.");
      const id = old?.id || "local-" + randomUUID();
      let list = rows.filter(v => v.id !== id);
      let filename;
      if (values.action === "remove") {
        if (!old) throw new Error("Choose a saved clip to remove.");
      } else if (values.action === "save") {
        if (old && upload) throw new Error("Use Add video to upload a different file.");
        const entry = validateEntry(values, !!(upload || old?.file));
        if (entry.link && list.some(v => v.link === entry.link)) throw new Error("That link is already in your library.");
        filename = old?.file || (upload ? id + "." + upload.ext : undefined);
        list.unshift({ ...entry, id, file: filename, version: randomUUID() });
      } else throw new Error("Invalid action.");
      await mkdir(directory, { recursive: true });
      if (upload && filename) await writeFile(join(directory, filename), upload.bytesIn, { flag: "wx" });
      const tmp = path + "." + randomUUID() + ".tmp";
      await writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
      await rename(tmp, path);
      if (old?.file && values.action === "remove" && /^local-[a-f0-9-]{36}\.(mp4|webm)$/.test(old.file)) {
        await unlink(join(directory, old.file)).catch(() => {});
      }
      send(res, 200, list);
    } catch (error) {
      send(res, 400, { error: error.code ? "Unable to access local storage. Check disk space and permissions." : error.message });
    } finally {
      if (locked) writing = false;
    }
  };
}

export function studioPlugin() {
  return {
    name: "moodreels-local-studio",
    configurePreviewServer(server) {
      if (server.config.preview.host === "127.0.0.1") {
        server.middlewares.use(studioHandler(server.config.base));
      }
    },
  };
}
