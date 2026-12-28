# Product

Written from the owner's master brief (2026-11-11) and updated for the stickers-only redesign (`big-name`, 2026-12-28).

## Platform

web

## Stack

Vite, React, TypeScript, React Router (data router, lazy routes), Tailwind CSS, Lucide React, Motion, and Zustand with localStorage for the wishlist. Static build, no server.

## Users

- Shoppers who love stickers and small gifts, browsing on a phone, arriving from Instagram or Facebook. *(inferred)*
- The shop owner, who updates products, prices, art and social links in data/config files without touching page code.

## Product Purpose

RÜI sells hand-drawn die-cut stickers. Visitors browse the stickers, mix and match 3 for ₱65 in Pick 3, save favorites to their wishlist, and start an order in a social media chat with the message already written.

## Operating Context

- Orders, payment, shipping and confirmations happen manually in chat (Messenger, Instagram DM, Facebook Page). The website never takes payment.
- Currency: Philippine pesos (`₱`, `PHP`, `en-PH`).
- Ordering links:
  - Messenger `https://m.me/<page>?text=<message>` (prefilled when under URL limit).
  - Instagram `https://ig.me/m/<username>` (copies message to clipboard).
  - Facebook `https://www.facebook.com/<page>` (copies message to clipboard).
- Out of scope: cart checkout, online payment, accounts, server backend.

## Capabilities

- **Pages:** Home (`/` with hero, `#stickers` shop band, `#pick` bundle picker), Product (`/products/:slug`), Wishlist (`/wishlist`), About (`/about`), Contact (`/contact`), 404. `/shop` and `/shop/*` redirect to `/#stickers`.
- **Stickers:** 5 real die-cut stickers (`Apple Cat`, `Flower Frog`, `Star Egg`, `Cat-drated`, `Ducky`), each ₱25 with automatic bundle tiers (`2 for ₱45 · 3 for ₱65`).
- **Wishlist:** persisted in `localStorage` (`rui-wishlist`), quantities `1–20`, automatic bundle totals, sold-out handling, and silent removal of stale/deleted product IDs.

## Brand Commitments

- Name: **RÜI** (with the umlaut).
- Official palette hexes: `#FFDC95` Butter, `#8796B6` Periwinkle, `#C1D3A7` Sage, `#FFB79F` Peach, `#FFFBF2` Ivory, with `#22293A` Ink.
- Fonts: `Bagel Fat One` (display), `Onest` (body), `Nunito` fallback for `₱`.
- Few words on every screen; stickers carry the visual world.

## Accessibility

Target WCAG 2.2 AA: 4.5:1 text contrast (full ink on periwinkle), full keyboard navigation, visible focus rings, `prefers-reduced-motion` support, and 44px minimum touch targets.
