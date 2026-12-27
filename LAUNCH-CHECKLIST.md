# RÜI launch checklist

Everything below is a placeholder or sample in the preview build. Replace each item, then switch off demo mode.

## 1. Accounts and links (required)

- [ ] `src/config/site.ts` → `social.instagram`: the real Instagram username.
- [ ] `src/config/site.ts` → `social.facebook`: the Facebook Page username or ID.
- [ ] `src/config/site.ts` → `social.messenger`: only if it differs from the Facebook Page.
- [ ] Test one order from a phone on each platform: Messenger should open with the message filled in; Instagram and Facebook should open with the message on the clipboard.
- [ ] `src/config/site.ts` → `url`: the live domain, no trailing slash.
- [ ] `index.html`: replace `https://rui-shop.example` in the canonical and `og:` tags with the live domain.

## 2. Catalog (required)

- [x] Stickers: five real designs, with the owner's drawings, names and prices (2026-12-22).
- [ ] Stickers: confirm with the owner that different designs can be mixed in the `2 for ₱45` and `3 for ₱65` deals.
- [ ] Stickers: add size and material to `STICKER_DETAILS` in `src/data/products.ts`, and confirm the Star Egg name and stock.
- [ ] `src/data/products.ts`: real products, names, one-line summaries, details and item numbers. Every entry marked `sample: true` is sample data.
- [ ] Real prices. All current prices on the `sample: true` entries are invented placeholders.
- [ ] Real availability for every product and variant.
- [ ] Real product photos in `public/images/products/<slug>/`, with alt text. The current images of the `sample: true` entries are generated sample renders.
- [ ] Remove `sample: true` from each real product.
- [ ] `src/data/categories.ts` and `src/data/collections.ts`: confirm the names, and the categories' blurbs, which only search engines read; pick each category's cover product.
- [ ] Run `npm test` after editing.

## 3. Brand (required)

- [ ] Logo: replace the provisional text mark in `src/components/ui/Logo.tsx` and `public/favicon.svg`.
- [ ] Fonts: confirm Erode, Shantell Sans and Switzer, or swap them (`index.html` and `src/index.css`). The sample product renders letter "RÜI" in a serif; regenerate them (`npm run art`) if the logo face changes.
- [ ] Palette: already the official five colors. Change nothing unless the brand changes.
- [ ] Tagline and description in `src/config/site.ts`.
- [ ] Social preview image: `public/og-image.png` (1200 × 630) shows the home page with the real stickers and the placeholder logo. Rebuild it once the real logo is in.

## 4. Words (required)

- [ ] About page (`src/pages/AboutPage.tsx`): its one line is sample copy. Replace it with the owner's own words.
- [ ] Contact page notes (`src/pages/ContactPage.tsx`): confirm the payment and delivery lines.
- [ ] Contact details: fill `contact.email`, `contact.location` and `contact.replyTime` in `src/config/site.ts`, or leave them empty to hide them.

## 5. Artwork (optional)

- [ ] The pages lead with the products as die-cut stickers put down on journal pages, with no scenery. To add illustrations or photos later (hand-painted art from an illustrator works best), ask for art spaces in the hero, the collections and the About page.
- [ ] Product photos read as die-cut stickers only with a transparent background: give each product a cut-out (PNG or WebP with alpha) as its `cutout`, and keep the shots in `images` on a flat background in the category's color.
- [ ] The home page's first spread places four stickers by hand and lays the duck on the headline (`PLACED` in `src/components/home/Hero.tsx`) and each shelf page shows that shelf's first four products. With real cut-outs, check the placements still look right.

## 6. Go live

- [ ] `src/config/site.ts` → `demoMode: false`. This removes the preview notices and sample labels and lets search engines index the site.
- [ ] Optional: set `announcement` for the bar above the header.
- [ ] `npm run build`, deploy `dist/`, then open every page on a phone and a laptop.
