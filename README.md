# RÜI

Website for RÜI, a stationery and lifestyle brand. Customers browse a catalog, save favorites and place orders through Instagram, Messenger or Facebook. The site has no cart, checkout or payment: every product page writes the order message for the customer, who sends it in a chat.

> This is a preview build. The five stickers are real; every other product, price, photo, story line and social link is a sample. See [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) for what to replace before going live.

## Quick start

Requires Node.js 22.18 or newer (Node 24 recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests: order messages, links, catalog data, text encoding
npm run build      # sitemap + type check + production build into dist/
npm run preview    # serve the production build locally
npm run art        # regenerate the sample artwork (only while using sample art)
```

## What is in the site

| Page | Path | What it does |
| --- | --- | --- |
| Home | `/` | An open journal: its stickers can be pulled off and stuck anywhere, its bookmarks turn the page to each shelf. Then the interactive sticker envelope ("Pick three"), new pieces, collections and how to order |
| Shop | `/shop`, `/shop/<category>` | Shelf tabs, a sticker-label search, a sticker-sheet sort, in stock only, collection filter (`?collection=`) |
| Product | `/products/<slug>` | Photos, variations (`?v=`), price, availability, order slip, wishlist, related pieces |
| Wishlist | `/wishlist` | Saved pieces with quantities (1–20), automatic sticker bundle pricing and one message to order all orderable items (or ask for restock if all are sold out) |
| About | `/about` | The five stickers and one line about the shop (sample copy) |
| Contact | `/contact` | The three chat apps and three short notes: order, pay, delivery |

Search, sort and filters live in the URL, so any result can be shared as a link.

## How ordering works

1. The customer picks a variation on a product page, sets quantities on the wishlist, or packs up to three stickers into the home page's sticker envelope. The order slip writes a message with product names, quantities (`× qty`), item numbers, prices in pesos, any sticker bundle discount (`2 for ₱45 · 3 for ₱65`, designs mixed), and total. Single-item messages keep a link back to that piece (truncated visually on one line in the slip, copied in full); multi-item messages omit links. On phones, a fixed order strip keeps the total and Messenger button within reach while the slip's button is below the viewport.
2. They tap a platform:
   - **Messenger** opens `https://m.me/<page>?text=<message>`, the link format Meta documents for prefilled messages. The message is also copied to the clipboard.
   - **Instagram** opens `https://ig.me/m/<username>` (Meta's DM link). Instagram has no documented way to prefill a message, so the site copies it to the clipboard and tells the customer to paste it.
   - **Facebook** opens the Page. The message is copied for the customer to paste into Message.
3. The owner confirms stock, total, payment and delivery in the chat.

Sold-out pieces turn a product slip into a restock question (with no prices or totals); on the wishlist, sold-out pieces are omitted from order lines and totals unless every saved piece is sold out, in which case all of them are asked about as a restock. Pre-order pieces turn into a pre-order message.

## Project structure

```
src/
  config/site.ts        brand name, tagline, social accounts, contact, currency, demo mode
  data/                 products.ts, categories.ts, collections.ts (the whole catalog)
  types/catalog.ts      Product, Variant, Category, Collection types
  lib/                  order messages and links, catalog search and sort, price format, clipboard, the fold of a peeling sticker
  store/                wishlist (Zustand, saved to localStorage) and screen-reader announcements
  hooks/                page title and meta tags, media queries
  components/
    layout/             header, footer, search and menu dialogs, page title, colored divider pages
    journal/            stickers that peel, washi tape that unrolls, hand-drawn tick and arrow, binding rings
    product/            product card and grid, gallery, variation picker, wishlist button
    order/OrderSlip.tsx the order message and platform buttons
    home/               homepage sections
    ui/                 logo, price, availability tag, brand icons
  pages/                one file per page
  router.tsx            routes (pages other than Home load on demand)
  index.css             design tokens (@theme) and shared component styles
public/
  images/products/      product art (the stickers are real art, the rest are sample renders)
scripts/
  generate-art.mjs      draws the sample product renders, their die-cut stickers and the favicon
  generate-sitemap.mjs  writes sitemap.xml and robots.txt (runs on every build)
tests/                  node:test unit tests
```

## Editing content

Everything a shop owner changes lives in data and config files. No page component needs editing.

### Products

Edit [src/data/products.ts](src/data/products.ts). Each product has a `slug` (its URL), an item number `sku`, `name`, `category`, optional `collection`, `price` (whole pesos), `availability` (`in-stock`, `low-stock`, `sold-out` or `preorder`), `summary` (one line, shown on the product page), `details`, `images`, an optional `cutout`, and optional `variants`.

- **Variations:** give the product a `variantLabel` (for example `Colorway`) and a `variants` list. A variant may set its own `price`, `availability`, `swatch` color and `image`.
- **Photos:** put files in `public/images/products/<slug>/` and list them in `images`. Use JPG or WebP at about 1200 × 1500 px (4:5). The first photo leads the product page, and is the card picture when there is no `cutout`. Every photo needs `alt` text.
- **Cutout:** the piece on a transparent background (PNG or WebP), so it shows as a sticker that peels. Any margin will do: the site finds the edge of the art and fits it to its place. On a sticker's own page it takes the place of the first photo.
- **Names:** under a picture the last words that only say the kind (sticker, washi tape, keychain) are left off. Write the full name; search, the order message and screen readers use it.
- **Featured and new:** `featured: true` puts a piece first under Featured sorting; `isNew: true` adds it to New on the home page.
- **Sample flag:** remove `sample: true` once a product is real.
- After editing, run `npm test`. It checks for duplicate slugs and item numbers, missing categories, malformed variants and missing image files.

### Categories and collections

[src/data/categories.ts](src/data/categories.ts) and [src/data/collections.ts](src/data/collections.ts). A category's `tone` picks the palette color of its pack on the home page, its shelf page and its product pages; `coverProduct` names the product whose sticker represents it. Add a category there, then point products at its `id`. The shop tabs, menu, footer and sitemap update on their own.

### Brand, social accounts and contact

[src/config/site.ts](src/config/site.ts) holds the name, tagline, description, live domain, currency, social accounts, contact details, the order greeting and the announcement bar text.

Social accounts accept a handle (`rui.studio`), an `@handle` or a full profile URL. While an account is empty, its buttons open the platform's home page and say the account is not connected yet.

### Colors and fonts

Tokens live in the `@theme` block at the top of [src/index.css](src/index.css). The five official palette colors are:

| Name | Hex | Role |
| --- | --- | --- |
| Soft Butter Yellow | `#FFDC95` | the highlighter, About, Washi |
| Dusty Periwinkle | `#8796B6` | Contact, Keychains |
| Sage Green | `#C1D3A7` | the main desk (home, shop), Stationery |
| Peach Coral | `#FFB79F` | How to order, Wishlist, Stickers |
| Warm Ivory | `#FFFBF2` | the journal's dot-grid paper, die-cut sticker borders, the header |

Text uses ink `#22293A`, the one color outside the palette, for readable contrast; it also fills the primary sticker button and the footer. Each page lies on one desk color, set per route in `linerFor()` in [src/lib/liner.ts](src/lib/liner.ts). Fonts are Erode (headings) and Switzer (text) from Fontshare, one family per link, and Shantell Sans (handwritten notes and counts) from Google Fonts, all linked in [index.html](index.html). To change a font, update the `<link>` there and `--font-display`, `--font-hand` or `--font-sans` in `src/index.css`.

### Logo

The logo is a provisional text mark in [src/components/ui/Logo.tsx](src/components/ui/Logo.tsx). Put the real logo in `public/brand/` and swap the inner `<span>` for an `<img>`, as the comment there describes. Replace `public/favicon.svg` too.

## Deployment

The build output in `dist/` is a static single-page app.

- **Vercel:** works as is; [vercel.json](vercel.json) sends every route to `index.html`.
- **Netlify:** add a `public/_redirects` file containing `/* /index.html 200`.
- **Other static hosts:** configure a fallback from unknown paths to `index.html`.

Set `site.url` in `src/config/site.ts` and the canonical and Open Graph URLs in `index.html` to the live domain, then run `npm run build`.

## Technical notes

- **Stack:** Vite 8, React 19, TypeScript 7, React Router 8 (data router with lazy pages), Tailwind CSS 4, Lucide icons, Motion, Zustand.
- **Peeling stickers:** `components/journal/Peel.tsx` reads the edge of a cutout once on a small canvas, then draws the fold with a CSS mask and two clip paths. No extra library, and nothing runs while a sticker rests. Under reduced motion it is a plain picture.
- **Wishlist:** Zustand `persist` under the localStorage key `rui-wishlist`. Stored data is validated on load: unknown products and duplicates are dropped. Other open tabs stay in sync.
- **Accessibility:** skip link, visible focus on every control, native dialogs for search and menu (focus trap and Escape), radio groups for variations, ARIA tabs for collections, live announcements for wishlist changes and copied messages, reduced-motion support.
- **SEO:** per-page titles, descriptions and canonical links, Product structured data on product pages, sitemap and robots.txt. While `demoMode` is on, pages carry `noindex`.
- **Limitation:** this is a client-rendered app. Chat apps that build link previews (Messenger, Instagram) read only the static `index.html`, so a shared product link previews as the shop, not the product. Pre-rendering product pages would fix that if previews matter.
