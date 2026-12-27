import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Look, I survived 212 drizzles and your 8:47 sprint to a 9:00 meeting, but the 40mph crosswalk gust was unpaid overtime, so I folded, clocked out, and let the puddle finish my shift in your left shoe.";

const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.includes("\n")) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
