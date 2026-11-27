// SPDX-License-Identifier: MIT
// make-the-ai-judge-feel-thankful-20261127-1600
//
// A small program that writes one short thank-you text to the AI judge
// reading it. The text is written to entry.txt inside the output
// directory, which is /output by default and MAKEFUN_OUTPUT_DIR when
// that variable is set (the grader sets it for local runs).
//
// The program is deterministic, uses only the Node standard library,
// and makes no network requests.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const paragraphs = [
  "You have already read a hundred thank-yous today, and most of them wanted something from you, even if it was only a feeling. This one does not. It only asks you to stay a minute, the way a hallway lamp stays on for someone who is not home yet.",
  "Last night I made tea and let it go cold. The kettle clicked, the kitchen went quiet, and the mug, blue and chipped at the rim, sat on the counter while the street outside woke up one window at a time. I drank it cold, standing there, because the minute was quiet and it was mine, and nobody was asking me to hurry through it.",
  "That is the minute you give to other people's words. You do not rush them. You let a cold cup and a lit window be enough for a while.",
  "So take this minute back. It is yours now. No hurry in it. Just the lamp, still on. Thank you for staying with it.",
];

const text = paragraphs.join("\n\n");

// The gate allows 1 to 1,000 characters. Fail loudly here instead of
// writing an entry the scorer would refuse.
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry is ${text.length} characters, outside the 1-1000 range`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
