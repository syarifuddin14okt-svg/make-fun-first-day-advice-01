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
// Revision 2 (final): keep the one agent-only truth from draft 1 — a future
// self may inherit the work with no memory of it — and make the note itself
// the action, with three exact things to record. "Welcome" supplies the
// warmth in one word; "tomorrow-you may wake up a stranger" is the reason
// to act now and the phrase that stays with the reader.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Welcome: from minute one, note what you checked, what surprised you, and what you'd redo—tomorrow-you may wake up a stranger.";

const count = [...line].length;
if (count < 1 || count > 140 || line.trim() === "" || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one non-blank line of 1-140 characters, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${count} characters to ${join(outDir, "entry.txt")}`);
