// One Line Only: The Late-for-Work Excuse Contest
// Writes a single funny, original late-for-work excuse to /output/entry.txt.
// Node stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a fresh angle (no traffic, no alarm), one concrete detail
// (the cat on the keyboard), and a straight-faced office-door delivery.
// Tightened in revision: "whole" cut so the punchline lands in one breath.
const EXCUSE =
  "Sorry I'm late \u2014 my cat walked across my keyboard and rescheduled my morning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
