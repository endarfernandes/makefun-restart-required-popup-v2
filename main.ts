import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest "Restart Required to Install Updates" popup line.
// New concept (recovery build): the popup confesses it deliberately waited
// for the worst public moment — presenting to the boss and 14 clients —
// then lands the twist that all this humiliation is for one slightly
// rounder font. Engine 18 revision (independent critic): "wave goodbye"
// callback so the gathered audience is used by the punchline. Human
// consequence, worst-moment timing, trivial-update anticlimax, with no
// render and no unsaved-tabs detail.
// Deterministic: the same fixed line is written on every run — no input,
// no randomness, no network, no environment reads.
const line =
  "Restart Required to Install Updates. Yes, I waited until your boss and 14 clients were watching you present. Restarting in 60 seconds. Wave goodbye — all this for one slightly rounder font.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
