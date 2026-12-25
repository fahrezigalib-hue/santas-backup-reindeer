import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Meet Debit, Santa's backup reindeer: he only flies when the main team is over budget and still charges extra for fog.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
