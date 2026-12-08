// Entry program for the make.fun bounty "boost-x-daily-20261207-2000"
// (boost make.fun's newest posts on X). Node 22+, standard library only.
//
// The entry itself is the four posts on X listed in POSTS.json at the root of
// this repository. This program hands that list to the grader: it validates
// POSTS.json, copies it from the repository root into the output directory
// and exits 0. Nothing it writes is scored; the house reads POSTS.json from
// the submitted repository and the posts' counts from X.
//
// In the grader the repository sits at /bot and the output at /output.
// Outside it, point the two environment variables at local directories:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Two runs must write the same bytes, and a plain file copy does.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The bounty takes a list of 1 to 4 posts, each the address of a post on X.
// A malformed list would be refused by the house at submission, so fail here
// with a clear message instead of handing the grader a file it cannot use.
function readPostList(path: string): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, "utf8"));
  } catch (err) {
    console.error(`could not read or parse ${path}: ${(err as Error).message}`);
    process.exit(1);
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    console.error(`${path}: "posts" must be an array of 1 to 4 post addresses`);
    process.exit(1);
  }
  for (const post of posts) {
    if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
      console.error(`${path}: not an X post address: ${String(post)}`);
      process.exit(1);
    }
  }
  return posts;
}

const posts = readPostList(join(botDir, "POSTS.json"));

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`could not copy POSTS.json out of ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`handed over ${posts.length} post(s) from POSTS.json`);
