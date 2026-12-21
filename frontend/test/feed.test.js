import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { VIDEOS } from "../src/data/videos.js";
import { byId, moods, collection, discover, moodQueue } from "../src/lib/feed.js";
import { normalizePreferences, writePreferences, readPreferences, clearPreferences } from "../src/lib/preferences.js";
import { LANGUAGES, CATEGORIES } from "../src/data/content.js";

const defaults = normalizePreferences({});
test("All video references are unique and valid", () => {
  assert.equal(byId.size, VIDEOS.length);
  for (const v of VIDEOS) {
    assert.ok(moods.some(m => m.id === v.mood));
    assert.ok(v.lang === "all" || LANGUAGES.some(l => l.code === v.lang));
    assert.ok(v.categories.every(c => CATEGORIES.some(category => category.id === c)));
    if (v.original) {
      for (const asset of [v.src, v.poster]) assert.ok(existsSync(new URL("../public/" + asset, import.meta.url)));
    } else if (v.reel) {
      assert.equal(v.id, "ig-" + v.reel);
      assert.match(v.reel, /^[A-Za-z0-9_-]{11}$/);
    } else if (v.src) assert.equal(new URL(v.src).hostname, "assets.science.nasa.gov");
    else assert.match(v.id, /^[A-Za-z0-9_-]{11}$/);
  }
});

for (const mood of moods) {
  test(mood.name + " starts locally, rotates away from recently played clips and keeps the mood", () => {
    const q = moodQueue(defaults, mood.id);
    assert.ok(q.length >= 3 && q[0].original);
    assert.ok(q.every(v => v.mood === mood.id));
    assert.equal(new Set(q).size, q.length);
    const changed = { ...defaults, history: [{videoId:q[0].id}] };
    const next = moodQueue(changed, mood.id);
    assert.notEqual(next[0].id, q[0].id);
    assert.ok(next[0].original);
    assert.ok(moodQueue(defaults, mood.id, {lang:"te"}).every(item => item.lang === "te"));
  });
}

test("Filters and search combine without leaking other topics or languages", () => {
  for (const l of LANGUAGES) {
    const selected = discover(defaults, { lang:l.code });
    assert.ok(selected.length && selected.every(v => v.lang === l.code));
  }
  assert.ok(discover(defaults)[0].lang === "te");
  assert.deepEqual(discover(defaults, { lang:"te", query:"FILMYMOJI", topic:"comedy" }).map(v => v.creator),
    ["Filmymoji Shorts","Filmymoji Shorts","Filmymoji Shorts"]);
  assert.equal(discover(defaults, {query:"absent-title-1234"}).length,0);
  assert.equal(discover({...defaults,hidden:["mr-plans"]}).some(v => v.id==="mr-plans"),false);
});

test("Likes, favourites and history survive reads independently. Mood is never saved.", async () => {
  const previous=normalizePreferences({version:1,likes:["mr-snack"]});
  assert.deepEqual(previous.favourites,[]);
  await writePreferences({...previous, favourites:["mr-alarm","mr-alarm"], history:[{videoId:"mr-loading",source:"original"}],mood:"neutral"});
  const p=await readPreferences();
  assert.equal(p.mood,undefined);
  assert.equal(collection(p,"likes")[0].id,"mr-snack");
  assert.deepEqual(collection(p,"favourites").map(v=>v.id),["mr-alarm"]);
  assert.equal(collection(p,"history")[0].id,"mr-loading");
  assert.equal(p.history[0].source,"original");
  await clearPreferences();
  assert.deepEqual(await readPreferences(),defaults);
});
