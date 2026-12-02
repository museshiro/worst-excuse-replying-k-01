// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes the single winning one-line excuse to /output/entry.txt.
// Deterministic: the same line on every run, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I drafted a real reply, three paragraphs of my own, then my phone autocorrected the whole thing into k and honestly the phone knew me better than I did.";

// The gate requires 1–280 UTF-8 characters, one line, not only whitespace.
// Fail loudly instead of writing an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 280 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line invalid: ${[...LINE].length} chars`);
}

const outDir = "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch {
  // Fallback only if the absolute output dir is unavailable: relative output.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
}
