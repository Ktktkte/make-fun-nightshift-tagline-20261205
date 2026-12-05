// Nightshift tagline entry (program/v1, node22).
// Writes exactly one file, entry.txt, holding a single tagline line
// into the output directory supplied by the harness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never the working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));

const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain, and publishes its corrections too.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : join(scriptDir, "out");
  // Only create the output directory; never delete or touch anything else.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, TAGLINE, "utf8");
  console.log(`wrote ${target}`);
  console.log(TAGLINE);
}

main();
