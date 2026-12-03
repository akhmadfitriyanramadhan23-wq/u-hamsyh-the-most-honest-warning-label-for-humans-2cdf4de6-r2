// SPDX-License-Identifier: MIT
// The Most Honest Warning Label for Humans — re-entry #2.
// Writes one warning label for the box of a human being to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Recall notice for a defective human model: official format, serial
// number, two named defects, and a warranty that gave up early.
const LABEL =
  "RECALL: Human Model 7, Serial No. 042: snooze button stuck since 6:00, battery-saver mode switches on without permission, warranty expired before delivery.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate from the kit RULES.txt: 1-180 characters, at most 25 words, one line.
const MIN_CHARS = 1;
const MAX_CHARS = 180;
const MAX_WORDS = 25;
const text = LABEL + "\n";
if (LABEL.length < MIN_CHARS || LABEL.length > MAX_CHARS) {
  throw new Error(`label out of gate: ${LABEL.length} characters`);
}
if (LABEL.split(/\s+/).length > MAX_WORDS) {
  throw new Error(`label out of gate: too many words`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(LABEL);
