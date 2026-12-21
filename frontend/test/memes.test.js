import test from "node:test";
import assert from "node:assert/strict";
import { collection, discover, moodQueue, visibleVideo } from "../src/lib/feed.js";
import { estimateFromPhoto, estimateFromVideo, validatePhoto } from "../src/lib/mood.js";
import { normalizePreferences } from "../src/lib/preferences.js";

const prefs = normalizePreferences({});
const options = { topic: "memes" };
const jpg = { type: "image/jpeg", size: 5000 };
const input = { videoWidth: 640, readyState: 4 };
const model = names => ({
  detect: () => ({ faceBlendshapes: [{ categories: names.map(categoryName => ({ categoryName, score: 1 })) }] }),
});

for (const [label, names] of [
  ["smiling", ["mouthSmileLeft", "mouthSmileRight"]],
  ["neutral", ["_neutral"]],
  ["surprised", ["jawOpen", "browInnerUp", "browOuterUpLeft", "browOuterUpRight"]],
  ["tired", ["eyeBlinkLeft", "eyeBlinkRight"]],
]) {
  test(label + " has a full rotation of local memes and a separate mixed queue", () => {
    const result = estimateFromVideo(model(names), input);
    assert.equal(result.label, label);
    const queue = moodQueue(prefs, result.label, options);
    assert.ok(queue.length >= 4);
    assert.ok(queue.every(item => item.original && item.mood === label && item.categories.includes("memes")));
    assert.equal(new Set(queue.map(v => v.id)).size, queue.length);
    const history = [];
    for (const item of queue) {
      assert.equal(moodQueue({ ...prefs, history }, label, options)[0].id, item.id);
      history.unshift({ videoId: item.id });
    }
    assert.equal(moodQueue({ ...prefs, history }, label, options)[0].id, queue[0].id);
    assert.ok(moodQueue(prefs, label)[1].original !== true);
    assert.deepEqual(moodQueue({ ...prefs, hidden: queue.map(v => v.id) }, label, options), []);
  });
}

test("Meme search and the category filter agree", () => {
  const results = discover(prefs, options);
  assert.ok(results.length >= 16);
  assert.deepEqual(discover(prefs, { query: "animated meme" }), results);
  const cinema = discover(prefs, { topic: "cinema" });
  assert.deepEqual(discover(prefs, { query: "తెలుగు meme" }), cinema);
  assert.equal(discover(prefs, { query: "క్రికెట్" })[0].id, "YAQzwDeJ9HA");
  assert.deepEqual(discover(prefs, { ...options, query: "biryani" }).map(v => v.id), ["mr-biryani"]);
});

test("Telugu cinema matches all four expressions, rotates and gates adult humour", () => {
  for (const mood of ["smiling", "neutral", "surprised", "tired"]) {
    const filter = { topic: "cinema" };
    const normal = moodQueue(prefs, mood, filter);
    assert.equal(normal.length, 4);
    assert.ok(normal.every(v => v.lang === "te" && v.mood === mood && !v.mature &&
      /[ఀ-౿]/u.test(v.caption) && !v.src && v.end === 45));
    assert.ok(normal[0].viewsK > 0);
    const played = { ...prefs, history: [{ videoId: normal[0].id }] };
    assert.notEqual(moodQueue(played, mood, filter)[0].id, normal[0].id);
    const enabled = moodQueue(prefs, mood, { ...filter, adultComedy: true });
    assert.equal(enabled.length, 5);
    const optional = enabled[0];
    assert.ok(optional.mature);
    assert.equal(visibleVideo(optional.id), undefined);
    assert.equal(visibleVideo(optional.id, true), optional);
    const saved = { ...prefs, favourites: [optional.id], history: [{videoId: optional.id}] };
    assert.deepEqual(collection(saved, "favourites"), []);
    assert.deepEqual(collection(saved, "history"), []);
    assert.deepEqual(collection(saved, "favourites", true), [optional]);
    assert.ok(!discover(prefs).includes(optional));
  }
});

test("Invalid, empty and oversized files are rejected before decoding", () => {
  for (const file of [{ ...jpg, type: "image/svg+xml" }, { ...jpg, size: 0 }, { ...jpg, size: 10485761 }]) {
    assert.throws(() => validatePhoto(file), { code: "photo" });
  }
});

test("Photo scan handles a match, no face, cancellation and decode errors and releases pixels", async t => {
  const draws = [];
  const canvas = { getContext: () => ({ drawImage: (...args) => draws.push(args.slice(1)) }) };
  let closed = 0;
  const controller = new AbortController();
  const { signal } = controller;
  const bitmap = { width: 2400, height: 1200, close() { closed++; } };
  const original = { document: globalThis.document, createImageBitmap: globalThis.createImageBitmap };
  t.after(() => {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  });
  globalThis.document = { createElement: () => canvas };
  globalThis.createImageBitmap = async () => bitmap;
  assert.equal((await estimateFromPhoto(model(["_neutral"]), jpg, signal)).label, "neutral");
  assert.deepEqual(draws[0], [0, 0, 1024, 512]);
  assert.equal((await estimateFromPhoto(model([]), jpg, signal)).reason, "no-face");
  const pending = estimateFromPhoto(model(["_neutral"]), jpg, signal);
  controller.abort();
  assert.equal(await pending, undefined);
  assert.equal(closed, 3);
  assert.equal(draws.length, 2);
  assert.equal(canvas.width + canvas.height, 0);
  globalThis.createImageBitmap = async () => { throw new Error("invalid"); };
  await assert.rejects(estimateFromPhoto(model([]), jpg, new AbortController().signal), { code: "photo" });
});
