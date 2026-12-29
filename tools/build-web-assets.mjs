// Second half of `npm run build:web`: copy the ROM assets (public/mk64), the HD tiers (public/mk64-hd: 2x, 4x and
// the manifest), the Wii 3D karts / Lakitu (public/wii) and the 3D title's still (public/title3d) into
// website/public/play, so the hosted game has the same resolutions and 3D mode as the desktop apps.
// Every PNG gets a lossless WebP beside it (the same pixels, about 30% smaller), which the hosted build asks for (hd.js
// picture()); the PNGs stay for pages that are still open in an older version. Needs cwebp (brew install webp).
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { execFile, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { promisify } from 'node:util';

const out = new URL('../website/public/play/', import.meta.url);
const pub = new URL('../public/', import.meta.url);
// Skip submodule .git files so they aren't deployed.
const filter = (src) => !/[\\/]\.git$/.test(src);
for (const dir of ['mk64', 'mk64-hd', 'wii', 'title3d']) {
  rmSync(new URL(dir, out), { recursive: true, force: true });
  cpSync(new URL(dir, pub), new URL(dir, out), { recursive: true, filter });
}

try { execFileSync('cwebp', ['-version'], { stdio: 'ignore' }); } catch { console.error('cwebp is missing: brew install webp'); process.exit(1); }
const cache = fileURLToPath(new URL('../node_modules/.cache/webp/', import.meta.url));   // by contents: only new pictures take time
mkdirSync(cache, { recursive: true });
const pngs = ['mk64', 'mk64-hd', 'title3d'].flatMap(dir => {
  const top = fileURLToPath(new URL(dir, out));
  return readdirSync(top, { recursive: true }).filter(f => f.endsWith('.png')).map(f => join(top, f));
});
let before = 0, after = 0;
const queue = [...pngs], run = promisify(execFile);
await Promise.all(Array.from({ length: availableParallelism() }, async (_, worker) => {
  for (let png; (png = queue.pop());) {
    const bytes = readFileSync(png), kept = join(cache, createHash('sha256').update(bytes).digest('hex') + '.webp');
    if (!existsSync(kept)) {
      const made = `${kept}.${process.pid}-${worker}`;
      await run('cwebp', ['-quiet', '-lossless', '-exact', '-m', '6', '-q', '100', png, '-o', made]);
      renameSync(made, kept);   // whole at once; the same picture can be in two folders
    }
    cpSync(kept, png.replace(/png$/, 'webp'));
    before += bytes.length; after += readFileSync(kept).length;
  }
}));
const m = JSON.parse(readFileSync(new URL('mk64-hd/manifest.json', pub), 'utf8'));
console.log(`${Object.keys(m.files).length} HD textures (tiers ${m.tiers}) + public/mk64, wii, title3d -> website/public/play`);
console.log(`${pngs.length} pictures as WebP: ${(before / 1e6).toFixed(1)} -> ${(after / 1e6).toFixed(1)} MB`);
