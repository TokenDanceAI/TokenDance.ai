import sharp from 'sharp';
import { socialImages } from '../src/data/social.ts';

// Raster assets are committed: deployment needs no system fonts or image generator.
// Regenerate with Arial and a Simplified Chinese font (e.g. macOS).
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const variants = {
  en: {
    lines: ['Making AI work.', 'From models to', 'business systems.'],
    services: 'Private LLMs · AI agents · Business integration',
    labels: ['AI models', 'Business context', 'Working systems'],
  },
  zh: {
    lines: ['让 AI 真正用起来', '把模型变成', '业务系统'],
    services: '大模型私有化部署 · 智能体开发 · 业务集成',
    labels: ['AI 模型', '业务场景', '可用的业务系统'],
  },
};

for (const [locale, copy] of Object.entries(variants)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#171c19"/>
    <path d="M0 0h1200" stroke="#beed7d" stroke-width="12"/>
    <g font-family="Arial, 'PingFang SC', 'Heiti SC', sans-serif">
      <g transform="translate(60 55) scale(1.5)" fill="#beed7d">
        <path d="M3 5h11v8H3zM18 5h11v8H18zM3 17h11v10H3zM18 17h11v10H18z"/>
        <path d="M10 3v26M22 3v26" stroke="#beed7d" stroke-width="2"/>
      </g>
      <text x="124" y="92" font-size="36" fill="#f8f9f6" letter-spacing="-1">TokenDance</text>
      <text x="1136" y="88" text-anchor="end" font-size="21" fill="#c5cec8">AI FDE</text>
      <text x="60" y="253" font-size="${locale === 'zh' ? 68 : 76}" font-weight="700" fill="#f8f9f6" letter-spacing="-2">${escape(copy.lines[0])}</text>
      <g font-size="${locale === 'zh' ? 70 : 64}" fill="#beed7d" letter-spacing="-1.5">
        <text x="60" y="345">${escape(copy.lines[1])}</text>
        <text x="60" y="425">${escape(copy.lines[2])}</text>
      </g>
      <text x="64" y="493" font-size="25" fill="#c5cec8">${escape(copy.services)}</text>
      <g fill="none" stroke="#65755f" stroke-width="2">
        <rect x="904" y="208" width="232" height="62" rx="4"/>
        <rect x="904" y="300" width="232" height="62" rx="4"/>
        <path d="M1020 270v30m0 62v34m-6-6 6 6 6-6"/>
        <rect x="904" y="400" width="232" height="64" rx="4" fill="#beed7d" stroke="#beed7d"/>
      </g>
      <g font-size="22" text-anchor="middle">
        <text x="1020" y="247" fill="#f8f9f6">${escape(copy.labels[0])}</text>
        <text x="1020" y="339" fill="#f8f9f6">${escape(copy.labels[1])}</text>
        <text x="1020" y="440" fill="#171c19">${escape(copy.labels[2])}</text>
      </g>
      <path d="M64 540h1072" stroke="#3c473f"/>
      <text x="64" y="586" font-size="23" fill="#f8f9f6">tokendance.ai</text>
    </g>
  </svg>`;
  const destination = new URL(`../public${socialImages[locale].src}`, import.meta.url);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(destination.pathname);
  console.log(`Generated ${destination.pathname}`);
}
