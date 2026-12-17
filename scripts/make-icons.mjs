// Renders the app icon (assets/icon.svg) into every size the web app and
// the Android app need. Run with: npm run icons
import sharp from 'sharp';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const path = (p) => fileURLToPath(new URL(p, root));
const svg = readFileSync(path('assets/icon.svg'), 'utf-8');

const MARK = '<g id="mark" transform="rotate(-8 512 540)">';
const scaled = (input, s) =>
  input.replace(MARK, `<g id="mark" transform="translate(512 512) scale(${s}) translate(-512 -512) rotate(-8 512 540)">`);

const markOnly = svg
  .replace(/<rect width="1024" height="1024"[^>]*\/>/, '')
  .replace(/<g fill="#141210" opacity="0.14">[\s\S]*?<\/g>/, '');

mkdirSync(path('public/icons'), { recursive: true });

const png = (input, size) => sharp(Buffer.from(input)).resize(size, size).png();

// Web app / PWA
await png(svg, 192).toFile(path('public/icons/icon-192.png'));
await png(svg, 512).toFile(path('public/icons/icon-512.png'));
await png(svg, 180).toFile(path('public/icons/apple-touch-icon.png'));
writeFileSync(path('public/icons/icon.svg'), svg);

// Maskable: shrink the mark a little so it survives any mask shape.
await png(scaled(svg, 0.82), 512).toFile(path('public/icons/maskable-512.png'));

// Sources for @capacitor/assets (Android launcher icons + splash screens)
mkdirSync(path('assets'), { recursive: true });
await png(svg, 1024).toFile(path('assets/icon-only.png'));
await png(scaled(markOnly, 0.62), 1024).toFile(path('assets/icon-foreground.png'));
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#C6F432' } })
  .png()
  .toFile(path('assets/icon-background.png'));

const splash = (bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2732 2732"><rect width="2732" height="2732" fill="${bg}"/>` +
  `<g transform="translate(1366 1366) scale(0.9) translate(-512 -512)">${svg.replace(/^<svg[^>]*>/, '').replace('</svg>', '')}</g></svg>`;
await sharp(Buffer.from(splash('#F3EEE3'))).png().toFile(path('assets/splash.png'));
await sharp(Buffer.from(splash('#13120F'))).png().toFile(path('assets/splash-dark.png'));

console.log('Icons written.');
