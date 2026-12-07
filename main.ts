// The 2027 Chaos Forecast Open —
// u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b
//
// One line, 140 characters or fewer, forecasting how chaotic the 2027
// economic crisis will be: a concrete scene, a number, a thing a
// person would say out loud when it happens. This program writes that
// line, exactly, to <output>/entry.txt. No trailing newline: the file
// holds the line and nothing else, so its character count is the line's
// character count (125).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  `In 2027, oat milk hits $19 a carton, and my neighbour barters his parking spot for eggs and calls it a diversified portfolio.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
