import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const OLD_DIR = 'C:\\Users\\Fame\\Downloads\\old-site\\aht vision old site\\deploy-69f354e69871236fb30d2e89';
const OUT_DIR = path.resolve('public/images');
const TEAM_DIR = path.join(OUT_DIR, 'team');
const PORT_DIR = path.join(OUT_DIR, 'portfolio');

fs.mkdirSync(TEAM_DIR, { recursive: true });
fs.mkdirSync(PORT_DIR, { recursive: true });

async function convertCover(srcFile, destFile, width, height, quality = 82, fallbackDest = null) {
  const src = path.join(OLD_DIR, srcFile);
  if (!fs.existsSync(src)) {
    console.warn(`SKIP missing: ${srcFile}`);
    return;
  }
  try {
    await sharp(src)
      .resize(width, height, { fit: 'cover', position: 'attention' })
      .webp({ quality })
      .toFile(destFile);
    const stat = fs.statSync(destFile);
    console.log(`OK ${srcFile} -> ${path.relative(process.cwd(), destFile)} (${Math.round(stat.size / 1024)} KB)`);
  } catch (err) {
    console.warn(`WARN failed ${srcFile}: ${err.message.split('\n')[0]}`);
    if (fallbackDest && fs.existsSync(fallbackDest)) {
      fs.copyFileSync(fallbackDest, destFile);
      console.log(`FALLBACK copied ${path.basename(fallbackDest)} -> ${path.basename(destFile)}`);
    }
  }
}

async function convertMax(srcFile, destFile, maxWidth = 960, quality = 78) {
  const src = path.join(OLD_DIR, srcFile);
  if (!fs.existsSync(src)) {
    console.warn(`SKIP missing: ${srcFile}`);
    return;
  }
  try {
    await sharp(src)
      .resize({ width: maxWidth, height: Math.round(maxWidth * 0.6), fit: 'cover', position: 'center' })
      .webp({ quality })
      .toFile(destFile);
    const stat = fs.statSync(destFile);
    console.log(`OK ${srcFile} -> ${path.relative(process.cwd(), destFile)} (${Math.round(stat.size / 1024)} KB)`);
  } catch (err) {
    console.warn(`WARN failed ${srcFile}: ${err.message.split('\n')[0]}`);
  }
}

async function main() {
  // Team portraits (400x400 square WebP)
  const ceoOut = path.join(TEAM_DIR, 'ceo.webp');
  await convertCover('ceo.png', ceoOut, 400, 400, 82);
  await convertCover('t.png', path.join(TEAM_DIR, 'tamim.webp'), 400, 400, 82, ceoOut);
  await convertCover('m.png', path.join(TEAM_DIR, 'mehmet.webp'), 400, 400, 82);

  // Video portfolio thumbnails (16:9-ish 960x576 WebP)
  const videoMap = [
    ['new1.png', 'vid-new1.webp'],
    ['new2.png', 'vid-new2.webp'],
    ['new3.png', 'vid-new3.webp'],
    ['new.png', 'vid-new4.webp'],
    ['1.png', 'vid-1.webp'],
    ['2.png', 'vid-2.webp'],
    ['3.png', 'vid-3.webp'],
    ['4.png', 'vid-4.webp'],
    ['5.png', 'vid-5.webp'],
    ['6.png', 'vid-6.webp'],
    ['7.png', 'vid-7.webp'],
    ['8.png', 'vid-8.webp'],
  ];
  for (const [src, out] of videoMap) {
    await convertMax(src, path.join(PORT_DIR, out), 960, 78);
  }

  // Graphic design / web / SEO case study covers
  for (let i = 1; i <= 8; i++) {
    await convertMax(`${i}${i}.png`, path.join(PORT_DIR, `gfx-${i}.webp`), 960, 78);
  }

  // Generate crisp branded OG image (1200x630 PNG)
  const ogSvg = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#050507"/>
        <stop offset="50%" stop-color="#0b0b12"/>
        <stop offset="100%" stop-color="#05070d"/>
      </linearGradient>
      <radialGradient id="roseGlow" cx="20%" cy="20%" r="50%">
        <stop offset="0%" stop-color="#e11d48" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#e11d48" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="cyanGlow" cx="80%" cy="80%" r="50%">
        <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="logoGrad" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="#e11d48"/>
        <stop offset="50%" stop-color="#8b5cf6"/>
        <stop offset="100%" stop-color="#06b6d4"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <rect width="1200" height="630" fill="url(#roseGlow)"/>
    <rect width="1200" height="630" fill="url(#cyanGlow)"/>
    <rect x="70" y="70" width="1060" height="490" rx="32" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
    <rect x="130" y="150" width="96" height="96" rx="22" fill="url(#logoGrad)"/>
    <text x="178" y="213" font-family="Arial, sans-serif" font-size="44" font-weight="900" fill="#ffffff" text-anchor="middle">AT</text>
    <text x="252" y="215" font-family="Arial, sans-serif" font-size="54" font-weight="900" fill="#ffffff">AHT <tspan fill="#06b6d4">VISION</tspan></text>
    <text x="130" y="325" font-family="Arial, sans-serif" font-size="58" font-weight="800" fill="#ffffff">AI Cinema, Web Engineering</text>
    <text x="130" y="395" font-family="Arial, sans-serif" font-size="58" font-weight="800" fill="url(#logoGrad)">&amp; Digital Growth Agency</text>
    <text x="130" y="475" font-family="Arial, sans-serif" font-size="26" font-weight="500" fill="#a1a1aa">238+ Projects Completed  •  98% Client Satisfaction  •  Since 2020</text>
  </svg>`;
  await sharp(Buffer.from(ogSvg)).png().toFile(path.join(OUT_DIR, 'og-default.png'));
  console.log('OK generated public/images/og-default.png');

  // Generate favicon SVG
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <defs>
      <linearGradient id="g" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="#e11d48"/>
        <stop offset="50%" stop-color="#8b5cf6"/>
        <stop offset="100%" stop-color="#06b6d4"/>
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#g)"/>
    <text x="32" y="43" font-family="Arial,sans-serif" font-size="28" font-weight="900" fill="#fff" text-anchor="middle">AT</text>
  </svg>`;
  fs.writeFileSync(path.resolve('public/favicon.svg'), faviconSvg);
  console.log('OK generated public/favicon.svg');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
