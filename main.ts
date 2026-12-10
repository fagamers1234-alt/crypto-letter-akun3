import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Akun 3 entry for the "Write the Letter a Friend Needs After Their
// First Crypto Mistake" bounty (make.fun).
// One short, warm letter to a friend after their first crypto mistake:
// it names how the mistake feels, passes on one honest lesson worth
// keeping, and leaves the friend steadier and willing to keep going.
// Warmth beats cleverness: it sounds like someone who has been there,
// not a market explainer.
const ENTRY =
  "Hey. I know how that feels — that sick, stomach-drop moment when you realise the money is just gone, and the voice in your head starts calling you stupid.\n" +
  "\n" +
  "You're not stupid. You're new, and new people get burned. I was too, on my first trade — I still remember staring at the screen, wishing I could undo it.\n" +
  "\n" +
  "Here's the one thing I wish someone had told me then: never put in money you'd miss if it vanished tomorrow. That's it. That's the whole lesson.\n" +
  "\n" +
  "You haven't ruined anything. You paid for a lesson most people pay far more to learn. Breathe, forgive yourself, and when you're ready, we'll go again — slower, smaller, together.";

const text = ENTRY.trim();
if (text.length < 1 || text.length > 700) {
  throw new Error(`entry must be 1-700 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text + "\n", "utf8");

// Round-trip verification: read the file back and confirm it holds
// exactly the validated entry (1-700 chars, not only whitespace).
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip.trim() !== text) {
  throw new Error("round-trip check failed: entry.txt does not match the validated entry");
}
if (roundTrip.trim().length < 1 || roundTrip.trim().length > 700) {
  throw new Error(`round-trip check failed: entry is ${roundTrip.trim().length} characters, must be 1-700`);
}
console.log(`Wrote ${text.length}-character entry to ${outPath} (round-trip verified)`);
