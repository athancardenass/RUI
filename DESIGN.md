---
name: "RÜI"
description: "A stationery catalog laid out as an open journal on a desk, with the products put down on its pages as die-cut stickers."
colors:
  ink: "#22293A"
  butter: "#FFDC95"
  sage: "#C1D3A7"
  peach: "#FFB79F"
  periwinkle: "#8796B6"
  ivory: "#FFFBF2"
  ink-soft: "color-mix(in oklab, #22293a 80%, #fffbf2)"
  rule: "color-mix(in oklab, #22293a 16%, #fffbf2)"
  cut: "color-mix(in oklab, #22293a 22%, #c1d3a7)"
  focus: "#22293A"
typography:
  display:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: "clamp(2.75rem, 4.6vw + 0.6rem, 5.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: "clamp(2.5rem, 3.6vw + 1.1rem, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  section:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: "clamp(2.25rem, 2.6vw + 1rem, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: "clamp(1.25rem, 0.6vw + 1rem, 1.625rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  product-name:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  hand:
    fontFamily: "'Shantell Sans', 'Segoe Print', 'Bradley Hand', cursive"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
  note:
    fontFamily: "'Shantell Sans', 'Segoe Print', 'Bradley Hand', cursive"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: "1.75rem"
  lead:
    fontFamily: "Switzer, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.35vw + 0.95rem, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Switzer, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Switzer, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.15
  chip:
    fontFamily: "Switzer, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Switzer, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  tag:
    fontFamily: "Switzer, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  page: "28px"
  card: "24px"
  sticker: "18px"
  input: "14px"
  chip: "10px"
  label: "8px"
  round: "999px"
spacing:
  unit: "0.25rem"
  gutter: "clamp(1rem, 4vw, 4rem)"
  section: "clamp(4rem, 7vw, 7rem)"
  dot-grid: "1.25rem"
  ruled-line: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    typography: "{typography.button}"
    rounded: "{rounded.sticker}"
    padding: "0 22px"
    height: "52px"
  button-sticker:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sticker}"
    padding: "0 22px"
    height: "52px"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "44px"
  text-link:
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.chip}"
    padding: "0 16px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
  folder-tab:
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.input}"
    padding: "0 clamp(12px, 3vw, 16px)"
    height: "48px"
  folder-tab-open:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
  book-tab:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.input}"
    padding: "12px 16px 4px"
    height: "48px"
  search-label:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "0 16px 0 46px"
    height: "52px"
  sticker-picker:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "0 36px 0 16px"
    height: "52px"
  sticker-option:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 16px"
    height: "44px"
  sticker-option-chosen:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
  tag-in-stock:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.label}"
    padding: "4px 10px"
    height: "28px"
  tag-low-stock:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.label}"
    padding: "4px 10px"
    height: "28px"
  tag-preorder:
    backgroundColor: "{colors.periwinkle}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.label}"
    padding: "4px 10px"
    height: "28px"
  tag-sold-out:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.label}"
    padding: "4px 10px"
    height: "28px"
  tag-sample:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.label}"
    padding: "4px 10px"
    height: "28px"
  journal-page:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.page}"
  order-note:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px"
  header:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    height: "68px"
  notice-bar:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "8px 16px"
  back-cover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
  desk-sage:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
  desk-butter:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
  desk-peach:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.ink}"
  desk-periwinkle:
    backgroundColor: "{colors.periwinkle}"
    textColor: "{colors.ink}"
  divider-page-peach:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.ink}"
    rounded: "{rounded.page}"
  wishlist-heart:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "44px"
  wishlist-badge:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    height: "20px"
  loop-toggle:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "44px"
  binding-ring:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.round}"
    width: "5px"
  ring-hole:
    rounded: "{rounded.round}"
    size: "14px"
  tone-dot:
    rounded: "{rounded.round}"
    size: "14px"
---

# Design System: RÜI

## Overview

**Creative North Star: "The Open Journal on the Desk"**

RÜI's catalog is an open journal lying on a desk. The desk is one flat color in the owner's exact hexes, chosen by the page you are on. The journal's pages are ivory paper printed with a bullet journal's dot grid, ring-bound, with the sheets under each page showing along its bottom edge. Products are put down on those pages as die-cut stickers, washi tape holds the notes and prints, and a hand writes the counts and notes in the margin. One ink prints the type, the binding rings, the primary sticker and the back cover.

The home page opens on a ring-bound spread. The headline sits on the left page, with a duck sticker asleep on its last two words. On the right page a strip of washi unrolls and four real stickers are put down one by one, and each can be pulled off and stuck anywhere on the spread. Bookmarks in the shelf colors turn that page forward or back to a shelf. Each part after it has one job: the sticker envelope ("Pick three"), a scrapbook page of new pieces, divider tabs for the collections that turn like pages, a peach divider page that shows how to order in three pictures beside the chat buttons, and the ink back cover.

The look is handmade, papery and calm, and the products stay the mass of every page. The five stickers are the owner's own drawings; every other product is a sample render drawn in code from the six colors. There is no scenery, no stock photography and no image-model art. Words are few: a picture, an object or a movement says it first. Motion is something done to paper: a stamp pressed, tape unrolled, a sticker peeled, pulled off or put down, a page turned, a highlighter stroke, a pen line drawn. The kiss-cut sticker sheet that came before is retired as the page metaphor, with its header hang hole, peg-wall packs and Clash Grotesk; its die-cut stickers live on as the pieces put down in the journal.

**Key Characteristics:**
- One flat desk color per page in an exact owner hex, set by route.
- Ivory dot-grid journal pages with 28px corners and two sheets showing under each.
- Products as die-cut stickers whose corners really curl: put down half peeled and smoothed flat, and lifting under the pointer.
- Few words: one-word buttons, one line per product, a heading only where a page has more than one part.
- Washi tape, binding rings, a pen arrow and hand-ticked boxes as the journal's own kit.
- Erode names things, Switzer does the work, Shantell Sans writes in the margin.
- Stationery motion only: stamp, tape, sticker, page turn, highlighter.
- Every product page and the wishlist carry the order note that writes the customer's message.

## Colors

Five owner hexes as the desk and the paper, and one ink for type and action; every other tone is an oklab mix of these six.

### Primary
- **Ink** (#22293A): The one color outside the owner palette. All type and icons, the binding rings, the primary sticker button, the chosen chip, the page-load bar, the skip link, the shade on a turning page and the footer, which is the journal's back cover. Ink reads 9.1:1 on sage, 11:1 on butter, 8.7:1 on peach, 4.9:1 on periwinkle and 14:1 on ivory.

### Secondary
- **Soft Butter Yellow** (#FFDC95): The signal and the highlighter. The highlighter stroke on ivory paper and stock, text selection, the search label, the chosen option sticker in a picker, the current page in the mobile menu and on the wishlist icon, the chosen option marked in the order message, the notice bar, the hover wash on icon buttons, chips and the wishlist heart, and the low-stock tag. As a desk it carries About, the Washi shelf and every washi tape page.

### Tertiary
- **Sage Green** (#C1D3A7): The default desk: home, the shop, the Stationery shelf and its products. Also the in-stock tag, the Meadow walk collection, the reply's card in How to order and the checked washi print.
- **Peach Coral** (#FFB79F): The wishlist desk and the Stickers shelf. Also the How to order divider page, the Fruit stand collection, the wishlist count badge, the striped and candy washi prints and the second dot of the logo's umlaut.
- **Dusty Periwinkle** (#8796B6): The Contact desk and the Keychains shelf. Also the Night sky collection, the pre-order tag, the dotted washi print, the message's card in How to order and the first dot of the logo's umlaut.

### Neutral
- **Warm Ivory** (#FFFBF2): The paper. Journal pages under the dot grid, the header strip, the order note, dialogs, the picker's sheet, chips, sticker buttons, the open divider tab, every ivory die-cut edge and all type on ink. On a colored desk the highlighter is ivory.
- **Soft Ink** (ink mixed 80% into ivory in oklab): Secondary text, captions, placeholders, the search label's outline at rest, the picker label's dashed outline and the sample tag's border. 5.2:1 on sage, 6.3:1 on butter, 5:1 on peach and 8.1:1 on ivory. It fails on periwinkle (2.8:1), so the periwinkle desk swaps it for full ink. On journal paper it is always mixed for ivory.
- **Stock Rule** (ink mixed 16% into ivory): The dot grid, the ruled lines under a hand-written message, the inset outline of sticker buttons and chips, the order note's fold and footnote rule, and the edge of the spread's right page.
- **Cut Line** (ink mixed 22% into whatever it lies on): Lines printed on the desk or the page: dashed dividers on journal pages, the option stickers' kiss-cut outlines, the empty page's sticker outline, divider tab edges on paper, rules between rows on the desk and, at a third of its strength, the outline a pulled-off sticker leaves. It re-mixes with each desk, and with ivory on paper; the token shows the sage mix.
- **Focus Ink** (#22293A): The 2px focus ring on every control, 3px out by default (6px on sticker buttons, 5px on the search label, inset on tabs). It turns ivory on the ink back cover.

### Named Rules
**The Exact Hex Rule.** The theme deletes Tailwind's default colors, so only the five owner hexes, ink and oklab mixes of them exist. The hexes are never edited and never joined by a new hue, a pure white, a black or a gray. The product art uses the same six values, drawn by the project's own art script.

**The One Desk Rule.** Each page lies on one flat desk color, set on the root element by route: sage for home and the shop, the shelf's color for a shelf and every product on it, peach for the wishlist, butter for About, periwinkle for Contact. The journal's pages on it are always ivory. A second desk color enters only as a divider page, a tab, a swatch, a scrap, a washi print, a tag or a dot.

**The Ink Acts, Butter Signals Rule.** Ink is the only fill that means act: one ink sticker per group, and the chip that is chosen. Butter answers the pointer and marks what is highlighted, picked or current. No palette color ever fills a primary action.

**The Full Ink on Periwinkle Rule.** Periwinkle carries only full ink. Wherever periwinkle is the desk (Contact, the Keychains shelf and every keychain page), Soft Ink turns to ink, because softened ink drops to 2.8:1 there.

## Typography

**Display Font:** Erode (with ui-serif, Georgia, serif)
**Body Font:** Switzer (with ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** Shantell Sans, the hand (with Segoe Print, Bradley Hand, cursive)

Erode and Switzer come from Fontshare, one family per stylesheet link: Erode at 500 and 600, Switzer at 400 and 600. Shantell Sans comes from Google Fonts at 400 and 500, because Fontshare has no comparable handwriting face. All three load with swap.

**Character:** A warm, bookish serif over a plain, friendly sans, with a legible hand in the margin. Erode reads like the printed headings of a good journal. Switzer keeps prices, controls and instructions quiet and quick to read on a phone. Shantell Sans is the owner's pen, used sparingly so it stays a note.

### Hierarchy
- **Display** (Erode 600, clamp(2.75rem, 4.6vw + 0.6rem, 5.5rem), 1, -0.02em): The home headline only, always on three lines (a 6.6em measure), so the duck has a place to sleep. Its last two words carry a highlighter stroke that draws itself once on arrival.
- **Page Title** (Erode 600, clamp(2.5rem, 3.6vw + 1.1rem, 4.75rem), 1.04): Inner page titles on the desk, at most 16ch, with a strip of washi under them. Product pages set the product name smaller (clamp(2.125rem, 1.6vw + 1.25rem, 3.25rem), 1.04).
- **Section** (Erode 600, clamp(2.25rem, 2.6vw + 1rem, 3.75rem), 1.04): Every section heading.
- **Title** (Erode 600, clamp(1.25rem, 0.6vw + 1rem, 1.625rem), 1.15): Empty page titles. A shelf's name on the hero's turned page runs larger (clamp(1.75rem, 2vw + 1rem, 2.75rem), 1.1).
- **Product Name** (Erode 600, 1rem, 1.375): Names under product stickers, rising to 1.0625rem from 640px and 1.1875rem from 1280px. The name leaves out the kind, which the picture shows (Apple Cat, not Apple Cat sticker); the link keeps the full name for screen readers. Erode also runs at fixed sizes for named things: the order note and search headings (1.75rem), the chat apps on Contact (1.625rem), mobile menu links (1.875rem, shelves at 1.25rem) and the logo (1.75rem, 2.75rem on the back cover).
- **Hand** (Shantell Sans 400, 1.25rem, 1.4): Margin notes: a product's details on one line, the prices under a collection's pieces, the count while something is filtered, the name and price under a sticker that was pulled off. The hero's note beside its pen arrow runs at 1.5rem, and the stock notes under a scrap at 1rem.
- **Note** (Shantell Sans 400, 1.125rem, on 1.75rem ruled lines): The order message, written on ruled lines in the order note.
- **Lead** (Switzer 400, clamp(1.0625rem, 0.35vw + 0.95rem, 1.3125rem), 1.5): The one line on a product page and on About, at most 52ch wide.
- **Body** (Switzer 400, 1rem, 1.6): Short lines, at most 60ch.
- **Button** (Switzer 600, 1rem, 1.15): Sticker buttons; the header's links use the same face and size.
- **Chip** (Switzer 600, 0.9375rem, 1.2): Chips and divider tabs (0.875rem below 640px).
- **Label** (Switzer 600, 0.875rem, 1.43): The notice bar, the copy status and bookmarks (0.8125rem when they run down the fore edge). The small print uses the size at 400.
- **Tag** (Switzer 600, 0.8125rem, 1.2): Label stickers.

### Named Rules
**The Three Voices Rule.** Erode names things: headings, product, shelf and channel names, the order note heading, the logo and the mobile menu's links. Switzer does the work: buttons, chips, tabs, prices and short lines. Shantell Sans writes in the margin: notes, details, captions under a picture, what is pencilled under a sticker and the order message, never a heading or a control.

**The Few Words Rule.** The owner finds a wordy page tiring, so a word stays only when it changes what the visitor does next. A page title is one to three words, a button one word, a product one line, a caption two or three words. A count, a status or a help line shows only while it is useful. What the eye gets from the picture, a screen reader still gets in words: full product names, field labels and section names stay in the markup.

**The Loaded Weights Rule.** Erode runs at 600, Switzer at 400 and 600, and Shantell Sans at 400, with font synthesis off. Hierarchy comes from size and voice. Nothing is italic or uppercase, and letterspacing stops at the display face's -0.01em (-0.02em on the home headline).

**The Tabular Count Rule.** Prices, piece counts and the wishlist badge use tabular numerals; prices are Switzer 600.

## Layout

Pages sit in one centered container, at most 1440px wide, padded by the gutter (clamp(1rem, 4vw, 4rem)). From 1024px the hero spread opens into two equal pages, and a 12-column grid splits the other two-part compositions: How to order gives 4 to its heading and chat buttons and 8 to its three pictures; a product page gives 7 to the picture and 5 to the order. Below 1024px everything stacks in reading order, and How to order puts its pictures between the heading and the buttons.

Sections are separated by the section spacing (clamp(4rem, 7vw, 7rem)). The shop, About, Contact, the wishlist and the missing page open with a title on the desk 36px under the header (48px from 640px) and a strip of washi, then their shelf, stickers or buttons 28px below (36px from 640px). A product page opens with one link back to its shelf, 8px under the header. On a short page the back cover still lies at the bottom of the screen.

- **The spread:** one journal page block, split into two pages from 1024px. Below 1024px the words come first and the turned page is a pad bound at the top, at least 26rem tall. The right page's collage area is 10:9 on the first page and 10:5.6 under a shelf's name.
- **Bookmarks:** from 1280px they run down the open book's fore edge; from 1024px they hang from the book's bottom edge. Below 1024px the words sit on the desk above a sketchpad bound at the top: its whole sheet flips over the rings, and the bookmarks are planner tabs down the pad's right edge. Everywhere they read All, Stickers, Washi, Keychains and Stationery.
- **Shop:** from 768px the shelves are divider tabs along the top of one journal page; the waiting tabs tuck their feet behind the page and the open one comes in front of its edge and joins it. Below 768px they are ribbon bookmarks peeking out of the page's top edge, lettered down the ribbon, with a notched end; the open shelf's ribbon is pulled out further. On the page the search label, the Sort picker (12rem wide) and the In stock tick box share one row from 768px; below it the search takes a row of its own. The count, in the hand, shows only while something is filtered. Then the grid under a dashed cut line.
- **Product grid:** one fixed grid: 2 columns on phones, 3 from 768px, 4 from 1280px; column gaps of 16px, 32px and 40px; rows 48px apart.
- **Scrapbook page:** new pieces 2 across on phones, 3 from 640px and all 5 from 1024px.
- **Product page:** gallery 6 and details 6 from 768px, 7 and 5 from 1024px. The gallery pins 7rem from the top; from 1024px the lead shot is sized to the viewport (100svh minus 15rem, capped at 56rem) with the thumbnails in a column at its left. On a phone a sticker's picture is 5:4, so the first chat button is on the first screen.
- **Wishlist:** the saved stickers take 7 columns (8 from 1280px) beside a pinned order note in 5 (4). Each saved piece carries a quantity stepper (1 to 20). Below 1024px a fixed ivory order strip shows the total and ink Messenger button while the slip's own Messenger button sits below the viewport.
- **Contact & About on phones:** below 640px Contact's three chat buttons and three taped notes sit as compact rows rather than squares, and About packs the five stickers 3 + 2 so Shop sits within one and a half screens.
- **Sticker envelope:** below 1024px the open periwinkle envelope sits full width above the five stickers packed 3 + 2; from 1024px the stickers sit left and the envelope right within one 900px screen.
- **Header:** a sticky ivory strip 4.25rem tall; anchors and pinned panels sit 7rem from the top.
- **Breakpoints:** 640, 768, 1024 and 1280px, plus one container query: the order note puts Instagram and Facebook side by side once it is 20rem wide.
- **Phone first:** below 768px the header's links move into a side sheet and the shop's shelves become ribbon bookmarks; below 1024px the hero's shelves are planner tabs on the sketchpad.

### Named Rules
**The Journal Page Rule.** What is browsed lies on an ivory dot-grid journal page with 28px corners and the sheets under it: the hero spread, the sticker envelope, the scrapbook of new pieces, the open collection, the shop shelf, About's five stickers, Contact's three notes and every empty state. Titles, product pages and the chat buttons lie straight on the desk.

**The 44px Floor Rule.** Every interactive target is at least 44px tall: chips, header and footer links, icon buttons, text links, the wishlist heart, option stickers and the pause button. Tabs and bookmarks are 48px; sticker buttons, the search label, the picker label and the tick box are 52px.

## Elevation & Depth

Depth is physical and small: pages lying on pages, a sticker resting on paper, a strip of tape almost flat, a corner peeling up. Every surface is flat color. Shadows are ink at low opacity; product art takes drop-shadow filters, so the shadow follows the die-cut edge; and the punched ring holes show the desk through them on an inset shadow. Dialogs dim the page with ink at 40%. There is no glass, no backdrop blur and no glow. Gradients only print the paper (the dot grid, washi patterns, ruled lines, the highlighter stroke) and shade a page while it turns.

### Shadow Vocabulary
- **Sticker** (`box-shadow: 0 1px 1px rgb(34 41 58 / 0.12), 0 8px 14px -8px rgb(34 41 58 / 0.42)`): Sticker buttons, the search label, bookmarks, the chosen option sticker, the wishlist heart, the pause button, the current gallery thumbnail and the three ordering cards.
- **Peel** (`box-shadow: 0 2px 2px rgb(34 41 58 / 0.1), 0 18px 24px -12px rgb(34 41 58 / 0.48)`): A sticker button or the search label under the pointer, and the picker's open sheet.
- **Press** (`box-shadow: 0 1px 1px rgb(34 41 58 / 0.16)`): A sticker button while pressed.
- **Card** (`box-shadow: 0 1px 1px rgb(34 41 58 / 0.08), 0 14px 28px -18px rgb(34 41 58 / 0.5)`): Ivory stock lying on the desk: the header strip, the order note and dialogs.
- **Pages** (`box-shadow: 0 5px 0 -1px #fffbf2, 0 5px 0 0 rgb(34 41 58 / 0.16), 0 10px 0 -3px #fffbf2, 0 10px 0 -2px rgb(34 41 58 / 0.13), 0 28px 36px -24px rgb(34 41 58 / 0.55)`): A journal page or divider page: two sheet edges show along its bottom, over a soft drop.
- **Tag** (`box-shadow: 0 3px 6px -3px rgb(34 41 58 / 0.4)`): Label stickers, under their ivory edge.
- **Chip** (`box-shadow: 0 4px 8px -6px rgb(34 41 58 / 0.45)`): Chips, under their outline or ivory edge.
- **Fold** (`box-shadow: -2px 2px 3px -1px rgb(34 41 58 / 0.3)`): The folded corner of the picker label.
- **Hole** (`box-shadow: inset 0 2px 3px rgb(34 41 58 / 0.32)`): A ring hole punched through the page and filled with the desk color.
- **Die-cut rest** (`filter: drop-shadow(0 1px 1px rgb(34 41 58 / 0.16)) drop-shadow(0 6px 7px rgb(34 41 58 / 0.18))`): Product cutouts resting on a page or the desk.
- **Die-cut peel** (`filter: drop-shadow(0 2px 2px rgb(34 41 58 / 0.12)) drop-shadow(0 22px 18px rgb(34 41 58 / 0.3))`): A sticker in the air: while it is put down, carried or flying.
- **Flap** (`filter: drop-shadow(0 2px 3px rgb(34 41 58 / 0.38))`): The shade a peeled corner throws on its own sticker.
- **Tape** (`filter: drop-shadow(0 1px 1px rgb(34 41 58 / 0.2))`): Washi tape: a hairline along its torn edge.

### Named Rules
**The Ink Shadow Rule.** Every shadow is ink at low opacity: a tight contact shadow and a soft drop with negative spread. The only zero-blur shadows are the sheet edges under a journal page. Never black, never a colored glow, never a hard offset drop under a card or a button.

**The Stationery Motion Rule.** Motion is something done to paper, never a slide-and-lift reveal: a rubber stamp pressed, washi unrolled, a sticker peeled, pulled off or put down, an envelope packed and sealed, a page turned, a highlighter stroke, a pen line drawn. Washi unrolls left to right (420ms, 900ms for a wide strip, ease in and out). A scrap, a print or a note is put down from 26px above, 7 degrees short of its resting tilt at 1.14 times its size, squashed to 0.97 and settled (550ms, ease-out), a beat after the one before. A sticker button lifts at a corner (2px up, -1 degree, 220ms) and presses flat on tap (120ms). A saved piece's die-cut flies to the header's heart in a small arc (600ms) and the count is stamped. In the sticker envelope, picked stickers arc into the open pocket and squash it lightly; on the third pick (or early seal) the picks slide down inside, the butter-lined flap folds over in 3D, washi unrolls across the tip, the ink bundle stamp lands at -8 degrees and the envelope rocks slightly before settling (~1.6s), playing in reverse when reopened. Apart from the corner lift, each plays once, when triggered or first scrolled into view. Under reduced motion every animation and view transition stops and things simply rest in place.

**The Peel Rule.** A sticker bends like a sticker. A corner folds over a straight line that starts at the art's own edge, never at the corner of its transparent box, and shows its ivory back, creased at the fold and shaded at the tip. Under the pointer the nearest corner comes up by a fifth of the sticker, on keyboard focus its own corner does, and a press takes it to a quarter. A sticker is put down half peeled, from 46px above at 1.16 times its size and 9 degrees back, and is smoothed flat toward that corner. A loose sticker (the hero, About, a sticker's own page) can be pulled off: it holds on for 52px, pops off at 1.07 times onto the die-cut peel shadow, follows the hand, swings with it up to 16 degrees, and is pressed down where it is let go. On the first page it leaves its outline on the paper, with its name and price in the hand. Let go within 36px of its place it goes home, and turning the page sends every sticker home. A pull never opens the product, a click always does, and a vertical swipe still scrolls the page. Only the sticker's own shape takes the pointer. It moves on springs drawn straight to the elements, and nothing runs while it rests.

**The Rubber Stamp Rule.** Choosing stamps the choice. A tab, a bookmark or a chip is pressed down at 1.08 times and -2.5 degrees, rocks to 0.93 times and 0.8 degrees, then lifts clean (380ms, ease-out). A picker stamps its new value onto the label the same way (1.18 times and -4 degrees, then 0.92 times and 1.5 degrees). The stamp animates the scale and rotate properties, so it adds to whatever transform the piece already has. The order note is stamped too: Copied, in an ink outline at -8 degrees, lands on it when the message is copied and lifts after 3.2 seconds.

**The Corner Lift Rule.** The one loop. On the hero's open page, every 2.6 seconds one sticker lifts its corner by about a quarter for 0.9 seconds, as if about to be peeled, while the duck on the headline breathes (3.4 seconds a breath). It runs only while the journal is on screen, pauses on hover, on keyboard focus and with its visible pause button, and never runs under reduced motion, where the button hides.

## Shapes

Soft, cut-paper forms on flat color. Corners are 28px on journal pages and divider pages; 24px on ivory stock (the order note, dialogs) and on the picker's sheet; 20px on the collection swatch; 18px on sticker buttons; 14px on the search label, the picker label, tabs, bookmarks and gallery thumbnails; 12px on list thumbnails and menu rows; 10px on chips and option stickers; 8px on tags and taped prints; 6px on scraps; fully round on icon buttons, dots, ring holes, the wishlist heart and the badge. The header strip runs square and full width, and the side sheet rounds only its left corners because it runs off the right edge. A tab rounds only the corners that stand free: divider tabs at the top, bookmarks at the bottom, and on their outer side at the fore edge.

Washi strips have torn, zigzag ends and are never rounded. Pieces sit off straight, as if placed by hand: the hero's pieces up to 9 degrees, scraps and prints 1 to 3 degrees, a sticker sheet's pieces 1 to 2 degrees, and tape strips up to 11 degrees. Type and controls stay square.

Dashed lines are cuts: the picker label's kiss-cut outline, the option stickers, the outline where an empty page's sticker would go, sample and sold-out marks, the fold in the order note, dividers drawn on a journal page, and the kiss-cut sticker outlines. Solid hairlines are printed rules, on the desk, on divider pages and on stock.

### Named Rules
**The Ivory Die-Cut Rule.** Whatever is a sticker wears an ivory die-cut edge: product cutouts (the border is in the art; the owner's stickers keep the white or yellow border they were drawn with); the primary button, the search label, the chosen option sticker, list thumbnails and the current gallery thumbnail (3px); tags, inked chips, dots, the wishlist badge, the logo's umlaut dots, tabs on the desk, bookmarks and the chosen bookmark's ring (2px); and taped prints (5px). Paper and stock are ivory already and need no edge.

## Components

### Buttons
Sticker buttons: die-cut labels that lift at a corner and press flat.
- **Shape:** 18px corners, 52px tall, 22px side padding, Switzer 600 at 1rem, never wrapping; an icon sits 8px from the label.
- **Primary:** Ink with Ivory text and a 3px ivory die-cut edge on the sticker shadow. One per group: Shop in the hero, in empty states and on About; Messenger in the order note, in How to order and on Contact.
- **Sticker (secondary):** Ivory with Ink text, a 1px Stock Rule inset outline and the sticker shadow, beside or after the ink one: Instagram and Facebook, See all on a shelf's page, Say hi, Home.
- **Hover / Focus:** the button rises 2px and turns -1 degree onto the peel shadow (220ms, ease-out), and presses 1px down onto the press shadow (120ms). Focus is a 2px Ink ring 6px out, clear of the ivory edge. Disabled buttons drop to 55% opacity and stop moving.
- **Icon button:** a 44px transparent circle holding an 18px to 22px Lucide icon at a 2px stroke; hover fills it with butter mixed 70% into ivory, and it presses 1px. The pause button and the wishlist heart are ivory on the sticker shadow.
- **Text link:** keeps its color, Switzer 600, with a 2px underline at 38% of that color, 0.25em below. On hover or focus the underline goes solid and the highlighter runs over the words; the underline turns butter while pressed.

**The Full Highlighter Rule.** Text answers hover and focus with a highlighter: a stroke 1.5em tall runs over the whole text, left to right and line by line (420ms, ease-out). It is ivory on a colored desk, butter on ivory paper and stock, and a 24% ivory wash on the ink back cover. The page you are on stays highlighted. Header links, footer links, product names and text links all carry it.

### Chips
Paper labels for a choice.
- **Style:** 44px tall, 16px side padding, 10px corners, Ivory with a 1px Stock Rule inset outline on the chip shadow, Switzer 600 at 0.9375rem. A product option leads with a 14px swatch dot ringed in ivory.
- **State:** hover warms to butter mixed 55% into ivory, and a chip shrinks to 0.96 while pressed. A chosen chip is inked (Ink fill, Ivory text, a 2px ivory edge) and stamped as it is chosen. A sold-out option is a transparent chip with a dashed Soft Ink border and the words sold out. A chip that wraps a hidden radio shows a 2px Ink ring 2px out when the radio has focus.
- **Use:** product options, suggested searches and the shop's active collection filter.

**The Labels, Not Pills Rule.** Choices are paper labels and the search is a sticker. Chips keep 10px corners, the search is always the butter sticker label, and round shapes are kept for dots, icon buttons and holes. Never a pill chip, never a plain boxed search field.

### Tags
Label stickers for availability and samples.
- **Availability:** 28px tall, 4px by 10px padding, 8px corners, Switzer 600 at 0.8125rem, a 2px ivory edge on the tag shadow: In stock on Sage, Few left on Butter, Pre-order on Periwinkle, Sold out on Ivory. A product sticker carries a tag only when the piece is not simply in stock.
- **Sample:** Ivory with a dashed Soft Ink border, marking sample products and the sample story while the site is a preview.

### Cards / Containers
- **Journal page:** Warm Ivory printed with a dot grid (Stock Rule dots every 1.25rem), 28px corners and the pages shadow. A strip of washi holds it near a top corner, and its pieces are put down as it scrolls into view. Padding runs about clamp(1.25rem, 4vw, 3.5rem) at the sides, wider on the spread.
- **Stock:** plain Warm Ivory with 24px corners on the card shadow, for things that are handled rather than browsed: the order note and dialogs. The header strip is the same stock, square and full width.
- **Divider page:** a page of another desk color inset in the gutters, with 28px corners and the pages shadow; its text tokens follow its own color. It carries How to order (peach).
- **Scrap:** a square of colored paper in the piece's shelf color, 6px corners and 13% padding, with the sticker on it and a strip of tape across its top. The scrapbook page of new pieces is made of these.
- **Collection swatch:** a block of the collection's color with 20px corners, glued inside the open divider page and holding three tilted stickers, each with its price in the hand under it, that are put down again after the page turns (0.8s over its left edge, matching the hero's turn). The collection has no heading of its own: its tab names it.

### Inputs / Fields
- **Search label:** the search is a butter sticker label: 52px tall, 14px corners, a 1.5px Soft Ink outline, a 3px ivory die-cut edge on the sticker shadow, Switzer at 1.0625rem, a 20px magnifier inside on the left and placeholders in Soft Ink. Under the pointer the outline inks and the label lifts onto the peel shadow; focus inks the outline and adds a 2px Ink ring 5px out. It is the same in the shop and in the header's search panel.
- **Sticker-sheet picker:** an unpeeled sticker label: 52px tall, Ivory, a 1.5px dashed Soft Ink kiss-cut outline, 14px corners, a leading 18px icon, the current choice at 1.0625rem, and a folded corner showing butter beneath, on the fold shadow, that grows to 1.35 times on hover and while open. Opening it lays a small sheet of kiss-cut option stickers on journal paper below it (24px corners, peel shadow), dropping in from 10px above at a -2 degree tilt (220ms). Each option is 44px tall with a dashed Cut Line outline and 10px corners; the one under the pointer or the arrow keys takes a solid Ink outline, and the chosen one is Butter with a 3px ivory edge, the sticker shadow and a check. It is a button and a listbox: arrows, Home and End move, Enter or Space picks, Escape or Tab closes.
- **Tick box:** In stock is a hand-drawn 28px box (6px corners, 2px stroke) whose tick draws itself when checked (220ms). Its 52px label shows a 2px Ink ring when the hidden checkbox has focus.
- **Disabled:** 55% opacity.

**The Sticker-Sheet Picker Rule.** A choice from a list that is not a shelf (Sort) is the sticker-sheet picker, never a native dropdown. Shelves are always bookmarks, tabs or ribbons, never a dropdown: the owner turned down the shelf picker on phones and tablets.

### Navigation
- **Header strip:** a sticky, full-width strip of Warm Ivory on the card shadow, 4.25rem tall. The logo sits left; Shop, About and Contact sit right in Switzer 600 at 1rem with the butter highlighter, the current page staying highlighted. Then the search and wishlist icon buttons; the wishlist turns butter when it is the current page, and its count is a small Peach badge in tabular 600 with an ivory edge.
- **Notice bar:** a Butter strip above the header in Switzer 600 at 0.875rem while the catalog is a preview.
- **Mobile:** below 768px the links move into a side sheet of ivory stock that comes in from the right (280ms): Erode links at 1.875rem, shelf links at 1.25rem behind their tone dots, rows of 44px to 48px that warm to half butter under the pointer, the current page in butter, and social icon buttons under a Stock Rule.
- **Search panel:** a stock panel from the top with an Erode heading at 1.75rem, the search label, a count, results as rows with 56px thumbnails and the highlighter on each name, and suggestion chips.
- **Back cover:** the footer is the journal's ink back cover, with Ivory text, in one row: the large logo, four 44px links whose highlighter is a 24% ivory wash, the three chat apps as icon buttons and the year. Below 768px the row stacks. Focus rings turn ivory here.
- **Page changes:** a route change turns the page. The old one swings away over its left edge (520ms, ease in and out) and the next one lies ready under it; going to a page that comes before the open one (home, the shop, products, About, Contact, the wishlist, in that order) swings that page back over it, as the hero's bookmarks do. The header is a layer of its own and stays put. A tapped sticker grows into the same sticker on its own page while the page turns; a product that opens with a photo only turns the page. A 4px ink bar runs along the top while a page loads.
- **Logo (provisional):** RUI in Erode 600 with the umlaut as two dot stickers, periwinkle and peach, each with an ivory edge: 1.75rem in the header, 2.75rem on the back cover.

### The Open Journal (signature)
The home hero: a ring-bound spread lying open on the desk.
- **Pages:** the left page holds the headline (its last two words highlighted), the Shop button and, from 1280px, the hand note Peel one! with a pen arrow that draws itself toward the right page.
- **The duck:** the Ducky sticker sleeps on the headline's last two words, clear of every letter at every width, and breathes while the loop runs. It is a sticker like the others: it can be pulled off, and a click opens it.
- **Binding:** from 1024px seven ink rings cross the spine through punched holes; below 1024px nine rings come over the top edge of the pad. Each hole is filled with the desk color on the hole shadow, so the desk shows through.
- **Right page:** a strip of washi unrolls across it and the pieces are put down one by one, 120ms apart: four real stickers, placed by hand, on the first page (the fifth is the duck on the headline), all five on the Stickers page, or another shelf's first four in a loose row. A shelf's page carries its name and a See all button with the count. The washi takes a print in the shelf's color and is cut at the page's edges; the stickers are not, so they can be pulled off the page.
- **Bookmarks:** one per page in the shelf colors, All first in ivory. Down the fore edge they are lettered down the tab, and the open one is pulled out 10px. Hanging from the bottom edge they sit tucked 7px up under it, and the open one drops into view with a 2px ivory edge. As divider tabs the open one is the page's own paper. Every bookmark is a tab: arrows, Home and End turn the page, and the one chosen is stamped.
- **Page turn:** from 1024px the right page turns around the spine (rotateY to -100 degrees, 950ms); below 1024px the pad's page flips over its top edge (rotateX to 100 degrees, 800ms). Both ease in and out (cubic-bezier(0.65, 0, 0.35, 1)), so the page lifts, travels and lands, and a turning page darkens toward its free edge with ink up to 30%. Forward, the open page turns away over the next one; back, the earlier page turns back over the open one. Only the open page can be used; the pages it covers are inert. Under reduced motion the page simply changes.

### Journal Kit
The parts every page borrows from the journal.
- **Tape:** a strip of washi with torn ends in one of four prints (stripes of peach and ivory, candy of peach and butter, ivory dots on periwinkle, an ivory check on sage) at 95% opacity on the tape shadow. It unrolls once, on arrival or when it scrolls into view.
- **Peel:** one die-cut sticker whose corner comes up (see The Peel Rule). It finds the edge of the art in its file, so any margin will do. Under reduced motion it is a plain picture at its tilt.
- **Stick:** puts a scrap, a print or a note down once (see The Stationery Motion Rule); under reduced motion it simply rests at its tilt.
- **Scribble:** a pen arrow that draws itself (900ms) and a to-do box whose tick draws itself (450ms), used on the shop's reply in How to order.
- **Rings:** the binding, at the spine or over the top edge.
- **Empty page:** an empty state on a journal page: a strip of dotted washi, a dashed outline where a sticker would go with an icon inside, at most a title and one line of Soft Ink, and the way on. The empty wishlist and the missing page use it.

### The Sticker Envelope (signature)
An interactive bundle picker right after the hero (`#envelope`, headed "Pick three"): a letter that writes and seals itself.
- **Envelope:** periwinkle paper (~7:5, tilted -2 degrees, 2px ivory edge, ink drop shadow) with a butter-lined pointed flap, a curved center thumb-dip pocket opening, folded side seams, "To RÜI" in Shantell Sans (full ink on periwinkle), and a perforated peach postage stamp at top right that re-stamps the bundle price (₱25, ₱45, ₱65; blank when empty).
- **Picking & sealing:** tapping, clicking, pressing Enter or dragging one of the loose real stickers onto the envelope sends a die-cut copy arcing behind the front pocket (three fanned slots, top halves peeking out, 44px take-out targets). One or two picks show an "Order 1" / "Order 2" text link to seal early; the third seals automatically, and Messenger, Instagram, Facebook and an "Open" text link that unfolds it again take the place of the stickers, so the page keeps its height.

### Product Sticker
The product as a die-cut sticker, put down on the page or the desk with no card or frame.
- A square cell holds the cutout cleanly with nothing covering the art: the product's art die-cut on a transparent ground (the owner's stickers carry their own white or yellow border; a sample render gets an ivory one), resting on the die-cut shadow. The art is fitted to the cell by its own edge, not by its file. It is put down as it scrolls into view, and its nearest corner comes up on hover or focus.
- 12px under the sticker: the name in Erode 600 with the highlighter, the price in tabular Switzer 600 and any availability tag stacked on the left, with the 44px Ivory wishlist heart at the right (butter on hover; the heart pops to 1.28 times when saved, 360ms), then 16px swatch dots for its colorways. Same arrangement at all widths. The whole card is one link, with the heart above it.
- A sticker's own page opens with the die-cut itself, large and loose on the desk, and links its bundle deal ("2 for ₱45 · 3 for ₱65") back to `/#envelope`. Any other product keeps its photos, straight on the desk in the shelf's own color, with no frame. Thumbnails are 48px (80px from 640px) with 14px corners; the current one takes the sticker shadow and a 3px ivory edge. A new shot cross-fades in (350ms).

### Order Note (signature)
The note taped to the desk that writes the customer's message for them.
- Ivory stock with a strip of candy washi at its top left, a one-word Erode heading (1.75rem): Order, Pre-order, or Ask for a restock, and the total (with struck subtotal beside it when a sticker bundle saves money). Messenger is the primary sticker at full width; Instagram and Facebook are ivory stickers side by side once the note is 20rem wide.
- Below 1024px, while the note's Messenger button is still below the viewport, a fixed ivory bottom strip (respecting safe-area inset and `scroll-padding-bottom`) keeps the total (and piece count when above 1) beside the ink Messenger button, disappearing once the real button comes into view or passes above.
- A dashed fold, then the message in the hand on ruled lines: one question, lines with quantities and pesos, bundle saving and total when discounted, and single-line URL truncation with an ellipsis while copying complete text (multiple-line messages omit URLs; restock messages omit prices). Chosen options are marked in butter and inked in again whenever they change (220ms).
- A Copy link with its icon, and the Copied stamp on the note when it worked; a line beside it only when there is a next step. Then a footnote in Soft Ink over a Stock Rule: You pay in the chat, never here.
- On the home page the same order is a story in three taped cards, told by the duck: Pick one, Message us, We reply. Its corner comes up on a small sheet of stickers, it leaves its outline there, flies over in an arc and is pressed into the message, then the reply pops up and its box is ticked. It plays once, in about 3 seconds, when the cards are in view; under reduced motion the finished pictures are simply there.

### Imagery
**The Product Is the Picture Rule.** The only pictures are the products. The stickers are the owner's own drawings: a main picture on the shelf's exact color and a die-cut cutout. Every other product is drawn in code by the project's art script from the six colors: a main render on its shelf's exact color, a zoomed detail, a styled shot and a die-cut cutout with an ivory border. There is no scenery, no stock photography and no image-model art. Every sample render stays labeled as a sample until the owner's own photographs replace it.

## Do's and Don'ts

### Do:
- **Do** keep the owner's five hexes exactly: Soft Butter Yellow #FFDC95, Dusty Periwinkle #8796B6, Sage Green #C1D3A7, Peach Coral #FFB79F, Warm Ivory #FFFBF2, with Ink #22293A as the only other color.
- **Do** lay each page on one flat desk color chosen by its route, and put what is browsed on an ivory dot-grid journal page with 28px corners and the sheets under it.
- **Do** show products as die-cut stickers whose corner curls up under the pointer, and let them be pulled off where nothing is lost by it (the hero, About, a sticker's own page).
- **Do** cut words before cutting pictures: say it with the product, an object or one movement, and keep the words for screen readers.
- **Do** make ink the one primary sticker in any group, and keep butter for the highlighter and for what is picked or current.
- **Do** set names in Erode 600, everything you operate in Switzer 400 and 600, and only notes, captions and the order message in Shantell Sans.
- **Do** use the butter sticker label for every search, the sticker-sheet picker for a choice from a list, and bookmarks, tabs or ribbons for shelves.
- **Do** stamp a choice as it is made, and let tape unroll, stickers be put down and pages turn, each once.
- **Do** give every loop a visible pause button, pause it off screen and on hover or focus, and stop all motion under reduced motion.
- **Do** run the full highlighter on every text hover and focus, and keep the current page highlighted.
- **Do** keep every control at least 44px tall with a visible 2px focus ring, Ink on paper and Ivory on the ink back cover.
- **Do** draw icons with Lucide at a 2px stroke, or on the same 24px grid and stroke, as the Messenger, Instagram and Facebook marks are.
- **Do** mark sample content with the dashed Sample tag while the site is a preview.

### Don't:
- **Don't** add a hue, pure white, black or gray, or edit an owner hex; mix tints from the palette and ink in oklab instead.
- **Don't** add scenery, stock photographs or image-model art; the products are the imagery: the owner's own sticker drawings, and the other products as labeled sample renders drawn in code.
- **Don't** use a pill chip or a plain boxed search field.
- **Don't** use a native dropdown for sorting or for choosing a shelf.
- **Don't** answer a text hover with an underline or a color change alone.
- **Don't** reveal anything with a slide-and-lift (a fade that rises or slides into place); motion is stamp, tape, sticker, page turn, highlighter or pen.
- **Don't** send a photo with its background through the air; only a die-cut travels.
- **Don't** set Soft Ink on periwinkle (2.8:1); use full Ink there.
- **Don't** set a heading or a control in the hand; a name only where it is written under a sticker.
- **Don't** explain with a paragraph what a picture or a label already shows, or repeat a word for sighted readers that a screen reader needs once.
- **Don't** use glass, backdrop blur, glow, a black shadow or a hard offset drop shadow; gradients only print paper and shade a turning page.
- **Don't** bring back retired worlds: the kiss-cut sheet's header hang hole and peg-wall packs, Clash Grotesk, painted washes, grain textures, torn paper bands, Gambarino or General Sans.
- **Don't** use a typed glyph or emoji as an icon.
- **Don't** put a kicker or eyebrow label above a heading.
- **Don't** italicize, uppercase or letterspace any face beyond the display face's own tightening, or ask for a weight that is not loaded.
