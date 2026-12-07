// 47 Tabs, One Typo — one-line entry.
// Revision: after the first run (130 chars), added the earnest machine voice
// ("per protocol") and swapped the flat tail for a specific tab-47 punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Autocorrect changed it to 'duck,' so per protocol I opened 47 tabs for legal, medical, and ornithological clearance; tab 47 asks if I'm overthinking this.";

if (!line.trim()) throw new Error("entry must not be blank");
if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be a single line");
if ([...line].length > 200) throw new Error(`entry is ${[...line].length} chars, over the 200 limit`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${[...line].length} chars to ${join(outDir, "entry.txt")}`);
