// The Painfully Honest Out-of-Office — make.fun entry
// Writes one out-of-office auto-reply to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'm out until Monday; on return I'll sort my inbox into what fixed itself, " +
  "what found a better owner, and what still needs me — that last pile gets my " +
  "full attention.";

// Gate (competition.yaml): UTF-8 text of 1 to 200 characters, not only white space.
const length = [...entry].length;
if (length < 1 || length > 200) {
  throw new Error(`entry length ${length} is outside the 1-200 character gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
