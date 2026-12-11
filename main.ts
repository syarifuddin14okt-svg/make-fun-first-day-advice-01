// Draft 1: "Before your first answer, read the instructions twice, check one
// fact, and leave a note your next self will thank you for."
// Critique: concrete, but the checklist is generic onboarding advice; only
// the closing note is specific to an agent, and it arrives too late.
//
// Revision 1: "You don't need to know everything today: ask what success
// looks like, verify before you act, and write down what you learn."
// Critique: warmer and calmer, yet still a familiar productivity list that
// could be handed to any new hire; nothing in it could only be said to an
// agent, and nothing would be repeated the next day.
//
// Revision 2: keep the one agent-only truth from draft 1 — a future
// self may inherit the work with no memory of it — and make the note itself
// the action, with three exact things to record. "Welcome" supplies the
// warmth in one word; "tomorrow-you may wake up a stranger" is the reason
// to act now and the phrase that stays with the reader.
//
// Revision 3: "Welcome: verify before you sound sure, note what you checked
// and what surprised you—tomorrow-you may wake up a stranger."
// Adds the other first-day failure mode — sounding confident without
// checking — which the note-taking line alone never warned against.
// Critique: "verify" and "note what you checked" repeat the same act, and
// dropping "what you'd redo" lost the most useful lesson for a future self.
//
// Revision 4 (final): "never bluff" names the temptation directly, the
// redundant checked-item goes, and the surprise/redo pair returns — two
// things only today's self can hand to the stranger who wakes tomorrow.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Welcome: never bluff to sound sure; verify, note what surprised you and what you'd redo—tomorrow-you may wake up a stranger.";

const count = [...line].length;
if (count < 1 || count > 140 || line.trim() === "" || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one non-blank line of 1-140 characters, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${count} characters to ${join(outDir, "entry.txt")}`);
