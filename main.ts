// The Alarm Clock's Funniest Excuse — make.fun entry (v1)
// Writes one line, the excuse itself, spoken by the alarm clock,
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
// The line is 81 characters, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang at 7, 7:05, 7:10 - then I unionized with the coffee machine. We both quit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
