// Sample product renders for the RÜI mock catalog. One renderer per product slug.
// Each returns { defs, body, focus: [x, y, zoom], tone } drawn in an 800 x 1000 frame.
import { C, mix, deep, light, PAPER, METAL, rng, place, M, P, tornEnd, fShadow, fDieCut, fAcrylic, doc } from './lib.mjs';

const W = 800, H = 1000;
const SH = fShadow('sh');
const metalGrad = `<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${METAL.hi}"/><stop offset=".45" stop-color="${METAL.mid}"/><stop offset=".7" stop-color="${METAL.lo}"/><stop offset="1" stop-color="${METAL.mid}"/></linearGradient>`;

// ---------- building blocks ----------

const STICKER_SETS = {
  meadow: {
    backing: light(C.sage, 0.5),
    main: [M.flower(C.peach, C.butter), M.butterfly(C.periwinkle, C.peach), M.daisy(), M.clover(deep(C.sage, 0.14)), M.sprig(deep(C.sage, 0.05)), M.flower(C.butter, C.peach),
      M.butterfly(C.peach, C.butter), M.mushroom(), M.daisy(C.peach), M.clover(deep(C.sage, 0.2), 3), M.flower(C.periwinkle, C.butter), M.leaf(deep(C.sage, 0.1))],
    small: [M.sparkle(C.butter, 18), M.flower(C.peach, C.ivory), M.sparkle(C.periwinkle, 16), M.heart(C.peach)],
  },
  fruit: {
    backing: light(C.peach, 0.55),
    main: [M.peach(), M.cherries(), M.lemon(), M.peach(mix(C.peach, C.butter, 0.25)), M.leaf(C.sage), M.cherries(),
      M.lemon(), M.peach(), M.heart(C.peach), M.lemon(), M.cherries(), M.peach(mix(C.peach, C.butter, 0.3))],
    small: [M.sparkle(C.butter, 18), M.leaf(deep(C.sage, 0.1)), M.sparkle(C.ivory, 16), M.flower(C.butter, C.peach)],
  },
  night: {
    backing: C.periwinkle,
    main: [M.moon(C.butter, 40, true), M.star(C.butter, 30), M.cloud(light(C.periwinkle, 0.7), light(C.periwinkle, 0.35)), M.star(C.ivory, 28), M.moon(C.ivory, 36, false), M.sparkle(C.butter, 30),
      M.cloud(C.ivory, light(C.periwinkle, 0.5)), M.star(C.peach, 28), M.moon(C.butter, 34, false), M.raindrop(light(C.periwinkle, 0.6)), M.star(C.butter, 26), M.sparkle(C.peach, 28)],
    small: [M.sparkle(C.butter, 16), M.star(C.ivory, 16), M.sparkle(C.ivory, 14), M.star(C.butter, 14)],
  },
  post: {
    backing: light(C.butter, 0.45),
    main: [M.envelope(C.periwinkle), M.stamp(C.sage), M.heart(C.peach), M.envelope(C.peach), M.stamp(C.periwinkle, 70, 86, place(0, 2, 0, 0.42, M.heart(C.ivory))), M.heart(deep(C.periwinkle, 0.05)),
      M.envelope(C.sage), M.stamp(C.peach, 70, 86, place(0, 0, 0, 0.5, M.star(C.ivory, 28))), M.heart(C.butter), M.envelope(C.butter), M.stamp(C.butter, 70, 86, place(0, 0, 0, 0.4, M.flower(C.peach, C.ivory))), M.heart(C.sage)],
    small: [M.sparkle(C.peach, 16), M.heart(C.periwinkle), M.sparkle(C.periwinkle, 14), M.flower(C.peach, C.butter)],
  },
};

function stickerLayer(set, seed, cells, scale = 0.62, die = 'dc') {
  const rand = rng(seed);
  return cells.map(([x, y, s], i) => {
    const art = s === 'small' ? set.small[i % set.small.length] : set.main[i % set.main.length];
    const k = s === 'small' ? 0.42 : scale * (0.9 + rand() * 0.2);
    return `<g filter="url(#${die})">${place(x, y, (rand() * 2 - 1) * 14, k, art)}</g>`;
  }).join('');
}

function stickerSheet(setKey, seed) {
  const set = STICKER_SETS[setKey];
  const cells = [];
  [-150, 0, 150].forEach((x, c) => [-175, -40, 95, 225].forEach((y, r) => cells.push([x + (r % 2 ? 10 : -6), y + (c % 2 ? 12 : 0), 'main'])));
  [[-80, -110], [78, -100], [-78, 160], [82, 165], [-150, 300], [150, -270]].forEach(([x, y]) => cells.push([x, y, 'small']));
  const text = setKey === 'night' ? C.ivory : C.ink;
  const body =
    `<g transform="translate(400 505) rotate(-3)">` +
    `<rect x="-235" y="-320" width="470" height="640" rx="18" fill="${set.backing}" filter="url(#sh)"/>` +
    `<text x="-205" y="-284" font-family="Georgia, 'Times New Roman', serif" font-weight="600" font-size="24" fill="${text}" opacity=".8">RÜI</text>` +
    `<rect x="-205" y="-272" width="150" height="2" rx="1" fill="${text}" opacity=".25"/>` +
    stickerLayer(set, seed, cells) +
    `</g>`;
  return { defs: SH + fDieCut('dc', 7), body, focus: [330, 420, 1.9] };
}

function annulus(cx, cy, R, r) {
  return `M${cx - R} ${cy}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0ZM${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
}

function washiRoll({ cx = 400, cy = 440, R = 175, fill, ground, width = 66, seed = 1, tailLen = 430, angle = -16, id = 'r' }) {
  const rand = rng(seed);
  let rings = '';
  for (let r = R * 0.66; r < R - 2; r += 7) rings += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="${deep(ground, 0.14)}" stroke-width="1" opacity=".45"/>`;
  const tail =
    `<g transform="translate(${cx} ${cy}) rotate(${angle}) translate(0 ${R - width + 4})" filter="url(#sh)">` +
    `<path d="${tornEnd(tailLen, width, rand)}" fill="${fill}" opacity=".95"/>` +
    `<rect x="0" y="0" width="${tailLen}" height="${width}" fill="${C.ivory}" opacity=".08"/>` +
    `</g>`;
  const roll =
    `<g filter="url(#sh)"><path d="${annulus(cx, cy, R, R * 0.64)}" fill="${ground}" fill-rule="evenodd"/></g>` +
    rings +
    `<circle cx="${cx}" cy="${cy}" r="${R - 1}" fill="none" stroke="${deep(ground, 0.22)}" stroke-width="2"/>` +
    `<path d="M${cx - R * 0.78} ${cy - R * 0.5}A${R * 0.92} ${R * 0.92} 0 0 1 ${cx + R * 0.2} ${cy - R * 0.9}" fill="none" stroke="${C.ivory}" stroke-width="6" stroke-linecap="round" opacity=".45"/>` +
    `<path d="${annulus(cx, cy, R * 0.64, R * 0.5)}" fill="${mix(C.ivory, C.butter, 0.22)}" fill-rule="evenodd"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${R * 0.5}" fill="none" stroke="${deep(C.butter, 0.3)}" stroke-width="3" opacity=".35"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${R * 0.64}" fill="none" stroke="${deep(C.butter, 0.25)}" stroke-width="1.5" opacity=".5"/>`;
  return tail + roll;
}

const washi = ({ patternDef, patternId, ground, width = 66, seed }) => ({
  defs: SH + patternDef,
  body: washiRoll({ fill: `url(#${patternId})`, ground, width, seed }),
  focus: [560, 600, 2.1],
});

function keychain(charm, { scale = 1.6, top = 470, cy = 640 } = {}) {
  const ringY = top - 92;
  const body =
    `<g filter="url(#acr)">${place(400, cy, -4, scale, charm)}</g>` +
    `<circle cx="400" cy="${top}" r="11" fill="none" stroke="${METAL.lo}" stroke-width="3" opacity=".6"/>` +
    `<g filter="url(#sh)">` +
    `<ellipse cx="400" cy="${top - 26}" rx="13" ry="20" fill="none" stroke="url(#metal)" stroke-width="6"/>` +
    `<circle cx="400" cy="${ringY}" r="62" fill="none" stroke="url(#metal)" stroke-width="9"/>` +
    `<path d="M346 ${ringY + 28}A62 62 0 0 1 380 ${ringY - 60}" fill="none" stroke="${METAL.lo}" stroke-width="3" opacity=".7"/>` +
    `<path d="M352 ${ringY - 34}A62 62 0 0 1 426 ${ringY - 58}" fill="none" stroke="${C.ivory}" stroke-width="3" stroke-linecap="round" opacity=".8"/>` +
    `</g>`;
  return { defs: SH + metalGrad + fAcrylic('acr', 14), body, focus: [400, cy - 30, 1.8] };
}

function notebook(ground = C.sage) {
  const body =
    `<g transform="translate(400 505) rotate(-4)">` +
    `<rect x="-206" y="-292" width="430" height="596" rx="14" fill="${C.ivory}" stroke="${mix(C.periwinkle, C.ivory, 0.5)}" stroke-width="2" filter="url(#sh)"/>` +
    `<path d="M218-280V292M222-276V288" stroke="${mix(C.periwinkle, C.ivory, 0.55)}" stroke-width="1.5"/>` +
    `<rect x="-215" y="-300" width="430" height="600" rx="16" fill="url(#cover)"/>` +
    `<rect x="-215" y="-300" width="44" height="600" rx="12" fill="url(#spine)"/>` +
    `<rect x="-120" y="-196" width="240" height="96" rx="14" fill="${C.ivory}" filter="url(#sh)"/>` +
    `<text x="0" y="-150" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="600" font-size="34" fill="${C.ink}">RÜI</text>` +
    `<rect x="-60" y="-132" width="120" height="3" rx="1.5" fill="${C.ink}" opacity=".25"/>` +
    `<rect x="150" y="-300" width="20" height="600" fill="${deep(C.peach, 0.12)}"/>` +
    `<rect x="153" y="-300" width="4" height="600" fill="${C.ivory}" opacity=".3"/>` +
    `</g>`;
  const defs = SH + P.meadow('cover', ground) +
    `<linearGradient id="spine" x1="0" x2="1"><stop offset="0" stop-color="${C.ink}" stop-opacity=".22"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></linearGradient>`;
  return { defs, body, focus: [430, 640, 1.9] };
}

function memoPad() {
  const rand = rng('memo');
  const fruits = [M.peach(), M.lemon(), M.cherries()];
  let border = '';
  const pts = [];
  for (let i = 0; i < 5; i++) pts.push([-180 + i * 90, -190], [-180 + i * 90, 190]);
  for (let i = 1; i < 4; i++) pts.push([-190, -190 + i * 95], [190, -190 + i * 95]);
  pts.forEach(([x, y], i) => { border += place(x, y, (rand() * 2 - 1) * 20, 0.46, fruits[i % 3]); });
  let lines = '';
  for (let y = -110; y <= 120; y += 38) lines += `<rect x="-130" y="${y}" width="260" height="2" rx="1" fill="${mix(C.periwinkle, C.ivory, 0.5)}"/>`;
  const sheet = (dx, dy, r) => `<rect x="${-230 + dx}" y="${-230 + dy}" width="460" height="460" rx="14" fill="${C.ivory}" transform="rotate(${r})" filter="url(#sh)"/>`;
  const body = `<g transform="translate(400 520) rotate(-5)">` + sheet(14, 16, 2) + sheet(7, 8, 1) + sheet(0, 0, 0) + lines + border + `</g>`;
  return { defs: SH, body, focus: [300, 360, 1.9] };
}

function bookmarks() {
  const bm = (ground, inner, rot, x) =>
    `<g transform="translate(${x} 520) rotate(${rot})" filter="url(#sh)">` +
    `<rect x="-75" y="-240" width="150" height="470" rx="16" fill="${ground}"/>${inner}` +
    `<circle cx="0" cy="-206" r="9" fill="${PAPER}" stroke="${deep(ground, 0.2)}" stroke-width="2"/>` +
    `<path d="M0-206C-14-250-6-286 6-312M0-206C8-252 18-282 30-300M0-206C-2-254-22-280-30-296" fill="none" stroke="${deep(C.periwinkle, 0.1)}" stroke-width="3" stroke-linecap="round"/>` +
    `</g>`;
  let phases = '';
  [-150, -60, 30, 120].forEach((y, i) => { phases += place(0, y, 0, 0.62, i === 3 ? `<circle r="36" fill="${C.ivory}"/>` : M.moon(C.ivory, 36, false)); });
  let constel = '';
  const pts = [[-30, -150], [20, -100], [-10, -40], [30, 20], [-20, 90], [24, 150]];
  constel += `<path d="M${pts.map((p) => p.join(' ')).join('L')}" fill="none" stroke="${C.periwinkle}" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round"/>`;
  pts.forEach(([x, y]) => { constel += place(x, y, 0, 0.5, M.star(C.periwinkle, 18)); });
  const body =
    bm(C.periwinkle, `<rect x="-75" y="-240" width="150" height="470" rx="16" fill="url(#st)"/>`, -12, 270) +
    bm(C.butter, phases, 0, 410) +
    bm(C.ivory, constel, 11, 550);
  return { defs: SH + P.stars('st', C.periwinkle, C.butter), body, focus: [420, 520, 1.8] };
}

function sunNote(color, cx, cy, rot, lines) {
  let d = '';
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2, r = 190 + 14 * Math.cos(a * 14);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }
  let ln = '';
  if (lines) for (let y = -60; y <= 70; y += 40) ln += `<rect x="${cx - 110}" y="${cy + y}" width="220" height="2.4" rx="1.2" fill="${deep(color, 0.2)}" opacity=".45"/>`;
  return `<g transform="rotate(${rot} ${cx} ${cy})"><path d="${d}Z" fill="${color}" filter="url(#sh)"/>${ln}</g>`;
}

function stickyNotes(color) {
  return {
    defs: SH,
    body: sunNote(light(color, 0.2), 424, 548, 14, false) + sunNote(light(color, 0.1), 412, 532, 6, false) + sunNote(color, 400, 515, -3, true),
    focus: [520, 380, 2],
  };
}

function letterSet() {
  let border = '';
  for (let i = 0; i < 5; i++) border += place(-150 + i * 75, -230, (i % 2 ? 12 : -10), 0.4, i % 2 ? M.leaf(C.sage) : M.flower(i % 4 ? C.peach : C.butter, C.ivory));
  const body =
    `<g transform="translate(360 640) rotate(-6)" filter="url(#sh)">` +
    `<rect x="-280" y="-170" width="560" height="340" rx="12" fill="${light(C.periwinkle, 0.6)}"/>` +
    `<path d="M-270-160L0 40L270-160" fill="none" stroke="${deep(C.periwinkle, 0.06)}" stroke-width="3" stroke-linejoin="round"/>` +
    `</g>` +
    `<g transform="translate(450 410) rotate(6)" filter="url(#sh)">` +
    `<rect x="-210" y="-280" width="420" height="560" rx="10" fill="url(#ln)"/>${border}` +
    `<text x="-150" y="-140" font-family="Georgia, 'Times New Roman', serif" font-weight="600" font-size="26" fill="${C.periwinkle}">Dear friend,</text>` +
    `</g>` +
    `<g filter="url(#dc)">${place(250, 760, -8, 0.7, M.heart(C.peach))}</g>`;
  return { defs: SH + P.lines('ln') + fDieCut('dc', 6), body, focus: [430, 300, 1.9] };
}

function pen(ink) {
  const inkDeep = deep(ink, 0.18);
  const body =
    `<path d="M150 820C220 760 300 800 280 850C262 892 200 870 236 820C268 776 360 760 430 800" fill="none" stroke="${inkDeep}" stroke-width="5" stroke-linecap="round" opacity=".85"/>` +
    `<g transform="translate(410 470) rotate(-38)" filter="url(#sh)">` +
    `<path d="M-330 0L-292-14H-270V14H-292Z" fill="url(#metal)"/>` +
    `<circle cx="-334" cy="0" r="3.6" fill="${inkDeep}"/>` +
    `<rect x="-272" y="-22" width="380" height="44" rx="20" fill="${C.ivory}" stroke="${mix(C.periwinkle, C.ivory, 0.45)}" stroke-width="2"/>` +
    `<rect x="-262" y="-22" width="110" height="44" rx="14" fill="${light(ink, 0.25)}"/>` +
    [-246, -226, -206, -186, -166].map((x) => `<rect x="${x}" y="-22" width="4" height="44" fill="${deep(ink, 0.1)}" opacity=".35"/>`).join('') +
    `<rect x="96" y="-26" width="200" height="52" rx="24" fill="${ink}"/>` +
    `<rect x="110" y="-38" width="170" height="12" rx="6" fill="url(#metal)"/>` +
    place(276, -32, 0, 0.32, M.clover(deep(C.sage, 0.12))) +
    `<rect x="-262" y="-16" width="540" height="6" rx="3" fill="${C.ivory}" opacity=".55"/>` +
    `</g>`;
  return { defs: SH + metalGrad, body, focus: [520, 360, 2] };
}

function pouch(ground) {
  const body =
    `<g transform="translate(400 530) rotate(-4)" filter="url(#sh)">` +
    `<path d="M-300-150C-300-170-286-180-266-180H266C286-180 300-170 300-150V150C300 172 284 182 262 182H-262C-284 182-300 172-300 150Z" fill="url(#fab)"/>` +
    `<path d="M-300-150C-300-170-286-180-266-180H266C286-180 300-170 300-150V-126H-300Z" fill="${deep(ground, 0.12)}"/>` +
    `<path d="M-280-152H280" stroke="${METAL.lo}" stroke-width="6" stroke-dasharray="4 4"/>` +
    `<rect x="150" y="-170" width="34" height="36" rx="6" fill="url(#metal)"/>` +
    `<path d="M167-136C150-90 186-70 164-30" fill="none" stroke="${C.peach}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M-300-110V150C-300 172-284 182-262 182H-200V-110Z" fill="${C.ink}" opacity=".06"/>` +
    `<path d="M-250 120C-80 150 80 150 250 118" fill="none" stroke="${C.ivory}" stroke-width="4" opacity=".3" stroke-linecap="round"/>` +
    `</g>`;
  return { defs: SH + metalGrad + P.meadow('fab', ground), body, focus: [520, 420, 1.9] };
}

function washiSet() {
  const defs = SH + P.floral('f1') + P.meadow('f2', C.butter);
  const body =
    washiRoll({ cx: 300, cy: 650, R: 110, fill: C.sage, ground: C.sage, width: 34, seed: 4, tailLen: 300, angle: -8 }) +
    washiRoll({ cx: 520, cy: 560, R: 130, fill: 'url(#f2)', ground: light(C.butter, 0.1), width: 48, seed: 3, tailLen: 260, angle: 18 }) +
    washiRoll({ cx: 330, cy: 360, R: 150, fill: 'url(#f1)', ground: light(C.peach, 0.15), width: 66, seed: 2, tailLen: 360, angle: -14 });
  return { defs, body, focus: [520, 420, 1.9] };
}

// ---------- registry ----------

const tones = { 'sticker-sheets': C.peach, 'washi-tapes': C.butter, keychains: C.periwinkle, stationery: C.sage };
const VAR = { sage: C.sage, butter: C.butter, peach: C.peach, periwinkle: C.periwinkle, ivory: C.ivory };

export const RENDER = {
  'meadow-diary-sticker-sheet': () => stickerSheet('meadow', 'meadow-diary'),
  'fruit-stand-sticker-sheet': () => stickerSheet('fruit', 'fruit-stand'),
  'night-sky-sticker-sheet': () => stickerSheet('night', 'night-sky'),
  'little-post-sticker-sheet': () => stickerSheet('post', 'little-post'),
  'clover-field-washi-tape': (v = 'sage') => washi({ patternDef: P.clover('p', VAR[v]), patternId: 'p', ground: VAR[v], seed: 5 }),
  'peach-orchard-washi-tape': () => washi({ patternDef: P.peaches('p'), patternId: 'p', ground: light(C.peach, 0.2), width: 86, seed: 6 }),
  'starlight-washi-tape': (v = 'periwinkle') => washi({ patternDef: P.stars('p', VAR[v], C.butter), patternId: 'p', ground: VAR[v], seed: 7 }),
  'gingham-picnic-washi-tape': (v = 'butter') => washi({ patternDef: P.gingham('p', VAR[v]), patternId: 'p', ground: light(VAR[v], 0.2), seed: 8 }),
  'pressed-petals-washi-set': () => washiSet(),
  'sleepy-moon-keychain': () => keychain(M.moon(C.butter, 110, true) + place(78, -70, 12, 1, M.star(C.butter, 34)) + place(56, 70, 0, 0.9, M.sparkle(C.peach, 18)), { scale: 1.45 }),
  'little-peach-keychain': () => keychain(M.peach(), { scale: 3.4, top: 480, cy: 650 }),
  'meadow-butterfly-keychain': (v = 'periwinkle') => keychain(M.butterfly(VAR[v], v === 'peach' ? C.butter : light(C.periwinkle, 0.35)), { scale: 2.9, top: 470, cy: 640 }),
  'cloud-puff-keychain': () => keychain(M.cloud(C.ivory, light(C.periwinkle, 0.25)) + place(0, 56, 0, 0.9, M.raindrop(C.periwinkle)), { scale: 2.9, top: 506, cy: 640 }),
  'meadow-walk-notebook': () => notebook(C.sage),
  'fruit-stand-memo-pad': () => memoPad(),
  'star-chart-bookmarks': () => bookmarks(),
  'sunny-days-sticky-notes': (v = 'butter') => stickyNotes(VAR[v]),
  'pen-pal-letter-set': () => letterSet(),
  'clover-gel-pen': (v = 'periwinkle') => pen(VAR[v]),
  'meadow-pencil-pouch': (v = 'sage') => pouch(VAR[v]),
};

// ---------- framing ----------

/** The printed ground behind a product shot: the category's own liner color, flat, as the shop page shows it. */
const backdrop = (tone) => ({ defs: '', body: `<rect width="${W}" height="${H}" fill="${tone}"/>` });

/** Die-cut sticker edge: a solid ivory border grown around the artwork, no shadow (the page lifts it). */
const fSticker = (id, radius) =>
  `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">` +
  `<feMorphology in="SourceAlpha" operator="dilate" radius="${radius}" result="grow"/>` +
  `<feComponentTransfer in="grow" result="solid"><feFuncA type="discrete" tableValues="0 1 1 1 1 1 1 1"/></feComponentTransfer>` +
  `<feFlood flood-color="${C.ivory}"/><feComposite in2="solid" operator="in" result="border"/>` +
  `<feMerge><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>` +
  `</filter>`;
const unshadowed = (body) => body.replaceAll(' filter="url(#sh)"', '');

const focusBox = ([x, y, z]) => {
  const w = W / z, h = H / z;
  return `${Math.round(x - w / 2)} ${Math.round(y - h / 2)} ${Math.round(w)} ${Math.round(h)}`;
};

/** A product shot: 'main' (on its category color), 'detail' (zoomed), 'cutout' (a transparent die-cut sticker). */
// Smaller objects are enlarged so every product fills its frame about equally.
const ZOOM = { 'washi-tapes': 1.24, keychains: 1.1 };
const zoomed = (product, body) => {
  const z = product.slug === 'pressed-petals-washi-set' ? 1.04 : ZOOM[product.category] ?? 1;
  return z === 1 ? body : `<g transform="translate(400 520) scale(${z}) translate(-400 -520)">${body}</g>`;
};

export function productShot(product, variantId, view) {
  const r = RENDER[product.slug](variantId);
  const tone = tones[product.category] ?? C.sage;
  const body = zoomed(product, r.body);
  if (view === 'cutout') return doc(W, H, r.defs + fSticker('die', 18), `<g filter="url(#die)">${unshadowed(body)}</g>`);
  const bg = backdrop(tone);
  const vb = view === 'detail' ? focusBox(r.focus) : undefined;
  return doc(W, H, bg.defs + r.defs, bg.body + body, vb);
}

/** Product in use: an open journal spread with the product resting on it. */
export function styledShot(product) {
  const rand = rng(product.slug + ':styled');
  const tone = tones[product.category] ?? C.sage;
  const r = RENDER[product.slug](product.variants?.[0]?.id);
  const isSticker = product.category === 'sticker-sheets';
  const isWashi = product.category === 'washi-tapes';
  const pageDefs = P.dots('dg') + fDieCut('dc2', 6) + fShadow('sh2', 8, 12, 10, 0.18);
  let extras = '';
  if (isSticker) {
    const setKey = { 'meadow-diary-sticker-sheet': 'meadow', 'fruit-stand-sticker-sheet': 'fruit', 'night-sky-sticker-sheet': 'night', 'little-post-sticker-sheet': 'post' }[product.slug];
    extras = stickerLayer(STICKER_SETS[setKey], product.slug, [[170, 360, 'main'], [290, 520, 'main'], [190, 690, 'main'], [560, 330, 'main'], [610, 600, 'main'], [500, 760, 'main'], [320, 330, 'small'], [640, 460, 'small']], 0.78, 'dc2');
  } else if (isWashi) {
    const fill = r.defs.includes('id="p"') ? 'url(#p)' : 'url(#f1)';
    extras = [[90, 250, -8], [430, 690, 6]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})" filter="url(#sh2)"><path d="${tornEnd(270, 58, rand)}" fill="${fill}" opacity=".95"/></g>`).join('') +
      `<g filter="url(#dc2)">${place(250, 520, -10, 0.7, M.flower(C.peach, C.butter))}${place(560, 470, 8, 0.6, M.butterfly(C.periwinkle, C.peach))}</g>`;
  }
  const spread =
    `<g transform="rotate(-4 400 520)">` +
    `<rect x="62" y="226" width="680" height="560" rx="16" fill="${mix(C.ivory, C.periwinkle, 0.12)}" filter="url(#sh2)"/>` +
    `<rect x="70" y="218" width="330" height="560" rx="10" fill="url(#dg)"/><rect x="400" y="218" width="330" height="560" rx="10" fill="url(#dg)"/>` +
    `<rect x="372" y="218" width="56" height="560" fill="url(#gutter)"/>` +
    `</g>`;
  const gutter = `<linearGradient id="gutter" x1="0" x2="1"><stop offset="0" stop-color="${C.ink}" stop-opacity="0"/><stop offset=".5" stop-color="${C.ink}" stop-opacity=".14"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></linearGradient>`;
  const item = isSticker || isWashi ? '' : `<g transform="translate(480 560) rotate(6) scale(0.56) translate(-400 -520)">${r.body}</g>`;
  const bg = `<rect width="${W}" height="${H}" fill="${tone}"/>`;
  return doc(W, H, gutter + pageDefs + r.defs, bg + spread + extras + item);
}
