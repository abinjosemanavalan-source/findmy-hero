/**
 * MULTIVERSE — Placeholder artwork generator.
 *
 * Generates ORIGINAL, generic placeholder SVGs:
 *   public/characters/<slug>.svg   — 2:3 tall card with neutral human silhouette,
 *                                    gradient bg in the character's accent color,
 *                                    geometric pattern, light rays, soft glow,
 *                                    name + number text, and a PLACEHOLDER label.
 *   public/environments/<slug>.svg — 16:9 abstract background themed by mood.
 *
 * No recognizable costumes, logos, masks or official designs are drawn.
 * Run: node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const CHAR_DIR = resolve(root, 'public/characters');
const ENV_DIR = resolve(root, 'public/environments');

// Inline copy of the character roster (keeps the script standalone).
// accentColor + environmentTheme must match src/data/characters.js.
const CHARACTERS = [
  ['iron-man', '01', 'Iron Man', '#F59E0B', 'tech'],
  ['captain-america', '02', 'Captain America', '#398BFF', 'heroic'],
  ['thor', '03', 'Thor', '#38BDF8', 'storm'],
  ['hulk', '04', 'Hulk', '#22C55E', 'enchanted'],
  ['black-widow', '05', 'Black Widow', '#EF4444', 'stealth'],
  ['hawkeye', '06', 'Hawkeye', '#A855F7', 'stealth'],
  ['spider-man', '07', 'Spider-Man', '#EF4444', 'city'],
  ['doctor-strange', '08', 'Doctor Strange', '#F97316', 'mystic'],
  ['black-panther', '09', 'Black Panther', '#8657F5', 'mutant'],
  ['captain-marvel', '10', 'Captain Marvel', '#FACC15', 'cosmic'],
  ['loki', '11', 'Loki', '#10B981', 'enchanted'],
  ['thanos', '12', 'Thanos', '#8657F5', 'cosmic'],
  ['star-lord', '13', 'Star-Lord', '#F97316', 'cosmic'],
  ['gamora', '14', 'Gamora', '#10B981', 'enchanted'],
  ['nebula', '15', 'Nebula', '#398BFF', 'cosmic'],
  ['rocket', '16', 'Rocket', '#F59E0B', 'tech'],
  ['groot', '17', 'Groot', '#22C55E', 'enchanted'],
  ['wanda-maximoff', '18', 'Wanda Maximoff', '#E11D48', 'chaos'],
  ['vision', '19', 'Vision', '#FACC15', 'tech'],
  ['ant-man', '20', 'Ant-Man', '#EF4444', 'city'],
  ['deadpool', '21', 'Deadpool', '#E11D48', 'chaos'],
  ['wolverine', '22', 'Wolverine', '#FACC15', 'mutant'],
  ['daredevil', '23', 'Daredevil', '#DC2626', 'city'],
  ['moon-knight', '24', 'Moon Knight', '#C7CBD5', 'mutant'],
  ['shang-chi', '25', 'Shang-Chi', '#F59E0B', 'mystic'],
  ['winter-soldier', '26', 'Winter Soldier', '#64748B', 'stealth'],
  ['falcon', '27', 'Falcon', '#398BFF', 'heroic'],
  ['mysterio', '28', 'Mysterio', '#10B981', 'enchanted'],
  ['green-goblin', '29', 'Green Goblin', '#22C55E', 'enchanted'],
  ['magneto', '30', 'Magneto', '#A855F7', 'mutant'],
];

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}
function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}
function shade(hex, f) {
  const [r, g, b] = hexToRgb(hex);
  const m = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `#${[m(r), m(g), m(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
/** Deterministic pseudo-random in [0,1) from a seed string. */
function rand(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

const W = 400;
const H = 600; // 2:3 card ratio

/* ------------------------------------------------------------------ */
/* Character card SVG                                                  */
/* ------------------------------------------------------------------ */
function escapeXml(s) {
  return s.replace(/[<>&'"]/g, (c) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}

function silhouettePath() {
  // Generic head-and-shoulders bust, no facial features, no costume details.
  return [
    'M200 118 C233 118 258 146 258 182 C258 208 246 229 229 240',
    'L272 268 C300 288 315 322 318 395',
    'L324 470 L76 470 L82 395 C85 322 100 288 128 268 L171 240',
    'C154 229 142 208 142 182 C142 146 167 118 200 118 Z',
  ].join(' ');
}

function characterCard([slug, number, name, accent, theme]) {
  const seed = slug;
  const deep = shade(accent, 0.16);

  // Light rays fanning from behind the head
  const rays = [];
  for (let i = 0; i < 7; i += 1) {
    const a = -60 + i * 20 + rand(`${seed}r${i}`) * 8; // degrees
    const rad = (a * Math.PI) / 180;
    const x1 = 200 + Math.sin(rad) * 90;
    const y1 = 205 - Math.cos(rad) * 90;
    const x2 = 200 + Math.sin(rad) * 330;
    const y2 = 205 - Math.cos(rad) * 330;
    const w = 6 + rand(`${seed}w${i}`) * 22;
    rays.push(
      `<polygon points="${x1 - w},${y1} ${x1 + w},${y1} ${x2 + w * 2.4},${y2} ${x2 - w * 2.4},${y2}" fill="${rgba(accent, 0.05 + rand(`${seed}o${i}`) * 0.06)}" />`
    );
  }

  // Subtle geometric pattern: staggered diamonds + ring segments
  const pattern = [];
  const cols = 5;
  for (let r = 0; r < 9; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const jitter = rand(`${seed}d${r}-${c}`);
      if (jitter > 0.62) continue;
      const x = 24 + c * 88 + (r % 2) * 44;
      const y = 26 + r * 60;
      const s = 7 + jitter * 9;
      pattern.push(
        `<rect x="${x}" y="${y}" width="${s * 1.4}" height="${s * 1.4}" transform="rotate(45 ${x + (s * 1.4) / 2} ${y + (s * 1.4) / 2})" fill="${rgba(accent, 0.05 + jitter * 0.05)}" />`
      );
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(name)} placeholder artwork">
  <defs>
    <radialGradient id="bg" cx="50%" cy="32%" r="78%">
      <stop offset="0%" stop-color="${rgba(accent, 0.5)}"/>
      <stop offset="42%" stop-color="${deep}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#0A0B10"/>
    </radialGradient>
    <linearGradient id="sil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F5F5F7" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0A0B10" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="34%" r="45%">
      <stop offset="0%" stop-color="${rgba(accent, 0.55)}"/>
      <stop offset="100%" stop-color="${rgba(accent, 0)}"/>
    </radialGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0A0B10" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0A0B10" stop-opacity="0.92"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g>${pattern.join('')}</g>
  <circle cx="200" cy="205" r="150" fill="url(#glow)"/>
  <g>${rays.join('')}</g>

  <!-- concentric orbit rings -->
  <circle cx="200" cy="205" r="128" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1.5"/>
  <circle cx="200" cy="205" r="160" fill="none" stroke="${rgba('#C7CBD5', 0.16)}" stroke-width="1" stroke-dasharray="5 9"/>
  <path d="M72 205 A128 128 0 0 1 200 77" fill="none" stroke="${accent}" stroke-opacity="0.7" stroke-width="2.5" stroke-linecap="round"/>

  <!-- neutral silhouette -->
  <path d="${silhouettePath()}" fill="url(#sil)" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.5"/>

  <!-- footer panel with name + number -->
  <rect x="0" y="452" width="${W}" height="${H - 452}" fill="url(#panel)"/>
  <line x1="56" y1="452" x2="344" y2="452" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5"/>
  <text x="200" y="502" text-anchor="middle" font-family="system-ui, 'Segoe UI', sans-serif" font-size="30" font-weight="700" letter-spacing="1.5" fill="#F5F5F7">${escapeXml(name.toUpperCase())}</text>
  <text x="200" y="532" text-anchor="middle" font-family="system-ui, 'Segoe UI', sans-serif" font-size="15" letter-spacing="6" fill="${accent}">NO. ${number} / 30</text>
  <text x="200" y="572" text-anchor="middle" font-family="system-ui, 'Segoe UI', sans-serif" font-size="12" letter-spacing="4" fill="${rgba('#F5F5F7', 0.45)}" stroke="none">PLACEHOLDER — DEV ONLY</text>
</svg>
`;
  return svg;
}

/* ------------------------------------------------------------------ */
/* Environment SVGs — mood-themed abstract backgrounds (16:9)          */
/* ------------------------------------------------------------------ */
const W_ENV = 1280;
const H_ENV = 720;

function envSvg([slug, , name, accent, theme]) {
  const deep = shade(accent, 0.22);
  const seed = theme + slug;
  const parts = [];

  // Base vertical gradient
  parts.push(`<rect width="${W_ENV}" height="${H_ENV}" fill="url(#base)"/>`);

  if (theme === 'storm') {
    // Thunderstorm: layered cloud blobs + lightning bolts
    for (let i = 0; i < 9; i += 1) {
      const x = rand(`${seed}c${i}`) * W_ENV;
      const y = rand(`${seed}cy${i}`) * H_ENV * 0.55;
      const r = 90 + rand(`${seed}cr${i}`) * 170;
      parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${rgba(deep, 0.35)}" filter="url(#soft)"/>`);
    }
    for (let i = 0; i < 3; i += 1) {
      const x = 200 + rand(`${seed}l${i}`) * 880;
      const jag = Array.from({ length: 6 }, (_, k) => {
        const jx = x + (k % 2 ? -1 : 1) * (12 + rand(`${seed}j${i}${k}`) * 40);
        const jy = 90 + k * (H_ENV * 0.45) / 6;
        return `${k === 0 ? 'M' : 'L'}${jx} ${jy}`;
      }).join(' ');
      parts.push(`<path d="${jag}" fill="none" stroke="${rgba(accent, 0.8)}" stroke-width="2.5" stroke-linejoin="round"/>`);
    }
  } else if (theme === 'cosmic') {
    // Starfield + nebula swirls
    for (let i = 0; i < 120; i += 1) {
      const x = rand(`${seed}s${i}`) * W_ENV;
      const y = rand(`${seed}sy${i}`) * H_ENV;
      const r = 0.6 + rand(`${seed}sr${i}`) * 1.8;
      parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${rgba('#F5F5F7', 0.25 + rand(`${seed}so${i}`) * 0.6)}"/>`);
    }
    for (let i = 0; i < 4; i += 1) {
      const x = rand(`${seed}n${i}`) * W_ENV;
      const y = rand(`${seed}ny${i}`) * H_ENV;
      parts.push(`<ellipse cx="${x}" cy="${y}" rx="${220 + rand(`${seed}nr${i}`) * 180}" ry="${90 + rand(`${seed}ne${i}`) * 90}" fill="${rgba(i % 2 ? accent : deep, 0.18)}" filter="url(#soft)"/>`);
    }
  } else if (theme === 'city') {
    // Night skyline silhouette
    parts.push(`<rect y="0" width="${W_ENV}" height="${H_ENV}" fill="url(#citysky)"/>`);
    let x = 0;
    while (x < W_ENV) {
      const w = 50 + rand(`${seed}b${x}`) * 80;
      const h = 180 + rand(`${seed}bh${x}`) * 300;
      parts.push(`<rect x="${x}" y="${H_ENV - h}" width="${w}" height="${h}" fill="${rgba(deep, 0.9)}"/>`);
      for (let wy = 0; wy < Math.floor(h / 40); wy += 1) {
        for (let wx = 0; wx < Math.floor(w / 22); wx += 1) {
          if (rand(`${seed}w${x}${wy}${wx}`) > 0.55) {
            parts.push(`<rect x="${x + 8 + wx * 22}" y="${H_ENV - h + 12 + wy * 40}" width="7" height="10" fill="${rgba(accent, 0.55)}"/>`);
          }
        }
      }
      x += w + 6 + rand(`${seed}g${x}`) * 14;
    }
  } else if (theme === 'chaos') {
    // Crimson arcane mist + reality rifts
    for (let i = 0; i < 7; i += 1) {
      const x = rand(`${seed}m${i}`) * W_ENV;
      const y = rand(`${seed}my${i}`) * H_ENV;
      parts.push(`<ellipse cx="${x}" cy="${y}" rx="${200 + rand(`${seed}mr${i}`) * 220}" ry="${110 + rand(`${seed}me${i}`) * 110}" fill="${rgba(i % 2 ? accent : deep, 0.28)}" filter="url(#soft)"/>`);
    }
    for (let i = 0; i < 3; i += 1) {
      const x = 250 + rand(`${seed}ri${i}`) * 780;
      const y = 150 + rand(`${seed}riy${i}`) * 300;
      const s = 90 + rand(`${seed}ris${i}`) * 70;
      parts.push(`<path d="M${x} ${y - s} L${x + s * 0.4} ${y - s * 0.2} L${x + s * 0.9} ${y} L${x + s * 0.4} ${y + s * 0.2} L${x} ${y + s} L${x - s * 0.4} ${y + s * 0.2} L${x - s * 0.9} ${y} L${x - s * 0.4} ${y - s * 0.2} Z" fill="none" stroke="${rgba(accent, 0.5)}" stroke-width="2"/>`);
    }
  } else if (theme === 'enchanted') {
    // Green & gold organic swirls + floating motes
    for (let i = 0; i < 6; i += 1) {
      const x = rand(`${seed}sw${i}`) * W_ENV;
      const y = rand(`${seed}swy${i}`) * H_ENV;
      const r = 120 + rand(`${seed}swr${i}`) * 180;
      parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${rgba(i % 2 ? accent : '#EAB308', 0.28)}" stroke-width="${2 + i}" filter="url(#soft)"/>`);
    }
    for (let i = 0; i < 60; i += 1) {
      parts.push(`<circle cx="${rand(`${seed}mo${i}`) * W_ENV}" cy="${rand(`${seed}moy${i}`) * H_ENV}" r="${1.5 + rand(`${seed}mor${i}`) * 3}" fill="${rgba('#EAB308', 0.4)}"/>`);
    }
  } else if (theme === 'tech') {
    // Circuit grid
    for (let gx = 0; gx <= W_ENV; gx += 64) {
      parts.push(`<line x1="${gx}" y1="0" x2="${gx}" y2="${H_ENV}" stroke="${rgba(accent, 0.12)}" stroke-width="1"/>`);
    }
    for (let gy = 0; gy <= H_ENV; gy += 64) {
      parts.push(`<line x1="0" y1="${gy}" x2="${W_ENV}" y2="${gy}" stroke="${rgba(accent, 0.12)}" stroke-width="1"/>`);
    }
    for (let i = 0; i < 24; i += 1) {
      const x = Math.floor(rand(`${seed}t${i}`) * 20) * 64;
      const y = Math.floor(rand(`${seed}ty${i}`) * 11) * 64;
      parts.push(`<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${rgba(accent, 0.7)}"/>`);
      parts.push(`<line x1="${x}" y1="${y}" x2="${x + 64 * (rand(`${seed}tl${i}`) > 0.5 ? 2 : -2)}" y2="${y + 64}" stroke="${rgba(accent, 0.4)}" stroke-width="2"/>`);
    }
  } else if (theme === 'mystic') {
    // Arcane circles
    const cx = W_ENV / 2;
    const cy = H_ENV / 2;
    for (let i = 0; i < 5; i += 1) {
      const r = 100 + i * 85;
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${rgba(i % 2 ? accent : deep, 0.4 - i * 0.05)}" stroke-width="${3 - i * 0.3}" stroke-dasharray="${i % 2 ? '18 12' : 'none'}"/>`);
    }
    for (let i = 0; i < 12; i += 1) {
      const a = (i * Math.PI) / 6;
      parts.push(`<line x1="${cx + Math.cos(a) * 160}" y1="${cy + Math.sin(a) * 160}" x2="${cx + Math.cos(a) * 420}" y2="${cy + Math.sin(a) * 420}" stroke="${rgba(accent, 0.18)}" stroke-width="1.5"/>`);
    }
  } else if (theme === 'stealth') {
    // Tactical hex grid + scan lines
    for (let r = 0; r < 10; r += 1) {
      for (let c = 0; c < 16; c += 1) {
        const hx = c * 88 + (r % 2) * 44;
        const hy = r * 82;
        if (rand(`${seed}h${r}${c}`) < 0.55) continue;
        const pts = Array.from({ length: 6 }, (_, k) => {
          const a = (Math.PI / 3) * k + Math.PI / 6;
          return `${hx + Math.cos(a) * 42},${hy + Math.sin(a) * 42}`;
        }).join(' ');
        parts.push(`<polygon points="${pts}" fill="${rgba(accent, 0.08)}" stroke="${rgba(accent, 0.2)}" stroke-width="1"/>`);
      }
    }
    for (let i = 0; i < 6; i += 1) {
      const y = rand(`${seed}sl${i}`) * H_ENV;
      parts.push(`<rect x="0" y="${y}" width="${W_ENV}" height="2" fill="${rgba('#F5F5F7', 0.08)}"/>`);
    }
  } else if (theme === 'mutant') {
    // Magnetic field arcs + moon disc
    parts.push(`<circle cx="${W_ENV * 0.74}" cy="${H_ENV * 0.3}" r="120" fill="${rgba('#C7CBD5', 0.35)}" filter="url(#soft)"/>`);
    for (let i = 0; i < 7; i += 1) {
      const ry = 90 + i * 90;
      parts.push(`<path d="M-60 ${H_ENV * 0.55} Q ${W_ENV / 2} ${H_ENV * 0.55 - ry} ${W_ENV + 60} ${H_ENV * 0.55}" fill="none" stroke="${rgba(i % 2 ? accent : deep, 0.3)}" stroke-width="2"/>`);
    }
  } else {
    // heroic — atmospheric horizon
    parts.push(`<rect width="${W_ENV}" height="${H_ENV}" fill="url(#horizon)"/>`);
    parts.push(`<circle cx="${W_ENV / 2}" cy="${H_ENV * 0.62}" r="260" fill="url(#sun)"/>`);
    for (let i = 0; i < 8; i += 1) {
      const y = H_ENV * 0.62 + i * 14;
      parts.push(`<rect x="0" y="${y}" width="${W_ENV}" height="5" fill="${rgba(deep, 0.35 - i * 0.03)}"/>`);
    }
  }

  // Vignette so overlay text stays readable
  parts.push(`<rect width="${W_ENV}" height="${H_ENV}" fill="url(#vig)"/>`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W_ENV} ${H_ENV}" width="${W_ENV}" height="${H_ENV}" role="img" aria-label="Abstract environment background for ${escapeXml(name)}">
  <defs>
    <radialGradient id="base" cx="50%" cy="30%" r="90%">
      <stop offset="0%" stop-color="${rgba(accent, 0.4)}"/>
      <stop offset="45%" stop-color="${rgba(deep, 0.85)}"/>
      <stop offset="100%" stop-color="#0A0B10"/>
    </radialGradient>
    <radialGradient id="vig" cx="50%" cy="50%" r="75%">
      <stop offset="60%" stop-color="#0A0B10" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0A0B10" stop-opacity="0.75"/>
    </radialGradient>
    <linearGradient id="citysky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${rgba(accent, 0.25)}"/>
      <stop offset="70%" stop-color="${rgba(deep, 0.9)}"/>
      <stop offset="100%" stop-color="#0A0B10"/>
    </linearGradient>
    <linearGradient id="horizon" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0A0B10"/>
      <stop offset="62%" stop-color="${rgba(deep, 0.8)}"/>
      <stop offset="100%" stop-color="#0A0B10"/>
    </linearGradient>
    <radialGradient id="sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${rgba(accent, 0.75)}"/>
      <stop offset="100%" stop-color="${rgba(accent, 0)}"/>
    </radialGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="26"/>
    </filter>
  </defs>
  ${parts.join('\n  ')}
</svg>
`;
  return svg;
}

/* ------------------------------------------------------------------ */
mkdirSync(CHAR_DIR, { recursive: true });
mkdirSync(ENV_DIR, { recursive: true });

let n = 0;
for (const entry of CHARACTERS) {
  writeFileSync(resolve(CHAR_DIR, `${entry[0]}.svg`), characterCard(entry));
  writeFileSync(resolve(ENV_DIR, `${entry[0]}.svg`), envSvg(entry));
  n += 2;
}
console.log(`Generated ${n} placeholder SVGs (${CHARACTERS.length} characters + ${CHARACTERS.length} environments).`);
