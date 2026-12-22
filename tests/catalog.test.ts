// Catalog checks. They also guard the owner's edits: run `npm test` after changing products.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { categories, collections, getProduct, products, queryCatalog, relatedProducts, shortName, sortProducts, variantFor } from '../src/lib/catalog.ts';

const publicDir = join(import.meta.dirname, '..', 'public');

test('slugs and item numbers are unique', () => {
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  assert.equal(new Set(products.map((p) => p.sku)).size, products.length);
});

test('every product points at a real category and collection', () => {
  const cats = new Set(categories.map((c) => c.id));
  const cols = new Set(collections.map((c) => c.id));
  for (const p of products) {
    assert.ok(cats.has(p.category), `${p.slug}: unknown category ${p.category}`);
    if (p.collection) assert.ok(cols.has(p.collection), `${p.slug}: unknown collection ${p.collection}`);
  }
  for (const c of categories) assert.ok(getProduct(c.coverProduct), `${c.id}: cover product missing`);
});

test('prices are positive and variants are well formed', () => {
  for (const p of products) {
    assert.ok(p.price > 0, `${p.slug}: price`);
    const ids = (p.variants ?? []).map((v) => v.id);
    assert.equal(new Set(ids).size, ids.length, `${p.slug}: duplicate variant id`);
    for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, `${p.slug}: variant id "${id}" must be URL-safe`);
    if (ids.length) assert.ok(p.variantLabel, `${p.slug}: variants need a variantLabel`);
  }
});

test('every referenced image exists in public/', () => {
  for (const p of products) {
    const srcs = [...p.images.map((i) => i.src), ...(p.variants ?? []).flatMap((v) => (v.image ? [v.image.src] : [])), ...(p.cutout ? [p.cutout] : [])];
    assert.ok(p.images.length > 0, `${p.slug}: needs at least one photo`);
    for (const src of srcs) assert.ok(existsSync(join(publicDir, src)), `${p.slug}: missing ${src}`);
    for (const img of p.images) assert.ok(img.alt.trim().length > 0, `${p.slug}: photo without alt text`);
  }
});

test('search matches words in any order, ignores accents and case, and finds item numbers', () => {
  assert.ok(queryCatalog({ q: 'MOON keychain' }).some((p) => p.slug === 'sleepy-moon-keychain'));
  assert.ok(queryCatalog({ q: 'keychain moon' }).some((p) => p.slug === 'sleepy-moon-keychain'));
  assert.deepEqual(queryCatalog({ q: 'no. 005' }).map((p) => p.slug), ['clover-field-washi-tape']);
  assert.equal(queryCatalog({ q: 'zzzz' }).length, 0);
});

test('filters combine', () => {
  const r = queryCatalog({ category: 'keychains', inStock: true });
  assert.ok(r.length > 0 && r.every((p) => p.category === 'keychains' && p.availability !== 'sold-out'));
  assert.ok(queryCatalog({ collection: 'night-sky' }).every((p) => p.collection === 'night-sky'));
});

test('sorting', () => {
  const asc = sortProducts(products, 'price-asc').map((p) => p.price);
  assert.deepEqual(asc, [...asc].sort((a, b) => a - b));
  const newest = sortProducts(products, 'newest');
  assert.ok(newest[0].addedAt >= newest[newest.length - 1].addedAt);
  const featured = sortProducts([{ ...products[0], availability: 'sold-out' }, ...products.slice(1)], 'featured');
  assert.equal(featured[featured.length - 1].availability, 'sold-out');
});

test('variantFor honours the request, else picks the first orderable variant', () => {
  const nb = getProduct('meadow-walk-notebook');
  assert.ok(nb);
  assert.equal(variantFor(nb, 'plain')?.id, 'plain');
  assert.equal(variantFor(nb, 'nope')?.id, 'dot-grid');
  assert.equal(variantFor(getProduct('apple-cat-sticker')!, 'x'), undefined);
});

test('related products exclude the product itself', () => {
  for (const p of products) {
    const r = relatedProducts(p, 4);
    assert.ok(r.length <= 4 && !r.some((x) => x.slug === p.slug));
  }
});

test('short names are non-empty, unique and the start of the full name', () => {
  const shorts = products.map((p) => shortName(p));
  assert.equal(new Set(shorts).size, products.length);
  products.forEach((p, i) => assert.ok(shorts[i].length > 0 && p.name.startsWith(shorts[i]), p.slug));
  const short = (slug: string) => shortName(getProduct(slug)!);
  assert.equal(short('apple-cat-sticker'), 'Apple Cat');
  assert.equal(short('clover-field-washi-tape'), 'Clover Field');
  assert.equal(short('pressed-petals-washi-set'), 'Pressed Petals');
  assert.equal(short('sleepy-moon-keychain'), 'Sleepy Moon');
});
