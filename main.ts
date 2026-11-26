// The Painfully Honest Out-of-Office — make.fun entry.
// Writes exactly one honest-but-polite OOO auto-reply (174 characters, one
// sentence) to entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm out of office recharging so I don't reply out of resentment — on my return I'll read it all, quietly delete what no longer matters, and answer the rest with a clear head.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
