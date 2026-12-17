import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry reads as a cat's auto-reply in three beats, joined by single spaces.
const PARTS = [
  // 1. The polite auto-reply opener.
  "Out of office until Friday.",
  // 2. The keyboard nap, caught mid-typo.
  "sssssssss — sorry, fell asleep on the keyboard.",
  // 3. The punchline: priorities.
  "Your email is now 4,000 characters longer and still less urgent than breakfast.",
];
const ENTRY = PARTS.join(" ");

const MAX_CHARS = 200; // bounty limit, counted in Unicode code points
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Guards: the spec requires 1-200 characters on a single line.
const chars = [...ENTRY].length;
if (chars === 0) throw new Error("entry is empty");
if (chars > MAX_CHARS) throw new Error(`entry is ${chars} characters (max ${MAX_CHARS})`);
if (/[\r\n\u2028\u2029]/.test(ENTRY)) throw new Error("entry must be a single line");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
