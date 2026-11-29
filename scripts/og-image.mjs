// Gera public/og-image.png (1200×630), a imagem que aparece ao compartilhar o link.
// Uso: npm run og
import sharp from 'sharp';

// Furos de filme no topo e na base da faixa bordô
const holes = (y) =>
  Array.from({ length: 34 }, (_, i) => `<rect x="${70 + i * 32}" y="${y}" width="16" height="12" rx="2" fill="#EBE5DC"/>`).join('');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#EBE5DC"/>
  <g transform="rotate(-1.2 600 260)">
    <rect x="50" y="90" width="1100" height="300" fill="#7B1517"/>
    ${holes(104)}
    ${holes(364)}
    <text x="600" y="282" text-anchor="middle" font-family="'Bradley Hand', 'Segoe Print', cursive" font-size="118" fill="#FFFFFF">Alana Queiroz</text>
  </g>
  <text x="600" y="470" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="700" fill="#7B1517">Desenvolvedora e designer nas horas vagas</text>
  <text x="600" y="525" text-anchor="middle" font-family="'Courier New', monospace" font-size="24" fill="#5B4A47">Auris · Zip It · Sky Bound · AEGIS</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
console.log('public/og-image.png gerado');
