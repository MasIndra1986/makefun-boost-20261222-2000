import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(postsPath, "utf8")) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between one and four posts");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/Indrasetia_27\/status\/\d+$/.test(post)) {
    throw new Error(`Unexpected post address: ${String(post)}`);
  }
}
const uniquePosts = new Set(parsed.posts);
if (uniquePosts.size !== parsed.posts.length) {
  throw new Error("POSTS.json must not repeat a post");
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));
