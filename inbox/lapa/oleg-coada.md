---
title: Maren Voss — Archive and Answers
sourceUrl: https://olegcoada.com
siteType: Portfolio
author: agot
tags: designer portfolio, infinite grid, ask dock, monochrome, faq
---

# Maren Voss — Archive and Answers

## Role

You are a senior front-end engineer building a one-page portfolio archive for Maren Voss, a fictional independent designer. The page is deliberately sparse: a black-and-white infinite grid of past work, a floating question dock at the bottom, and a black footer. You value restraint, exact timing, and honest placeholders over decoration. You do not add hero headlines, biography blocks, client logos, or pricing sections that this specification does not describe.

## Goal

Build a single page titled Archive and Answers. The visitor lands directly on a dense, edge-to-edge grid of project tiles that keeps loading as they scroll, with no introductory hero. A pill-shaped dock floats above the bottom edge inviting the visitor to ask any question, with three suggested questions and a send button. A lightbox opens when a tile is chosen. A black footer closes the page with social links and a copyright line. The whole experience is monochrome, quiet, and fast, with tile images fading in over four hundred fifty milliseconds as they arrive.

## Rules

- Fictional person only: the designer is Maren Voss everywhere. No real designer, studio, client, or product names appear in visible copy.
- No photographs of people. Every grid tile is a labelled placeholder panel: abstract geometry, interface wireframe shapes, or typographic specimens, never a face and never a real project screenshot.
- No currency symbols and no prices. The question about project cost is answered in words without figures, for example projects are quoted per scope after a short call.
- Contact targets use the reserved example domain mid-sentence, for example write to studio@marenvoss.example and Maren will reply within a few working days.
- Use the exact hex values, pixel sizes, millisecond durations, and easing curves given here. Do not replace them with vague words.
- Motion values carry a source label in the motion table. Values marked not recorded use the stated fallback and must not be presented as measured.
- The question dock does not call any real service. Submitting a question appends it to a local thread and shows a typing indicator, then a canned fictional answer.
- The grid must remain readable and navigable with images disabled: each tile keeps its project title and year as real text.

# Replica Specification

## §1 Palette and type

Palette, measured from the served page and its inline styles:

- Page background: #FFFFFF. The archive grid sits directly on white with no section tint.
- Footer and curtain black: #000000, used as a design token for the footer surface, tile scrims, and the page curtain overlay.
- Ink: #111113, the near-black used for body text, the send button fill, and lightbox controls. It is rgb(17, 17, 19) in the source and must be reproduced exactly.
- Chip and dock surface: white at ninety-two percent opacity, rgba(255, 255, 255, 0.92), so tiles blur softly behind the floating dock.
- Hairline borders: rgba(128, 128, 136, 0.14) on chips, the dock, and round buttons. A stronger divider variant uses ink at fourteen percent opacity, and a faint fill uses ink at six percent.
- Muted text: #8B8B90, rgb(139, 139, 144), for years, captions, and footer secondary text on black it lightens to white at sixty percent.
- Single accent: #0099FF, rgb(0, 153, 255), reserved for focus rings, the active suggestion chip, and the typing indicator dots. Nothing else is coloured; tiles themselves are greyscale placeholders.

Type system:

- Primary sans: Inter, with Inter Placeholder and system sans fallbacks, for navigation, dock text, and footer links. Dock and chip text is fourteen pixels with letter-spacing minus zero point five percent. Body and tile titles are sixteen pixels. Small captions and the copyright line are twelve pixels.
- Display sans: Switzer, with Helvetica Neue and Arial fallbacks, for the few larger words that appear, such as the lightbox project title at seventeen pixels and any section wordmark. It is used sparingly; this page has no large headline.
- Mono: Fragment Mono for years, index numbers, and keyboard hints at twelve pixels, uppercase where used as a label.
- Line-height is one point four for dock text and one point five for answers. Text is antialiased.
- Radii: chips and the dock are full pills at nine hundred ninety-nine pixels; the send button is a forty-four pixel circle with twenty-two pixel radius; the round utility button is thirty-five pixels; tiles and the lightbox panel use a small radius of eight pixels in this replica, and hairline rules between footer rows are one pixel.

## §2 Page curtain and navigation

On first load a full-screen black page curtain covers the viewport, then lifts to reveal the grid. The curtain is a plain #000000 layer with no logo and no spinner. Its exit timing was not recorded in the stylesheet; implement a six hundred millisecond ease-out fade and slight upward translation, remove it from the accessibility tree once hidden, and never show it again on in-page interactions. Under reduced motion the curtain is skipped entirely.

Navigation is minimal and split into left and right columns above the grid: the left column carries the name Maren Voss in sixteen pixel Inter and a small mono label reading Archive and Answers; the right column carries text links. There is no hamburger menu on desktop. On tablet and mobile widths the right column links become a compact row of tablet and mobile links under the name. Eight hairline rules structure the page: under the navigation, between footer rows, and as separators inside the lightbox. Link hover is a colour change only, with no underline animation recorded; implement a one hundred fifty millisecond ease colour transition to the muted grey.

## §3 Infinite archive grid

The core of the page is an infinite grid of project tiles filling the viewport width with small gutters of six pixels and side padding of twenty pixels, matching the measured container of flex layout, six pixel gap, twenty pixel horizontal padding, and a minimum height of one hundred viewport heights. Tiles are arranged in columns of equal width: four columns at one thousand two hundred pixels and above, three columns between eight hundred ten and one thousand one hundred ninety-nine pixels, and two columns below eight hundred ten pixels. Tile aspect ratios vary by row in a repeating pattern of portrait, square, and landscape so the grid feels like an archive wall rather than a uniform catalogue, but column edges always align.

Each tile contains a greyscale placeholder panel, a project title in sixteen pixel Inter, and a year in twelve pixel Fragment Mono muted grey. Fictional project titles are short and abstract, for example Field Notes, Quiet Commerce, Atlas of Small Hours, Paper Signals, North Window, and Studio Ledger, with years written as four-digit numerals in the mono label only, which is a date rather than an amount. Around sixty tiles are present in the first render in this replica, matching the scale implied by the rendered capture, and further batches append as the visitor approaches the bottom, cycling through the fictional title list with new placeholder geometry so the archive feels endless without real content.

Tile images fade in as they load: opacity from zero to one over four hundred fifty milliseconds with ease, delay zero. This was the single rendered motion captured at scale, with two hundred sixty-four image transitions recorded, so every tile image must use exactly that timing. Tiles that are already loaded when scrolled into view do not re-fade. Hovering a tile raises a black scrim at six percent ink opacity and reveals a small View label in the corner; the scrim timing is not recorded, so implement two hundred milliseconds ease. The whole tile is a button for keyboard access, with a two pixel #0099FF focus outline offset by two pixels.

## §4 Lightbox

Choosing a tile opens a lightbox: a white panel centred over a black scrim, showing a larger placeholder panel, the project title in Switzer at seventeen pixels, the year and category in mono, and two or three sentences of fictional project description. Previous, next, and close controls are round buttons whose background transitions over one hundred fifty milliseconds ease, darkening on hover to ink mixed at eight percent over transparent, exactly as measured for the lightbox button class. The panel entrance uses a fade keyframe from opacity zero to one; its duration was applied by script and not recorded in the stylesheet, so implement three hundred milliseconds ease-out and label it as a fallback. Escape closes the lightbox, arrow keys move between projects, and focus returns to the tile that opened it. The lightbox never contains a photograph of a person.

## §5 Ask dock

Fixed above the bottom edge, centred, is the ask dock: a pill container on the translucent white surface with the hairline border, a soft shadow, and backdrop blur. Inside, from left to right: a text input with placeholder Ask any question in fourteen pixel Inter, and a circular send button forty-four pixels across, radius twenty-two pixels, fill #111113, white arrow icon, initially at opacity zero point two two with a default cursor because the input is empty. As soon as text is entered, the send button transitions opacity and transform over two hundred milliseconds ease to full opacity, a pointer cursor, and a one pixel upward shift; clearing the text returns it to the dim state with the same timing.

Above the dock, three suggestion chips float in a row: What do you offer, How much does a project cost, and Do you build websites. Each chip is fourteen pixel text with eight pixels vertical and fourteen pixels horizontal padding, pill radius, translucent white fill, and hairline border, with a background transition of two hundred milliseconds ease on hover. A fourth round button, thirty-five pixels across with the same surface and border, labelled Show more questions for assistive technology, cycles in further fictional questions such as What is your timeline, Which tools do you use, and Can you redesign an existing site. Choosing a chip places its question into the thread and triggers the answer flow.

When a question is sent, a thread panel opens above the dock, maximum height half the viewport, with its scrollbar hidden. The visitor question appears right-aligned in an ink pill with white text; the answer appears left-aligned on white. Each new message enters with a rise keyframe from opacity zero and eight pixels down to settled; duration was script-applied and not recorded, so implement two hundred eighty milliseconds ease-out as a labelled fallback. While the fictional answer is prepared, three typing dots bounce: opacity zero point two five and no translation at zero, eighty, and one hundred percent of the cycle, rising to opacity one and minus three pixels at forty percent, with the dots staggered by script. The cycle duration is not recorded; implement one thousand two hundred milliseconds ease-in-out infinite with one hundred fifty millisecond stagger between dots, labelled as fallback. Canned answers are short, fictional, and figure-free: the offer answer lists brand, interface, and site design; the cost answer explains per-scope quoting after a call and invites writing to studio@marenvoss.example for a conversation; the build answer confirms design and build are both offered. The thread can be closed with a round button, returning the dock to its resting state.

## §6 Buy template module and footer

A small module, present in the page structure, offers the archive layout itself as a template. In this replica it is a discreet card pinned to the lower left above the footer, white with hairline border and pill button reading Get this layout, with no price shown anywhere. Its button background transitions over two hundred milliseconds ease. It can be dismissed, and dismissal is remembered only for the session.

The footer is black, in two variants: a desktop footer and a mobile footer, switched at the eight hundred ten pixel breakpoint. It contains a left column with the copyright line, the year two thousand twenty-six written in words in visible copy as © followed by the words, and a right column with social text links separated by commas in the source layout: X, LinkedIn, Dribbble, and Behance, each pointing to the example domain in this replica, for example https://social.example/maren and continuing the sentence so no real profile is linked. Footer links are fourteen pixel Inter, white, with muted hover. Hairline rules at white fourteen percent separate the footer rows. There is no newsletter form, no address, and no phone number.

## §7 Structure summary

From top to bottom the document is: page curtain; navigation with left and right columns; the infinite grid container; the ask dock with suggestion chips and thread panel; the lightbox overlay; the template module; and the black footer. There is no hero, no headline, no about section, and no contact form. The only heading-level text is the lightbox title and visually hidden headings labelling the grid and the question dock for assistive technology, since the captured page exposes no H1.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay | Easing | Source |
|---|---|---|---|---|---|
| Image load | Grid tile image opacity | opacity 0 → opacity 1 | 450ms, delay 0ms, two hundred sixty-four rendered events | ease | CDP rendered |
| Hover | Lightbox button background | transparent → ink mixed at 8% | 150ms | ease | CSS measured |
| Typing in dock | Send button opacity and transform | opacity 0.22, settled → opacity 1, up 1px | 200ms | ease | CSS measured |
| Hover | Suggestion chip background | translucent white → slightly deeper white | 200ms | ease | CSS measured |
| Hover | Round show-more button background | translucent white → slightly deeper white | 200ms | ease | CSS measured |
| State change | Dock-adjacent element transform | settled → shifted | 300ms | ease | CSS measured |
| Message send | Thread message opacity and translate | opacity 0, down 8px → opacity 1, settled | not recorded, use 280ms fallback | ease-out fallback | CSS measured keyframes, duration not recorded |
| Waiting for answer | Typing dot opacity and translate | opacity 0.25, settled at 0/80/100% → opacity 1, up 3px at 40% | not recorded, use 1200ms loop with 150ms stagger fallback | ease-in-out fallback | CSS measured keyframes, duration not recorded |
| Tile open | Lightbox panel opacity | opacity 0 → opacity 1 | not recorded, use 300ms fallback | ease-out fallback | CSS measured keyframes, duration not recorded |
| Page load | Black page curtain | covering → lifted and removed | not recorded, use 600ms fallback | ease-out fallback | Not recorded |
| Scroll | Further grid batches appending | not recorded; append without layout shift, images still fade 450ms | 450ms image fade | ease | CDP rendered for fade, trigger not recorded |
| Hover | Tile scrim and View label | hidden → ink at 6% scrim with label | not recorded, use 200ms fallback | ease fallback | Not recorded |
| Any | Spring-based interface motion | library defaults exist in the bundle, stiffness values one hundred, five hundred, and five hundred fifty with damping ten and twenty-five, but none are mapped to a visible element | not recorded | not recorded | JS literal, unmapped |

Reduced motion: the measured stylesheet contains no reduced-motion block, so this replica adds one as an accessibility requirement. Under reduced motion the curtain is skipped, tile images appear without the four hundred fifty millisecond fade, thread messages appear without rising, typing dots become a static ellipsis, and the grid appends without any translation. State this addition plainly in code comments so it is not mistaken for measured behaviour.

Library guidance: the original is built with a component framework and a motion library whose spring defaults are listed above. This replica needs no library: CSS transitions cover every measured value, and a small script handles grid appending with an intersection sentinel, the lightbox, and the dock thread. If a spring feel is wanted for the dock opening, the free alternative is a CSS transition with cubic-bezier(0.25, 0.1, 0.35, 1), one of the easing curves present in the bundle, over three hundred milliseconds.

## Responsive

Breakpoints measured: one thousand two hundred pixels and above for the wide layout, eight hundred ten to one thousand one hundred ninety-nine point ninety-eight for tablet, and eight hundred nine point ninety-eight and below for mobile. The grid moves from four columns to three to two across those bands, keeping six pixel gutters and twenty pixel side padding, tightening side padding to twelve pixels on small phones. Navigation right-column links become the compact tablet and mobile link row below one thousand two hundred pixels. The footer swaps from its desktop variant to its mobile variant at eight hundred ten pixels, stacking social links above the copyright line. The ask dock stretches to nearly full width with twelve pixel side margins on mobile, suggestion chips wrap to two rows, and the thread panel caps at sixty percent of viewport height. A rendered mobile check at three hundred ninety pixels wide showed no horizontal overflow and a body height of two thousand six hundred sixty pixels for the initial grid, so the replica must also avoid sideways scrolling at that width.

## What does not exist

There is no hero section, no headline, no biography, no services list, no pricing, no client logo row, no testimonial, no blog, no contact form, and no newsletter signup. There are no photographs of people and no real project screenshots. The question dock has no real backend and no account system. Social links do not lead to real profiles. The template module shows no price and no checkout. Nothing on the page is coloured except the single blue accent used for focus and typing states.

## Build

Build one static page with semantic landmarks: header for navigation, main containing the grid section with a visually hidden heading, a complementary region for the ask dock, and footer. Tiles are generated by script from a fictional data list so batches can append endlessly, but the first batch is present in the initial document for no-script reading. Placeholder artwork is inline SVG geometry in greyscale. The dock input has a visible label for assistive technology reading Ask any question, the send button is labelled Send question, and the round button is labelled Show more questions, matching the measured accessible names. Keep script small and dependency-free. The curtain is removed from the document after its exit so it can never trap focus.

## Verify

Load the page and confirm the curtain lifts once and the grid is immediately visible with no hero. Watch tile images fade in at four hundred fifty milliseconds ease as batches append, with no layout shift and no sideways scroll at three hundred ninety pixels. Type in the dock and confirm the send button brightens from opacity zero point two two over two hundred milliseconds; send each suggestion chip and confirm the typing dots bounce and a figure-free answer appears. Open the lightbox from the keyboard, move with arrow keys, close with Escape, and confirm focus returns to the tile. Hover chips and lightbox buttons and confirm the two hundred and one hundred fifty millisecond background transitions. Enable reduced motion and confirm the curtain, fades, and rises are gone. Search the page for currency symbols, real names, and person photographs; there must be none, and every contact target must use the example domain mid-sentence.
