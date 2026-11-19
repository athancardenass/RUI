// Writes public/sitemap.xml and public/robots.txt from the catalog. Runs before every build.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/config/site.ts';
import { products } from '../src/data/products.ts';
import { categories } from '../src/data/categories.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const base = site.url.replace(/\/$/, '');
const paths = ['/', '/shop', ...categories.map((c) => `/shop/${c.id}`), ...products.map((p) => `/products/${p.slug}`), '/about', '/contact'];

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n') +
  '\n</urlset>\n';
writeFileSync(join(root, 'sitemap.xml'), xml);

// While in demo mode the pages also carry a noindex tag (see src/components/layout/RootLayout.tsx).
writeFileSync(join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log(`sitemap: ${paths.length} urls`);
