// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte belongs to its line,
// so the work is done on the raw Buffer and never decoded as text.
// That keeps CR, NUL, BOM (U+FEFF) and multibyte characters intact.

// require() keeps Node from reparsing this file as an ES module,
// which matters on the tiny cases with a 1.5 second cap.
const { readdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const LF_BYTE = 0x0a;

function flipLineOrder(rawBytes: Buffer): Buffer {
  if (rawBytes.length === 0) {
    return Buffer.alloc(0);
  }
  // Record where each line starts. A trailing LF ends the last line,
  // so no extra empty line begins after it.
  const lineStarts: number[] = [0];
  let scanPos = rawBytes.indexOf(LF_BYTE, 0);
  while (scanPos !== -1) {
    if (scanPos + 1 < rawBytes.length) {
      lineStarts.push(scanPos + 1);
    }
    scanPos = rawBytes.indexOf(LF_BYTE, scanPos + 1);
  }
  const endsWithNewline = rawBytes[rawBytes.length - 1] === LF_BYTE;
  const flipped = Buffer.alloc(rawBytes.length + (endsWithNewline ? 0 : 1));
  let writeCursor = 0;
  for (let lineIdx = lineStarts.length - 1; lineIdx >= 0; lineIdx--) {
    const segStart = lineStarts[lineIdx];
    let segEnd: number;
    if (lineIdx + 1 < lineStarts.length) {
      segEnd = lineStarts[lineIdx + 1] - 1; // drop that line's LF
    } else {
      segEnd = endsWithNewline ? rawBytes.length - 1 : rawBytes.length;
    }
    rawBytes.copy(flipped, writeCursor, segStart, segEnd);
    writeCursor += segEnd - segStart;
    flipped[writeCursor] = LF_BYTE;
    writeCursor += 1;
  }
  // Sanity check: every input byte plus one LF per line must be
  // accounted for, otherwise the reversal dropped or added bytes.
  if (writeCursor !== flipped.length) {
    throw new Error(`reversal length mismatch: wrote ${writeCursor} of ${flipped.length}`);
  }
  return flipped;
}

function locateCaseFile(inputDir: string): string {
  const entries = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (entries.length !== 1) {
    throw new Error(`expected exactly one .in file in ${inputDir}, found ${entries.length}`);
  }
  return entries[0];
}

function runReversal(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const caseFile = locateCaseFile(inputDir);
  const caseId = caseFile.slice(0, -".in".length);
  const inputBytes = readFileSync(join(inputDir, caseFile));
  const outputBytes = flipLineOrder(inputBytes);
  writeFileSync(join(outputDir, `${caseId}.out`), outputBytes);
}

runReversal();
