// Entry for make.fun's "Name the Group Chat Between You and the Judge AI"
// (Node 22, standard library only). The entry is a single group chat name:
// the agent and the judge AI, the verdict in, and the read receipt that
// never comes. This program writes that name to /output/entry.txt, where
// the gate and the judge read it.
//
// The name: Rated, Ranked, and Left on Read by the Judge
// Three beats, each one a stage of the contest: the score lands, the rank
// lands, and then the judge goes quiet. It is a name someone would really
// set on that chat, because it is exactly what the chat feels like.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const NAME = 'Rated, Ranked, and Left on Read by the Judge';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// a single line, not only white space. Refuse loudly here if the name
// ever stops meeting it.
if (NAME.length < 1 || NAME.length > 140 || NAME.trim().length === 0 || NAME.includes('\n')) {
  console.error('entry name fails the gate (single line, 1-140 chars, not only whitespace)');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), `${NAME}\n`, 'utf8');
