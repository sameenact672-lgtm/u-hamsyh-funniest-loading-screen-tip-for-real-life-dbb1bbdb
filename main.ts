import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Tip: You are now at the age where sleeping wrong gives you a debuff, and the tutorial never mentioned a cure.";

// Self-check against the brief: one sentence, at most 140 characters
// (and at most 25 words), no links.
const words = entry.split(/\s+/).filter(Boolean).length;
const terminators = (entry.match(/[.!?]/g) ?? []).length;
if (
  entry.length > 140 ||
  words > 25 ||
  terminators !== 1 ||
  /https?:\/\/|www\./.test(entry)
) {
  throw new Error(
    `entry failed self-check: ${entry.length} characters, ${words} words, ${terminators} sentence terminators`,
  );
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
console.log(entry);
