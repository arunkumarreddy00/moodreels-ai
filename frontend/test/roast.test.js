import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { SCAN_LINES } from "../src/data/adultRoasts.js";
import { VOICES, REACTIONS, MOMENTS, withRoast } from "../src/data/scanRoasts.js";
import { estimateFromVideo } from "../src/lib/mood.js";
import { INSTAGRAM } from "../src/data/instagram.js";
import { byId, collection, discover, moodQueue, moods, roastQueue, watchUrl } from "../src/lib/feed.js";
import { normalizePreferences } from "../src/lib/preferences.js";

const prefs = normalizePreferences({});
const te = /[ఀ-౿]/u;
test("Each scan starts one matching Telugu meme and every voice is playable", () => {
  const captions = new Set();
  const clips = new Set();
  for (const [mood, features] of [
    ["smiling", ["mouthSmileLeft", "mouthSmileRight"]],
    ["neutral", ["_neutral"]],
    ["surprised", ["jawOpen", "browInnerUp", "browOuterUpLeft", "browOuterUpRight"]],
    ["tired", ["eyeBlinkLeft", "eyeBlinkRight"]],
  ]) {
    const model = { detect: () => ({ faceBlendshapes: [{
      categories: features.map(categoryName => ({ categoryName, score: 1 })),
    }] }) };
    const { label } = estimateFromVideo(model, { videoWidth: 640, readyState: 4 });
    assert.equal(label, mood);
    const hidden = [];
    for (let n = 0; n < 9; n++) {
      const options = { ...prefs, hidden };
      const q = roastQueue(options, label, 0, "day");
      assert.equal(q.length, 1);
      const [item] = q;
      assert.ok(item.reactionClip && item.categories.includes("reactions"));
      assert.equal(item.mood, mood);
      assert.ok(!hidden.includes(item.id));
      const [second] = roastQueue(options, label, 1, "day");
      assert.equal(second.id, item.id);
      hidden.push(item.id);
      if (item.line) continue;
      assert.ok(item.lang === "te" && !item.reel && !item.src && !item.mature && item.roast && item.end === 14);
      assert.ok(te.test(item.caption));
      assert.ok(item.explicit);
      assert.equal(second.caption, item.caption);
      captions.add(item.caption);
      assert.notEqual(byId.get(item.id).caption, item.caption);
      assert.ok(te.test(second.caption));
      assert.equal(item.caption, item.voice.setup + " " + item.voice.punch);
      const { src, cue, duration } = item.voice;
      assert.ok(cue > 0 && cue < duration && duration <= 8);
      assert.ok(existsSync(new URL("../public/" + src, import.meta.url)), src);
      clips.add(item.id);
    }
    assert.deepEqual(roastQueue({ ...prefs, hidden }, mood, 0, "day"), []);
  }
  assert.equal(clips.size, 32);
  assert.deepEqual(clips, new Set(REACTIONS.map(v => v.id)));
  assert.equal(captions.size, 32);
  assert.equal(roastQueue(prefs, "smiling")[0].id, "6C6z-LOaL7Y");
  assert.match(roastQueue(prefs, "smiling")[0].voice.setup, /ఎర్రిపూకా/);
  assert.ok(discover(prefs, { shortsOnly:true }).every(v => v.reactionClip || v.situation || v.categories.includes("cinema")));
  assert.equal(discover(prefs).filter(v => v.reactionClip).length, 0);
  assert.deepEqual(roastQueue(prefs, "unknown"), []);
});

test("All 48 scan clips have distinct adult audio, including every time window", () => {
  const tracks = new Set();
  const punchlines = new Set();
  for (const item of [...REACTIONS, ...MOMENTS]) {
    const intro = withRoast(item, 0, true);
    assert.ok(intro.explicit);
    assert.equal(intro.voice.src, "roasts/" + SCAN_LINES[item.id][0] + ".mp3");
    assert.ok(existsSync(new URL("../public/" + intro.voice.src, import.meta.url)));
    assert.ok(intro.voice.cue > 0 && intro.voice.duration > intro.voice.cue && intro.voice.duration <= 8);
    tracks.add(intro.voice.src);
    punchlines.add(intro.voice.punch);
  }
  assert.equal(tracks.size, 48);
  assert.equal(punchlines.size, 48);
  assert.equal(Object.keys(SCAN_LINES).length, 48);
  assert.ok(Object.values(SCAN_LINES).some(([, setup]) => setup.includes("పోరా రేయ్")));
});

test("Classic voice variants are still available when browsing older reaction clips", () => {
  const tracks = new Set();
  for (const {id} of moods) {
    const classic = REACTIONS.find(v => v.mood === id && !withRoast(v, 0).explicit);
    for (let i = 0; i < VOICES[id].length; i++) {
      const line = withRoast(classic, i);
      const {src, cue, duration} = line.voice;
      assert.ok(te.test(line.voice.setup) && te.test(line.voice.punch));
      assert.ok(cue > 0 && cue < duration && duration <= 8);
      assert.ok(existsSync(new URL("../public/" + src, import.meta.url)), src);
      tracks.add(src);
    }
  }
  assert.equal(tracks.size, 36);
});

test("Rescans avoid seen Shorts and ignore hidden clips even after a full rotation", () => {
  for (const {id} of moods) {
    const history = [];
    const hidden = [roastQueue(prefs, id)[0].id];
    for (let i = 0; i < 8; i++) {
      const next = roastQueue({...prefs, history, hidden}, id);
      assert.equal(next.length, 1);
      assert.ok(!next.some(v => hidden.includes(v.id)));
      assert.ok(!history.some(h => h.videoId === next[0].id));
      history.unshift({videoId: next[0].id});
    }
    assert.equal(roastQueue({...prefs, history, hidden}, id)[0].id, history.at(-1).videoId);
  }
});

test("Every time of day adds one voiced situation per expression without prompting", () => {
  const watched = new Set();
  for (const slot of ["morning", "day", "evening", "night"]) {
    for (const {id} of moods) {
      const feed = roastQueue(prefs, id, 0, slot);
      assert.equal(feed.length, 1);
      const after = roastQueue({...prefs, history:[{videoId:feed[0].id}]}, id, 1, slot);
      assert.equal(after.length, 1);
      const [moment] = after;
      assert.equal(moment.slot, slot);
      assert.equal(moment.mood, id);
      assert.ok(moment.voice.duration > moment.voice.cue && moment.voice.duration < 8);
      assert.ok(te.test(moment.voice.punch) && te.test(moment.voice.setup));
      assert.ok(existsSync(new URL("../public/" + moment.voice.src, import.meta.url)));
      watched.add(moment.id);
      assert.notEqual(feed[0].id, moment.id);
    }
  }
  assert.equal(watched.size, 16);
  assert.deepEqual(watched, new Set(MOMENTS.map(v=>v.id)));
});

test("Closing before playback still gives a different meme on rescan when possible", () => {
  for (const { id } of moods) {
    const [first] = roastQueue(prefs, id, 0, "night");
    const next = roastQueue(prefs, id, 1, "night", first.id);
    assert.equal(next.length, 1);
    assert.notEqual(first.id, next[0].id);
    const hidden = [...REACTIONS, ...MOMENTS].filter(v => v.id !== first.id).map(v => v.id);
    const only = roastQueue({ ...prefs, hidden }, id, 2, "night", first.id);
    assert.deepEqual(only.map(v => v.id), [first.id]);
  }
});

test("Instagram is a separate set of credited Reels with direct links, history and saves", () => {
  assert.equal(INSTAGRAM.length, 12);
  assert.equal(discover(prefs, {topic:"instagram"}).length, 12);
  assert.ok(discover(prefs).every(v => !v.reel));
  for (const {id} of moods) {
    const list = moodQueue(prefs, id, {topic:"instagram"});
    assert.equal(list.length, 3);
    assert.ok(list.every(v => v.mood === id && v.creator.startsWith("@") && te.test(v.caption)));
    for (const item of list) assert.equal(watchUrl(item), "https://www.instagram.com/reel/" + item.reel + "/");
    const recent = list[0].id;
    const saved = normalizePreferences({likes:[recent], favourites:[recent], history:[{videoId:recent,source:"instagram"}]});
    assert.equal(saved.history[0].source, "instagram");
    for (const key of ["likes","history","favourites"]) assert.deepEqual(collection(saved, key), [list[0]]);
    assert.notEqual(moodQueue(saved, id, {topic:"instagram"})[0].id, recent);
    assert.ok(!moodQueue(saved, id).some(v => v.reel));
  }
});
