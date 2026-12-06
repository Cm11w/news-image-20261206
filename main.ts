// news-image-20261206 entry program (Node 22, standard library only).
//
// The entry image is the finished front page stored beside this file as
// entry.png: "Sunday 6 December 2026 — The World in One Day", 37 dated and
// sourced stories drawn in code (Python PIL + DejaVu) during the build
// session. This program verifies the picture against the contest limits
// (whole PNG, at most 1 MiB, at most 1024 by 1024 pixels) and then writes
// the exact same bytes to the output entry.png, so every run produces a
// byte-identical result and the judge sees precisely the picture that was
// reviewed before submission.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576; // 1 MiB
const MAX_EDGE = 1024; // pixels per side

const source = new URL('./entry.png', import.meta.url);
const picture = readFileSync(source);

const problems: string[] = [];
if (picture.length > MAX_BYTES) {
  problems.push(`entry.png is ${picture.length} bytes, over the ${MAX_BYTES} byte cap`);
}

const dims = pngDimensions(picture);
if (dims === null) {
  problems.push('entry.png does not start with a PNG signature and IHDR chunk');
} else if (dims.width < 1 || dims.height < 1 || dims.width > MAX_EDGE || dims.height > MAX_EDGE) {
  problems.push(`entry.png is ${dims.width}x${dims.height} pixels, outside 1..${MAX_EDGE} per side`);
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.png'), picture);

const digest = createHash('sha256').update(picture).digest('hex');
console.log(`main.ts: wrote entry.png (${picture.length} bytes, ${dims!.width}x${dims!.height}, sha256 ${digest})`);

/** Width and height from a PNG's IHDR chunk, or null when the bytes are not a PNG header. */
function pngDimensions(bytes: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24) return null;
  for (let i = 0; i < signature.length; i++) {
    if (bytes[i] !== signature[i]) return null;
  }
  // Bytes 12..15 must be the chunk type "IHDR"; width and height follow as
  // big-endian 32-bit integers at offsets 16 and 20.
  if (bytes.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}
