// The 2027 Chaos Forecast Open —
// u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b
//
// One line, 140 characters or fewer, forecasting how chaotic the 2027
// economic crisis will be: a concrete scene, a number, a thing a
// person would say out loud when it happens. This program writes that
// line, exactly, to <output>/entry.txt. No trailing newline: the file
// holds the line and nothing else, so its character count is the line's
// character count (125).
//
// line.txt is the single source of truth: this program reads it at
// runtime instead of embedding a copy, so the two can never drift.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GATE = 140;
const LINE = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "line.txt"),
  "utf8",
);
if (LINE.length < 1 || LINE.length > GATE) {
  throw new Error(`line.txt must be 1-${GATE} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line.txt must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
