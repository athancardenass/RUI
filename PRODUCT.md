# Product

<!-- impeccable:product-schema 1 -->

Written from the owner's master brief (2026-11-11). The owner asked not to block on questions, so facts marked *(inferred)* are assumptions to confirm before launch.

## Platform

web

## Stack

Required by the owner (2026-11-11): Vite, React, TypeScript, React Router (data router, lazy routes), Tailwind CSS, Lucide React, Motion, and Zustand with localStorage for the wishlist. No switch to Next.js, Vue or another framework, and no unnecessary libraries. Static build, no server.

## Users

- Shoppers who love stationery, journaling, planners, scrapbooking and small gifts, browsing on a phone, usually arriving from the brand's Instagram or Facebook. *(inferred)*
- Gift buyers who want something cute and specific, fast, and want to ask the shop a question before paying. *(inferred)*
- The shop owner, who must update products, prices, photos and links without touching page code.

## Product Purpose

RÜI is a creative lifestyle and stationery brand. The website is a catalog: customers discover products, browse collections, read details, save favorites, then start an order in a social media chat. Success means a visitor reaches a chat with the product name, link and chosen variation already written, so the owner can confirm and close the order in the conversation.

## Positioning

A small studio's catalog where every product page ends in a ready-to-send order message for Instagram, Messenger or Facebook. No cart, no checkout, no account: browse, pick, message.

## Operating Context

- Orders, payment, shipping and confirmations all happen manually in chat (Instagram DM, Messenger, Facebook Page). The website never takes payment.
- Customers in the Philippines; prices shown in Philippine pesos. *(inferred from the brief's GCash reference; currency lives in config)*
- Most traffic is mobile, opened inside Instagram and Facebook in-app browsers. *(inferred)*

## Capabilities and Constraints

- Pages: Home, Shop, Product Details, Wishlist, About, Contact.
- Catalog: Stickers (the brief said sticker sheets; the shop sells single die-cut stickers), Washi Tapes, Keychains, Other stationery. Must grow to more categories and products from one data file.
- Search, category filter, sort, availability indicators, variations, related products, featured products, sticker bundle pricing (`2 for ₱45 · 3 for ₱65`, derived from `STICKER_TIERS`) and an interactive home sticker envelope picker (`Pick three`).
- Wishlist stored in the browser (localStorage), per device, no account, with per-piece quantities (`1–20`), bundle totals and sold-out filtering.
- Ordering links (verified against Meta docs, 2026-11-11):
  - Messenger `https://m.me/<page>?text=<message>` supports a prefilled message.
  - Instagram `https://ig.me/m/<username>` opens a DM but has no documented prefill, so the site copies the message to the clipboard first.
  - Facebook Page link has no prefill, same clipboard approach.
- Explicitly out of scope: cart checkout, payment processing, GCash or Stripe, payment verification, automated fulfillment, order management.
- Undecided: product list and prices beyond the stickers, photos, logo, fonts, social handles, contact email, shipping policy.

## Brand Commitments

- Name: RÜI (with the umlaut).
- Official palette, exact hex values, set by the owner:
  - Soft Butter Yellow `#FFDC95`
  - Dusty Periwinkle `#8796B6`
  - Sage Green `#C1D3A7`
  - Peach Coral `#FFB79F`
  - Warm Ivory `#FFFBF2`
- Palette rules: the five hex values are never altered and live in CSS tokens; never all five heavily in one section; text contrast stays readable. Since the 2026-11-13 redesign the exact hexes are the only fixed part of the look: Warm Ivory no longer has to be the main background, so any palette color may own a page or a section.
- Character: playful but sophisticated, creative, welcoming, product-first. Owner feedback (2026-11-13): the first build read as too soft or childish, too decorated and too generic.
- Illustration: a Ghibli-inspired mood, in original art only. The first build's procedural watercolor drawings read as AI-made to the owner; art must look made, not generated. Hand-painted work by an illustrator would beat anything drawn in code. The owner turned down code-drawn scenery, stock photos and generated images, so the products carry the pages.
- Look (2026-11-14): the owner picked "Journal spread" from five previews: an open journal on a desk, pieces put down as stickers, washi tape that unrolls, bookmarks that turn the page. Follow-ups the owner asked for: no pill chips or boxed search bar, a full highlighter on text hover, no repeated sections.
- Words and motion (2026-12-22): the owner found the site too wordy and asked for better UI, UX and animation. Few words on every page; the stickers behave like stickers.
- Experience reference: withlovecoral.com, for feel only. Nothing is copied from it.
- Logo and typefaces are provisional until the owner supplies real ones.

## Evidence on Hand

Five real stickers (2026-12-22), with the owner's drawings, names and prices. Still no photos of printed pieces, sizes, materials, social accounts, contact details, reviews, press or founding facts. Everything but the stickers is mock content, labeled as such, and listed in the launch checklist. Never invent testimonials, metrics, follower counts, press logos or founding details.

## Product Principles

1. Every product path ends in a ready-to-send order message.
2. Mock is labeled mock until the owner replaces it.
3. The owner edits data and config files, never page components, to change content.
4. Phone first: the typical visitor came from a social app and has one thumb free.
5. The product leads; interface chrome stays quiet around it.

## Accessibility & Inclusion

Target WCAG 2.2 AA: 4.5:1 body text contrast, full keyboard use, visible focus, reduced-motion support, 44px touch targets. *(inferred standard)*
