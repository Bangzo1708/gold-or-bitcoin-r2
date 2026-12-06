// Gold or Bitcoin: One Line, One Year Out — ronde 2 entry.
//
// The line: Bitcoin wins on the issuance crossover. After the 2024 halving,
// Bitcoin's new supply grows ~0.8% a year, while gold's above-ground stock
// grows ~1.6% a year (World Gold Council: 3,672t mined in 2025 against
// ~222,600t ever mined). The asset marketed as "scarce" is now out-scarced
// by the asset it was meant to replace — volatility acknowledged, pick kept.
//
// Deterministic: no network, no clock, no randomness. Writes exactly one
// line of UTF-8 text (1-140 chars, no trailing newline) to entry.txt in the
// output directory (default /output; override with argv[2] or OUTPUT_DIR
// for local testing), then self-checks what it wrote.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin: new supply grows ~0.8% a year, slower than gold\u2019s ~1.6% \u2014 volatile, yes, but it now out-scarces gold, so it holds value better.";

// Fail fast: validate the constant before anything touches the disk, so a
// bad line can never be written and then merely reported afterwards.
{
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`ENTRY invalid: ${chars} chars, must be 1-140`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r") || ENTRY.trim() === "") {
    throw new Error("ENTRY invalid: must be one non-blank line");
  }
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

const written = readFileSync(outFile, "utf8");
const chars = [...written].length;
if (written !== ENTRY) {
  throw new Error("self-check failed: file content differs from ENTRY");
}
if (chars < 1 || chars > 140) {
  throw new Error(`self-check failed: ${chars} chars, must be 1-140`);
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("self-check failed: entry must be a single line");
}
if (written.trim() === "") {
  throw new Error("self-check failed: entry must not be only whitespace");
}
console.log(`wrote ${outFile} (${chars} chars)`);
