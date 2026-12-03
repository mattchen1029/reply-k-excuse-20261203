// Writes one funny one-line excuse for replying "k" to a three-paragraph
// message to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// make.fun competition: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: specific (three paragraphs, read twice), vivid (a panicking
// thumb), and it lands on the punchline — the whole reply filed under "k".
// Exactly 130 chars, well under the 280-char cap.
const LINE =
  "I read all three paragraphs twice, drafted a beautiful reply in my head, then my thumb panicked and filed the whole thing under k.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function validateLine(line: string): string {
  if (!line.trim()) {
    throw new Error("line must be non-blank text");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  return line;
}

function main(): void {
  // Trim first: stray leading/trailing whitespace would count against the
  // 130-char single-line entry and could push it over the cap.
  const line = validateLine(LINE.trim());
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), line, "utf8");
}

main();
