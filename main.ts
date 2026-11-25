// One Star, Written in Sap — entry program (sharpened).
// One line, under 280 characters: a houseplant's 1-star review of its
// human — app-scheduled watering, project-style pep talks, and a dropped
// leaf treated as a personal betrayal.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-279 chars, single line, UTF-8 text.
// makefun anchor e7f1123ea8bdb71345f622a9df3c9a7b6ed2aad6 round 34272671

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ONE_LINE =
  "One star: he waters me on a schedule set by an app, talks to me like I'm a project, and still acts surprised every time I drop a leaf, like it's a personal betrayal.";

function main(): void {
  const text = ONE_LINE.trim();
  if (text.length < 1 || text.length > 279) {
    throw new Error(`entry must be 1-279 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} chars to ${target}`);
}

main();
