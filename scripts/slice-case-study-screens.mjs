// Cuts the full-page case study screenshots into short WebP slices for the
// scrolling laptop and phone mockups on /projects/[slug].
//
//   npm install --no-save sharp
//   node scripts/slice-case-study-screens.mjs            all projects
//   node scripts/slice-case-study-screens.mjs heroes     one project folder
//
// Reads  public/images/case-studies/<project>/site-{desktop,mobile}-full.jpg
// Writes public/images/case-studies/<project>/scroll/{desktop,mobile}-<n>.webp
//
// Run it whenever a full-page screenshot is added or replaced. Sizes live in
// src/lib/device-slices.json, which CaseStudy.tsx reads too.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = path.join(root, 'public/images/case-studies');
const config = JSON.parse(readFileSync(path.join(root, 'src/lib/device-slices.json'), 'utf8'));

let sharp;
try {
  sharp = createRequire(import.meta.url)('sharp');
} catch {
  console.error('sharp is missing. Run: npm install --no-save sharp');
  process.exit(1);
}

const only = process.argv.slice(2);
const projects = readdirSync(base, { withFileTypes: true })
  .filter((d) => d.isDirectory() && (only.length === 0 || only.includes(d.name)))
  .map((d) => d.name);
if (projects.length === 0) {
  console.error(`No matching folder in ${base}`);
  process.exit(1);
}

for (const project of projects) {
  const out = path.join(base, project, 'scroll');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  for (const [device, { width, sliceHeight, overlap }] of Object.entries(config)) {
    const source = path.join(base, project, `site-${device}-full.jpg`);
    if (!existsSync(source)) continue;
    const meta = await sharp(source).metadata();
    // Same rounding as sliceScreen() in CaseStudy.tsx, so the counts agree.
    const height = Math.round((meta.height * width) / meta.width);
    const resized = await sharp(source).resize(width, height, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });

    // Each slice repeats the first few rows of the next one, which is drawn over
    // them, so no hairline shows between slices at fractional sizes.
    const sizes = [];
    for (let top = 0, n = 0; top < height; top += sliceHeight, n++) {
      const { size } = await sharp(resized.data, { raw: resized.info })
        .extract({ left: 0, top, width, height: Math.min(sliceHeight + overlap, height - top) })
        .webp({ quality: 76, effort: 6, smartSubsample: true })
        .toFile(path.join(out, `${device}-${n}.webp`));
      sizes.push(size);
    }
    const kb = (n) => `${Math.round(n / 1024)} KB`;
    console.log(`${project} ${device}: ${sizes.length} slices, first ${kb(sizes[0])}, total ${kb(sizes.reduce((a, b) => a + b, 0))}`);
  }
}
