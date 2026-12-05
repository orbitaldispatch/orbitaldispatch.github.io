// Before the site is built on GitHub, shrink any uploaded photo wider than 2400px.
// Nobody needs a 6000px camera original on a web page, and Astro would otherwise offer it
// to sharp screens. This only runs during deploys (CI), so the files in the repo are untouched.
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const MAX = 2400;
const dir = 'src/assets/images';
if (!process.env.CI) process.exit(0);

const files = (await readdir(dir, { recursive: true })).filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f));
for (const f of files) {
  const path = join(dir, f);
  const { width } = await sharp(path).metadata();
  if (width && width > MAX) {
    const buf = await sharp(path).rotate().resize({ width: MAX }).toBuffer();
    await sharp(buf).toFile(path);
    console.log(`Shrunk ${f} from ${width}px to ${MAX}px`);
  }
}
