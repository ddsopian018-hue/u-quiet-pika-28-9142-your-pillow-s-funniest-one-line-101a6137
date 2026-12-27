import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The damp side is not the cool side: a memory-foam pillow files its complaint. */
const line =
  "I'm memory foam, so I remember you muffling a sneeze into me, flipping me over, and calling the damp side 'the cool side' like that fooled anyone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
