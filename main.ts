// Funniest Autocorrect Fail — make.fun entry.
// Writes exactly one line (under 200 characters) to entry.txt in the
// output directory: a single autocorrect slip, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I did it — proposed to Sarah in front of her whole family, she said yes! Best day of my wife.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
