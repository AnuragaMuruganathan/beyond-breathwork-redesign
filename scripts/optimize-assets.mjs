import sharp from 'sharp';
import { readdir, copyFile, mkdir } from 'fs/promises';
import { join, parse } from 'path';

const SRC = 'assets-original';
const OUT = 'public/assets';

const sizes = {
  'logo.png': { width: 512, quality: 90 },
  'ananda-flow.jpeg': { width: 1600, quality: 80 },
  'breathwork-meditation.jpg': { width: 1200, quality: 80 },
  'testimonial-jacyn.jpg': { width: 200, quality: 80 },
  'testimonial-annemarie.jpg': { width: 200, quality: 80 },
  'testimonial-jayshine.jpg': { width: 200, quality: 80 },
};

async function main() {
  await mkdir(OUT, { recursive: true });

  for (const [file, { width, quality }] of Object.entries(sizes)) {
    const input = join(SRC, file);
    const { name } = parse(file);
    const output = join(OUT, `${name}.webp`);
    try {
      await sharp(input)
        .resize(width, undefined, { withoutEnlargement: true })
        .webp({ quality })
        .toFile(output);
      console.log(`Optimized ${file} -> ${output}`);
    } catch (err) {
      console.error(`Failed ${file}:`, err.message);
    }
  }

  // Copy video
  try {
    await copyFile(join(SRC, 'hero-video.mp4'), join(OUT, 'hero-video.mp4'));
    console.log('Copied hero-video.mp4');
  } catch (err) {
    console.error('Failed to copy video:', err.message);
  }
}

main();
