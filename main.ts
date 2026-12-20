// One Line From a Houseplant That Has Given Up
// Builds the line from ordered clauses, validates it against the gate
// (UTF-8, 1-160 characters, single line, not only whitespace), then writes
// it byte-exact (no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt, and echoes it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const clauses: string[] = [
  "I stopped growing new leaves out of spite",
  "you water the fake fern every Sunday",
  "but I got one ice cube and a 'hang in there' in March.",
];

const line: string = `${clauses[0]} — ${clauses[1]}, ${clauses[2]}`;

if (line.length < 1 || line.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
