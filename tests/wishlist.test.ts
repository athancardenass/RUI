import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clampQty, MAX_QTY, sanitizeWishlist } from '../src/store/wishlist.ts';

test('sanitizeWishlist migrates v1 slugs without losing saved pieces', () => {
  const v1 = { slugs: ['ducky-sticker', 'apple-cat-sticker', 'flower-frog-sticker'] };
  assert.deepEqual(sanitizeWishlist(v1), {
    slugs: ['ducky-sticker', 'apple-cat-sticker', 'flower-frog-sticker'],
    qty: { 'ducky-sticker': 1, 'apple-cat-sticker': 1, 'flower-frog-sticker': 1 },
  });
});

test('sanitizeWishlist drops unknown slugs, duplicates and orphan quantities', () => {
  const raw = {
    slugs: ['ducky-sticker', 'no-such-item', 'ducky-sticker', 42, 'apple-cat-sticker'],
    qty: { 'ducky-sticker': 3, 'no-such-item': 5, orphan: 2 },
  };
  assert.deepEqual(sanitizeWishlist(raw), {
    slugs: ['ducky-sticker', 'apple-cat-sticker'],
    qty: { 'ducky-sticker': 3, 'apple-cat-sticker': 1 },
  });
});

test('sanitizeWishlist clamps quantities to 1..20 and falls back to 1 for non-numbers', () => {
  const raw = {
    slugs: ['ducky-sticker', 'apple-cat-sticker', 'flower-frog-sticker', 'star-egg-sticker'],
    qty: {
      'ducky-sticker': 0,
      'apple-cat-sticker': 99,
      'flower-frog-sticker': Number.NaN,
      'star-egg-sticker': '3',
    },
  };
  assert.deepEqual(sanitizeWishlist(raw), {
    slugs: ['ducky-sticker', 'apple-cat-sticker', 'flower-frog-sticker', 'star-egg-sticker'],
    qty: {
      'ducky-sticker': 1,
      'apple-cat-sticker': MAX_QTY,
      'flower-frog-sticker': 1,
      'star-egg-sticker': 1,
    },
  });
});

test('sanitizeWishlist safely handles malformed payloads and prototype keys', () => {
  assert.deepEqual(sanitizeWishlist(null), { slugs: [], qty: {} });
  assert.deepEqual(sanitizeWishlist('bad'), { slugs: [], qty: {} });
  assert.deepEqual(sanitizeWishlist([]), { slugs: [], qty: {} });
  assert.deepEqual(sanitizeWishlist({ slugs: ['__proto__', 'constructor', 'ducky-sticker'], qty: [] }), {
    slugs: ['ducky-sticker'],
    qty: { 'ducky-sticker': 1 },
  });
  assert.equal(clampQty(2.6), 3);
  assert.equal(clampQty(-10), 1);
  assert.equal(clampQty(Infinity), 1);
});

test('sanitizeWishlist silently drops ids of removed non-sticker products while keeping stickers', () => {
  const savedBeforeUpdate = {
    slugs: ['clover-field-washi-tape', 'ducky-sticker', 'sleepy-moon-keychain', 'meadow-walk-notebook', 'star-egg-sticker'],
    qty: {
      'clover-field-washi-tape': 2,
      'ducky-sticker': 3,
      'sleepy-moon-keychain': 1,
      'meadow-walk-notebook': 4,
      'star-egg-sticker': 2,
    },
  };
  assert.deepEqual(sanitizeWishlist(savedBeforeUpdate), {
    slugs: ['ducky-sticker', 'star-egg-sticker'],
    qty: { 'ducky-sticker': 3, 'star-egg-sticker': 2 },
  });
});
