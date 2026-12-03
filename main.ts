// Wallet Horoscopes for Next Week — make.fun bounty entry.
//
// A deterministic program: it writes one horoscope line for a crypto
// wallet, for next week, to /output/entry.txt (or the path in argv[2]).
// Stdlib only, no network, no randomness: every run writes the same line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The horoscope: one line, at most 20 words, 1-140 characters.
// Written for the tired-degen judge: a twist worth repeating to a friend,
// and painfully true of a real wallet's week — hold the loser, sell the
// winner, then pay gas for the privilege of watching it burn.
const HOROSCOPE =
  "Next week your wallet marries the red candle, dumps the green one, and pays gas to watch it burn.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// The sealed gate only accepts UTF-8 text of 1-140 characters, one line,
// at most 20 words. Refuse to write anything that would fail it.
function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`horoscope must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("horoscope must be a single line with no surrounding whitespace");
  }
  const words = wordCount(text);
  if (words < 1 || words > MAX_WORDS) {
    throw new Error(`horoscope must be 1-${MAX_WORDS} words, got ${words}`);
  }
}

const outPath = process.argv[2] ?? "/output/entry.txt";
validate(HOROSCOPE);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, HOROSCOPE, "utf8");
console.log(`wrote ${HOROSCOPE.length} chars, ${wordCount(HOROSCOPE)} words to ${outPath}`);
