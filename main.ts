// The Most Honest Warning Label for Humans
// A tiny deterministic program: it writes one warning label — a single line
// of plain text, at most 25 words — to /output/entry.txt.
//
// Why this label: a warning label should read like a warning label, name a
// truth almost everyone recognises in themselves, and land with a laugh.
// The first draft leaned on familiar jokes (caffeine, "do not press"); this
// revision throws those away and lands ONE specific observation instead:
// everyone has said "I'm five minutes away" while nowhere near leaving,
// and the shower is the detail that makes it sting — and quotable.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: This human will say 'I'm five minutes away' while still in the shower.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LABEL, "utf8");
