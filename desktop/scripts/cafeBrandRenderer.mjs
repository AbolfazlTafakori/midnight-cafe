/**
 * Pure Node Zero-Dependency Branded Raster & Icon Renderer for Midnight Cafe (کافه نیمه‌شب)
 *
 * Generates anti-aliased PNG, 24-bit BMP (NSIS sidebar/header), and multi-resolution
 * Windows ICO (BI_RGB DIB <=128 + PNG 256) with zero C++ native binary dependencies.
 */

import zlib from 'node:zlib';

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([lenBuf, combined, crcBuf]);
}

export function encodePng(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter None
    Buffer.from(rgba.buffer, rgba.byteOffset + y * stride, stride).copy(raw, rowStart + 1);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

export function encodeBmp24(width, height, rgba) {
  const unpaddedRow = width * 3;
  const rowStride = Math.ceil(unpaddedRow / 4) * 4;
  const pixelBytes = rowStride * height;
  const fileSize = 54 + pixelBytes;
  const buf = Buffer.alloc(fileSize);

  // BITMAPFILEHEADER (14 bytes)
  buf.write('BM', 0, 'ascii');
  buf.writeUInt32LE(fileSize, 2);
  buf.writeUInt32LE(54, 10);

  // BITMAPINFOHEADER (40 bytes)
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(width, 18);
  buf.writeInt32LE(height, 22);
  buf.writeUInt16LE(1, 26); // planes
  buf.writeUInt16LE(24, 28); // 24-bit BGR
  buf.writeUInt32LE(0, 30); // BI_RGB
  buf.writeUInt32LE(pixelBytes, 34);
  buf.writeInt32LE(2835, 38);
  buf.writeInt32LE(2835, 42);

  // Bottom-up BGR rows
  for (let y = 0; y < height; y++) {
    const srcY = height - 1 - y;
    const dstRow = 54 + y * rowStride;
    for (let x = 0; x < width; x++) {
      const si = (srcY * width + x) * 4;
      const a = rgba[si + 3] / 255;
      const di = dstRow + x * 3;
      // Composite over dark #090D16 if any partial alpha
      buf[di] = Math.round(rgba[si + 2] * a + 22 * (1 - a));     // B
      buf[di + 1] = Math.round(rgba[si + 1] * a + 13 * (1 - a)); // G
      buf[di + 2] = Math.round(rgba[si] * a + 9 * (1 - a));      // R
    }
  }
  return buf;
}

function encodeIcoDibEntry(size, rgba) {
  const dibHeaderSize = 40;
  const xorSize = size * size * 4;
  const andRowStride = Math.ceil(size / 32) * 4;
  const andSize = andRowStride * size;
  const buf = Buffer.alloc(dibHeaderSize + xorSize + andSize);

  buf.writeUInt32LE(dibHeaderSize, 0);
  buf.writeInt32LE(size, 4);
  buf.writeInt32LE(size * 2, 8); // XOR + AND height
  buf.writeUInt16LE(1, 12);
  buf.writeUInt16LE(32, 14);
  buf.writeUInt32LE(0, 16); // BI_RGB
  buf.writeUInt32LE(xorSize + andSize, 20);

  // Bottom-up BGRA pixels
  for (let y = 0; y < size; y++) {
    const srcY = size - 1 - y;
    for (let x = 0; x < size; x++) {
      const si = (srcY * size + x) * 4;
      const di = dibHeaderSize + (y * size + x) * 4;
      buf[di] = rgba[si + 2];
      buf[di + 1] = rgba[si + 1];
      buf[di + 2] = rgba[si];
      buf[di + 3] = rgba[si + 3];

      if (rgba[si + 3] < 128) {
        const andByte = dibHeaderSize + xorSize + y * andRowStride + (x >> 3);
        buf[andByte] |= 1 << (7 - (x & 7));
      }
    }
  }
  return buf;
}

export function encodeIco(frames) {
  // frames: [{ size, rgba }] sorted or any order
  const count = frames.length;
  const dirSize = 6 + count * 16;
  const entries = [];
  let offset = dirSize;

  for (const frame of frames) {
    const { size, rgba } = frame;
    const dataBuf = size >= 256 ? encodePng(size, size, rgba) : encodeIcoDibEntry(size, rgba);
    entries.push({ size, dataBuf, offset });
    offset += dataBuf.length;
  }

  const header = Buffer.alloc(dirSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: ICO
  header.writeUInt16LE(count, 4);

  entries.forEach((entry, idx) => {
    const base = 6 + idx * 16;
    header[base] = entry.size >= 256 ? 0 : entry.size;
    header[base + 1] = entry.size >= 256 ? 0 : entry.size;
    header[base + 2] = 0;
    header[base + 3] = 0;
    header.writeUInt16LE(1, base + 4);
    header.writeUInt16LE(32, base + 6);
    header.writeUInt32LE(entry.dataBuf.length, base + 8);
    header.writeUInt32LE(entry.offset, base + 12);
  });

  return Buffer.concat([header, ...entries.map((e) => e.dataBuf)]);
}

function clampByte(n) {
  return n <= 0 ? 0 : n >= 255 ? 255 : Math.round(n);
}

function blendPixel(buf, width, height, x, y, r, g, b, alpha) {
  if (x < 0 || y < 0 || x >= width || y >= height || alpha <= 0.001) return;
  const a = Math.min(1, Math.max(0, alpha));
  const i = (y * width + x) * 4;
  const dstA = buf[i + 3] / 255;
  const outA = a + dstA * (1 - a);
  if (outA <= 0.001) return;
  buf[i] = clampByte((r * a + buf[i] * dstA * (1 - a)) / outA);
  buf[i + 1] = clampByte((g * a + buf[i + 1] * dstA * (1 - a)) / outA);
  buf[i + 2] = clampByte((b * a + buf[i + 2] * dstA * (1 - a)) / outA);
  buf[i + 3] = clampByte(outA * 255);
}

function sdRoundedBox(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay || 1)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

/**
 * Draw the Midnight Cafe Glowing Steaming Coffee Cup Emblem onto an existing RGBA buffer
 */
export function drawCoffeeEmblem(buf, width, height, cx, cy, radius, options = {}) {
  const { drawBadge = true } = options;
  const pxScale = radius / 100;
  const aa = Math.max(0.75, 1.4 / pxScale);

  const minX = Math.max(0, Math.floor(cx - radius * 1.15));
  const maxX = Math.min(width - 1, Math.ceil(cx + radius * 1.15));
  const minY = Math.max(0, Math.floor(cy - radius * 1.15));
  const maxY = Math.min(height - 1, Math.ceil(cy + radius * 1.15));

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      // Normalized -100..100 emblem space
      const nx = (x - cx) / pxScale;
      const ny = (y - cy) / pxScale;

      if (drawBadge) {
        // 1. Rounded Obsidian Night Card (#090D16 -> #151E32)
        const dBadge = sdRoundedBox(nx, ny, 0, 0, 92, 92, 28);
        const badgeAlpha = 1 - smoothstep(-aa, aa, dBadge);
        if (badgeAlpha > 0) {
          const gradT = smoothstep(-92, 92, ny);
          const halo = Math.exp(-(nx * nx + (ny + 12) * (ny + 12)) / (64 * 64));
          const r = 9 + gradT * 10 + halo * 38;
          const g = 13 + gradT * 14 + halo * 24;
          const b = 22 + gradT * 24 + halo * 8;
          blendPixel(buf, width, height, x, y, r, g, b, badgeAlpha);

          // Crisp amber outer rim highlight
          const rimAlpha = (1 - smoothstep(0, aa * 1.6, Math.abs(dBadge + 1.8) - 1.4)) * badgeAlpha;
          if (rimAlpha > 0) {
            blendPixel(buf, width, height, x, y, 245, 158, 11, rimAlpha * 0.72);
          }
        } else {
          continue;
        }
      }

      // 2. Warm Amber Lantern Aura behind cup
      const auraDist = Math.hypot(nx, ny - 10);
      const aura = Math.exp(-(auraDist * auraDist) / (58 * 58));
      if (aura > 0.01) {
        blendPixel(buf, width, height, x, y, 245, 158, 11, aura * 0.24);
      }

      // 3. Tiny Golden Moon Crescent (top-right inside badge)
      const dMoonOut = Math.hypot(nx - 48, ny + 48) - 10.5;
      const dMoonCut = Math.hypot(nx - 53, ny + 51) - 9.2;
      const dCrescent = Math.max(dMoonOut, -dMoonCut);
      const crescentAlpha = 1 - smoothstep(-aa, aa, dCrescent);
      if (crescentAlpha > 0) {
        blendPixel(buf, width, height, x, y, 253, 224, 71, crescentAlpha * 0.9);
      }

      // 4. Twinkling Night Stars
      for (const [sx, sy, sr] of [[-48, -50, 3.0], [-56, -24, 2.0], [54, -20, 2.2]]) {
        const dStar = Math.hypot(nx - sx, ny - sy) - sr;
        const sa = 1 - smoothstep(-aa, aa, dStar);
        if (sa > 0) blendPixel(buf, width, height, x, y, 254, 240, 138, sa * 0.85);
      }

      // 5. Steaming Aromatic S-Wisps above cup (y from -10 to -58)
      if (ny >= -60 && ny <= -4) {
        const phase = (ny + 60) / 56;
        const wisp1X = -16 + Math.sin(phase * Math.PI * 1.85) * 6.5;
        const wisp2X = 11 + Math.sin(phase * Math.PI * 1.85 + 1.1) * 6.0;
        const wispThickness = 3.2 * (1 - phase * 0.25);
        const fadeEnds = Math.sin(phase * Math.PI);
        const dW1 = Math.abs(nx - wisp1X) - wispThickness;
        const dW2 = Math.abs(nx - wisp2X) - (wispThickness * 0.88);
        const aW1 = (1 - smoothstep(-aa, aa, dW1)) * fadeEnds;
        const aW2 = (1 - smoothstep(-aa, aa, dW2)) * fadeEnds;
        const wAlpha = Math.max(aW1, aW2 * 0.9);
        if (wAlpha > 0) {
          blendPixel(buf, width, height, x, y, 253, 230, 138, wAlpha * 0.86);
        }
      }

      // 6. Cup Handle (right ring at x=+38, y=+22)
      const dHandleOuter = Math.hypot((nx - 34) / 1.05, (ny - 20) / 1.25) - 19;
      const dHandleInner = Math.hypot((nx - 33) / 1.0, (ny - 20) / 1.2) - 10.5;
      const dHandle = Math.max(dHandleOuter, -dHandleInner, -(nx - 24));
      const handleAlpha = 1 - smoothstep(-aa, aa, dHandle);
      if (handleAlpha > 0) {
        blendPixel(buf, width, height, x, y, 217, 119, 6, handleAlpha);
      }

      // 7. Porcelain Saucer / Wooden Coaster below cup (x: -44..44, y: +56)
      const dSaucer = sdRoundedBox(nx, ny, -2, 57, 48, 5.5, 5.5);
      const saucerAlpha = 1 - smoothstep(-aa, aa, dSaucer);
      if (saucerAlpha > 0) {
        blendPixel(buf, width, height, x, y, 245, 158, 11, saucerAlpha);
      }

      // 8. Golden Ceramic Cup Body (tapered mug silhouette)
      const cupTaper = ny > 0 ? (ny / 52) * 8 : 0;
      const dCup = sdRoundedBox(nx, ny, -4, 24, 34 - cupTaper * 0.45, 29, 14);
      const cupClipTop = -(ny - 0);
      const dCupFinal = Math.max(dCup, cupClipTop);
      const cupAlpha = 1 - smoothstep(-aa, aa, dCupFinal);
      if (cupAlpha > 0) {
        const shine = smoothstep(-34, 8, -nx) * 0.35;
        const depthGrad = smoothstep(-5, 52, ny);
        const cr = 245 - depthGrad * 45 + shine * 18;
        const cg = 166 - depthGrad * 58 + shine * 48;
        const cb = 22 + depthGrad * 12 + shine * 65;
        blendPixel(buf, width, height, x, y, cr, cg, cb, cupAlpha);
      }

      // 9. Rich Espresso Rim & Creamy Foam Meniscus (y around +1..-4)
      const dFoam = Math.hypot((nx + 4) / 31, (ny + 1) / 7.5) - 1;
      const foamAlpha = 1 - smoothstep(-aa * 0.04, aa * 0.04, dFoam);
      if (foamAlpha > 0) {
        blendPixel(buf, width, height, x, y, 254, 243, 199, foamAlpha);
      }
      const dCoffeeCore = Math.hypot((nx + 4) / 26, (ny + 0.5) / 5.2) - 1;
      const coffeeAlpha = 1 - smoothstep(-aa * 0.05, aa * 0.05, dCoffeeCore);
      if (coffeeAlpha > 0) {
        blendPixel(buf, width, height, x, y, 92, 46, 20, coffeeAlpha);
      }
    }
  }
}

/**
 * Downsample 2x supersampled RGBA image cleanly to target size (box average)
 */
export function renderSupersampledIcon(size, options = {}) {
  const ss = size <= 64 ? 4 : 2;
  const w = size * ss;
  const h = size * ss;
  const hi = new Uint8ClampedArray(w * h * 4);
  drawCoffeeEmblem(hi, w, h, w / 2, h / 2, w * 0.48, options);

  const out = new Uint8ClampedArray(size * size * 4);
  const invSamples = 1 / (ss * ss);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const i = ((y * ss + sy) * w + (x * ss + sx)) * 4;
          r += hi[i];
          g += hi[i + 1];
          b += hi[i + 2];
          a += hi[i + 3];
        }
      }
      const oi = (y * size + x) * 4;
      out[oi] = Math.round(r * invSamples);
      out[oi + 1] = Math.round(g * invSamples);
      out[oi + 2] = Math.round(b * invSamples);
      out[oi + 3] = Math.round(a * invSamples);
    }
  }
  return out;
}

/**
 * Render 164x314 NSIS Vertical Sidebar Artwork (24-bit Midnight Cafe Wizard Graphic)
 */
export function renderNsisSidebar() {
  const width = 164;
  const height = 314;
  const buf = new Uint8ClampedArray(width * height * 4);

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const idx = (y * width + x) * 4;

      // Deep midnight sky vertical gradient
      let r = 8 + ny * 14;
      let g = 12 + ny * 20;
      let b = 22 + ny * 32;

      // Top golden pendant lamp spotlight beam
      const dxTop = nx - 0.5;
      const beamDist = Math.abs(dxTop) / (0.12 + ny * 0.55);
      const beam = Math.max(0, 1 - beamDist) * Math.exp(-ny * 2.1);
      r += beam * 92;
      g += beam * 62;
      b += beam * 18;

      // Warm wooden cafe counter trim at very bottom (y > 274)
      if (y >= 274) {
        const woodT = (y - 274) / 40;
        r = 66 - woodT * 24;
        g = 38 - woodT * 16;
        b = 18 - woodT * 8;
        if (y <= 276) {
          r += 52;
          g += 38;
          b += 14;
        }
      }

      buf[idx] = clampByte(r);
      buf[idx + 1] = clampByte(g);
      buf[idx + 2] = clampByte(b);
      buf[idx + 3] = 255;
    }
  }

  // Subtle twinkling night stars in upper sky
  const stars = [
    [24, 34, 1.5], [136, 48, 1.8], [46, 72, 1.3], [122, 92, 1.4], [30, 198, 1.4], [140, 212, 1.6]
  ];
  for (const [sx, sy, sr] of stars) {
    for (let y = Math.floor(sy - 4); y <= Math.ceil(sy + 4); y++) {
      for (let x = Math.floor(sx - 4); x <= Math.ceil(sx + 4); x++) {
        const d = Math.hypot(x - sx, y - sy) - sr;
        const a = 1 - smoothstep(-0.8, 0.8, d);
        if (a > 0) blendPixel(buf, width, height, x, y, 253, 230, 138, a * 0.8);
      }
    }
  }

  // Right golden divider line for crisp separation beside wizard page
  for (let y = 0; y < height; y++) {
    blendPixel(buf, width, height, width - 1, y, 245, 158, 11, 0.45);
    blendPixel(buf, width, height, width - 2, y, 245, 158, 11, 0.16);
  }

  // Centered glowing coffee emblem
  drawCoffeeEmblem(buf, width, height, 82, 154, 58, { drawBadge: true });

  // Pendant lamp hood at top center
  for (let y = 0; y <= 26; y++) {
    for (let x = 62; x <= 102; x++) {
      const cord = sdSegment(x, y, 82, 0, 82, 14) - 1.5;
      const dome = Math.hypot((x - 82) / 14, (y - 20) / 8) - 1;
      const bulb = Math.hypot(x - 82, y - 22) - 4;
      const aCord = 1 - smoothstep(-0.7, 0.7, cord);
      const aDome = y <= 20 ? 1 - smoothstep(-0.08, 0.08, dome) : 0;
      const aBulb = 1 - smoothstep(-0.8, 0.8, bulb);
      if (aCord > 0) blendPixel(buf, width, height, x, y, 217, 119, 6, aCord);
      if (aBulb > 0) blendPixel(buf, width, height, x, y, 254, 240, 138, aBulb);
      if (aDome > 0) blendPixel(buf, width, height, x, y, 245, 158, 11, aDome);
    }
  }

  return encodeBmp24(width, height, buf);
}

/**
 * Render 150x57 NSIS Header Banner (24-bit Obsidian & Gold Strip with Mini Cup Mark)
 */
export function renderNsisHeader() {
  const width = 150;
  const height = 57;
  const buf = new Uint8ClampedArray(width * height * 4);

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const warmRight = smoothstep(70, width, x);
      const r = 10 + warmRight * 18 + ny * 6;
      const g = 14 + warmRight * 13 + ny * 7;
      const b = 24 + warmRight * 10 + ny * 12;
      buf[idx] = clampByte(r);
      buf[idx + 1] = clampByte(g);
      buf[idx + 2] = clampByte(b);
      buf[idx + 3] = 255;
    }
  }

  // Amber bottom accent hairline
  for (let x = 0; x < width; x++) {
    blendPixel(buf, width, height, x, height - 1, 245, 158, 11, 0.75);
    blendPixel(buf, width, height, x, height - 2, 245, 158, 11, 0.25);
  }

  // Crisp glowing mini emblem on the right side
  drawCoffeeEmblem(buf, width, height, 121, 28, 22, { drawBadge: true });

  return encodeBmp24(width, height, buf);
}

/**
 * Render Android Foreground-Only / Splash Centered Emblem PNG
 */
export function renderSplashPng(width, height, isDark = true) {
  const buf = new Uint8ClampedArray(width * height * 4);
  const bgR = isDark ? 9 : 242;
  const bgG = isDark ? 13 : 236;
  const bgB = isDark ? 22 : 228;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const dist = Math.hypot(x - width / 2, y - height / 2);
      const glow = Math.exp(-(dist * dist) / (Math.min(width, height) * 0.28) ** 2);
      buf[i] = clampByte(bgR + glow * (isDark ? 36 : 10));
      buf[i + 1] = clampByte(bgG + glow * (isDark ? 22 : 6));
      buf[i + 2] = clampByte(bgB + glow * (isDark ? 10 : -8));
      buf[i + 3] = 255;
    }
  }

  const radius = Math.round(Math.min(width, height) * 0.19);
  drawCoffeeEmblem(buf, width, height, Math.round(width / 2), Math.round(height / 2), radius, { drawBadge: true });
  return encodePng(width, height, buf);
}
