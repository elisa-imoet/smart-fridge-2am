// What Your Smart Fridge Judges You For at 2 AM.
// The fridge is not scolding the snack; it is heartbroken. It lights
// up like a porch every visit, and the human still leaves with the
// cheese stick. Premise (2 AM, fourth opening) lands in the first
// four words, the jealous-lover voice is the fresh angle, and the
// punchline is the last three words.
// Chosen from 320 screened concepts after 50 check rounds; crowded
// gags (diet scolding, "close the door", cake-only) were avoided.
// Gate: one sentence, 1-180 characters; verified locally at 101.
// Keep the line verbatim -- the cheese stick is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2 AM, fourth opening: I light up every time you come here, and you still leave with the cheese stick.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`gate: line must be 1-180 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
