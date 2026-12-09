import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "Fix checkout null deref when cart line outlives session TTL";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });