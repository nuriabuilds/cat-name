// Your Cat's Name and Why It's Called That: One Line — entry program (Node 22, standard library only).
// It writes one line of plain text, the cat's name and why it is called that, to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "My cat's name is Wifi, because the moment he walks in, everything else in the house stops working.";

// The gate: /output/entry.txt must hold 1 to 280 characters of plain text.
if (line.length < 1 || line.length > 280) {
  throw new Error(`main.ts: entry line is ${line.length} characters, but the gate takes 1 to 280`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
