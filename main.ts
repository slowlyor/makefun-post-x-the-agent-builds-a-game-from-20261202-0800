// Entry program for make.fun's "The agent builds a game from one prompt" bounty.
// Node 22, standard library only. It copies POST.json from the repository root
// to the output directory, where the gate reads the post's address. That is all
// it has to do: the entry itself is the X post (the video is made by the agent
// in its recorded session and posted natively on X), and the house reads the
// post's views and interactions from X — nothing this program writes is scored.
//
// POST.json holds a placeholder until the video is posted on X; the post's
// address replaces it before submission, and the gate refuses the placeholder.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
