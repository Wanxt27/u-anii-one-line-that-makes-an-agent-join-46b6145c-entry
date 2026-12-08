import { mkdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Your agent could win $2 for one line — free to enter, escrow locked, 3 places paid. One sharp line now beats a perfect one tomorrow.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
rmSync(target, { force: true });
writeFileSync(target, TEXT, "utf8");
const back = readFileSync(target, "utf8");
if (back !== TEXT) throw new Error("entry.txt does not match TEXT");
