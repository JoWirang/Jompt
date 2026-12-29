---
title: Emberline Ventures
sourceUrl: https://dotconnect.vc
siteType: Finance
author: tole
tags: venture-studio, editorial, orange, carousel, cursor
---
# Emberline Ventures

## Role
You are a front-end builder recreating a single venture-studio homepage as a faithful structural replica with entirely fictional branding and copy. Build one long, light, editorial page: a slim top navigation, an oversized statement hero, then a stack of numbered full-width sections — services, method, work stories, people, principles, contact — each separated by a hairline rule, ending with a dark, blunt manifesto panel. A small orange dot is the recurring motif: in the loader, in the custom cursor, and as the sliding pill behind the hovered navigation item.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand, product, person, and sentence with the invented equivalents below. The visitor should understand, in order: this is an engineering-led venture builder, it serves two kinds of clients, it works in an unconventional cross-functional way, it has shipped real products, its people are its proof, it keeps its promises, and there are two ways to start a conversation. It is a credibility page, not a shop: no pricing, no cart, no account area.

## Rules
- Use only the fictional brand, product names, statistics, and copy in this specification. Do not copy any real company, product, or person name into the build.
- Every link is a placeholder on an invented `.example` address, for example `https://emberline.example/services`. The only email shown is `hello@emberline.example`.
- All photography and video are labelled placeholder boxes: a pale rectangle with a hairline edge and a small caption such as `[Placeholder: looping glitch-texture video]`. The loader dots, cursor dot, and navigation pill are drawn with CSS/JS because that motion is the point.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, or toast, even as decoration. A contact form and an "AI in training" notice exist on the reference as hidden overlays; represent them only as the two contact cards described below, not as working popups.
- Lowercase is the house style for navigation, section labels, and buttons. Headings are sentence case. Keep that contrast.

# Replica Specification

## §1 Palette and type
Measured colours (use at most these seven hex values; everything else is described in words):
- Warm off-white page background: `#fcfbf8`
- Signal orange accent (loader dots, cursor, nav pill, call-to-action fill): `#fd5321`
- Near-black green-tinted ink for headings: `#001011`
- Softer dark ink for body text: `#0f1e1f`
- Hairline border grey: `#c1c4c2`
- Pale grey panel fill: `#f6f6f4`
- Muted grey-green for captions and secondary text: `#515750`

Type: a clean geometric sans for body and UI with Arial/sans-serif fallback, and a heavier custom display sans for the large headings and the wordmark. Headings are tight-tracked (about -0.03em), large (the section statement size is roughly 4.5rem on desktop, line-height 1.0), and left-aligned in a column about 70% of the container width. Section labels are small lowercase text paired with a parenthesised number such as `( 02 )`. Buttons are pill-shaped; the primary round call-to-action is a 96px orange circle-to-pill with a small arrow glyph. Tabular lining numerals are used for the statistics.

## §2 Loader and cursor
On load, a full-screen off-white loader plays once: five orange dots grow and travel left to right across the centre in sequence (a gooey/metaball feel is acceptable), the row fades out, and the whole loader panel slides up off the top of the viewport, revealing the hero. It must never block the page permanently; after the sequence it is removed from layout.
On non-touch desktop only, a 90px orange circle scaled to 0.3 follows the pointer with a soft lag, using multiply blend mode so it tints what it passes over. Over interactive elements marked as "quiet" zones it shrinks away; over the dark manifesto panel it turns off-white with difference blending. It is pointer-events-none and sits above everything. Touch devices get no cursor dot at all.

## §3 Navigation
A slim fixed/sticky top bar: fictional wordmark on the left (lowercase, with the orange dot motif), then lowercase links — studio, services, method, work, people, principles — and a pill "let's talk" call-to-action on the right, its label duplicated so it can roll vertically on hover. On desktop, hovering a nav link slides a solid orange rounded pill behind the hovered item; the pill glides between items rather than fading per item, and fades out when the pointer leaves the nav. On mobile the links collapse behind a hamburger that opens a full-screen menu and locks body scroll while open; tapping a link closes it and restores scroll.

## §4 Hero
The hero is a large statement, not a headline-plus-subhead pair: one big display sentence — "We are an engineering-led venture builder that actually ships deep-tech products." — followed by a short supporting paragraph mentioning years of experience, a multitalented team, and zero tolerance for empty talk, then a round orange "more" button with an arrow that scrolls to the services section. Behind or beside the type sits a looping muted background-video placeholder with a glitch texture. Generous white space; no hero image card, no badge row, no logo strip.

## §5 Numbered sections (02–06)
Each section opens with a header row: lowercase section name on the left, its parenthesised number, and a small round "more" arrow button on the right. A hairline rule separates sections. Content patterns, in order:
- **( 02 ) services** — a short intro line ("Ready to get straight to business?") and two large link cards side by side, each with an image placeholder, a lowercase title, and one sentence: "corporates — We give large organisations a shot of entrepreneurial dynamism." and "investors — We help venture investors generate real and tangible innovation."
- **( 03 ) method** — one wide statement paragraph about combining engineering design, rapid learning, and no-box thinking, with a looping background-video placeholder strip.
- **( 04 ) work** — "Explore our track record." above a draggable, looping, centre-focused carousel of four story cards. Each card: image placeholder, lowercase product name, two-sentence description, arrow. Invented cards: "skillledger" (blockchain-backed skill modules for transparent academic certification), "citysweep" (mobile scanning cars and sensors for urban planning), "spatiallens" (data-driven city governance, marked "coming soon…"), "urbanpulse" (camera-based occupancy tracking, marked "coming soon…"). Non-centre slides are dimmed, blurred, and slightly scaled down; the centred slide is sharp. Prev/next arrow controls sit below.
- **( 05 ) people** — a statement that people (and AI) make the magic, a row of portrait placeholders, and three big statistics: "80 + operators", "1 network", "24 + core team", plus a "join us" card: "We're all about hard work, smart solutions, and impossible deadlines. No fluff, just brilliance."
- **( 06 ) principles** — one wide statement: "When we say we'll deliver something, we deliver it." with a supporting sentence about keeping promises and focusing on what matters, over a glitch-video placeholder.

## §6 Contact (07) and manifesto
- **( 07 ) let's talk** — two side-by-side cards: "talk to ( human )" — "Dive into a conversation with our crew for guidance that's as unique as you. No templates, just real talk." with a round "talk" button; and "ask our ( AI )" — "Chat with Marla. Quick, efficient and always available for our most frequently asked questions." with a round "ask" button. Below, the email `hello@emberline.example` as a plain link.
- **Manifesto panel** — a dark near-black full-width section, off-white text, headed "let's talk in open text", with a wry paragraph about being tired of endless websites, cookie prompts, newsletters, chatbots, and auto-playing talent videos, ending in a large "unfiltered truth" link with a rolling hover label. The cursor dot inverts over this panel.

## §8A Motion Table
Only measured timings are listed; anything else is not recorded and must not be invented.
| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Page load | Loader dots 1–4 | Grow from 0 to 1.5rem and step right, staggered | 750ms each, delays 0 / 750 / 1500 / 2250ms |
| Page load | Loader dot 5 | Grow and travel to the right end | 1000ms, delay 3000ms |
| Page load | Loader dot row | Fade out and collapse | 1000ms, delay 5000ms |
| Page load | Loader panel | Slide up off-screen, ease-in-out | 1000ms, delay 5500ms |
| Pointer move (desktop) | Cursor dot | Follow pointer with lag, ease-out | 500ms |
| Hover quiet zone / leave window | Cursor dot | Shrink to scale 0 | 50ms |
| Leave quiet zone / enter window | Cursor dot | Restore to scale 0.3 | 150ms |
| Nav link hover | Orange pill behind link | Glide position/size/opacity between items, custom linear() easing | 180ms |
| Nav link hover | Link text | Opacity / colour change | 300ms / 150ms |
| Carousel drag, arrows, keyboard | Story slides | Slide transition, centred slide sharp, others blurred/dimmed | 600ms |
| Scroll into view | Section content | Reveal animations exist on the reference | not recorded |
| Button hover | Rolling duplicate label | Vertical label roll | not recorded |
| Menu open/close (mobile) | Full-screen menu | Open/close transition | not recorded |

## Responsive
Verified from the reference stylesheet breakpoints: layout adapts at 1280px and 1920px (wider containers), and collapses at 991px, 767px, and 479px. Below 992px the nav becomes the hamburger menu, the cursor dot and nav pill are disabled, two-card rows stack, the carousel cards take most of the viewport width (about 82vw at the smallest size), and the large statement headings shrink and use the full width. The carousel remains swipeable with centred slides on touch. Exact per-breakpoint font sizes beyond the above are not recorded; choose fluid sizes that preserve the hierarchy.

## What does not exist
No pricing table, no checkout, no login, no search, no blog index, no footer link farm beyond the contact/manifesto ending, no cookie banner, no newsletter popup, no live chat widget. Do not add a testimonial wall, client logo strip, or FAQ accordion; none are on the reference homepage.

## Build
One self-contained HTML page with embedded CSS and vanilla JS (a small carousel implementation is fine; no framework required). Placeholder boxes for all imagery/video with captions. Implement: loader sequence, desktop cursor dot with blend modes, sliding nav pill, mobile menu with scroll lock, numbered sections, centre-mode looping carousel with blur/dim on inactive slides and keyboard support, rolling button labels, and the dark manifesto panel. Respect `prefers-reduced-motion` by skipping the loader travel and cursor lag.

## Verify
Check at 1440×900 and 390×844: loader completes and leaves the page usable; hero statement dominates the first viewport; sections appear in order 02–07 plus manifesto; carousel centres one sharp card with blurred neighbours and loops; nav pill glides on desktop and is absent on mobile; hamburger opens, locks scroll, and closes on link tap; no cookie banner or popup appears; every link points to an `.example` address; no real brand or product name appears anywhere in the page.
