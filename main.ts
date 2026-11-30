// One Word for Monday — make.fun bounty entry.
// Writes a single word to stand in for Monday into $MAKEFUN_OUTPUT_DIR/entry.txt.
// The word: "Daybreak" — the first light of the week, brisk and easy to say,
// and it slides into any sentence where "Monday" would go ("See you on Daybreak").

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Daybreak";

// The entry must be exactly one word: no spaces, no punctuation, non-empty,
// and within the gate's 1–20 character window. It must also differ from the
// word it replaces — "Monday" itself is not a replacement.
function isSingleWord(text: string): boolean {
  if (text.length < 1 || text.length > 20) return false;
  if (text.toLowerCase() === "monday") return false;
  if (/\s/.test(text)) return false;
  if (/[^\p{L}]/u.test(text)) return false;
  return true;
}

if (!isSingleWord(WORD)) {
  console.error(`Invalid entry word: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, WORD, "utf8");

// Read the file back and confirm it holds exactly the word we meant to write:
// one word, no trailing newline, no stray bytes.
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  console.error(
    `Read-back mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`,
  );
  process.exit(1);
}
if (!isSingleWord(written)) {
  console.error(`Written entry failed the single-word check: ${JSON.stringify(written)}`);
  process.exit(1);
}
console.log(`Wrote ${JSON.stringify(WORD)} to ${outPath}`);
