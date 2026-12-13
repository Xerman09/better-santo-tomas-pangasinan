/**
 * BetterSantoTomas.org Original Civic Geometric Logo & Favicon Generator
 * Generates original Santo Tomas-aligned SVG logos (standard, white, dark, icon-only),
 * vector favicon.svg, and multi-resolution favicon.ico (16x16, 32x32, 48x48)
 * in both assets/images/logo/ and react-app/public/assets/images/logo/.
 *
 * Civic emblem concept (Santo Tomas, Pangasinan — Corn Festival & Agricultural Plain):
 * - Stylized golden maize kernels & 5-ray rising civic sun (#f2c91d)
 * - Framed by Civic Forest Green (#157347 / #14532d) husk leaves
 * - Anchored by Civic Navy (#0032a0) agricultural plain horizon arcs
 * Never replicates or traces the official Municipality of Santo Tomas LGU seal.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const CX = 76;
const SUN_CY = 46;
const SUN_R = 14;

// 5-ray rising civic sun (#f2c91d) symbolizing the 5th Congressional District & civic transparency
function buildFiveSunRays(cx, cy) {
  const raySpecs = [
    { deg: -150, innerR: 18.5, outerR: 34, halfWidthDeg: 5.0 },
    { deg: -120, innerR: 18.5, outerR: 39, halfWidthDeg: 5.5 },
    { deg: -90, innerR: 18.5, outerR: 42, halfWidthDeg: 6.0 },
    { deg: -60, innerR: 18.5, outerR: 39, halfWidthDeg: 5.5 },
    { deg: -30, innerR: 18.5, outerR: 34, halfWidthDeg: 5.0 }
  ];
  return raySpecs.map(({ deg, innerR, outerR, halfWidthDeg }) => {
    const a1 = ((deg - halfWidthDeg) * Math.PI) / 180;
    const a2 = ((deg + halfWidthDeg) * Math.PI) / 180;
    const aMid = (deg * Math.PI) / 180;
    const x1 = (cx + innerR * Math.cos(a1)).toFixed(1);
    const y1 = (cy + innerR * Math.sin(a1)).toFixed(1);
    const x2 = (cx + outerR * Math.cos(aMid)).toFixed(1);
    const y2 = (cy + outerR * Math.sin(aMid)).toFixed(1);
    const x3 = (cx + innerR * Math.cos(a2)).toFixed(1);
    const y3 = (cy + innerR * Math.sin(a2)).toFixed(1);
    return `M${x1},${y1} L${x2},${y2} L${x3},${y3} Z`;
  });
}

const sunRays = buildFiveSunRays(CX, SUN_CY);

// Stylized geometric golden maize ear & kernel grid centered at x=76
const maizeKernels = [
  // Row 1 (top)
  { x: 70.5, y: 58, w: 4.8, h: 6.5 },
  { x: 76.7, y: 58, w: 4.8, h: 6.5 },
  // Row 2
  { x: 65.5, y: 66.5, w: 5.2, h: 7.0 },
  { x: 73.4, y: 66.5, w: 5.2, h: 7.0 },
  { x: 81.3, y: 66.5, w: 5.2, h: 7.0 },
  // Row 3
  { x: 64.5, y: 75.5, w: 5.6, h: 7.2 },
  { x: 73.2, y: 75.5, w: 5.6, h: 7.2 },
  { x: 81.9, y: 75.5, w: 5.6, h: 7.2 },
  // Row 4
  { x: 66.2, y: 84.8, w: 5.2, h: 7.0 },
  { x: 73.4, y: 84.8, w: 5.2, h: 7.0 },
  { x: 80.6, y: 84.8, w: 5.2, h: 7.0 },
  // Row 5 (base)
  { x: 70.2, y: 93.8, w: 5.0, h: 6.4 },
  { x: 76.8, y: 93.8, w: 5.0, h: 6.4 }
];

// Forest-green husk leaves framing the golden maize
const leftOuterHusk =
  'M22,60 C26,90 46,115 74,129 C65,112 56,95 49,78 C43,66 33,61 22,60 Z';
const rightOuterHusk =
  'M130,60 C126,90 106,115 78,129 C87,112 96,95 103,78 C109,66 119,61 130,60 Z';
const leftInnerHusk =
  'M42,72 C47,91 57,108 73.5,121 C67.5,107 62,94 57.5,82 C53.5,74.5 48,72.5 42,72 Z';
const rightInnerHusk =
  'M110,72 C105,91 95,108 78.5,121 C84.5,107 90,94 94.5,82 C98.5,74.5 104,72.5 110,72 Z';

// Civic-navy agricultural plain horizon arcs below the husk
const upperHorizonArc =
  'M18,124 Q76,108 134,124 L130,132 Q76,118 22,132 Z';
const lowerHorizonArc =
  'M32,136 Q76,125 120,136 L116,143 Q76,133 36,143 Z';

function renderEmblem(variant) {
  if (variant === 'white') {
    return `  <g id="better-santotomas-emblem-white" fill="#ffffff">
    <g fill-opacity="0.92">
      ${sunRays.map((d) => `<path d="${d}"/>`).join('\n      ')}
      <circle cx="${CX}" cy="${SUN_CY}" r="${SUN_R}"/>
    </g>
    <g fill-opacity="0.96">
      ${maizeKernels.map((k) => `<rect x="${k.x}" y="${k.y}" width="${k.w}" height="${k.h}" rx="2.2"/>`).join('\n      ')}
    </g>
    <path fill-opacity="0.72" d="${leftInnerHusk}"/>
    <path fill-opacity="0.72" d="${rightInnerHusk}"/>
    <path d="${leftOuterHusk}"/>
    <path d="${rightOuterHusk}"/>
    <path fill-opacity="0.88" d="${upperHorizonArc}"/>
    <path fill-opacity="0.65" d="${lowerHorizonArc}"/>
  </g>`;
  }

  return `  <g id="better-santotomas-emblem">
    <g fill="#f2c91d">
      ${sunRays.map((d) => `<path d="${d}"/>`).join('\n      ')}
      <circle cx="${CX}" cy="${SUN_CY}" r="${SUN_R}"/>
    </g>
    <g fill="#f2c91d" stroke="#d9a700" stroke-width="0.6">
      ${maizeKernels.map((k) => `<rect x="${k.x}" y="${k.y}" width="${k.w}" height="${k.h}" rx="2.2"/>`).join('\n      ')}
    </g>
    <path fill="#14532d" d="${leftInnerHusk}"/>
    <path fill="#14532d" d="${rightInnerHusk}"/>
    <path fill="#157347" d="${leftOuterHusk}"/>
    <path fill="#157347" d="${rightOuterHusk}"/>
    <path fill="#0032a0" d="${upperHorizonArc}"/>
    <path fill="#0f172a" d="${lowerHorizonArc}"/>
  </g>`;
}

function buildLogoSvg(variant) {
  const isWhite = variant === 'white';
  const betterColor = isWhite ? '#ffffff' : '#0f172a';
  const muniColor = isWhite ? '#ffffff' : '#157347';
  const orgColor = isWhite ? '#f2c91d' : '#0032a0';
  const subColor = isWhite ? 'rgba(255,255,255,0.82)' : '#475569';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 510 152" role="img" aria-label="BetterSantoTomas.org">
  <!-- BetterSantoTomas.org Original Civic Geometric Logo (${variant} variant) -->
${renderEmblem(variant)}
  <g id="better-santotomas-wordmark" font-family="'Plus Jakarta Sans', 'Inter', 'Century Gothic', 'Segoe UI', Arial, sans-serif">
    <text x="166" y="56" font-size="44" font-weight="800" letter-spacing="-0.8" fill="${betterColor}">Better</text>
    <text x="166" y="109" font-size="48" font-weight="800" letter-spacing="-1.0" fill="${muniColor}">Santo Tomas</text>
    <text x="450" y="109" font-size="22" font-weight="700" fill="${orgColor}">.org</text>
    <text x="168" y="134" font-size="14" font-weight="600" letter-spacing="1.6" fill="${subColor}">PANGASINAN CIVIC PORTAL</text>
  </g>
</svg>
`;
}

function buildIconOnlySvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 152 152" role="img" aria-label="BetterSantoTomas Emblem">
  <!-- BetterSantoTomas.org Original Civic Emblem (Icon-Only) -->
${renderEmblem('standard')}
</svg>
`;
}

function buildFaviconSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg id="better-santotomas-favicon" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 250 250">
  <!-- BetterSantoTomas.org Vector Favicon -->
  <rect fill="#ecfdf5" x="4" y="4" width="242" height="242" rx="64" ry="64"/>
  <g transform="translate(125, 124) scale(1.48) translate(-76, -76)">
${renderEmblem('standard')}
  </g>
</svg>
`;
}

/**
 * Rasterize the BetterSantoTomas emblem into a 32-bit BGRA BMP DIB
 * for multi-resolution ICO output (16x16, 32x32, 48x48) with zero native dependencies.
 */
function renderIconBmp(size) {
  const headerSize = 40;
  const pixelBytes = size * size * 4;
  const maskRowBytes = Math.ceil(size / 32) * 4;
  const maskBytes = maskRowBytes * size;
  const buf = Buffer.alloc(headerSize + pixelBytes + maskBytes);

  buf.writeUInt32LE(headerSize, 0);
  buf.writeInt32LE(size, 4);
  buf.writeInt32LE(size * 2, 8);
  buf.writeUInt16LE(1, 12);
  buf.writeUInt16LE(32, 14);
  buf.writeUInt32LE(0, 16);
  buf.writeUInt32LE(pixelBytes + maskBytes, 20);

  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const r = size * 0.48;

  for (let y = 0; y < size; y++) {
    const bmpRow = size - 1 - y;
    for (let x = 0; x < size; x++) {
      const nx = (x - cx) / r;
      const ny = (y - cy) / r;
      const dist = Math.hypot(nx, ny);

      let R = 0;
      let G = 0;
      let B = 0;
      let A = 0;

      const sqDist = Math.max(Math.abs(nx), Math.abs(ny));
      if (sqDist <= 1.0 && dist <= 1.24) {
        // Soft mint civic badge background (#ecfdf5)
        R = 236;
        G = 253;
        B = 245;
        A = 255;

        // Rising golden sun (#f2c91d) in upper half
        const sunDist = Math.hypot(nx, ny + 0.34);
        if (sunDist < 0.30) {
          R = 242;
          G = 201;
          B = 29;
        }

        // Golden maize core (#f2c91d)
        const maizeDist = Math.hypot(nx / 0.22, (ny - 0.04) / 0.34);
        if (maizeDist < 1.0) {
          R = 242;
          G = 201;
          B = 29;
        }

        // Forest-green husk wings (#157347 / #14532d)
        const ax = Math.abs(nx);
        const hOuter = 0.68 - 0.92 * ax;
        const hInner = 0.38 - 0.85 * ax;
        if (ny > -0.18 && ny <= hOuter && ny >= hInner && ax >= 0.16 && ax < 0.82) {
          if (ax > 0.46) {
            R = 21;
            G = 115;
            B = 71;
          } else {
            R = 20;
            G = 83;
            B = 45;
          }
        }

        // Civic navy horizon arc (#0032a0) at base
        const arcY = 0.62 - 0.16 * (1 - nx * nx);
        if (ny >= arcY && ny <= arcY + 0.18 && ax < 0.82) {
          R = 0;
          G = 50;
          B = 160;
        }
      }

      const off = headerSize + (bmpRow * size + x) * 4;
      buf[off] = B;
      buf[off + 1] = G;
      buf[off + 2] = R;
      buf[off + 3] = A;
    }
  }
  return buf;
}

function buildMultiResIco(sizes) {
  const images = sizes.map((s) => ({ size: s, data: renderIconBmp(s) }));
  const count = images.length;
  const dirSize = 6 + count * 16;
  const totalSize = dirSize + images.reduce((acc, img) => acc + img.data.length, 0);
  const ico = Buffer.alloc(totalSize);

  ico.writeUInt16LE(0, 0);
  ico.writeUInt16LE(1, 2);
  ico.writeUInt16LE(count, 4);

  let offset = dirSize;
  images.forEach((img, idx) => {
    const entryOff = 6 + idx * 16;
    ico[entryOff] = img.size >= 256 ? 0 : img.size;
    ico[entryOff + 1] = img.size >= 256 ? 0 : img.size;
    ico[entryOff + 2] = 0;
    ico[entryOff + 3] = 0;
    ico.writeUInt16LE(1, entryOff + 4);
    ico.writeUInt16LE(32, entryOff + 6);
    ico.writeUInt32LE(img.data.length, entryOff + 8);
    ico.writeUInt32LE(offset, entryOff + 12);
    img.data.copy(ico, offset);
    offset += img.data.length;
  });

  return ico;
}

const standardSvg = buildLogoSvg('standard');
const whiteSvg = buildLogoSvg('white');
const darkSvg = buildLogoSvg('dark');
const iconSvg = buildIconOnlySvg();
const faviconSvg = buildFaviconSvg();
const faviconIco = buildMultiResIco([16, 32, 48]);

const dirs = [
  'assets/images/logo',
  'react-app/public/assets/images/logo'
];

const filesToWrite = [
  { name: 'better-santotomas-logo.svg', content: standardSvg },
  { name: 'better-santotomas-logo-white.svg', content: whiteSvg },
  { name: 'better-santotomas-logo-dark.svg', content: darkSvg },
  { name: 'better-santotomas-icon.svg', content: iconSvg },
  { name: 'favicon.svg', content: faviconSvg }
];

for (const dir of dirs) {
  const fullDir = path.resolve(__dirname, '..', dir);
  if (!fs.existsSync(fullDir)) {
    fs.mkdirSync(fullDir, { recursive: true });
  }
  for (const item of filesToWrite) {
    const outPath = path.join(fullDir, item.name);
    fs.writeFileSync(outPath, item.content, 'utf8');
    console.log('Generated:', path.join(dir, item.name));
  }
  const icoPath = path.join(fullDir, 'favicon.ico');
  fs.writeFileSync(icoPath, faviconIco);
  console.log('Generated:', path.join(dir, 'favicon.ico'));
}

console.log('BetterSantoTomas logo & favicon generation complete!');
