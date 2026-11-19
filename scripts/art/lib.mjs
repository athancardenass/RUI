// Shared drawing kit for the RÜI sample art: palette, color math, filters, motifs, patterns.
// Everything renders to plain SVG strings. Output is deterministic (seeded), so reruns are stable.

export const C = {
  butter: '#FFDC95',
  periwinkle: '#8796B6',
  sage: '#C1D3A7',
  peach: '#FFB79F',
  ivory: '#FFFBF2',
  ink: '#22293A',
};

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
/** Mix two hex colors; t = share of b. */
export const mix = (a, b, t) => {
  const A = hex(a), B = hex(b);
  return toHex(A.map((v, i) => v + (B[i] - v) * t));
};
export const deep = (c, t = 0.22) => mix(c, C.ink, t);
export const light = (c, t = 0.45) => mix(c, C.ivory, t);

/** Paper tones used behind product shots. */
export const PAPER = mix(C.ivory, C.butter, 0.16);
export const METAL = { hi: mix(C.ivory, C.periwinkle, 0.12), mid: mix(C.periwinkle, C.ivory, 0.25), lo: mix(C.periwinkle, C.ink, 0.35) };

export function rng(seed) {
  let a = typeof seed === 'string' ? [...seed].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0, 7) : seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

/** Smooth closed blob through jittered points around an ellipse (Catmull-Rom to Bezier). */
export function blob(cx, cy, rx, ry, rand, points = 9, jitter = 0.16) {
  const pts = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const k = 1 + (rand() * 2 - 1) * jitter;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < points; i++) {
    const p0 = pts[(i - 1 + points) % points], p1 = pts[i], p2 = pts[(i + 1) % points], p3 = pts[(i + 2) % points];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d + 'Z';
}

export const doc = (w, h, defs, body, viewBox = `0 0 ${w} ${h}`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox}">` +
  `<defs>${defs}</defs>${body}</svg>\n`;

// ---------- filters ----------

/** Watercolor: displaced, softened edges with paper granulation. */
export const fWatercolor = (id, seed = 3, scale = 34, blur = 3.5, grain = 0.4) =>
  `<filter id="${id}" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">` +
  `<feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="${seed}" result="warp"/>` +
  `<feDisplacementMap in="SourceGraphic" in2="warp" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="shape"/>` +
  `<feGaussianBlur in="shape" stdDeviation="${blur}" result="soft"/>` +
  // Soft pigment pooling: large, gentle blotches rather than fine speckle.
  `<feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="${seed + 7}" result="grain"/>` +
  `<feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${-grain} ${(1 + grain * 0.5).toFixed(2)}" result="grainA"/>` +
  `<feComposite in="soft" in2="grainA" operator="in"/>` +
  `</filter>`;

/** Pooled watercolor edge: a darker rim where pigment collects. */
export const fWatercolorEdge = (id, seed = 3, scale = 34) =>
  `<filter id="${id}" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">` +
  `<feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="${seed}" result="warp"/>` +
  `<feDisplacementMap in="SourceGraphic" in2="warp" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="shape"/>` +
  `<feGaussianBlur in="shape" stdDeviation="1.4"/>` +
  `</filter>`;

/** Soft paper shadow, light from the top left. */
export const fShadow = (id, dx = 10, dy = 16, blur = 14, opacity = 0.2) =>
  `<filter id="${id}" x="-20%" y="-20%" width="150%" height="150%" color-interpolation-filters="sRGB">` +
  `<feGaussianBlur in="SourceAlpha" stdDeviation="${blur}"/>` +
  `<feOffset dx="${dx}" dy="${dy}" result="b"/>` +
  `<feFlood flood-color="${C.ink}" flood-opacity="${opacity}"/>` +
  `<feComposite in2="b" operator="in" result="s"/>` +
  `<feGaussianBlur in="SourceAlpha" stdDeviation="1.2"/><feOffset dx="1" dy="2" result="b2"/>` +
  `<feFlood flood-color="${C.ink}" flood-opacity="0.16"/><feComposite in2="b2" operator="in" result="s2"/>` +
  `<feMerge><feMergeNode in="s"/><feMergeNode in="s2"/><feMergeNode in="SourceGraphic"/></feMerge>` +
  `</filter>`;

/** Die-cut sticker: ivory border grown around the artwork, plus a small lift shadow. */
export const fDieCut = (id, radius = 6) =>
  `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">` +
  `<feMorphology in="SourceAlpha" operator="dilate" radius="${radius}" result="grow"/>` +
  `<feFlood flood-color="${C.ivory}"/><feComposite in2="grow" operator="in" result="border"/>` +
  `<feGaussianBlur in="grow" stdDeviation="2.4"/><feOffset dx="2" dy="3" result="sb"/>` +
  `<feFlood flood-color="${C.ink}" flood-opacity="0.18"/><feComposite in2="sb" operator="in" result="shadow"/>` +
  `<feMerge><feMergeNode in="shadow"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>` +
  `</filter>`;

/** Clear acrylic: a pale translucent rim with a bright edge. */
export const fAcrylic = (id, radius = 12) =>
  `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">` +
  `<feMorphology in="SourceAlpha" operator="dilate" radius="${radius}" result="grow"/>` +
  `<feFlood flood-color="${C.ivory}" flood-opacity="0.72"/><feComposite in2="grow" operator="in" result="slab"/>` +
  `<feMorphology in="grow" operator="erode" radius="2" result="inner"/>` +
  `<feComposite in="grow" in2="inner" operator="out" result="rim"/>` +
  `<feFlood flood-color="${METAL.mid}" flood-opacity="0.55"/><feComposite in2="rim" operator="in" result="rimc"/>` +
  `<feGaussianBlur in="grow" stdDeviation="9"/><feOffset dx="10" dy="16" result="sb"/>` +
  `<feFlood flood-color="${C.ink}" flood-opacity="0.18"/><feComposite in2="sb" operator="in" result="shadow"/>` +
  `<feMerge><feMergeNode in="shadow"/><feMergeNode in="slab"/><feMergeNode in="rimc"/><feMergeNode in="SourceGraphic"/></feMerge>` +
  `</filter>`;

// ---------- motifs (drawn around 0,0 at roughly 100 units) ----------

const t = (x, y, r = 0, s = 1) => `translate(${r1(x)} ${r1(y)}) rotate(${r1(r)}) scale(${s})`;
export const place = (x, y, r, s, body) => `<g transform="${t(x, y, r, s)}">${body}</g>`;

export const M = {
  flower(petal = C.peach, center = C.butter) {
    let g = '';
    for (let k = 0; k < 5; k++) g += `<ellipse cx="0" cy="-24" rx="16" ry="24" fill="${petal}" transform="rotate(${k * 72})"/>`;
    for (let k = 0; k < 5; k++) g += `<ellipse cx="0" cy="-20" rx="6" ry="12" fill="${light(petal, 0.4)}" transform="rotate(${k * 72})"/>`;
    return g + `<circle r="12" fill="${center}"/><circle r="5" cx="-3" cy="-3" fill="${light(center, 0.5)}"/>`;
  },
  daisy(center = C.butter) {
    let g = '';
    for (let k = 0; k < 10; k++)
      g += `<ellipse cx="0" cy="-26" rx="8" ry="22" fill="${C.ivory}" stroke="${mix(C.periwinkle, C.ivory, 0.35)}" stroke-width="2" transform="rotate(${k * 36})"/>`;
    return g + `<circle r="13" fill="${center}" stroke="${deep(center, 0.12)}" stroke-width="2"/>`;
  },
  leaf(color = C.sage) {
    return `<path d="M0 0C18-26 56-30 82 0C56 30 18 26 0 0Z" fill="${color}"/>` +
      `<path d="M4 0C30-4 52-4 76 0" fill="none" stroke="${deep(color, 0.25)}" stroke-width="2.4" stroke-linecap="round"/>`;
  },
  sprig(color = C.sage) {
    const leaf = (x, y, r, s) => place(x, y, r, s, M.leaf(color));
    return `<path d="M0 60C6 20 4-20-6-60" fill="none" stroke="${deep(color, 0.3)}" stroke-width="4" stroke-linecap="round"/>` +
      leaf(2, 36, -30, 0.42) + leaf(2, 30, 200, 0.42) + leaf(0, 4, -40, 0.38) + leaf(0, -2, 210, 0.38) + leaf(-4, -34, -60, 0.34) + leaf(-4, -36, 236, 0.32);
  },
  butterfly(w1 = C.periwinkle, w2 = C.peach) {
    const up = `<path d="M0-4C-16-48-64-56-60-18C-58 6-26 10 0 2Z" fill="${w1}"/><circle cx="-38" cy="-26" r="7" fill="${C.ivory}" opacity=".85"/>`;
    const low = `<path d="M0 6C-14 12-44 20-36 44C-26 60-6 38 0 12Z" fill="${w2}"/>`;
    return `<g>${up}${low}</g><g transform="scale(-1 1)">${up}${low}</g>` +
      `<ellipse rx="5" ry="26" cy="6" fill="${C.ink}"/>` +
      `<path d="M-2-18C-8-34-14-40-20-44M2-18C8-34 14-40 20-44" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="-20" cy="-44" r="3" fill="${C.ink}"/><circle cx="20" cy="-44" r="3" fill="${C.ink}"/>`;
  },
  star(color = C.butter, r = 30) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.46 : r;
      d += `${i ? 'L' : 'M'}${r1(Math.cos(a) * rr)} ${r1(Math.sin(a) * rr)}`;
    }
    return `<path d="${d}Z" fill="${color}" stroke="${color}" stroke-width="${r1(r * 0.28)}" stroke-linejoin="round"/>`;
  },
  sparkle(color = C.butter, r = 18) {
    const k = r * 0.16;
    return `<path d="M0 ${-r}Q${k} ${-k} ${r} 0Q${k} ${k} 0 ${r}Q${-k} ${k} ${-r} 0Q${-k} ${-k} 0 ${-r}Z" fill="${color}"/>`;
  },
  moon(color = C.butter, r = 40, face = true) {
    const body = `<path d="M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${r1(r * 0.56)} ${r} 0 0 1 0 ${-r}Z" fill="${color}"/>`;
    if (!face) return body;
    const ex = -r * 0.62;
    return body +
      `<path d="M${r1(ex - 7)} ${r1(-r * 0.08)}q7 6 14 0" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="${r1(ex - 1)}" cy="${r1(r * 0.22)}" r="${r1(r * 0.12)}" fill="${C.peach}" opacity=".85"/>`;
  },
  cloud(color = C.ivory, shade = mix(C.periwinkle, C.ivory, 0.45)) {
    return `<g fill="${shade}" transform="translate(3 5)"><circle cx="-30" cy="4" r="22"/><circle cx="-4" cy="-12" r="30"/><circle cx="28" cy="0" r="24"/><rect x="-52" y="0" width="104" height="26" rx="13"/></g>` +
      `<g fill="${color}"><circle cx="-30" cy="4" r="22"/><circle cx="-4" cy="-12" r="30"/><circle cx="28" cy="0" r="24"/><rect x="-52" y="0" width="104" height="26" rx="13"/></g>`;
  },
  raindrop(color = C.periwinkle) {
    return `<path d="M0-16C6-6 10 0 10 6A10 10 0 0 1-10 6C-10 0-6-6 0-16Z" fill="${color}"/>`;
  },
  peach(color = C.peach) {
    return place(-6, -36, -50, 0.36, M.leaf(C.sage)) + place(4, -36, -130, 0.3, M.leaf(deep(C.sage, 0.08))) +
      `<circle r="36" fill="${color}"/>` +
      `<path d="M2-34C-10-14-10 14 4 34" fill="none" stroke="${deep(color, 0.16)}" stroke-width="3" stroke-linecap="round" opacity=".7"/>` +
      `<ellipse cx="14" cy="10" rx="13" ry="10" fill="${deep(color, 0.1)}" opacity=".45"/>` +
      `<ellipse cx="-16" cy="-14" rx="9" ry="6" fill="${C.ivory}" opacity=".55" transform="rotate(-30 -16 -14)"/>`;
  },
  cherries(color = mix(C.peach, C.ink, 0.08)) {
    return `<path d="M-14 8C-10-14 0-32 6-40M14 12C10-10 8-28 6-40" fill="none" stroke="${deep(C.sage, 0.3)}" stroke-width="3" stroke-linecap="round"/>` +
      place(8, -40, -20, 0.32, M.leaf(C.sage)) +
      `<circle cx="-16" cy="18" r="16" fill="${color}"/><circle cx="16" cy="22" r="16" fill="${color}"/>` +
      `<circle cx="-21" cy="13" r="4.5" fill="${C.ivory}" opacity=".7"/><circle cx="11" cy="17" r="4.5" fill="${C.ivory}" opacity=".7"/>`;
  },
  lemon(color = C.butter) {
    let w = '';
    for (let k = 0; k < 8; k++) w += `<path d="M0 0L0-23" stroke="${color}" stroke-width="3.4" transform="rotate(${k * 45})"/>`;
    return `<circle r="32" fill="${color}"/><circle r="26" fill="${light(color, 0.62)}"/>${w}<circle r="4" fill="${color}"/>` +
      `<circle r="32" fill="none" stroke="${deep(color, 0.12)}" stroke-width="2"/>`;
  },
  heart(color = C.peach) {
    return `<path d="M0 30C-40 4-34-30-12-30C-2-30 0-22 0-18C0-22 2-30 12-30C34-30 40 4 0 30Z" fill="${color}"/>` +
      `<ellipse cx="-14" cy="-16" rx="6" ry="4" fill="${C.ivory}" opacity=".55" transform="rotate(-30 -14 -16)"/>`;
  },
  clover(color = deep(C.sage, 0.12), leaves = 4) {
    let g = '';
    for (let k = 0; k < leaves; k++)
      g += `<path d="M0 0C-24-12-22-38-8-38C-2-38 0-32 0-30C0-32 2-38 8-38C22-38 24-12 0 0Z" fill="${color}" transform="rotate(${k * (360 / leaves) + 45})"/>`;
    return `<path d="M0 0C6 14 12 26 22 34" fill="none" stroke="${deep(color, 0.2)}" stroke-width="3.4" stroke-linecap="round"/>${g}`;
  },
  envelope(color = C.periwinkle) {
    return `<rect x="-46" y="-30" width="92" height="62" rx="7" fill="${color}"/>` +
      `<path d="M-42-26L0 6L42-26" fill="none" stroke="${deep(color, 0.2)}" stroke-width="3.4" stroke-linejoin="round"/>` +
      place(0, 10, 0, 0.34, M.heart(C.peach));
  },
  stamp(color = C.sage, w = 70, h = 86, inner = '') {
    const rr = 5, nx = Math.round(w / (2 * rr)), ny = Math.round(h / (2 * rr));
    const sx = w / nx, sy = h / ny;
    let d = `M${-w / 2} ${-h / 2}`;
    for (let i = 0; i < nx; i++) d += `a${r1(sx / 2)} ${r1(sx / 2)} 0 0 1 ${r1(sx)} 0`;
    for (let i = 0; i < ny; i++) d += `a${r1(sy / 2)} ${r1(sy / 2)} 0 0 1 0 ${r1(sy)}`;
    for (let i = 0; i < nx; i++) d += `a${r1(sx / 2)} ${r1(sx / 2)} 0 0 1 ${r1(-sx)} 0`;
    for (let i = 0; i < ny; i++) d += `a${r1(sy / 2)} ${r1(sy / 2)} 0 0 1 0 ${r1(-sy)}`;
    return `<path d="${d}Z" fill="${C.ivory}"/><rect x="${-w / 2 + 7}" y="${-h / 2 + 7}" width="${w - 14}" height="${h - 14}" rx="3" fill="${color}"/>` +
      (inner || place(0, 0, 0, 0.42, M.flower(C.ivory, C.butter)));
  },
  sun(color = C.butter) {
    let rays = '';
    for (let k = 0; k < 10; k++) rays += `<ellipse cx="0" cy="-40" rx="6" ry="11" fill="${color}" transform="rotate(${k * 36})"/>`;
    return rays + `<circle r="26" fill="${color}"/><circle r="26" fill="none" stroke="${deep(color, 0.1)}" stroke-width="2"/>`;
  },
  mushroom() {
    return `<path d="M-12 0C-12 18-14 30-10 34H10C14 30 12 18 12 0Z" fill="${C.ivory}" stroke="${mix(C.periwinkle, C.ivory, 0.3)}" stroke-width="2"/>` +
      `<path d="M-40 4C-40-30 40-30 40 4C20 10-20 10-40 4Z" fill="${C.peach}"/>` +
      `<circle cx="-16" cy="-12" r="5" fill="${C.ivory}"/><circle cx="8" cy="-18" r="4" fill="${C.ivory}"/><circle cx="22" cy="-6" r="3.5" fill="${C.ivory}"/>`;
  },
};

// ---------- patterns (tile-based, for tape, covers and fabric) ----------

export const P = {
  clover(id, ground) {
    return `<pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse">` +
      `<rect width="64" height="64" fill="${ground}"/>` +
      place(18, 20, 10, 0.26, M.clover(deep(ground === C.butter ? C.sage : C.sage, ground === C.sage ? 0.3 : 0.12))) +
      place(48, 50, -20, 0.2, M.clover(ground === C.sage ? C.ivory : deep(C.sage, 0.15), 3)) +
      `<circle cx="50" cy="14" r="2.4" fill="${C.ivory}" opacity=".9"/><circle cx="12" cy="52" r="2" fill="${C.ivory}" opacity=".9"/>` +
      `</pattern>`;
  },
  peaches(id, ground = C.ivory) {
    return `<pattern id="${id}" width="96" height="80" patternUnits="userSpaceOnUse">` +
      `<rect width="96" height="80" fill="${ground}"/>` +
      place(26, 30, 0, 0.36, M.peach()) + place(74, 62, 0, 0.3, M.peach()) +
      place(72, 18, 30, 0.22, M.leaf(C.sage)) + place(20, 66, -150, 0.2, M.leaf(C.sage)) +
      `</pattern>`;
  },
  stars(id, ground, star = C.butter) {
    const outline = ground === C.ivory ? deep(C.butter, 0.18) : star;
    return `<pattern id="${id}" width="60" height="60" patternUnits="userSpaceOnUse">` +
      `<rect width="60" height="60" fill="${ground}"/>` +
      `<g stroke="${outline}" stroke-width="${ground === C.ivory ? 1.5 : 0}">${place(16, 18, 8, 0.36, M.star(star, 30))}</g>` +
      place(44, 44, 0, 0.5, M.sparkle(ground === C.ivory ? C.periwinkle : C.ivory, 12)) +
      `<circle cx="46" cy="12" r="2" fill="${ground === C.ivory ? C.periwinkle : C.ivory}"/><circle cx="12" cy="48" r="1.6" fill="${star}"/>` +
      `</pattern>`;
  },
  gingham(id, color) {
    const band = mix(color, C.ivory, 0.1);
    return `<pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse">` +
      `<rect width="28" height="28" fill="${C.ivory}"/>` +
      `<rect width="14" height="28" fill="${band}" opacity=".55"/><rect width="28" height="14" fill="${band}" opacity=".55"/>` +
      `</pattern>`;
  },
  floral(id, ground = C.ivory) {
    return `<pattern id="${id}" width="110" height="110" patternUnits="userSpaceOnUse">` +
      `<rect width="110" height="110" fill="${ground}"/>` +
      place(30, 30, 10, 0.3, M.flower(C.peach, C.butter)) + place(82, 78, -20, 0.26, M.flower(C.butter, C.peach)) +
      place(56, 40, 40, 0.22, M.leaf(C.sage)) + place(30, 84, -120, 0.22, M.leaf(C.sage)) + place(86, 24, 160, 0.2, M.leaf(deep(C.sage, 0.1))) +
      `</pattern>`;
  },
  meadow(id, ground = C.sage) {
    const fl = ground === C.butter ? C.peach : C.ivory;
    return `<pattern id="${id}" width="120" height="120" patternUnits="userSpaceOnUse">` +
      `<rect width="120" height="120" fill="${ground}"/>` +
      place(28, 34, 0, 0.26, M.flower(fl, C.butter)) + place(86, 86, 20, 0.22, M.daisy(C.butter)) +
      place(84, 26, -10, 0.24, M.flower(C.peach, C.ivory)) + place(26, 92, 0, 0.22, M.clover(deep(C.sage, 0.28), 3)) +
      place(56, 60, 30, 0.2, M.leaf(deep(ground, 0.18))) + place(108, 56, -140, 0.18, M.leaf(deep(ground, 0.18))) +
      `</pattern>`;
  },
  dots(id, ground = C.ivory, dot = mix(C.periwinkle, C.ivory, 0.35)) {
    return `<pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${ground}"/><circle cx="11" cy="11" r="1.6" fill="${dot}"/></pattern>`;
  },
  lines(id, ground = C.ivory, line = mix(C.periwinkle, C.ivory, 0.45)) {
    return `<pattern id="${id}" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="${ground}"/><rect y="28" width="40" height="1.6" fill="${line}"/></pattern>`;
  },
};

/** Torn paper end: a zigzag edge along x = len, used on tape tails. */
export function tornEnd(len, h, rand, teeth = 7) {
  let d = `M0 0H${len}`;
  for (let i = 1; i <= teeth; i++) {
    const y = (i / teeth) * h;
    d += `L${r1(len + (i % 2 ? 8 + rand() * 6 : -2 - rand() * 4))} ${r1(y)}`;
  }
  return d + `H0Z`;
}
