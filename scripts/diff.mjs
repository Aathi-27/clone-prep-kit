#!/usr/bin/env node
// Pixel diff between two screenshots. Usage:
//   node scripts/diff.mjs shots/desktop-1440.png shots/target-desktop-1440.png [out.png]
import fs from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const [, , leftPath, rightPath, outPath] = process.argv;
if (!leftPath || !rightPath) {
  console.error('usage: node scripts/diff.mjs <ours.png> <theirs.png> [diff.png]');
  process.exit(2);
}

const left = PNG.sync.read(fs.readFileSync(leftPath));
const right = PNG.sync.read(fs.readFileSync(rightPath));
const width = Math.min(left.width, right.width);
const height = Math.min(left.height, right.height);

const crop = (png) => {
  const out = new PNG({ width, height });
  PNG.bitblt(png, out, 0, 0, width, height, 0, 0);
  return out;
};

const a = crop(left);
const b = crop(right);
const diff = new PNG({ width, height });
const mismatched = pixelmatch(a.data, b.data, diff.data, width, height, { threshold: 0.1, includeAA: false });
const ratio = mismatched / (width * height);

if (outPath) fs.writeFileSync(outPath, PNG.sync.write(diff));

console.log(JSON.stringify({
  left: leftPath,
  right: rightPath,
  size: `${width}x${height}`,
  sizeMismatch: left.width !== right.width || left.height !== right.height,
  mismatchedPixels: mismatched,
  mismatchRatio: Number(ratio.toFixed(5)),
  diffImage: outPath ?? null,
}, null, 2));

process.exit(ratio > 0.02 ? 1 : 0);
