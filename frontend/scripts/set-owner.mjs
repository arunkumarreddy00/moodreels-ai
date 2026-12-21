import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { stdin, stdout } from "node:process";
import { localFolder, readOwner, setPassword } from "./owner.mjs";

async function configure() {
  if (!stdin.isTTY || !stdout.isTTY) throw new Error("Open this tool in a private terminal.");
  const existing = await readOwner(localFolder);
  console.log("MoodReels  |  " + (existing ? "Change owner password" : "Set your owner password"));
  console.log("Use at least 15 characters. Input stays hidden while you type.\n");
  // The terminal handles editing. Discard its echo, including the entered password.
  const output = new Writable({ write(_chunk, _enc, done) { done(); } });
  const rl = createInterface({ input: stdin, output, terminal: true, historySize: 0 });
  rl.on("SIGINT", () => { rl.close(); process.exitCode = 1; });
  const ask = async prompt => {
    stdout.write(prompt);
    const answer = await rl.question("");
    stdout.write("\n");
    return answer;
  };
  try {
    const current = existing ? await ask("Current password: ") : null;
    const next = await ask("New password: ");
    if (next !== await ask("Type it again: ")) throw new Error("Passwords did not match. Nothing changed.");
    await setPassword(localFolder, current, next);
    console.log("\nOwner password saved. Open the local admin page and sign in.");
    console.log("http://127.0.0.1:4176/moodreels-ai/admin/");
  } finally {
    rl.close();
  }
}
configure().catch(err => { console.error(err.message); process.exitCode = 1; });
