// Turns every file of photos-src/ into warm-graded, responsive WebP files,
// then refreshes src/data/photos.json, CREDITS.md and public/og.jpg.
// Run with `npm run photos`.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const source = root('photos-src');
const target = root('public/images');
const WIDTHS = [480, 960, 1920];

/** One shared grade keeps photos from different authors in the same warm mood. */
const grade = (image) => image.modulate({ saturation: 0.86 }).linear([1.025, 1, 0.945], [0, 0, 0]);

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

const manifest = {};
for (const file of readdirSync(source).filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name)).sort()) {
  const name = parse(file).name;
  const input = sharp(`${source}/${file}`).rotate();
  const { autoOrient } = await input.metadata();
  const { width: fullWidth, height: fullHeight } = autoOrient;
  const widths = [...new Set(WIDTHS.map((width) => Math.min(width, fullWidth)))];
  for (const width of widths) {
    await grade(input.clone().resize({ width })).webp({ quality: 74 }).toFile(`${target}/${name}-${width}.webp`);
  }
  const largest = widths.at(-1);
  manifest[name] = { widths, width: largest, height: Math.round((fullHeight * largest) / fullWidth) };
}
writeFileSync(root('src/data/photos.json'), `${JSON.stringify(manifest, null, 2)}\n`);

// Social share image, taken from the hero photo.
await grade(sharp(`${source}/hero.jpg`).resize(1200, 630)).jpeg({ quality: 82 }).toFile(root('public/og.jpg'));

const credits = JSON.parse(readFileSync(root('src/data/credits.json'), 'utf8'));
const rows = Object.entries(credits)
  .filter(([name]) => manifest[name])
  .map(([name, c]) => `| \`${name}\` | [${c.title.replaceAll('|', '/')}](${c.source}) | ${c.author} | [${c.license}](${c.license_url || c.source}) | ${c.via} |`);
writeFileSync(
  root('CREDITS.md'),
  `# Photo credits

**These are illustrative images. They are not the work of the studio**, and they do not
show the "Concept" projects described on the site. Nobody credited here endorses the studio.

All photos were resized, converted to WebP and colour-graded (warmer, less saturated).
Graded versions of CC BY-SA photos remain under the same CC BY-SA licence.
\`public/og.jpg\` is a cropped version of \`hero\`.

| File | Original | Author | Licence | Source |
|---|---|---|---|---|
${rows.join('\n')}
`,
);
console.log(`${Object.keys(manifest).length} photos optimised`);
