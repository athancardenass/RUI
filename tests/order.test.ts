import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildOrderMessage, normalizeHandle, orderLinks, productUrl, MESSENGER_URL_LIMIT } from '../src/lib/order.ts';

const line = { name: 'Clover Field washi tape', sku: '005', option: { label: 'Colorway', value: 'Sage' }, url: 'https://rui.test/products/clover-field-washi-tape?v=sage' };

test('single order message carries greeting, name, item number, variation and link', () => {
  const msg = buildOrderMessage([line], 'order', 'Hi RÜI!');
  assert.equal(
    msg,
    'Hi RÜI! Can I order this, please?\nClover Field washi tape (No. 005)\nColorway: Sage\nhttps://rui.test/products/clover-field-washi-tape?v=sage',
  );
});

test('several pieces keep their numbers and the question speaks in the plural', () => {
  const msg = buildOrderMessage([{ ...line, option: undefined }, { name: 'Cloud Puff keychain', sku: '013', url: 'https://rui.test/products/cloud-puff-keychain' }], 'order', 'Hi!');
  assert.match(msg, /^Hi! Can I order these, please\?\n1\. Clover Field washi tape \(No\. 005\)\n/);
  assert.match(msg, /\n2\. Cloud Puff keychain \(No\. 013\)\nhttps:\/\/rui\.test\/products\/cloud-puff-keychain$/);
  assert.ok(!msg.includes('\n\n'), 'no blank lines');
});

test('restock and pre-order intents change the wording', () => {
  assert.match(buildOrderMessage([line], 'restock', 'Hi'), /^Hi Will this be back in stock\?\n/);
  assert.match(buildOrderMessage([line], 'preorder', 'Hi'), /^Hi Can I pre-order this, please\?\n/);
  assert.match(buildOrderMessage([line, line], 'preorder', 'Hi'), /^Hi Can I pre-order these, please\?\n/);
});

test('normalizeHandle accepts what an owner might paste', () => {
  assert.equal(normalizeHandle('rui.studio'), 'rui.studio');
  assert.equal(normalizeHandle('  @rui.studio '), 'rui.studio');
  assert.equal(normalizeHandle('https://www.instagram.com/rui.studio/'), 'rui.studio');
  assert.equal(normalizeHandle('www.facebook.com/ruistudio'), 'ruistudio');
  assert.equal(normalizeHandle('https://www.facebook.com/profile.php?id=1234567'), '1234567');
  assert.equal(normalizeHandle('not a handle!'), '');
  assert.equal(normalizeHandle(''), '');
});

test('connected accounts get official link formats; Messenger carries the message', () => {
  const msg = buildOrderMessage([line], 'order', 'Hi RÜI!');
  const links = orderLinks({ instagram: '@rui.studio', facebook: 'ruistudio', messenger: '' }, msg);
  const m = new URL(links.messenger.href);
  assert.equal(m.origin + m.pathname, 'https://m.me/ruistudio');
  assert.equal(m.searchParams.get('text'), msg);
  assert.equal(links.messenger.prefilled, true);
  assert.equal(links.instagram.href, 'https://ig.me/m/rui.studio');
  assert.equal(links.facebook.href, 'https://www.facebook.com/ruistudio');
  assert.ok(links.instagram.connected && links.facebook.connected && links.messenger.connected);
});

test('missing accounts fall back to each platform home page and say so', () => {
  const links = orderLinks({ instagram: '', facebook: '', messenger: '' }, 'hello');
  assert.equal(links.messenger.href, 'https://www.messenger.com/');
  assert.equal(links.instagram.href, 'https://www.instagram.com/');
  assert.equal(links.facebook.href, 'https://www.facebook.com/');
  assert.ok(!links.messenger.connected && !links.instagram.connected && !links.facebook.connected);
});

test('very long messages drop the Messenger text parameter instead of breaking the link', () => {
  const links = orderLinks({ instagram: '', facebook: 'ruistudio', messenger: '' }, 'x'.repeat(MESSENGER_URL_LIMIT));
  assert.equal(links.messenger.href, 'https://m.me/ruistudio');
  assert.equal(links.messenger.prefilled, false);
});

test('productUrl encodes the variant', () => {
  assert.equal(productUrl('https://rui.test', 'pen', 'sage green'), 'https://rui.test/products/pen?v=sage%20green');
  assert.equal(productUrl('https://rui.test', 'pen'), 'https://rui.test/products/pen');
});
