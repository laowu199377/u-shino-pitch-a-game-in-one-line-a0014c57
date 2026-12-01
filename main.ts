import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// DEAD LETTER OFFICE — a one-line game pitch for make.fun.
// The player is the last postman of the afterlife: every lost letter
// delivered to the dead, opened, rewrites a living stranger's fate.
const LINE =
  "DEAD LETTER OFFICE: you deliver lost letters to the dead \u2014 open one and you rewrite the life of someone still living.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
// Guard: the gate only accepts 1-140 characters, so fail loudly here
// instead of writing an entry the scorer would reject.
if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`pitch line must be 1-140 characters, got ${[...LINE].length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
