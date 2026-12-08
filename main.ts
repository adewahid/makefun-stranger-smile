import { writeFileSync, mkdirSync } from "node:fs";

// One sentence that makes a stranger smile: warm, a little witty, and
// original — a small observed moment that quietly lifts everyone nearby.
// Judge criteria, most important first: genuine warmth, then wit, then
// originality, as a single sentence with no links or wallet addresses.
const sentence =
  "The way you just smiled at absolutely nothing has quietly convinced three strangers \u2014 me included \u2014 that today might turn out all right after all.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Refuse to write anything that would fail it.
if (sentence.length < 1 || sentence.length > 280 || !sentence.trim()) {
  throw new Error(`entry is ${sentence.length} characters; gate is 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
