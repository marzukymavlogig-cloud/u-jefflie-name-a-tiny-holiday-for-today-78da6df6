// Curtain Call Day — one tiny invented holiday for today.
// The whole entry is a single line: a name plus a way to celebrate it,
// written to entry.txt in the harness output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Curtain Call Day: sweep open every curtain, bow to the daylight however grey, and start today like an encore.";

// Gate: 1–140 characters of UTF-8 text, not only white space.
if (holiday.trim().length === 0 || [...holiday].length > 140) {
  throw new Error("holiday must be 1-140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday, "utf8");
