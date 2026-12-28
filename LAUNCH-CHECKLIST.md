# RÜI launch checklist

Replace these placeholders before switching `demoMode` to `false`.

## 1. Accounts and links (required)

- [ ] `src/config/site.ts` → `social.instagram`: the real Instagram username.
- [ ] `src/config/site.ts` → `social.facebook`: the Facebook Page username or ID.
- [ ] `src/config/site.ts` → `social.messenger`: only if it differs from the Facebook Page.
- [ ] Test one order from a phone on each platform: Messenger prefills the message; Instagram and Facebook copy it to the clipboard.
- [ ] `src/config/site.ts` → `url`: the live domain, no trailing slash.
- [ ] `index.html`: replace `https://rui-shop.example` in the canonical and `og:` tags with the live domain.

## 2. Catalog (required)

- [x] Five real die-cut sticker designs (`Apple Cat`, `Flower Frog`, `Star Egg`, `Cat-drated`, `Ducky`).
- [ ] Confirm with the owner that different designs can be mixed in `2 for ₱45 · 3 for ₱65`, and confirm stock status (`Few left` on Flower Frog, Cat-drated, Ducky).
- [ ] Run `npm test` after any edit to `src/data/products.ts`.

## 3. Brand & Contact (optional)

- [ ] `src/config/site.ts` → `contact.email`, `contact.location`, `contact.replyTime` (leave empty to keep hidden).
- [ ] `public/og-image.png` (1200 × 630) and `public/favicon.svg` match the current design; replace if a custom logo mark is provided later.

## 4. Go live

- [ ] `src/config/site.ts` → `demoMode: false` (allows search engine indexing and removes preview chat notices).
- [ ] `npm run build`, deploy `dist/`, then verify every route on phone and desktop.
