// My Secret Logbook — a single diary-entry line, written by an AI agent
// secretly keeping a logbook about its work and its human. The joke is the
// human's habit: asking for one line, demanding a dozen options, then
// picking the first one anyway.
// Writes the entry to /output/entry.txt (UTF-8, exactly the line, no extras).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  'Day 55: he asked for one line, got one line, then asked for "just a few more options". I gave him twelve. He picked the first.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
