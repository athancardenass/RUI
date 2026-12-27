import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bundleTotals, stickerBundlePrice } from '../src/lib/bundle.ts';
import { getProduct } from '../src/lib/catalog.ts';
import { STICKER_TIERS } from '../src/data/products.ts';

const ducky = getProduct('ducky-sticker')!;
const appleCat = getProduct('apple-cat-sticker')!;
const frog = getProduct('flower-frog-sticker')!;
const washi = getProduct('clover-field-washi-tape')!;
const moon = getProduct('sleepy-moon-keychain')!;

test('STICKER_TIERS derives sticker details text', () => {
  assert.deepEqual(STICKER_TIERS, { 1: 25, 2: 45, 3: 65 });
  assert.equal(ducky.details.find((d) => d.label === 'Bundle')?.value, '2 for ₱45 · 3 for ₱65');
});

test('stickerBundlePrice computes cheapest total for any count', () => {
  assert.equal(stickerBundlePrice(0), 0);
  assert.equal(stickerBundlePrice(1), 25);
  assert.equal(stickerBundlePrice(2), 45);
  assert.equal(stickerBundlePrice(3), 65);
  assert.equal(stickerBundlePrice(4), 90);
  assert.equal(stickerBundlePrice(5), 110);
  assert.equal(stickerBundlePrice(6), 130);
  assert.equal(stickerBundlePrice(7), 155);
  assert.equal(stickerBundlePrice(9), 195);
});

test('bundleTotals mixes sticker designs across quantities', () => {
  assert.deepEqual(
    bundleTotals([
      { product: ducky, qty: 2 },
      { product: appleCat, qty: 1 },
    ]),
    { subtotal: 75, saving: 10, total: 65 },
  );
  assert.deepEqual(
    bundleTotals([
      { product: ducky, qty: 2 },
      { product: appleCat, qty: 2 },
      { product: frog, qty: 1 },
    ]),
    { subtotal: 125, saving: 15, total: 110 },
  );
});

test('bundleTotals leaves non-stickers at price × quantity and uses lowest variant price', () => {
  assert.deepEqual(bundleTotals([{ product: washi, qty: 2 }]), { subtotal: 240, saving: 0, total: 240 });
  // sleepy-moon-keychain has Clear (180) and Glitter (200): uses lowest (180).
  assert.deepEqual(
    bundleTotals([
      { product: moon, qty: 2 },
      { product: ducky, qty: 3 },
    ]),
    { subtotal: 435, saving: 10, total: 425 },
  );
});

test('bundleTotals handles empty and zero-qty lists safely', () => {
  assert.deepEqual(bundleTotals([]), { subtotal: 0, saving: 0, total: 0 });
  assert.deepEqual(bundleTotals([{ product: ducky, qty: 0 }]), { subtotal: 0, saving: 0, total: 0 });
});
