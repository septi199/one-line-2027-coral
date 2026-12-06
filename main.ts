// One Line, 2027
// Entry: a single sentence, at most 200 characters, predicting something
// about Bitcoin, gold or AI in 2027. The judge weighs boldness first,
// then wit, then punchiness, then memorability: a claim a careful person
// would hesitate to make, with no hedging and no throat clearing, a twist
// that rewards a second read, and phrasing where every word earns its
// place. This line stakes the bold claim on volume — AI agents moving
// more Bitcoin before breakfast than gold trades in a month — and lands
// the twist on the skeptic who never updates.
//
// NOTE: this is a fresh entry for a different bounty
// (u-coral-puffin-64-5894-one-line-2027-20187d89) from the kestrel-forge
// "One Line, 2027" entry submitted this morning; the line is new.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

// The line, as named fragments: the year and subject, the bold claim,
// and the twist that lands it.
const FRAGMENTS = {
  opener: "In 2027, AI agents will move more Bitcoin before breakfast",
  comparison: "than gold trades in a month",
  twist: "and your grandfather will still call it a fad.",
} as const;

function compose(f: typeof FRAGMENTS): string {
  return `${f.opener} ${f.comparison} \u2014 ${f.twist}`;
}

function validateLine(line: string): string {
  if (line.length < 1 || line.length > LIMIT) {
    throw new Error(`entry must be 1-${LIMIT} chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one terminal full stop, at the end.
  const stops = line.split("").filter((ch) => ch === ".").length;
  if (stops !== 1 || !line.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, got ${stops} full stops`);
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = validateLine(compose(FRAGMENTS));
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
