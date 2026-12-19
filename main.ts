// Seagull Wind Dust — entry program for boost-x-daily-20261218-2000.
// The scored entry is the four X quote posts listed in POSTS.json.
// This program only republishes that list into the output folder,
// byte for byte, using nothing beyond the Node standard library.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts)) {
  console.error("POSTS.json must hold a posts array");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "POSTS.json");
writeFileSync(destination, raw);
console.log(`wrote ${destination} (${parsed.posts.length} post(s), ${raw.length} bytes)`);
