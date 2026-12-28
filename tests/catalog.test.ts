// Catalog checks. They also guard the owner's edits: run `npm test` after changing products.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getProduct, isOrderable, products, shortName } from '../src/lib/catalog.ts';

const publicDir = join(import.meta.dirname, '..', 'public');

test('slugs and item numbers are unique', () => {
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  assert.equal(new Set(products.map((p) => p.sku)).size, products.length);
});

test('prices are positive and tones are valid palette colors', () => {
  const tones = new Set(['butter', 'periwinkle', 'sage', 'peach']);
  for (const p of products) {
    assert.ok(p.price > 0, `${p.slug}: price`);
    assert.ok(tones.has(p.tone), `${p.slug}: invalid tone ${p.tone}`);
  }
});

test('every referenced image exists in public/', () => {
  for (const p of products) {
    const srcs = [...p.images.map((i) => i.src), ...(p.cutout ? [p.cutout] : [])];
    assert.ok(p.images.length > 0, `${p.slug}: needs at least one photo`);
    for (const src of srcs) assert.ok(existsSync(join(publicDir, src)), `${p.slug}: missing ${src}`);
    for (const img of p.images) assert.ok(img.alt.trim().length > 0, `${p.slug}: photo without alt text`);
  }
});

test('getProduct looks up stickers by slug and returns undefined for missing slugs', () => {
  assert.equal(getProduct('apple-cat-sticker')?.sku, '021');
  assert.equal(getProduct('clover-field-washi-tape'), undefined);
  assert.equal(getProduct(undefined), undefined);
});

test('isOrderable excludes sold-out items', () => {
  assert.equal(isOrderable('in-stock'), true);
  assert.equal(isOrderable('low-stock'), true);
  assert.equal(isOrderable('preorder'), true);
  assert.equal(isOrderable('sold-out'), false);
});

test('short names are non-empty, unique and the start of the full name', () => {
  const shorts = products.map((p) => shortName(p));
  assert.equal(new Set(shorts).size, products.length);
  products.forEach((p, i) => assert.ok(shorts[i].length > 0 && p.name.startsWith(shorts[i]), p.slug));
  assert.equal(shortName(getProduct('apple-cat-sticker')!), 'Apple Cat');
  assert.equal(shortName(getProduct('cat-drated-sticker')!), 'Cat-drated');
  assert.equal(shortName(getProduct('flower-frog-sticker')!), 'Flower Frog');
  assert.equal(shortName(getProduct('ducky-sticker')!), 'Ducky');
  assert.equal(shortName(getProduct('star-egg-sticker')!), 'Star Egg');
});
