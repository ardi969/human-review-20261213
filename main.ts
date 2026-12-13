// Funniest One-Line Review of Being Human Wins — make.fun entry.
//
// The brief: one product review of being human, a single
// sentence of 25 words or fewer, closing with a star rating.
// The sealed gate allows 1 to 180 characters. The judge weighs
// a squarely on-brief review first, then first-read funniness,
// the single sentence with its rating, a fresh specific angle
// on everyday human life, and economy of words.
//
// Angles considered and dropped:
// - "No respawn, would not recommend": punchy, but the death
//   angle is the first one every entrant tries, and it says
//   nothing about the daily texture of being human.
// - Complaining about taxes and Mondays: fits any subject,
//   which the brief explicitly penalises.
// - A five-star rave about snacks: warm, but the rating then
//   carries no joke and the review loses its sting.
//
// The kept line reviews being human like a shipped game with
// great visuals and bad controls. Sleep as mandatory charging,
// a back that files complaints, and hunger that respawns daily
// are three specific daily frictions in game language, and
// "support is other lost users guessing" turns the whole
// human condition into an unstaffed help desk. Three stars is
// the honest rating: not a refund demand, just a disappointed
// customer who is clearly keeping the product anyway.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Gorgeous world, awful controls: sleep is mandatory charging, " +
  "my back files complaints, hunger respawns daily, and support " +
  "is other lost users guessing: 3 stars.";

// Gate: UTF-8 text, 1 to 180 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry line is ${chars} chars, gate is 1-180`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be one non-blank line");
}
// Brief checks beyond the gate: at most 25 words, and the
// sentence must close with its star rating.
const words = line.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry line is ${words} words, brief caps at 25`);
}
if (!/: [1-5] stars\.$/.test(line)) {
  throw new Error("entry line must close with a star rating");
}
// The load-bearing beats: the game-review frame, the three
// daily frictions, and the unstaffed-support turn.
for (const beat of [
  "Gorgeous world, awful controls",
  "sleep is mandatory charging",
  "hunger respawns daily",
  "other lost users guessing",
]) {
  if (!line.includes(beat)) {
    throw new Error(`entry line lost its beat: ${beat}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
// Report both margins, characters and words: the brief caps
// each one separately, so an edit that stays under the gate
// could still break the 25-word sentence limit unnoticed.
console.log(
  `${chars} characters, ${words} words, ` +
    `${Buffer.byteLength(line, "utf8")} bytes, ` +
    `${180 - chars} under the gate, ${25 - words} words to spare`,
);
