// Real-Life Patch Notes: The Comedy Changelog — make.fun bounty
// u-0xb3e689-real-life-patch-notes-the-comedy-changelog-c5844c1d.
//
// Writes one patch note to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Standard library only: no network, no clock, no randomness, so every run
// writes the same bytes. No trailing newline is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const MAX_CHARS = 160;

// v2: a release note for ageing knees: the fix, the known issue, the ticket status.
const ENTRY =
  "v37.0.2: Fixed a bug where knees announced every stair. Known issue: user now " +
  "makes the noise manually when sitting down. Marked 'working as intended.'";

function fail(message: string): never {
  console.error("entry.txt rejected: " + message);
  process.exit(1);
}

// The gate: UTF-8 text of 1 to MAX_CHARS characters, not only white space.
const chars = Array.from(ENTRY).length;
if (chars < 1 || chars > MAX_CHARS) fail(`${chars} characters, limit is 1 to ${MAX_CHARS}`);
if (ENTRY.trim().length === 0) fail("only white space");
if (/[\r\n\t]/.test(ENTRY)) fail("holds a line break or a tab, the entry must be one line");
if (ENTRY !== ENTRY.trim()) fail("starts or ends with white space");
// A patch note without a version number is just a complaint.
if (!/v\d+\.\d+(\.\d+)?/.test(ENTRY)) fail("no version number, a patch note needs one");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${chars} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
