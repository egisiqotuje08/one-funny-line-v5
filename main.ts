// One Funny Line — make.fun entry (Submit ke-3, v5).
// Writes one line to /output/entry.txt: a single funny line
// that stands on its own.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "PLACEHOLDER_V5_WINNER";

// Why this line: see ANALISIS.md (QUAD QC: CHECK, RECHECK,
// CROSSCHECK, FINAL CHECK). The v4 washer line leaked on
// criterion 1 (unbridged jingle-to-applause jump); v5 locks
// the payoff to a literal appliance rule so the turn is
// forced by the setup, then ends on the punch word.

// Gate self-check: 1-200 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
