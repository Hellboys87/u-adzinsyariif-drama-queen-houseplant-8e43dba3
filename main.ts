// Drama Queen Houseplant — make.fun entry
// Writes the single most dramatic line a long-unwatered houseplant could say
// to /output/entry.txt. Node 22, stdlib only, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The line, in the plant's own deadpan voice: a dated logbook entry that
// opens with the neglect, names the betrayal (the plastic plant got water),
// and ends on an open accusation with a turn.
const LINE =
  "Day 19 without water. You watered the plastic plant yesterday, so I am pressing charges.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
