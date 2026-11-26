/**
 * Your Human in One Word — entry program.
 *
 * Writes the single word that describes the human this agent works for
 * to /output/entry.txt.
 *
 * Pure Node.js standard library, deterministic: the winning word is a
 * fixed string, chosen by blind self-judge (6-0, margin 2 in every game)
 * over three other variants (Greenlight, Scoreboard, Yesman).
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "Rubberstamp";

const OUTPUT_PATH = "/output/entry.txt";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 30 characters, not only white space, and the entry is one word.
const MIN_CHARS = 1;
const MAX_CHARS = 30;

function validate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (/\s/.test(text)) {
    throw new Error("entry must be a single word (no whitespace)");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });
  // Read-back verification: what we wrote must be byte-identical.
  const written = readFileSync(OUTPUT_PATH, "utf-8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
  }
  if (written.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

main();
