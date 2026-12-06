// One Line, No Mercy: Roast Your Wi-Fi — a make.fun entry.
// The roast: full bars, zero internet, and one cursed corner
// of the flat where the signal deigns to exist.
// A tiny program that writes the roast to
// $MAKEFUN_OUTPUT_DIR/entry.txt for the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My Wi-Fi shows full bars and zero internet — a motivational poster with a router attached, and it only works when I stand in the one cursed corner of the flat, on one leg.";
const MAX_CHARS = 180;

const text = LINE.trim();
if (text.length < 1 || text.length > MAX_CHARS || text.includes("\n")) {
  throw new Error(`entry must be one line of 1-${MAX_CHARS} characters, got ${text.length}`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} characters)`);
