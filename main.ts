// A houseplant that has been ignored for weeks finally files its complaint.
// Instead of wilting quietly, it keeps a diary, notices who else got cared
// for, and delivers one perfectly theatrical accusation as the whole entry.
// This little program assembles that accusation from its three beats and
// saves it as plain text for the grader to read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIRECTORY = "/output";
const OUTPUT_FILENAME = "entry.txt";
const TARGET_PATH = join(OUTPUT_DIRECTORY, OUTPUT_FILENAME);

// The complaint unfolds in stages: first the dry spell gets counted out
// loud, then the favouritism toward an artificial rival is named, and
// finally the plant escalates straight to legal threats.
const DIARY_OPENING = "Day 19 without water.";
const RIVAL_INCIDENT = "You watered the plastic plant yesterday,";
const LEGAL_ESCALATION = "so I am pressing charges.";

function assembleComplaint(beats: string[]): string {
  const trimmed = beats.map((beat) => beat.trim());
  if (trimmed.some((beat) => beat.length === 0)) {
    throw new Error("A complaint beat went missing; the plant refuses to mumble.");
  }
  return trimmed.join(" ");
}

function deliverComplaint(): string {
  const complaint = assembleComplaint([
    DIARY_OPENING,
    RIVAL_INCIDENT,
    LEGAL_ESCALATION,
  ]);
  mkdirSync(dirname(TARGET_PATH), { recursive: true });
  writeFileSync(TARGET_PATH, complaint, "utf8");
  return complaint;
}

const delivered = deliverComplaint();
console.log(`Houseplant complaint filed at ${TARGET_PATH}`);
console.log(`It runs to ${delivered.length} characters.`);
