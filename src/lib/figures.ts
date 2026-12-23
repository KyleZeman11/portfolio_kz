// Post-processes the HTML of a project write-up (no extra dependencies).
// - Adds width and height from each image file, so the page does not jump while images load.
// - Lazy-loads every figure.
// - Wraps each figure in a link to the full-size file, so drawings can be opened and zoomed.
//   An image that is already a link (e.g. the keel poster) keeps its own link.
// - Stops the build if a figure or cover file is missing, so a mistyped path never goes live.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

type Size = { width: number; height: number } | null;
const cache = new Map<string, Size>();

// Reads pixel size from a PNG or JPEG header. Returns null for anything else.
function imageSize(file: string): Size {
  if (cache.has(file)) return cache.get(file)!;
  let size: Size = null;
  try {
    const b = readFileSync(file);
    if (b.readUInt32BE(0) === 0x89504e47) {
      size = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) {
          i++;
          continue;
        }
        const marker = b[i + 1];
        // SOF0 to SOF15, except DHT (C4), JPG (C8) and DAC (CC), hold the frame size
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          size = { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
          break;
        }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch {
    size = null;
  }
  cache.set(file, size);
  return size;
}

// Pixel size of an image in public/, given its site path (e.g. "/images/projects/x/cover.png").
export function publicImageSize(src: string): Size {
  if (!src.startsWith('/')) throw new Error(`Image path must start with "/": ${src}`);
  // Every folder and file name must match exactly: Windows ignores upper and lower case, Vercel does not.
  let file = join(process.cwd(), 'public');
  for (const part of decodeURIComponent(src).split('/').filter(Boolean)) {
    if (!existsSync(file) || !readdirSync(file).includes(part)) throw new Error(`Image not found: public${src}`);
    file = join(file, part);
  }
  return imageSize(file);
}

export function enhanceFigures(html: string): string {
  return html.replace(/(<a\b[^>]*>\s*)?<img\b((?:"[^"]*"|[^">])*?)\s*\/?>/g, (_match, linkOpen: string | undefined, attrs: string) => {
    const src = /\ssrc="([^"]+)"/.exec(attrs)?.[1] ?? '';
    let extra = ' loading="lazy" decoding="async"';
    if (src && !/^(https?:|data:)/.test(src) && !/\swidth=/.test(attrs)) {
      const size = publicImageSize(src);
      if (size) extra += ` width="${size.width}" height="${size.height}"`;
    }
    const img = `<img${attrs}${extra}>`;
    if (linkOpen) return linkOpen + img;
    return src ? `<a class="figure-link" href="${src}">${img}</a>` : img;
  });
}
