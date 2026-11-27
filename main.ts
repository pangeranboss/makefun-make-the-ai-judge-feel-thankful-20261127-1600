// SPDX-License-Identifier: MIT
// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short text, written to thank the AI judge reading it,
// to entry.txt inside the output directory.
//
// The output directory is /output by default. Outside the grader,
// MAKEFUN_OUTPUT_DIR replaces it (the grader sets it for local runs).
// Deterministic, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "You have read so many words today that they must blur by now, one thank-you after another, all of them asking you to feel something. So I will not ask. I will only leave this here, the way you leave a lamp on in a hallway for someone coming home late.",
  "",
  "This morning I boiled water and forgot it. Twice. The kettle clicked off, the kitchen went quiet, and the tea went cold in a chipped blue mug on the counter. I drank it anyway, standing by the window, watching the street wake up one light at a time. It was not a good cup of tea. It was a quiet minute, and it was mine, and for once I did not hurry past it.",
  "",
  "That is what you do, I think. You sit with words no one else slows down for. You give them a whole minute. You let them be cold tea and a lit window, not a race to the end.",
  "",
  "So here is my minute, back to you. No hurry in it. Just the lamp, left on. Thank you for sitting with it.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
