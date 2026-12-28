# RÜI

Website for RÜI die-cut stickers. Customers browse the stickers, build a 3-for-₱65 bundle in Pick 3, save favorites to their wishlist, and send a ready-made order message in Messenger, Instagram or Facebook.

> Preview build: the five stickers are real; social handles and live domain in `src/config/site.ts` are placeholders until launch. See [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md).

## Quick start

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests: bundle pricing, catalog data, order links, peel, wishlist, encoding
npm run typecheck  # tsc --noEmit
npm run build      # sitemap + typecheck + production build into dist/
npm run preview    # serve dist/ locally
```

## Pages

| Page | Path | What it does |
| --- | --- | --- |
| Home | `/` | Butter hero (`RÜI` + four peelable stickers), `#stickers` shop band on ivory, `#pick` Pick 3 bundle picker on periwinkle, and ink footer |
| Product | `/products/:slug` | Sticker cut-out on its flat colour band, summary, `2 for ₱45 · 3 for ₱65` link to `/#pick`, plain ivory order slip, mobile order bar |
| Wishlist | `/wishlist` | Saved stickers with quantities (`1–20`), automatic bundle discount, and order slip |
| About | `/about` | The five stickers and links to Shop and Contact |
| Contact | `/contact` | Messenger, Instagram and Facebook links |

`/shop` and `/shop/*` redirect to `/#stickers`.

## Editing content

- **Stickers:** [src/data/products.ts](src/data/products.ts) and images in `public/images/products/<slug>/` (`main.webp` and `cutout.webp`). Run `npm test` after editing.
- **Brand, social handles & contact:** [src/config/site.ts](src/config/site.ts).
- **Palette & typography:** [src/index.css](src/index.css) and [index.html](index.html).
