// Drama Queen Houseplant — make.fun entry
// Writes the single most dramatic line an unwatered houseplant could say
// to /output/entry.txt. Node 22, stdlib only, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, in the plant's own deadpan voice: a dated logbook entry that
// opens with the neglect, names the betrayal (the plastic plant got water),
// and ends on an open accusation with a turn.
const LINE =
  "Day 19 without water. You watered the plastic plant yesterday, so I am pressing charges.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
