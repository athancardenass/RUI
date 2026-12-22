// The geometry of a peeling sticker. Pure functions: no DOM, so they are easy to test.
// A picture is described in shares of itself: 0..1 across and 0..1 down.

export type Pt = [number, number];

export interface Bounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Fold {
  /** clip-path of the front picture: what is still stuck down. */
  front: string;
  /** clip-path of the back: what has come up. */
  back: string;
  /** transform of the back: the peeled part, mirrored over the fold line and stood up a little. */
  matrix: string;
  /** background of the back: a dark crease at the fold, a bright roll beside it, a soft shade toward the tip. */
  paper: string;
}

/** The points along the edge of the art in an n by n picture (rgba, row by row): a solid pixel with an empty neighbour. */
export function edgeOf(rgba: ArrayLike<number>, n: number): Pt[] {
  const solid = (x: number, y: number) => x >= 0 && y >= 0 && x < n && y < n && rgba[(y * n + x) * 4 + 3] > 127;
  const edge: Pt[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (solid(x, y) && !(solid(x - 1, y) && solid(x + 1, y) && solid(x, y - 1) && solid(x, y + 1))) edge.push([(x + 0.5) / n, (y + 0.5) / n]);
    }
  }
  return edge;
}

/** The shape of the art as a clip-path: the first and the last edge point of every row. Takes the edge row by row, as edgeOf gives it. */
export function outlineOf(edge: Pt[]): string {
  const first = new Map<number, number>();
  const last = new Map<number, number>();
  for (const [x, y] of edge) {
    if (!first.has(y)) first.set(y, x);
    last.set(y, x);
  }
  const rim = [...first, ...[...last].reverse()];
  return `polygon(${rim.map(([y, x]) => `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`).join(',')})`;
}

/** The edge of an ellipse that fills the picture: what stands in when the art cannot be read. */
export function ellipseEdge(count = 48): Pt[] {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return [0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)];
  });
}

/** Where the art lies in its picture, so an empty margin can be trimmed. */
export function boundsOf(edge: Pt[]): Bounds {
  if (!edge.length) return { left: 0, top: 0, width: 1, height: 1 };
  let x0 = 1;
  let y0 = 1;
  let x1 = 0;
  let y1 = 0;
  for (const [x, y] of edge) {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return { left: x0, top: y0, width: Math.max(x1 - x0, 0.01), height: Math.max(y1 - y0, 0.01) };
}

/**
 * One state of the fold, in the pixels of a picture `w` by `h`. The corner that comes up lies in the
 * direction (nx, ny); `f` is the share of the art's reach along that direction that has come up.
 */
export function foldAt(edge: Pt[], w: number, h: number, nx: number, ny: number, f: number): Fold {
  const l = Math.hypot(nx, ny) || 1;
  nx /= l;
  ny /= l;
  // How far the art reaches along n, both ways. The fold line sits a share f of that reach in from the tip.
  let hi = -Infinity;
  let lo = Infinity;
  for (const [u, v] of edge) {
    const q = nx * u * w + ny * v * h;
    hi = Math.max(hi, q);
    lo = Math.min(lo, q);
  }
  const len = f * (hi - lo);
  const q = hi - len;
  // Everything past the fold line is hidden on the front and drawn mirrored on the back.
  const R = 2 * (w + h);
  const px = nx * q;
  const py = ny * q;
  const tx = -ny * R;
  const ty = nx * R;
  const quad = (s: number) =>
    `polygon(${[
      [px + tx, py + ty],
      [px - tx, py - ty],
      [px - tx + s * nx * R, py - ty + s * ny * R],
      [px + tx + s * nx * R, py + ty + s * ny * R],
    ]
      .map(([a, b]) => `${a.toFixed(1)}px ${b.toFixed(1)}px`)
      .join(',')})`;
  // A little less than a full mirror (2), because the flap stands up instead of lying flat. A point on the fold line stays put.
  const k = 1.8;
  const matrix = `matrix(${1 - k * nx * nx},${-k * nx * ny},${-k * nx * ny},${1 - k * ny * ny},${k * q * nx},${k * q * ny})`;
  // The paper back, along the gradient line of the box: the crease at the fold, the roll next to it, the shade at the tip.
  const deg = (Math.atan2(nx, -ny) * 180) / Math.PI;
  const half = (Math.abs(w * nx) + Math.abs(h * ny)) / 2;
  const at = q - (nx * w + ny * h) / 2 + half;
  const p = (s: number) => `${(at + s * len).toFixed(1)}px`;
  const paper = `linear-gradient(${deg.toFixed(1)}deg,var(--paper-crease) ${p(0)},var(--paper-near) ${p(0.12)},var(--paper-roll) ${p(0.34)},var(--paper-far) ${p(0.62)},var(--paper-tip) ${p(1)})`;
  return { front: quad(-1), back: quad(1), matrix, paper };
}
