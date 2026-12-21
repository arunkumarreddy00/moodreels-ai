import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, readFile, unlink, rmdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseVideoLink, studioVideo, timeSlot, validateEntry } from "../src/lib/studio.js";
import { byId, discover, moodQueue, roastQueue, setLocalClips } from "../src/lib/feed.js";
import { normalizePreferences } from "../src/lib/preferences.js";
import { studioHandler } from "../scripts/studio.mjs";
import { randomBytes } from "node:crypto";
import { ownerAccess, readOwner, setPassword } from "../scripts/owner.mjs";

const newSecret = () => randomBytes(22).toString("hex");
const forgetOwner = folder => unlink(join(folder,"owner.json")).catch(()=>{});

const prefs = normalizePreferences({});
const entry = { title:"Test reaction", creator:"Demo", mood:"smiling", slot:"morning",
  link:"https://youtu.be/abcdefg1234?si=ignore", caption:"మావా, ఈ నవ్వేంటి?", active:true, spoken:true };

test("Time windows include the exact local boundaries", () => {
  assert.deepEqual([0,4,5,10,11,16,17,21,22,23].map(h=>timeSlot(h)),
    ["night","night","morning","morning","day","day","evening","evening","night","night"]);
});
test("Admin accepts common share links, strips tracking and rejects malformed sources", () => {
  for (const link of [entry.link,"https://m.youtube.com/watch?v=abcdefg1234","https://www.youtube.com/shorts/abcdefg1234?x=1"]) {
    assert.equal(parseVideoLink(link).link, "https://www.youtube.com/shorts/abcdefg1234");
  }
  assert.equal(parseVideoLink("https://www.instagram.com/reel/abcde_12345/?igsh=x").reel, "abcde_12345");
  for (const link of ["javascript:alert(1)","https://youtube.com.example.org/shorts/abcdefg1234","https://youtu.be/x",
    "http://example.com/a.mp4","https://www.instagram.com/profile/","https://evil.org@youtube.com/watch?v=abcdefg1234"])
    assert.throws(()=>parseVideoLink(link));
  assert.throws(()=>validateEntry({...entry, caption:" "},false));
  assert.throws(()=>validateEntry({...entry, slot:"other"},false));
  assert.throws(()=>validateEntry({...entry, mood:"constructor"},false));
});
test("Active additions appear in the right feed and keep the custom caption", t => {
  const row=studioVideo({...validateEntry(entry,false),id:"local-one"},"/api/");
  const reel=studioVideo({...validateEntry({...entry,link:"https://www.instagram.com/reel/abcde_12345/"},false),id:"local-two"},"/api/");
  t.after(()=>setLocalClips([]));
  setLocalClips([row,reel]);
  const picks=roastQueue(prefs,"smiling",0,"morning");
  assert.equal(picks.length,1);
  const [selected]=picks;
  assert.equal(selected.id,row.id);
  assert.equal(selected.caption,entry.caption);
  assert.ok(selected.voice && selected.explicit);
  assert.match(selected.voice.src,/^roasts\/punch-/);
  setLocalClips([{ ...row, spoken:false },reel]);
  const [muted] = roastQueue(prefs,"smiling",0,"morning");
  assert.equal(muted.voice,undefined);
  assert.equal(muted.caption,entry.caption);
  assert.ok(!roastQueue(prefs,"smiling",0,"night").some(v=>v.custom));
  assert.ok(!roastQueue(prefs,"tired",0,"morning").some(v=>v.custom));
  assert.equal(moodQueue(prefs,"smiling",{topic:"instagram"})[0].id,reel.id);
  assert.equal(discover(prefs,{shortsOnly:true})[0].id,row.id);
  setLocalClips([{...row,active:false}]);
  assert.ok(!byId.has(row.id) && !byId.has(reel.id));
});

test("Local editor checks origin, persists changes, avoids overwrites and serves partial media", async t => {
  const folder=await mkdtemp(join(tmpdir(),"moodreels-editor-"));
  const server=createServer(studioHandler("/moodreels-ai/",folder));
  await new Promise((ok,fail)=>server.once("error",fail).listen(0,"127.0.0.1",ok));
  t.after(async()=>{
    server.close();
    await forgetOwner(folder);
    await unlink(join(folder,"library.json")).catch(()=>{});
    await rmdir(folder).catch(()=>{});
  });
  const origin="http://127.0.0.1:"+server.address().port;
  const base=origin+"/moodreels-ai/_studio/";
  const hdr={"X-MoodReels":"studio", Origin: origin};
  const guest={ ...hdr };
  const login=(password, headers=guest)=>fetch(base+"login",{
    method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({password}),
  });
  const feed=async()=> (await fetch(base+"feed",{headers:guest})).json();
  const list=async()=> (await fetch(base+"library",{headers:hdr})).json();
  const post=async(v,file,headers=hdr)=>{
    const data=new FormData();
    data.set("entry",JSON.stringify({action:"save",...v}));
    if(file) data.set("file",file,"sample.mp4");
    return fetch(base+"library",{method:"POST",body:data,headers});
  };
  assert.equal((await post(entry,null,{...hdr,Origin:"https://example.com"})).status,403);
  assert.equal((await post(entry,null,{"X-MoodReels":"studio"})).status,403);
  const secret=newSecret();
  assert.deepEqual(await (await fetch(base+"owner",{headers:guest})).json(),{configured:false});
  assert.equal((await login(secret)).status,403);
  assert.equal((await fetch(base+"owner",{method:"POST",headers:guest})).status,404);
  assert.equal(await readOwner(folder),null);
  assert.equal((await post(entry)).status,401);
  assert.deepEqual(await feed(),[]);
  await setPassword(folder,null,secret);
  assert.deepEqual(await (await fetch(base+"owner",{headers:guest})).json(),{configured:true});
  assert.equal((await login(secret,{...guest,Origin:"https://example.org"})).status,403);
  assert.equal((await login(newSecret())).status,401);
  assert.equal((await fetch(base+"library",{headers:guest})).status,401);
  const signed=await login(secret);
  assert.equal(signed.status,200);
  hdr.Authorization="Bearer "+(await signed.json()).token;
  assert.deepEqual(await list(),[]);
  const added=await (await post(entry)).json();
  assert.equal(added[0].youtube,"abcdefg1234");
  const visible=await feed();
  assert.equal(visible[0].youtube,"abcdefg1234");
  assert.equal(visible[0].version,undefined);
  assert.equal((await post({...added[0],active:false},null,guest)).status,401);
  assert.equal((await post({...added[0],action:"remove"},null,guest)).status,401);
  assert.equal((await post(entry,null,{...guest,Authorization:"Bearer "+newSecret()})).status,401);
  assert.deepEqual(JSON.parse(await readFile(join(folder,"library.json"),"utf8")),added);
  assert.equal((await post(entry)).status,400);
  const edited=await (await post({...added[0],title:"Updated title",active:false})).json();
  assert.equal(edited[0].active,false);
  assert.deepEqual(await feed(),[]);
  assert.equal(edited[0].title,"Updated title");
  assert.equal((await post(added[0])).status,400);
  assert.deepEqual(await (await post({...edited[0],action:"remove"})).json(),[]);
  assert.equal((await post(entry,new Blob(["not a video"]))).status,400);
  const sample=await readFile(new URL("../public/reels/biryani.mp4", import.meta.url));
  const fileRows=await (await post({...entry,link:""},new Blob([sample],{type:"video/mp4"}))).json();
  const target=base+"media/"+fileRows[0].id;
  const stream=await fetch(target,{headers:{Range:"bytes=0-119"}});
  assert.equal(stream.status,206);
  assert.deepEqual(Buffer.from(await stream.arrayBuffer()),sample.subarray(0,120));
  const fileClip=(await feed())[0];
  assert.equal(fileClip.file,undefined);
  assert.equal(studioVideo(fileClip,base).src,target);
  const paused=await (await post({...fileRows[0],active:false})).json();
  assert.equal((await fetch(target)).status,404);
  const privateVideo=await fetch(target,{headers:{...hdr,Range:"bytes=0-15"}});
  assert.equal(privateVideo.status,206);
  await privateVideo.arrayBuffer();
  assert.equal((await fetch(base+"logout",{headers:hdr,method:"POST"})).status,200);
  assert.equal((await post(entry)).status,401);
  assert.equal((await fetch(target,{headers:hdr})).status,404);
  hdr.Authorization="Bearer "+(await (await login(secret)).json()).token;
  assert.deepEqual(await (await post({...paused[0],action:"remove"})).json(),[]);
  assert.equal((await fetch(target)).status,404);
  assert.deepEqual(await list(),[]);
});

test("Owner-only setup, changes, session replacement, timeout and login limits", async t => {
  const folder=await mkdtemp(join(tmpdir(),"moodreels-credentials-"));
  t.after(async()=>{ await forgetOwner(folder); await rmdir(folder); });
  const pass=newSecret(), changed=newSecret();
  let time=0;
  const access=ownerAccess(folder,()=>time);
  await assert.rejects(setPassword(folder,null,"short"));
  await setPassword(folder,null,pass);
  assert.ok(!(await readFile(join(folder,"owner.json"),"utf8")).includes(pass));
  await assert.rejects(setPassword(folder,null,changed));
  await assert.rejects(setPassword(folder,newSecret(),changed));
  const auth=async password=>{
    const [code,data]=await access.login(password);
    assert.equal(code,200);
    return "Bearer "+data.token;
  };
  const first=await auth(pass);
  assert.ok(await access.authorized(first));
  const second=await auth(pass);
  assert.ok(!await access.authorized(first));
  assert.ok(await access.authorized(second));
  await setPassword(folder,pass,changed);
  assert.ok(!await access.authorized(second));
  assert.equal((await access.login(pass))[0],401);
  const fresh=await auth(changed);
  time+=900000;
  assert.ok(!await access.authorized(fresh));
  for (let i=0;i<5;i++) assert.equal((await access.login(newSecret()))[0],401);
  assert.equal((await access.login(changed))[0],429);
  time+=60001;
  assert.ok(await access.authorized(await auth(changed)));
});
