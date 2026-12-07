import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f8fafc"/>
      <stop offset="1" stop-color="#ecfdf5"/>
    </linearGradient>
    <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#34d399"/>
      <stop offset="1" stop-color="#059669"/>
    </linearGradient>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.5" fill="#94a3b8" opacity="0.25"/>
    </pattern>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="28" flood-color="#0f172a" flood-opacity="0.12"/>
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#dots)"/>

  <g transform="translate(80,74)">
    <rect width="56" height="56" rx="13" fill="url(#tile)"/>
    <g transform="translate(13,9)">
      <rect x="9" y="2" width="12" height="24" rx="6" fill="none" stroke="#fff" stroke-width="2.6"/>
      <path d="M15 2.5V13" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <text x="74" y="34" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="600" fill="#0f172a">mouselatencytest.com</text>
  </g>

  <text x="80" y="266" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="700" letter-spacing="-2.2" fill="#0f172a">Mouse Latency Test</text>
  <text x="80" y="336" font-family="Segoe UI, Arial, sans-serif" font-size="31" fill="#475569">Check your mouse click latency, polling rate</text>
  <text x="80" y="378" font-family="Segoe UI, Arial, sans-serif" font-size="31" fill="#475569">and response time in milliseconds - free.</text>

  <g transform="translate(80,438)">
    <rect width="196" height="44" rx="22" fill="#ecfdf5" stroke="#a7f3d0"/>
    <circle cx="26" cy="22" r="5" fill="#10b981"/>
    <text x="42" y="29" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#047857">Free forever</text>
    <rect x="212" width="166" height="44" rx="22" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="238" y="29" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#475569">No install</text>
    <rect x="394" width="222" height="44" rx="22" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="420" y="29" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#475569">100% in-browser</text>
  </g>

  <g transform="translate(742,150)" filter="url(#shadow)">
    <rect width="378" height="360" rx="24" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="34" y="52" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" letter-spacing="1.6" fill="#64748b">CLICK-TO-SCREEN LATENCY</text>
    <text x="32" y="136" font-family="Consolas, monospace" font-size="76" font-weight="700" fill="#0f172a">6.4</text>
    <text x="204" y="136" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="500" fill="#94a3b8">ms</text>
    <rect x="252" y="104" width="96" height="34" rx="17" fill="#ecfdf5"/>
    <text x="273" y="127" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#047857">Excellent</text>

    <line x1="34" y1="176" x2="344" y2="176" stroke="#f1f5f9"/>

    <text x="34" y="212" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#64748b">Average</text>
    <text x="150" y="212" font-family="Consolas, monospace" font-size="18" font-weight="600" fill="#0f172a">8.7 ms</text>
    <text x="34" y="248" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#64748b">Polling rate</text>
    <text x="150" y="248" font-family="Consolas, monospace" font-size="18" font-weight="600" fill="#0f172a">1000 Hz</text>
    <text x="34" y="284" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#64748b">Clicks / sec</text>
    <text x="150" y="284" font-family="Consolas, monospace" font-size="18" font-weight="600" fill="#0f172a">4.2</text>

    <g transform="translate(34,308)">
      <rect x="0" y="22" width="18" height="22" rx="4" fill="#a7f3d0"/>
      <rect x="24" y="14" width="18" height="30" rx="4" fill="#6ee7b7"/>
      <rect x="48" y="26" width="18" height="18" rx="4" fill="#a7f3d0"/>
      <rect x="72" y="8" width="18" height="36" rx="4" fill="#34d399"/>
      <rect x="96" y="18" width="18" height="26" rx="4" fill="#6ee7b7"/>
      <rect x="120" y="4" width="18" height="40" rx="4" fill="#10b981"/>
      <rect x="144" y="16" width="18" height="28" rx="4" fill="#6ee7b7"/>
      <rect x="168" y="10" width="18" height="34" rx="4" fill="#34d399"/>
      <rect x="192" y="20" width="18" height="24" rx="4" fill="#6ee7b7"/>
      <rect x="216" y="0" width="18" height="44" rx="4" fill="#059669"/>
    </g>
  </g>
</svg>`;

await mkdir('public', { recursive: true });
await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
console.log('wrote public/og-image.png');
