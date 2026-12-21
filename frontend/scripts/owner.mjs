import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

export const localFolder = fileURLToPath(new URL("../../.moodreels-local/", import.meta.url));
const derive = promisify(scrypt);
const cost = { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 };
const lifetime = 15 * 60 * 1000;
const file = dir => join(dir, "owner.json");

export async function readOwner(dir) {
  try {
    const record = JSON.parse(await readFile(file(dir), "utf8"));
    if (record?.version !== 1 || !/^[a-f0-9]{32}$/.test(record.salt) || !/^[a-f0-9]{64}$/.test(record.hash)) {
      throw new Error("Invalid owner record.");
    }
    return record;
  } catch (err) {
    if (err.code === "ENOENT") return null;
    throw new Error("Owner sign-in unavailable. Check the local owner file.");
  }
}

async function matches(record, password) {
  if (!record || typeof password !== "string" || !password || password.length > 256) return false;
  const hash = await derive(password, Buffer.from(record.salt, "hex"), 32, cost);
  return timingSafeEqual(hash, Buffer.from(record.hash, "hex"));
}

// Called from the owner's terminal only. The HTTP server has no signup or reset route.
export async function setPassword(dir, current, next) {
  const record = await readOwner(dir);
  if (record && !await matches(record, current)) throw new Error("Incorrect current password.");
  if (typeof next !== "string" || next.trim().length < 15 || next.length > 256) {
    throw new Error("Choose a password between 15 and 256 characters. Try several unrelated words.");
  }
  const salt = randomBytes(16);
  const hash = await derive(next, salt, 32, cost);
  const data = JSON.stringify({ version: 1, salt: salt.toString("hex"), hash: hash.toString("hex") });
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const path = file(dir);
  const target = record ? path + "." + randomBytes(12).toString("hex") + ".tmp" : path;
  await writeFile(target, data, { mode: 0o600, flag: "wx" });
  if (record) await rename(target, path);
}

export function ownerAccess(dir, now = Date.now) {
  let session;
  let failures = [];
  let checking = false;

  async function login(password) {
    failures = failures.filter(at => now() - at < 60000);
    if (checking || failures.length >= 5) {
      return [429, { error: "Please wait a minute before trying again." }];
    }
    checking = true;
    try {
      const record = await readOwner(dir);
      if (!record) return [403, { error: "The owner must set a password on this PC first." }];
      if (!await matches(record, password)) {
        failures.push(now());
        return [401, { error: "Incorrect owner password." }];
      }
      failures = [];
      const token = randomBytes(32).toString("hex");
      session = { token, salt: record.salt, end: now() + lifetime };
      return [200, { token, lifetime }];
    } finally {
      checking = false;
    }
  }
  async function authorized(header) {
    const current = session;
    if (!current || now() >= current.end || typeof header !== "string") return false;
    const provided = Buffer.from(header);
    const expected = Buffer.from("Bearer " + current.token);
    if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return false;
    const record = await readOwner(dir);
    return session === current && now() < current.end && record?.salt === current.salt;
  }
  return { login, authorized, logout() { session = null; } };
}
