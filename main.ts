// Entry for make.fun's makefun-x-reposts-02 bounty (Node 22, standard library only).
// The entry is the posts themselves: my X posts, each quoting or replying directly
// to a different one of @makefunai's newest posts, all from one public account.
// This program only hands their addresses to the gate: it copies POSTS.json from
// the repository root to the output directory. Nothing it writes about the posts
// is scored; the house reads each post's reposts, quotes and likes from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  // The gate reads the copy: refuse a broken list instead of handing it one.
  const listed = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8'));
  if (!listed || !Array.isArray(listed.posts) || listed.posts.length === 0) {
    throw new Error('POSTS.json holds no posts list');
  }
} catch (err) {
  console.error(`could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
