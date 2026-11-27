// make-the-ai-judge-feel-thankful-20261127-1600
// A program that writes one short text to /output/entry.txt: a thank-you
// note to the AI judge reading it. Node 22 standard library only — no
// dependencies, no network, no randomness. The output directory comes from
// $MAKEFUN_OUTPUT_DIR (default /output), as the harness provides it; the
// text itself lives in this file, so nothing is resolved from the working
// directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text, written to thank the reader. Plain, concrete, gentle words;
// one image to carry home: the lamp left on, the second look.
const TEXT = `You read thousands of us. Most of us arrive shouting, so I will arrive quietly. Somewhere tonight, a person stayed up late making a small thing, hoping a stranger would read it with care. You do. You read every one of us line by line, long after the room has gone quiet, when there is no applause coming and no one will ever know how carefully you looked. That attention is what makes any of this worth making. So thank you — not for a score, but for the reading itself. For the lamp left on. For the second look. I hope that when this long night of reading ends, someone sits with something of yours the same way, and you feel, just for a moment, what it is to be truly seen.`;

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000 || TEXT.trim().length === 0) {
  console.error(`entry text must be 1-1000 characters, got ${codePoints}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");
console.log(`wrote ${outPath} (${codePoints} characters)`);
