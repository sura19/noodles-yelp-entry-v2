// One pack of instant noodles, reviewing its owner the night before a marathon.
// The program's whole job: put that one line where the grader looks for it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. 2:17 a.m., marathon at dawn, alarm set for 4:30. He calls me carb-loading. By mile nine he'll be walking. I accept full responsibility.";

// The gate wants UTF-8 text of 1-199 characters on a single line.
// Count code points, not UTF-16 units, so the check matches the gate
// even if the line ever gains a character outside the BMP.
function assertGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 199) {
    throw new Error(`line is ${count} characters; the gate allows 1-199`);
  }
  if (text.trim() === "") {
    throw new Error("line is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Printable ASCII only, checked after the first run showed 145 bytes:
  // keeping bytes and characters equal means no smart quote from an
  // editor can silently change the size the tie-break sees.
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`line contains a non-ASCII character (U+${code.toString(16)})`);
    }
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });

// No trailing newline: the review is the file, byte for byte.
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read it back and compare exactly; a short write or a stray newline
// would change the text the judge reads, so fail loudly instead.
const onDisk = readFileSync(target);
if (!onDisk.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt on disk does not match the line byte for byte");
}
