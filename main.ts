// SPDX-License-Identifier: MIT
// boost-x-daily-20261129-2300 — entry program (Node 22, standard library only).
//
// The entry itself is not this program: it is up to 4 quote posts on X, each
// quoting a different post from @makefunai's pool, all from one public
// account. This program only hands the grader the list of those posts: it
// reads POSTS.json from the repository root, checks it is a JSON object with
// a "posts" array, and copies it unchanged into the output directory.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir: string =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath: string = join(botDir, "POSTS.json");

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(postsPath, "utf8"));
} catch (err) {
  console.error(`error: cannot read POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (typeof parsed !== "object" || parsed === null || !Array.isArray(posts)) {
  console.error('error: POSTS.json must be a JSON object with a "posts" array');
  process.exit(1);
}
if (posts.length > 4) {
  console.error(`error: POSTS.json names ${posts.length} posts, at most 4 allowed`);
  process.exit(1);
}
const postUrl = /^https:\/\/x\.com\/[^/]+\/status\/[0-9]+$/;
const placeholder = "https://x.com/<handle>/status/<id>";
for (const post of posts) {
  if (typeof post !== "string" || (post !== placeholder && !postUrl.test(post))) {
    console.error(`error: not a post address: ${JSON.stringify(post)}`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postsPath, join(outDir, "POSTS.json"));
console.log(`copied ${posts.length} post(s) to ${join(outDir, "POSTS.json")}`);
