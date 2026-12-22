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
  section-l: "clamp(5rem, 9vw, 9rem)"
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
  divider-page-sage:
    backgroundColor: "{colors.sage}"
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
  channel-coin:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "56px"
  faq-coin:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "36px"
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

The home page opens on a ring-bound spread. The words sit on the left page. On the right page a strip of washi unrolls and real pieces are put down one by one, and bookmarks in the shelf colors turn that page forward or back to a shelf. Each part after it has one job: a scrapbook page of new pieces, divider tabs for the collections, a taped example order note beside the ordering steps, a statement on the desk, a peach divider page to say hi with taped prints, and the ink back cover.

The look is handmade, papery and calm, and the products stay the mass of every page. The five stickers are the owner's own drawings; every other product is a sample render drawn in code from the six colors. There is no scenery, no stock photography and no image-model art. Motion is something done to paper: a stamp pressed, tape unrolled, a sticker put down or peeled, a page turned, a highlighter stroke, a pen line drawn. The kiss-cut sticker sheet that came before is retired as the page metaphor, with its header hang hole, peg-wall packs and Clash Grotesk; its die-cut stickers live on as the pieces put down in the journal.

**Key Characteristics:**
- One flat desk color per page in an exact owner hex, set by route.
- Ivory dot-grid journal pages with 28px corners and two sheets showing under each.
- Products as die-cut stickers, put down with a press and peeled on hover.
- Washi tape, binding rings, a pen arrow and hand-ticked boxes as the journal's own kit.
- Erode names things, Switzer does the work, Shantell Sans writes in the margin.
- Stationery motion only: stamp, tape, sticker, page turn, highlighter.
- Every product page and the wishlist carry the order note that writes the customer's message.

## Colors

Five owner hexes as the desk and the paper, and one ink for type and action; every other tone is an oklab mix of these six.

### Primary
- **Ink** (#22293A): The one color outside the owner palette. All type and icons, the binding rings, the primary sticker button, the chosen chip, the page-load bar, the skip link, the shade on a turning page and the footer, which is the journal's back cover. Ink reads 9.1:1 on sage, 11:1 on butter, 8.7:1 on peach, 4.9:1 on periwinkle and 14:1 on ivory.

### Secondary
- **Soft Butter Yellow** (#FFDC95): The signal and the highlighter. The highlighter stroke on ivory paper and stock, text selection, the search label, the chosen option sticker in a picker, the FAQ coins, the current page in the mobile menu and on the wishlist icon, the chosen option marked in the order message, the notice bar, the hover wash on icon buttons, chips and the wishlist heart, and the low-stock tag. As a desk it carries About, the Washi tapes shelf and every washi tape page.

### Tertiary
- **Sage Green** (#C1D3A7): The default desk: home, the shop, the Stationery & more shelf and its products. Also the divider page that closes About, the in-stock tag, the Meadow walk collection and the checked washi print.
- **Peach Coral** (#FFB79F): The wishlist desk and the Stickers shelf. Also the Say hi divider page, the Fruit stand collection, the wishlist count badge, the striped and candy washi prints and the second dot of the logo's umlaut.
- **Dusty Periwinkle** (#8796B6): The Contact desk and the Keychains shelf. Also the Night sky collection, the pre-order tag, the dotted washi print, the reply bubble in the example order note and the first dot of the logo's umlaut.

### Neutral
- **Warm Ivory** (#FFFBF2): The paper. Journal pages under the dot grid, the header strip, the order note, dialogs, the picker's sheet, chips, sticker buttons, the open divider tab, every ivory die-cut edge and all type on ink. On a colored desk the highlighter is ivory.
- **Soft Ink** (ink mixed 80% into ivory in oklab): Secondary text, captions, placeholders, the search label's outline at rest, the picker label's dashed outline and the sample tag's border. 5.2:1 on sage, 6.3:1 on butter, 5:1 on peach and 8.1:1 on ivory. It fails on periwinkle (2.8:1), so the periwinkle desk swaps it for full ink. On journal paper it is always mixed for ivory.
- **Stock Rule** (ink mixed 16% into ivory): The dot grid, the ruled lines under a hand-written message, the inset outline of sticker buttons and chips, the order note's fold and footnote rule, and the edge of the spread's right page.
- **Cut Line** (ink mixed 22% into whatever it lies on): Lines printed on the desk or the page: dashed dividers on journal pages, the option stickers' kiss-cut outlines, the empty page's sticker outline, divider tab edges on paper, and rules between rows on the desk. It re-mixes with each desk, and with ivory on paper; the token shows the sage mix.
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
- **Display** (Erode 600, clamp(2.75rem, 4.6vw + 0.6rem, 5.5rem), 1, -0.02em): The home headline on the journal's left page only, at most 14ch wide. Its last two words carry a highlighter stroke that draws itself once on arrival.
- **Page Title** (Erode 600, clamp(2.5rem, 3.6vw + 1.1rem, 4.75rem), 1.04): Inner page titles on the desk, at most 16ch, with a strip of washi under them. Product pages set the product name smaller (clamp(2.125rem, 1.6vw + 1.25rem, 3.25rem), 1.04).
- **Section** (Erode 600, clamp(2.25rem, 2.6vw + 1rem, 3.75rem), 1.04): Every section heading. The home statement runs a step larger (clamp(2.25rem, 3.4vw + 1rem, 4.25rem), 1.08, at most 22ch).
- **Title** (Erode 600, clamp(1.25rem, 0.6vw + 1rem, 1.625rem), 1.15): Collection and channel names, shelf names on About, ordering steps and empty page titles. A shelf's name on the hero's turned page runs larger (clamp(1.75rem, 2vw + 1rem, 2.75rem), 1.1).
- **Product Name** (Erode 600, 1rem, 1.375): Names under product stickers, rising to 1.0625rem from 640px and 1.1875rem from 1280px. Erode also runs at fixed sizes for named things: the order note and search headings (1.75rem), FAQ questions and the example note's product (1.375rem), beliefs (1.625rem), mobile menu links (1.875rem, shelves at 1.25rem) and the logo (1.75rem, 2.75rem on the back cover).
- **Hand** (Shantell Sans 400, 1.25rem, 1.4): Piece counts and margin notes, such as Just printed on the scrapbook page. The hero's note beside its pen arrow runs at 1.5rem, the example note's caption and a sheet's header note at 1.125rem, and the stock notes under a scrap at 1rem.
- **Note** (Shantell Sans 400, 1.125rem, on 1.75rem ruled lines): The order message, written on ruled lines in the order note and in the example note.
- **Lead** (Switzer 400, clamp(1.0625rem, 0.35vw + 0.95rem, 1.3125rem), 1.5): The sentence under a heading, 30ch to 52ch wide.
- **Body** (Switzer 400, 1rem, 1.6): Paragraphs, at most 60ch; the About story runs at 1.0625rem.
- **Button** (Switzer 600, 1rem, 1.15): Sticker buttons; the header's links use the same face and size.
- **Chip** (Switzer 600, 0.9375rem, 1.2): Chips and divider tabs. Help lines and breadcrumbs use the same size at 400.
- **Label** (Switzer 600, 0.875rem, 1.43): Field and picker labels, Your message, the notice bar and bookmarks (0.8125rem when they run down the fore edge). The back cover's small print uses the size at 400.
- **Tag** (Switzer 600, 0.8125rem, 1.2): Label stickers; the order note's captions use it at 400.

### Named Rules
**The Three Voices Rule.** Erode names things: headings, product, shelf, collection and channel names, FAQ questions, beliefs, the order note heading, the logo and the mobile menu's links. Switzer does the work: buttons, chips, tabs, labels, prices, paragraphs and the back cover's column heads. Shantell Sans writes in the margin: counts, notes and the order message, never a name, a heading or a control.

**The Loaded Weights Rule.** Erode runs at 600, Switzer at 400 and 600, and Shantell Sans at 400, with font synthesis off. Hierarchy comes from size and voice. Nothing is italic or uppercase, and letterspacing stops at the display face's -0.01em (-0.02em on the home headline).

**The Tabular Count Rule.** Prices, piece counts and the wishlist badge use tabular numerals; prices are Switzer 600.

## Layout

Pages sit in one centered container, at most 1440px wide, padded by the gutter (clamp(1rem, 4vw, 4rem)). From 1024px the hero spread opens into two equal pages, and a 12-column grid splits the other two-part compositions: the collection swatch 7 and its list 5; the example order note 6 and the ordering steps 5 from column 8; the About story 5 and its sticker sheet 7; section heads 4 and lists 8 on About and on the FAQ page; Say hi 5 and its prints 7; the back cover's brand 5 and link columns 7. Below 1024px everything stacks in reading order, and How ordering works puts its heading and steps before the note.

Sections are separated by the section spacing (clamp(4rem, 7vw, 7rem)); the home statement takes section-l (clamp(5rem, 9vw, 9rem)). The shop, About, Contact, the wishlist and the missing page open with a title on the desk 48px under the header (64px from 640px), a strip of washi and the lead, then their shelf, story or list 48px below (64px from 640px). A product page opens with its breadcrumb 24px under the header.

- **The spread:** one journal page block, split into two pages from 1024px. Below 1024px it is a top-bound pad: the words come first and the turned page sits under a dashed perforation, at least 27rem tall. The right page's collage area is 10:9 on the first page and 10:5.6 under a shelf's name.
- **Bookmarks:** from 1280px they run down the open book's fore edge; from 1024px they hang from the book's bottom edge. Below 1024px the words sit on the desk above a sketchpad bound at the top: its whole sheet flips over the rings, and the bookmarks are planner tabs down the pad's right edge, with short names (All, Stickers, Washi, Keychains, Stationery). The page's heading names the shelf in full.
- **Shop:** from 768px the shelves are divider tabs along the top of one journal page; the waiting tabs tuck their feet behind the page and the open one comes in front of its edge and joins it. Below 768px they are ribbon bookmarks peeking out of the page's top edge, lettered down the ribbon, with a notched end; the open shelf's ribbon is pulled out further. On the page the search label, the Sort picker (14rem wide) and the Hide sold out tick box share one row from 1024px; then the count in the hand, then the grid under a dashed cut line.
- **Product grid:** one fixed grid: 2 columns on phones, 3 from 768px, 4 from 1280px; column gaps of 16px, 32px and 40px; rows 48px apart.
- **Scrapbook page:** new pieces 2 across on phones, 3 from 640px and all 5 from 1024px.
- **Product page:** gallery 6 and details 6 from 768px, 7 and 5 from 1024px. The gallery pins 7rem from the top; from 1024px the lead shot is sized to the viewport (100svh minus 15rem, capped at 56rem) with the thumbnails in a column at its left.
- **Wishlist:** the saved stickers take 7 columns (8 from 1280px) beside a pinned order note in 5 (4).
- **Header:** a sticky ivory strip 4.25rem tall; anchors and pinned panels sit 7rem from the top.
- **Breakpoints:** 640, 768, 1024 and 1280px, plus one container query: the order note puts Instagram and Facebook side by side once it is 20rem wide.
- **Phone first:** below 768px the header's links move into a side sheet and the shop's shelves become ribbon bookmarks; below 1024px the hero's shelves are planner tabs on the sketchpad; below 640px the hero keeps only its primary button.

### Named Rules
**The Journal Page Rule.** What is browsed lies on an ivory dot-grid journal page with 28px corners and the sheets under it: the hero spread, the scrapbook of new pieces, the open collection, the shop shelf, About's sticker sheet, the FAQ page and every empty state. Titles, the statement, the steps, product pages and contact rows lie straight on the desk.

**The 44px Floor Rule.** Every interactive target is at least 44px tall: chips, header and footer links, icon buttons, text links in lists and breadcrumbs, the wishlist heart, option stickers and the pause button. Tabs and bookmarks are 48px; sticker buttons, the search label, the picker label and the tick box are 52px.

## Elevation & Depth

Depth is physical and small: pages lying on pages, a sticker resting on paper, a strip of tape almost flat, a corner peeling up. Every surface is flat color. Shadows are ink at low opacity; product art takes drop-shadow filters, so the shadow follows the die-cut edge; and the punched ring holes show the desk through them on an inset shadow. Dialogs dim the page with ink at 40%. There is no glass, no backdrop blur and no glow. Gradients only print the paper (the dot grid, washi patterns, ruled lines, the highlighter stroke) and shade a page while it turns.

### Shadow Vocabulary
- **Sticker** (`box-shadow: 0 1px 1px rgb(34 41 58 / 0.12), 0 8px 14px -8px rgb(34 41 58 / 0.42)`): Sticker buttons, the search label, bookmarks, the chosen option sticker, the wishlist heart, coins, the pause button, the current gallery thumbnail and the taped prints.
- **Peel** (`box-shadow: 0 2px 2px rgb(34 41 58 / 0.1), 0 18px 24px -12px rgb(34 41 58 / 0.48)`): A sticker button or the search label under the pointer, and the picker's open sheet.
- **Press** (`box-shadow: 0 1px 1px rgb(34 41 58 / 0.16)`): A sticker button while pressed.
- **Card** (`box-shadow: 0 1px 1px rgb(34 41 58 / 0.08), 0 14px 28px -18px rgb(34 41 58 / 0.5)`): Ivory stock lying on the desk: the header strip, the order note, the example note and dialogs.
- **Pages** (`box-shadow: 0 5px 0 -1px #fffbf2, 0 5px 0 0 rgb(34 41 58 / 0.16), 0 10px 0 -3px #fffbf2, 0 10px 0 -2px rgb(34 41 58 / 0.13), 0 28px 36px -24px rgb(34 41 58 / 0.55)`): A journal page or divider page: two sheet edges show along its bottom, over a soft drop.
- **Tag** (`box-shadow: 0 3px 6px -3px rgb(34 41 58 / 0.4)`): Label stickers, under their ivory edge.
- **Chip** (`box-shadow: 0 4px 8px -6px rgb(34 41 58 / 0.45)`): Chips, under their outline or ivory edge.
- **Fold** (`box-shadow: -2px 2px 3px -1px rgb(34 41 58 / 0.3)`): The folded corner of the picker label.
- **Hole** (`box-shadow: inset 0 2px 3px rgb(34 41 58 / 0.32)`): A ring hole punched through the page and filled with the desk color.
- **Die-cut rest** (`filter: drop-shadow(0 1px 1px rgb(34 41 58 / 0.16)) drop-shadow(0 6px 7px rgb(34 41 58 / 0.18))`): Product cutouts resting on a page or the desk.
- **Die-cut peel** (`filter: drop-shadow(0 2px 2px rgb(34 41 58 / 0.12)) drop-shadow(0 18px 16px rgb(34 41 58 / 0.26))`): A product cutout while it peels.
- **Tape** (`filter: drop-shadow(0 1px 1px rgb(34 41 58 / 0.2))`): Washi tape: a hairline along its torn edge.

### Named Rules
**The Ink Shadow Rule.** Every shadow is ink at low opacity: a tight contact shadow and a soft drop with negative spread. The only zero-blur shadows are the sheet edges under a journal page. Never black, never a colored glow, never a hard offset drop under a card or a button.

**The Stationery Motion Rule.** Motion is something done to paper, never a slide-and-lift reveal: a rubber stamp pressed, washi unrolled, a sticker put down or peeled, a page turned, a highlighter stroke, a pen line drawn. A sticker is put down from 26px above, 7 degrees past its resting tilt at 1.14 times its size, squashed to 0.97 and settled (550ms, ease-out), a beat after the one before. Washi unrolls left to right before it (420ms, 900ms for a wide strip, ease in and out). A product sticker peels on hover or focus (6px up, -2 degrees, 420ms) and a sticker button lifts at a corner (2px up, -1 degree, 220ms); both press flat on tap (120ms). Apart from the corner lift, each plays once, when triggered or first scrolled into view. Under reduced motion every animation and view transition stops and things simply rest in place.

**The Rubber Stamp Rule.** Choosing stamps the choice. A tab, a bookmark or a chip is pressed down at 1.08 times and -2.5 degrees, rocks to 0.93 times and 0.8 degrees, then lifts clean (380ms, ease-out). A picker stamps its new value onto the label the same way (1.18 times and -4 degrees, then 0.92 times and 1.5 degrees). The stamp animates the scale and rotate properties, so it adds to whatever transform the piece already has.

**The Corner Lift Rule.** The one loop. On the hero's open page, every 3.2 seconds one piece lifts a corner (12px up, 1.05 times, 4 degrees back) for 1.1 seconds, as if about to be peeled. It runs only while the journal is on screen, pauses on hover, on keyboard focus and with its visible pause button, and never runs under reduced motion, where the button hides.

## Shapes

Soft, cut-paper forms on flat color. Corners are 28px on journal pages and divider pages; 24px on ivory stock (the order note, the example note, dialogs) and on the picker's sheet; 20px on the collection swatch; 18px on sticker buttons; 14px on the search label, the picker label, tabs, bookmarks and gallery thumbnails; 12px on list thumbnails and menu rows; 10px on chips and option stickers; 8px on tags and taped prints; 6px on scraps; fully round on icon buttons, coins, dots, ring holes, the wishlist heart and the badge. The header strip runs square and full width, and the side sheet rounds only its left corners because it runs off the right edge. A tab rounds only the corners that stand free: divider tabs at the top, bookmarks at the bottom, and on their outer side at the fore edge.

Washi strips have torn, zigzag ends and are never rounded. Pieces sit off straight, as if placed by hand: the hero's pieces up to 9 degrees, scraps and prints 1 to 3 degrees, a sticker sheet's pieces 1 to 2 degrees, tape strips up to 11 degrees, and the example note -1 degree. Type and controls stay square.

Dashed lines are cuts: the picker label's kiss-cut outline, the option stickers, the outline where an empty page's sticker would go, sample and sold-out marks, the fold in the order note, dividers drawn on a journal page, and the kiss-cut sticker outlines. Solid hairlines are printed rules, on the desk, on divider pages and on stock.

### Named Rules
**The Ivory Die-Cut Rule.** Whatever is a sticker wears an ivory die-cut edge: product cutouts (the border is in the art; the owner's stickers keep the white or yellow border they were drawn with); the primary button, the search label, the chosen option sticker, coins, list thumbnails and the current gallery thumbnail (3px); tags, inked chips, dots, the wishlist badge, the logo's umlaut dots, tabs on the desk, bookmarks and the chosen bookmark's ring (2px); and taped prints (5px). Paper and stock are ivory already and need no edge.

## Components

### Buttons
Sticker buttons: die-cut labels that lift at a corner and press flat.
- **Shape:** 18px corners, 52px tall, 22px side padding, Switzer 600 at 1rem, never wrapping; an icon sits 8px from the label.
- **Primary:** Ink with Ivory text and a 3px ivory die-cut edge on the sticker shadow. One per group: Shop the catalog in the hero, Start with the catalog under the steps, Messenger in the order note and on Say hi, Message us on Contact, and Browse the catalog in empty states, on About and on the FAQ page.
- **Sticker (secondary):** Ivory with Ink text, a 1px Stock Rule inset outline and the sticker shadow, beside or after the ink one: How ordering works, Shop a shelf or a collection, Save to wishlist, Go to the home page.
- **Hover / Focus:** the button rises 2px and turns -1 degree onto the peel shadow (220ms, ease-out), and presses 1px down onto the press shadow (120ms). Focus is a 2px Ink ring 6px out, clear of the ivory edge. Disabled buttons drop to 55% opacity and stop moving.
- **Icon button:** a 44px transparent circle holding an 18px to 22px Lucide icon at a 2px stroke; hover fills it with butter mixed 70% into ivory, and it presses 1px. The pause button and the wishlist heart are ivory on the sticker shadow.
- **Text link:** keeps its color, Switzer 600, with a 2px underline at 38% of that color, 0.25em below. On hover or focus the underline goes solid and the highlighter runs over the words; the underline turns butter while pressed.

**The Full Highlighter Rule.** Text answers hover and focus with a highlighter: a stroke 1.5em tall runs over the whole text, left to right and line by line (420ms, ease-out). It is ivory on a colored desk, butter on ivory paper and stock, and a 24% ivory wash on the ink back cover. The page you are on stays highlighted. Header links, footer links, product names, list rows and text links all carry it.

### Chips
Paper labels for a choice.
- **Style:** 44px tall, 16px side padding, 10px corners, Ivory with a 1px Stock Rule inset outline on the chip shadow, Switzer 600 at 0.9375rem. A product option leads with a 14px swatch dot ringed in ivory.
- **State:** hover warms to butter mixed 55% into ivory, and a chip shrinks to 0.96 while pressed. A chosen chip is inked (Ink fill, Ivory text, a 2px ivory edge) and stamped as it is chosen. A sold-out option is a transparent chip with a dashed Soft Ink border and the words sold out. A chip that wraps a hidden radio shows a 2px Ink ring 2px out when the radio has focus.
- **Use:** product options, suggested searches and the shop's active collection filter.

**The Labels, Not Pills Rule.** Choices are paper labels and the search is a sticker. Chips keep 10px corners, the search is always the butter sticker label, and round shapes are kept for coins, dots, icon buttons and holes. Never a pill chip, never a plain boxed search field.

### Tags
Label stickers for availability and samples.
- **Availability:** 28px tall, 4px by 10px padding, 8px corners, Switzer 600 at 0.8125rem, a 2px ivory edge on the tag shadow: In stock on Sage, Only a few left on Butter, Pre-order on Periwinkle, Sold out on Ivory. A product sticker carries a tag only when the piece is not simply in stock.
- **Sample:** Ivory with a dashed Soft Ink border, marking sample products and the sample story while the site is a preview.

### Cards / Containers
- **Journal page:** Warm Ivory printed with a dot grid (Stock Rule dots every 1.25rem), 28px corners and the pages shadow. A strip of washi holds it near a top corner, and its pieces are put down as it scrolls into view. Padding runs about clamp(1.25rem, 4vw, 3.5rem) at the sides, wider on the spread and the FAQ page.
- **Stock:** plain Warm Ivory with 24px corners on the card shadow, for things that are handled rather than browsed: the order note, the example note and dialogs. The header strip is the same stock, square and full width.
- **Divider page:** a page of another desk color inset in the gutters, with 28px corners and the pages shadow; its text tokens follow its own color. It carries Say hi (peach) and the close of About (sage).
- **Scrap:** a square of colored paper in the piece's shelf color, 6px corners and 13% padding, with the sticker on it and a strip of tape across its top. The scrapbook page of new pieces is made of these.
- **Collection swatch:** a block of the collection's color with 20px corners, glued inside the open divider page and holding three tilted stickers that are put down again each time the tab changes.

### Inputs / Fields
- **Search label:** the search is a butter sticker label: 52px tall, 14px corners, a 1.5px Soft Ink outline, a 3px ivory die-cut edge on the sticker shadow, Switzer at 1.0625rem, a 20px magnifier inside on the left and placeholders in Soft Ink. Under the pointer the outline inks and the label lifts onto the peel shadow; focus inks the outline and adds a 2px Ink ring 5px out. It is the same in the shop and in the header's search panel.
- **Sticker-sheet picker:** an unpeeled sticker label: 52px tall, Ivory, a 1.5px dashed Soft Ink kiss-cut outline, 14px corners, a leading 18px icon, the current choice at 1.0625rem, and a folded corner showing butter beneath, on the fold shadow, that grows to 1.35 times on hover and while open. Opening it lays a small sheet of kiss-cut option stickers on journal paper below it (24px corners, peel shadow), dropping in from 10px above at a -2 degree tilt (220ms). Each option is 44px tall with a dashed Cut Line outline and 10px corners; the one under the pointer or the arrow keys takes a solid Ink outline, and the chosen one is Butter with a 3px ivory edge, the sticker shadow and a check. It is a button and a listbox: arrows, Home and End move, Enter or Space picks, Escape or Tab closes.
- **Tick box:** Hide sold out is a hand-drawn 28px box (6px corners, 2px stroke) whose tick draws itself when checked (220ms). Its 52px label shows a 2px Ink ring when the hidden checkbox has focus.
- **Disabled:** 55% opacity.

**The Sticker-Sheet Picker Rule.** A choice from a list that is not a shelf (Sort) is the sticker-sheet picker, never a native dropdown. Shelves are always bookmarks, tabs or ribbons, never a dropdown: the owner turned down the shelf picker on phones and tablets.

### Navigation
- **Header strip:** a sticky, full-width strip of Warm Ivory on the card shadow, 4.25rem tall. The logo sits left; Shop, About and Contact sit right in Switzer 600 at 1rem with the butter highlighter, the current page staying highlighted. Then the search and wishlist icon buttons; the wishlist turns butter when it is the current page, and its count is a small Peach badge in tabular 600 with an ivory edge.
- **Notice bar:** a Butter strip above the header in Switzer 600 at 0.875rem while the catalog is a preview.
- **Mobile:** below 768px the links move into a side sheet of ivory stock that comes in from the right (280ms): Erode links at 1.875rem, shelf links at 1.25rem behind their tone dots, rows of 44px to 48px that warm to half butter under the pointer, the current page in butter, and social icon buttons under a Stock Rule.
- **Search panel:** a stock panel from the top with an Erode heading at 1.75rem, the search label, a count, results as rows with 56px thumbnails and the highlighter on each name, and suggestion chips.
- **Back cover:** the footer is the journal's ink back cover, with Ivory text: the large logo and the tagline at lead size, three link columns under Switzer 600 heads, 44px links whose highlighter is a 24% ivory wash, and a small-print row over an ivory rule at 25%. Focus rings turn ivory here.
- **Page changes:** routes cross-fade (260ms), a peeled product sticker grows into the product page's lead shot (420ms), and a 4px ink bar runs along the top while a page loads.
- **Logo (provisional):** RUI in Erode 600 with the umlaut as two dot stickers, periwinkle and peach, each with an ivory edge: 1.75rem in the header, 2.75rem on the back cover.

### The Open Journal (signature)
The home hero: a ring-bound spread lying open on the desk.
- **Pages:** the left page holds the headline (its last two words highlighted), one lead sentence, the two sticker buttons and, from 1280px, the hand note Peel a piece to open it with a pen arrow that draws itself toward the right page.
- **Binding:** from 1024px seven ink rings cross the spine through punched holes; below 1024px nine rings come over the top edge of the pad. Each hole is filled with the desk color on the hole shadow, so the desk shows through.
- **Right page:** a strip of washi unrolls across it and the pieces are put down one by one: the five real stickers, placed by hand, on the first page and on the Stickers page, or another shelf's first four in a loose row. A shelf's page carries its name, its count in the hand and a Shop button. The washi takes a print in the shelf's color. Pieces arrive from 36px above at 1.16 times and 2.4 times their tilt (600ms, 120ms apart).
- **Bookmarks:** one per page in the shelf colors, Everything first in ivory. Down the fore edge they are lettered down the tab, and the open one is pulled out 10px. Hanging from the bottom edge they sit tucked 7px up under it, and the open one drops into view with a 2px ivory edge. As divider tabs the open one is the page's own paper. Every bookmark is a tab: arrows, Home and End turn the page, and the one chosen is stamped.
- **Page turn:** from 1024px the right page turns around the spine (rotateY to -100 degrees, 950ms); below 1024px the pad's page flips over its top edge (rotateX to 100 degrees, 800ms). Both ease in and out (cubic-bezier(0.65, 0, 0.35, 1)), so the page lifts, travels and lands, and a turning page darkens toward its free edge with ink up to 30%. Forward, the open page turns away over the next one; back, the earlier page turns back over the open one. Only the open page can be used; the pages it covers are inert. Under reduced motion the page simply changes.

### Journal Kit
The parts every page borrows from the journal.
- **Tape:** a strip of washi with torn ends in one of four prints (stripes of peach and ivory, candy of peach and butter, ivory dots on periwinkle, an ivory check on sage) at 95% opacity on the tape shadow. It unrolls once, on arrival or when it scrolls into view.
- **Stick:** puts a sticker down once (see The Stationery Motion Rule); under reduced motion the sticker simply rests at its tilt.
- **Scribble:** a pen arrow that draws itself (900ms) and a to-do box whose tick draws itself as it scrolls into view (450ms), so the ordering steps tick off one by one.
- **Rings:** the binding, at the spine or over the top edge.
- **Empty page:** an empty state on a journal page: a strip of dotted washi, a dashed outline where a sticker would go with an icon inside, a title, one line of Soft Ink and the way on. The empty wishlist and the missing page use it.

### Product Sticker
The product as a die-cut sticker, put down on the page or the desk with no card or frame.
- A 4:5 cell holds the cutout: the product's art die-cut on a transparent ground (the owner's stickers carry their own white or yellow border; a sample render gets an ivory one), resting on the die-cut shadow. It is put down as it scrolls into view and peels on hover or focus.
- The 44px Ivory wishlist heart sits top right on the sticker shadow (butter on hover; the heart pops to 1.28 times when saved, 360ms). An availability tag sits top left.
- 12px under the sticker: the name in Erode 600 with the highlighter and the price in tabular Switzer 600, side by side from 1280px, then 16px swatch dots for its colorways. The whole card is one link.
- On the product page the shots sit straight on the desk in the shelf's own color, with no frame. Thumbnails are 64px to 80px with 14px corners; the current one takes the sticker shadow and a 3px ivory edge. A new shot cross-fades in (350ms).

### Order Note (signature)
The note taped to the desk that writes the customer's message for them.
- Ivory stock with a strip of candy washi at its top left, an Erode heading (1.75rem) and one line of Soft Ink help. Messenger is the primary sticker at full width; Instagram and Facebook are ivory stickers side by side once the note is 20rem wide, each with a Soft Ink caption.
- A dashed fold, then Your message: the message in the hand on ruled lines, scrolling past 15.75rem, with the chosen option marked in butter and inked in again whenever it changes (220ms).
- A Copy message text link with its icon, a polite live status line, and a footnote in Soft Ink over a Stock Rule saying no payment happens on the site.
- On the home page a static example note, tilted -1 degree and taped at the top, marks its option in butter at the first step, lights Messenger in butter at the second and shows a periwinkle reply bubble at the third, as the ordering steps scroll by. Below 1024px it shows its finished state.

### Imagery
**The Product Is the Picture Rule.** The only pictures are the products. The stickers are the owner's own drawings: a main picture on the shelf's exact color and a die-cut cutout. Every other product is drawn in code by the project's art script from the six colors: a main render on its shelf's exact color, a zoomed detail, a styled shot and a die-cut cutout with an ivory border. There is no scenery, no stock photography and no image-model art. Every sample render stays labeled as a sample until the owner's own photographs replace it.

## Do's and Don'ts

### Do:
- **Do** keep the owner's five hexes exactly: Soft Butter Yellow #FFDC95, Dusty Periwinkle #8796B6, Sage Green #C1D3A7, Peach Coral #FFB79F, Warm Ivory #FFFBF2, with Ink #22293A as the only other color.
- **Do** lay each page on one flat desk color chosen by its route, and put what is browsed on an ivory dot-grid journal page with 28px corners and the sheets under it.
- **Do** show products as die-cut stickers with an ivory border, put down with a press and peeled on hover.
- **Do** make ink the one primary sticker in any group, and keep butter for the highlighter and for what is picked or current.
- **Do** set names in Erode 600, everything you operate in Switzer 400 and 600, and only counts and notes in Shantell Sans.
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
- **Don't** set Soft Ink on periwinkle (2.8:1); use full Ink there.
- **Don't** set a name, a heading or a control in the hand.
- **Don't** use glass, backdrop blur, glow, a black shadow or a hard offset drop shadow; gradients only print paper and shade a turning page.
- **Don't** bring back retired worlds: the kiss-cut sheet's header hang hole and peg-wall packs, Clash Grotesk, painted washes, grain textures, torn paper bands, Gambarino or General Sans.
- **Don't** use a typed glyph or emoji as an icon.
- **Don't** put a kicker or eyebrow label above a heading.
- **Don't** italicize, uppercase or letterspace any face beyond the display face's own tightening, or ask for a weight that is not loaded.
