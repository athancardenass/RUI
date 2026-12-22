// Generates the SAMPLE product renders and the favicon used by the RÜI mock catalog.
// Run: npm run art. Output: public/images/products/<slug>/*.svg and public/favicon.svg.
// Real product photos replace these: put them in public/images/products/<slug>/ and update
// the paths in src/data/products.ts. This script is only for the placeholder art.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../src/data/products.ts';
import { productShot, styledShot } from './art/products.mjs';
import * as S from './art/scenes.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
let count = 0;
const write = (rel, svg) => {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, svg);
  count++;
};

// Real art (no `sample: true`) is never overwritten, and the renderer has no entry for it.
for (const p of products.filter((q) => q.sample)) {
  const dir = `images/products/${p.slug}`;
  const imaged = (p.variants ?? []).filter((v) => v.image);
  if (imaged.length) for (const v of imaged) write(`${dir}/main-${v.id}.svg`, productShot(p, v.id, 'main'));
  else write(`${dir}/main.svg`, productShot(p, undefined, 'main'));
  write(`${dir}/detail.svg`, productShot(p, imaged[0]?.id, 'detail'));
  write(`${dir}/styled.svg`, styledShot(p));
  write(`${dir}/cutout.svg`, productShot(p, imaged[0]?.id, 'cutout'));
}

write('favicon.svg', S.favicon());

console.log(`wrote ${count} files to public/`);
