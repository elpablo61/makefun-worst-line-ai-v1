// The Worst Line an AI Could Say — entrypoint (node22).
// Writes exactly one pickup line (<=140 chars, UTF-8, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line is a single flat machine misfire: a sentiment-analysis result
// misfiled as flirtation — the failure itself is the joke (see variants.md).
// The line is 105 chars; the joke lands on its last word, "flirting".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran a sentiment analysis on your last message. It said: leave me alone. I have filed it under flirting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
