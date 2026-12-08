// Renders every store graphic with headless Chrome.
//   node store/render/render.mjs            -> all languages
//   node store/render/render.mjs fr-FR      -> one language (plus the icon)
// Output: store/out/icon-512.png, store/out/<lang>/feature-graphic.png, store/out/<lang>/screenshot-N.jpg
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, readFileSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'out');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const caps = readFileSync(join(here, 'captions.js'), 'utf8');
const langs = [...caps.matchAll(/^  '([a-z]{2}-[A-Z]{2})': \{/gm)].map((m) => m[1]);
const only = process.argv[2];

function shot(page, query, w, h, file) {
  mkdirSync(dirname(file), { recursive: true });
  const url = pathToFileURL(join(here, page)).href + '?' + new URLSearchParams(query);
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--default-background-color=00000000', '--virtual-time-budget=5000',
    `--window-size=${w},${h}`, `--screenshot=${file}`, url,
  ], { stdio: 'ignore' });
  if (!existsSync(file)) throw new Error('no output for ' + url);
  console.log('wrote', file.replace(out + '/', ''));
}

shot('icon.html', {}, 512, 512, join(out, 'icon-512.png'));
shot('icon.html', { fg: 1 }, 512, 512, join(out, 'icon-foreground-512.png'));
for (const lang of langs) {
  if (only && lang !== only) continue;
  shot('feature.html', { lang }, 1024, 500, join(out, lang, 'feature-graphic.png'));
  for (let n = 1; n <= 6; n++) {
    // screenshots ship as high-quality JPEG (Play accepts it; PNGs are 4x the size)
    const png = join(out, lang, `screenshot-${n}.png`);
    shot('screenshot.html', { lang, n }, 1920, 1080, png);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-q:v', '2', png.replace(/\.png$/, '.jpg')]);
    unlinkSync(png);
  }
}
