import { test } from 'node:test';
import assert from 'node:assert/strict';
import { boundsOf, edgeOf, ellipseEdge, foldAt, outlineOf, type Pt } from '../src/lib/peel.ts';

const SQUARE: Pt[] = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];

/** An n by n picture with a solid block from (x0, y0) to (x1, y1), both included. */
function block(n: number, x0: number, y0: number, x1: number, y1: number) {
  const rgba = new Uint8ClampedArray(n * n * 4);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) rgba[(y * n + x) * 4 + 3] = 255;
  return rgba;
}

const points = (clip: string): Pt[] => [...clip.matchAll(/(-?[\d.]+)px (-?[\d.]+)px/g)].map((m) => [Number(m[1]), Number(m[2])]);
const matrix = (s: string) => s.match(/matrix\(([^)]+)\)/)![1].split(',').map(Number);
const apply = ([a, b, c, d, e, f]: number[], [x, y]: Pt): Pt => [a * x + c * y + e, b * x + d * y + f];
function inside(poly: Pt[], [x, y]: Pt) {
  let on = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) on = !on;
  }
  return on;
}

test('edgeOf finds the rim of the art and not its middle', () => {
  const n = 8;
  const edge = edgeOf(block(n, 2, 2, 5, 5), n);
  assert.equal(edge.length, 12);
  for (const [x, y] of edge) assert.ok(x === 2.5 / n || x === 5.5 / n || y === 2.5 / n || y === 5.5 / n, `${x},${y} is on the rim`);
  assert.ok(!edge.some(([x, y]) => x === 3.5 / n && y === 3.5 / n), 'the middle is not on the edge');
  assert.deepEqual(edgeOf(new Uint8ClampedArray(n * n * 4), n), [], 'an empty picture has no edge');
});

test('boundsOf trims an empty margin', () => {
  const n = 8;
  const b = boundsOf(edgeOf(block(n, 2, 1, 5, 6), n));
  assert.equal(b.left, 2.5 / n);
  assert.equal(b.top, 1.5 / n);
  assert.equal(b.width, 3 / n);
  assert.equal(b.height, 5 / n);
  assert.deepEqual(boundsOf([]), { left: 0, top: 0, width: 1, height: 1 }, 'no edge: the whole picture');
  assert.ok(boundsOf(ellipseEdge()).width > 0.99, 'the stand-in ellipse fills its picture');
});

test('outlineOf follows the art row by row and leaves its empty corners out', () => {
  const n = 8;
  // An L: a post on the left, a foot along the bottom.
  const rgba = block(n, 1, 1, 2, 6);
  block(n, 1, 5, 6, 6).forEach((v, i) => (rgba[i] ||= v));
  const shape = [...outlineOf(edgeOf(rgba, n)).matchAll(/([\d.]+)% ([\d.]+)%/g)].map((m): Pt => [Number(m[1]) / 100, Number(m[2]) / 100]);
  assert.equal(inside(shape, [2 / n, 3 / n]), true, 'the post');
  assert.equal(inside(shape, [5 / n, 6 / n]), true, 'the foot');
  assert.equal(inside(shape, [5 / n, 2 / n]), false, 'the empty corner');
});

test('a point on the fold line stays where it is', () => {
  const [w, h, nx, ny, f] = [300, 200, 0.6, 0.8, 0.3];
  const fold = foldAt(SQUARE, w, h, nx, ny, f);
  const hi = Math.max(...SQUARE.map(([u, v]) => nx * u * w + ny * v * h));
  const lo = Math.min(...SQUARE.map(([u, v]) => nx * u * w + ny * v * h));
  const q = hi - f * (hi - lo);
  for (const t of [-80, 0, 45]) {
    const on: Pt = [q * nx - ny * t, q * ny + nx * t];
    const [x, y] = apply(matrix(fold.matrix), on);
    assert.ok(Math.abs(x - on[0]) < 1e-6 && Math.abs(y - on[1]) < 1e-6, `moved to ${x},${y}`);
  }
});

test('the tip of the peeled corner lands inside the art', () => {
  for (const [nx, ny] of [
    [0.7, 0.7],
    [-0.7, -0.7],
    [1, 0],
    [0.3, -0.9],
  ]) {
    for (const f of [0.13, 0.26, 0.42]) {
      const [w, h] = [240, 180];
      const tip = SQUARE.map(([u, v]): Pt => [u * w, v * h]).sort((a, b) => nx * b[0] + ny * b[1] - (nx * a[0] + ny * a[1]))[0];
      const [x, y] = apply(matrix(foldAt(SQUARE, w, h, nx, ny, f).matrix), tip);
      assert.ok(x >= -1e-9 && x <= w && y >= -1e-9 && y <= h, `tip at ${x.toFixed(1)},${y.toFixed(1)} for n ${nx},${ny} f ${f}`);
    }
  }
});

test('f = 0.25 on a square leaves three quarters of the front, and the back covers the rest', () => {
  const fold = foldAt(SQUARE, 100, 100, 1, 0, 0.25);
  const front = points(fold.front);
  const back = points(fold.back);
  let kept = 0;
  let lifted = 0;
  for (let i = 0; i < 100; i++) {
    for (let j = 0; j < 100; j++) {
      if (inside(front, [i + 0.5, j + 0.5])) kept++;
      if (inside(back, [i + 0.5, j + 0.5])) lifted++;
    }
  }
  assert.equal(kept, 7500);
  assert.equal(lifted, 2500);
});

test('the fold is the same whatever the length of the direction, and f = 0 lifts nothing', () => {
  assert.deepEqual(foldAt(SQUARE, 90, 70, 3, 4, 0.2), foldAt(SQUARE, 90, 70, 0.6, 0.8, 0.2));
  const flat = foldAt(SQUARE, 100, 100, 0, 1, 0);
  assert.equal(inside(points(flat.front), [50, 99.9]), true, 'the whole front stays');
  assert.equal(inside(points(flat.back), [50, 99.9]), false, 'nothing is lifted');
});
