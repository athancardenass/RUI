---
name: "RÜI"
description: "A sticker shop built around giant Bagel Fat One type, flat palette colour bands edge to edge, and real die-cut stickers that peel, fly and slap."
colors:
  ink: "#22293A"
  butter: "#FFDC95"
  sage: "#C1D3A7"
  peach: "#FFB79F"
  periwinkle: "#8796B6"
  ivory: "#FFFBF2"
  rule: "color-mix(in oklab, #22293A 16%, #FFFBF2)"
  ink-2: "color-mix(in oklab, #22293A 80%, #FFFBF2)"
  cut: "color-mix(in oklab, #22293A 22%, #FFDC95)"
  focus: "#22293A"
typography:
  display:
    fontFamily: "'Bagel Fat One', 'Nunito', ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Onest', 'Nunito', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  button:
    fontFamily: "'Onest', 'Nunito', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.15
  tag:
    fontFamily: "'Onest', 'Nunito', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  card: "24px"
  sticker: "18px"
  input: "14px"
  label: "8px"
  round: "999px"
spacing:
  unit: "0.25rem"
  gutter: "clamp(1rem, 4vw, 4rem)"
  section: "clamp(4rem, 7vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    typography: "{typography.button}"
    rounded: "{rounded.sticker}"
    height: "52px"
  button-sticker:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sticker}"
    height: "52px"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "44px"
  order-slip:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px"
  header:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    height: "68px"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
---

# Design System: RÜI

## Overview

**Creative North Star: "The Big Name"**

RÜI is a stickers-only catalog built out of flat colour bands edge to edge, giant display typography, and the owner's die-cut stickers behaving like physical vinyl pieces.

- **Home:** three flat bands — butter hero (`100svh` desktop, `72svh` phone) with giant ink `R U I` and four peelable stickers (`Ducky` asleep on the `R`, `Apple Cat` and `Star Egg` as the umlaut over `U`, `Cat-drated` across `I`); ivory shop band (`#stickers`, `3+2` desktop / `2+2+1` phone, scaling for 6–12 stickers); periwinkle Pick 3 band (`#pick`, `Pick 3 / ₱65`, three interactive slots, five source stickers, reserved order actions); and an ink one-row footer.
- **Inner pages:** flat colour bands per route (`sage`, `peach`, `periwinkle`, `butter`) with a sticky ivory header (`RÜI` logo, `Shop`, `Contact`, wishlist heart), big `Bagel Fat One` titles, stickers as decoration, and very few words.

## Colors

Only the five exact owner hexes (`#FFDC95` butter, `#8796B6` periwinkle, `#C1D3A7` sage, `#FFB79F` peach, `#FFFBF2` ivory), `#22293A` ink, and `oklab` mixes of them. Tailwind's default palette is cleared (`--color-*: initial`).

- **Ink (`#22293A`):** all body/display type, primary buttons, footer background, and shadows at low opacity.
- **Full Ink on Periwinkle:** `--ink-2` swaps to full `#22293A` on `#8796B6` periwinkle so contrast stays above 4.5:1.
- **Product bands:** `apple-cat-sticker` on `sage`, `flower-frog-sticker` on `butter`, `star-egg-sticker` on `peach`, `cat-drated-sticker` and `ducky-sticker` on `periwinkle`.
- **Wishlist:** `peach`; **About / 404:** `sage`; **Contact:** `periwinkle`.

## Typography

- **Display:** `'Bagel Fat One'` 400 (hero `R U I`, headings, sticker names, logo, Pick 3 price).
- **Body:** `'Onest'` 500/700 (prices, buttons, order slip, short copy, labels).
- **Peso fallback (`₱`, `U+20B1`):** Google Fonts `'Nunito'` (700/900, `text=₱`) ensures `₱` never falls back to a serif.
- `font-synthesis: none`; tabular numerals (`.num`) on prices, counts, and Pick 3 totals.

## Layout & Targets

- Container capped at `1440px` (`--spacing-gutter`), `overflow-x: clip` on `html` and `body`.
- Header over the home hero has no bar and no logo — only `Shop`, `Contact`, and the wishlist heart at top right; once the hero's stickers scroll up to the menu, and on all inner pages, a solid ivory bar with the `RÜI` logo at left appears. All three nav items fit on a `320px` phone.
- Every interactive target meets a `44px × 44px` minimum (`min-h-11`, `min-w-11`), with `2px` ink `:focus-visible` rings (`ivory` on the ink footer).
- Availability tags (`Few left`, `Pre-order`, `Sold out`) appear only when a sticker is not simply in stock.

## Physical Sticker Motion & Depth

- Shadows use ink (`rgb(34 41 58 / ...)`) only (`--filter-sticker`, `--filter-peel`, `--shadow-sticker`, `--shadow-card`).
- **Hero load:** `R`, `U`, `I` land heavily one by one with a small squash (`letter-land`), then the stickers slap on one by one via `Peel` with `Ducky` last, after which `Ducky` breathes slowly (`breathe`, paused off-screen, on hover/focus, and via `LoopToggle`).
- **Elsewhere:** physical sticker motion only — corner lift (`Peel`), pull-off/stick on `[data-desk]`, `fly` into/out of Pick 3 slots, and `flyToHeart` on wishlist save.
- **Reduced motion (`prefers-reduced-motion: reduce`):** animations stop, `LoopToggle` hides, and everything renders immediately in place.
