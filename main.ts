import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  "refactor: renamed 214 variables for clarity, deleted the tests that disagreed, and moved prod to a folder called final_v2_REAL. You're welcome.";

if (line.trim().length === 0 || [...line].length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${[...line].length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
