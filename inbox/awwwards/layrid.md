---
title: Hundredfold — A Personal Archive of One Hundred Experiments
sourceUrl: https://layrid.tomoyaokada.com
siteType: Portfolio
author: tole
tags: portfolio, archive, dark, minimal, experimental
---

# Hundredfold — A Personal Archive of One Hundred Experiments

## Role

You are a front-end developer and interaction designer building a single-page commemorative portfolio archive. The fictional maker behind the site is Renji Marlowe, an independent designer-developer who has just published his one hundredth self-initiated project. Your job is to recreate the structure, mood, typography, spacing rhythm, and measured motion behaviour described below, using only the fictional names, copy, and placeholder media supplied in this specification. Do not copy any real person's name, brand, project title, photograph, or text from anywhere else; everything the visitor reads must come from this document or be invented in the same spirit.

## Goal

Build a dark, quiet, gallery-like homepage that celebrates a milestone: one hundred personal projects made across several years, sorted into five equal shelves of twenty works each. The page should feel like walking into a small, dim exhibition room. A large typographic hero announces the milestone, a short overview explains why the archive exists, five category chapters invite the visitor deeper, a reflective closing section describes what the maker learned, and a wide photographic footer acts as a doorway into the first category. The whole experience is restrained: near-black surfaces, pale grey text, hairline borders, generous empty space, small uppercase-feeling labels, and motion that is soft rather than showy. Nothing on the page should shout. The numbers do the talking: one hundred projects, five categories, twenty works apiece.

## Rules

- Use only the fictional identity in this document: the archive is called Hundredfold, the maker is Renji Marlowe, and the five categories are Invention, Inquiry, Craft, Voice, and Play.
- Every image is a labelled placeholder box. Never hotlink, embed, or imitate a real photograph, screenshot, logo, or artwork. Each placeholder carries a short caption describing what kind of image belongs there.
- Contact details, if shown at all, use reserved example addresses such as hello@hundredfold.example and links to https://hundredfold.example/ paths only.
- Do not add a cookie banner, consent dialog, newsletter modal, chat widget, pricing table, testimonial carousel, or any commerce feature. None of those exist on this page.
- Do not invent animation timings. Use only the durations listed in the motion table; anything marked "not recorded" must be implemented with a tasteful default chosen by you and must not be presented as measured fact.
- Keep the palette to the measured colours in §1. Do not introduce accent hues, gradients with colour stops, or tinted shadows.
- Preserve the reading order and section order exactly as specified, on both desktop and mobile.
- Text must remain legible at small sizes: body copy never below a comfortable reading size, labels may be small but must keep strong contrast against the near-black background.
- All interactive elements need visible focus states and must be reachable by keyboard in a logical order.

# Replica Specification

## §1 Palette and type

The measured palette is a monochrome ladder of near-blacks and one pale grey. Use exactly these values and no others:

- Page background, the deepest surface: #080808
- Pure black for panels, image wells, menu surface, and button fills: #000
- Soft black for secondary text blocks and large display type on light moments: #111
- Raised dark grey for thumbnail wells behind menu images: #333
- Hairline border grey for dividers and grid rules: #3f3f3f
- Deep charcoal used sparingly for muted fills: #1b1b1b
- Pale grey, the single light value, used for primary text, menu lines, arrow glyphs, and the inverted hover fill: #dcdcdc

There is no brand colour. Emphasis comes from scale, weight, and the inversion between #000 and #dcdcdc. Selection styling inverts the same pair: pale background, black text. Image wells sit on #000 so that placeholder boxes read as dark apertures in the page, and a very subtle black overlay at low opacity may sit over hero and footer imagery to keep overlaid text calm.

Typography is a clean, neutral grotesque sans-serif with two weights: a regular book weight for body text and a medium weight for headings, labels, and navigation. Letterforms are plain and even, with no decorative terminals; the overall character is closer to a Swiss editorial sans than to a geometric display face. A secondary sans with broad East Asian glyph coverage is specified as the fallback for any non-Latin characters, so mixed-language lines keep the same calm weight and spacing. Proportional alternate metrics are enabled so numerals and punctuation sit tightly. Antialiased rendering is expected throughout.

The type scale is stepped and modest. Small labels sit around 10–12px, body and menu text around 14–18px, category titles step up through the twenties, and the hero display type is dramatically larger, reaching roughly 96px on desktop with intermediate steps near 64px, 50px, and 40px as the viewport narrows. Headings inherit weight from the medium face rather than using bold; hierarchy is created by size and whitespace, not by heaviness. Line-height is tight on display lines and relaxed on paragraphs. The hero headline is broken into individual letter spans so each character can be animated independently, and a second display line beneath it is treated the same way.

Layout uses a twelve-column grid with twenty-pixel gutters on desktop, collapsing to tighter ten-pixel gutters on small screens. Content is inset from the viewport edges by a consistent margin, sections are separated by hairline rules in #3f3f3f, and many blocks align to the grid columns rather than floating freely — for example the overview's large image spans five columns while its small companion image begins at column ten and spans three.

## §2 Header and menu

A slim fixed header sits at the top of the viewport. On the left, the wordmark "Hundredfold" appears as a simple text link in the medium sans at a small size; it is the only branding on the page and carries no symbol or icon. On the right, a two-line menu button — two thin horizontal rules stacked with a small gap, drawn in #dcdcdc — toggles the navigation. There is no visible horizontal nav bar; the menu is the navigation.

Activating the button reveals a compact black panel anchored to the top-right, roughly 202px wide and 234px tall on desktop, offset slightly from the corner. Inside, the five category names are stacked as a vertical list: Invention, Inquiry, Craft, Voice, and Play. Each row pairs the category name with a tiny 20px square thumbnail well on the right side of the row; the thumbnail is hidden behind a clip until the row is hovered or focused, when it is revealed. Rows are separated by hairlines, text is pale grey on #000, and the panel itself is revealed by a clip-path that opens downward from the top edge. The two menu lines morph toward an X as the panel opens: the top line moves down and rotates one way, the bottom line moves up and rotates the other, forming a close glyph. Closing reverses both the clip and the line morph.

Hovering the wordmark fades it to half opacity. Hovering a menu row brightens or inverts the row text and reveals its thumbnail. Focus states must mirror hover states for keyboard users, and the button must expose its expanded or collapsed state to assistive technology. On mobile the header keeps the same arrangement — wordmark left, two-line button right — with slightly reduced insets, and the panel remains anchored top-right at a similar compact size rather than becoming a full-screen takeover.

## §3 Hero — the milestone announcement

The first viewport is a full-height dark stage. Behind everything sits a large photographic backdrop, represented here by a labelled placeholder box captioned "Hero backdrop — moody studio photograph of screens and sketches". A black overlay at roughly thirteen percent opacity calms the image. Layered above the backdrop are several alternate hero images — one per category mood — cross-fading or cycling so the backdrop slowly changes character; each alternate is its own placeholder box with a caption naming its mood, for example "Hero alternate — playful colour study" or "Hero alternate — typographic experiment". Only one alternate is fully visible at a time.

Over this backdrop, the display headline reads "100th Projects" set very large, with each letter and digit in its own span so the line can assemble character by character on load. Beneath or beside it, a second display line reads "a diverse range of creations", also split into per-letter spans, at a smaller display size. The two lines together form the entire hero message; there is no paragraph of marketing copy and no call-to-action button in the hero.

A small detail row accompanies the headline: five short labels naming the categories — Invention, Inquiry, Craft, Voice, Play — presented as a quiet index of what follows, plus a date-range note in the form "Work from (2019) to (2024)" with the years in parentheses. These details are set in the small label size, pale grey, and spaced along the grid so the hero feels annotated like a museum wall label. Scrolling is the only invitation; if a scroll hint is included it must be a minimal text or line cue, not an animated bouncing arrow.

## §4 Overview

Below the hero, an overview section opens with the heading "Overview" in the medium sans at a modest size, followed by a short paragraph in English and a companion paragraph in a second language, presented as a bilingual wall text. The fictional English copy reads: "This is a commemorative site celebrating the milestone of reaching one hundred personal creations. The works gathered here are organised into five categories — Invention, Inquiry, Craft, Voice, and Play. Please enjoy browsing this archive of past experiments." The companion paragraph conveys the same meaning in the second language and is set at the same size, slightly muted, directly beneath the English text. Neither paragraph is justified; both are left-aligned with a comfortable measure.

Two images accompany the text on the twelve-column grid. The large image spans five columns starting at the left edge, held in a black well with a roughly seventy-percent padding-top aspect ratio; its placeholder caption reads "Overview image — contact sheet of project thumbnails". The small image begins around column ten, spans three columns, uses the same aspect treatment, and is captioned "Overview detail — close-up of a prototype sketch". The offset between the two images creates a deliberate diagonal of empty space. Both images load lazily and sit below the fold. On mobile the grid collapses: text stacks full-width first, then the large image, then the small image at a reduced width, preserving the sense of one big and one small picture rather than two equal cards.

## §5 Category chapters

The heart of the page is five category chapters, presented in order: Invention, Inquiry, Craft, Voice, and Play. Each chapter follows an identical pattern so the repetition itself becomes the design. A chapter contains a large title in the medium sans, a one-line description, a count line stating "20 works", and a "view more" link with a small right-pointing arrow glyph. The fictional descriptions are:

- Invention — "20 works with strong visual impact and free-spirited ideas."
- Inquiry — "20 experimental works featuring test code and a strong element of research."
- Craft — "20 works that showcase the growth of production skills."
- Voice — "20 works with strong self-expression and artistic qualities."
- Play — "20 works filled with playfulness, jokes, and humour."

Chapters are separated by hairline rules and generous vertical padding. The title of the first chapter may be set in lowercase for a quieter opening, with the remaining titles capitalised; keep this inconsistency subtle rather than correcting it into uniformity. The "view more" link is a black pill-like block with asymmetric padding — modest on the left, extended on the right where the arrow sits — and a pale fill layer behind the text whose width grows from zero to full on hover, inverting the link from pale-on-black to black-on-pale. The arrow glyph is a tiny nine-by-eight-pixel chevron-arrow drawn in #dcdcdc, and it inverts with the fill. The whole link is one anchor; there is no separate button.

Each chapter title and description should reveal gently as it enters the viewport, but the exact reveal choreography is not recorded, so a soft fade-and-rise chosen by you is acceptable. What matters is restraint: no bouncing, no parallax extremes, no colour. On mobile each chapter stacks title, description, and link full-width, and the link keeps its extended right padding so the arrow never crowds the text.

## §6 Learning — the reflective closing

After the five chapters, a closing section headed "Learning" reflects on the milestone. The fictional English copy reads: "Through these one hundred personal projects, I was able to practise a wide range of expressions. Along the way I expanded my knowledge and repertoire of direction and animation. It truly made me realise the power of persistence." As in the overview, a companion paragraph in a second language follows at the same size, slightly muted. The section is text-only: no image, no statistic counters, no pull-quote styling. Its power comes from placement — after five chapters of catalogue, a plain paragraph of gratitude. Keep the measure narrow, the leading relaxed, and the surrounding whitespace larger than anywhere else on the page so the reflection breathes before the footer.

## §7 Footer doorway

The page ends with a wide photographic banner that acts as a doorway into the first category. The banner is a full-width image well, roughly 1440 by 375 pixels in proportion on desktop, with a taller crop on mobile, covered by a black overlay at about ten percent opacity. Its placeholder caption reads "Footer banner — wide crop of the first category's key visual". Centred or grid-aligned over the banner is a single line of text, "Go to each work's page", split so it can animate per word or per letter on entry. The entire banner is one link to the Invention category. Hovering slightly lifts the overlay or brightens the text; there is no button chrome. Below or beside the banner, a minimal footer line may carry the archive name, the year range, and a contact address such as hello@hundredfold.example, set in the smallest label size with hairline separation. No social icon row, no sitemap columns, and no legal boilerplate beyond a single quiet line.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked "not recorded" and must not be quoted as a measured duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover on / off | Header wordmark link | Opacity fades between full and one half | 400 ms | ease | Rendered capture, desktop |
| Click menu button | Top menu line | Vertical position and rotation morph toward close glyph | 400 ms | ease | Rendered capture, desktop and mobile |
| Click menu button | Bottom menu line | Vertical position and rotation morph toward close glyph | 400 ms | ease | Rendered capture, desktop and mobile |
| Hover / focus | Menu row thumbnail well | Clip-path reveal of the 20px thumbnail | 400 ms | ease | Measured stylesheet transition on opacity/all family; exact property pairing not recorded |
| Hover / focus | Category "view more" link | Pale fill layer width grows from zero to full, inverting text and arrow | 400 ms | ease | Measured stylesheet width transition |
| Hover | Links and menu text generally | Colour and fill transitions between pale grey and black | 400 ms | ease | Measured stylesheet colour/fill transitions |
| Page load | Hero headline letters | Per-letter assembly of the display lines | not recorded | not recorded | Letter spans observed; timing not recorded |
| Idle / timed | Hero alternate backdrop images | Cross-fade cycling between category moods | not recorded | not recorded | Multiple layered images observed; interval not recorded |
| Menu open / close | Menu panel | Clip-path opens downward from the top edge and reverses | not recorded | not recorded | Clip states observed; timing not recorded |
| Scroll into view | Overview, category, and learning blocks | Gentle reveal of headings and text | not recorded | not recorded | Not captured; implement tastefully |
| Scroll into view | Footer doorway line | Per-word or per-letter text reveal | not recorded | not recorded | Split-text hooks observed; timing not recorded |
| Hover | Footer banner | Overlay or text brightening | not recorded | not recorded | Overlay observed; hover timing not recorded |

The single measured tempo of the page is 400 ms with a plain ease curve, applied uniformly to opacity, colour, fill, width, position, and transform transitions. Keep every interactive transition at that tempo so the page feels like one instrument. No keyframe animations were measured in the homepage styles, and no looping spinner, marquee, or ambient motion should be added.

## Responsive

The layout has one principal breakpoint at 768px: styles for viewports up to 767px wide form the mobile presentation, and hover-dependent behaviours are gated behind a hover-capable media query so touch devices never depend on hover to reveal content. Desktop reference is 1440 by 900; mobile reference is 390 by 844.

On mobile, the twelve-column grid collapses to a single stacked column with ten-pixel gutters. The header keeps wordmark left and menu button right with reduced insets, and the menu panel stays a compact top-right card rather than a full-screen sheet. Hero display type steps down through its intermediate sizes so "100th Projects" and "a diverse range of creations" wrap cleanly without horizontal scrolling; the category detail labels and date-range note stack beneath the headline. The overview's large and small images stack in order, the small one narrower than full width. Category chapters stack title, description, and "view more" link, with the link retaining its asymmetric padding. The footer banner switches to a taller mobile crop while remaining a single full-width link. Horizontal overflow is clipped at the body level, and the page height uses small-viewport units so mobile browser chrome does not cause jumpiness.

Honest limits: only the homepage was specified here. Category index pages and individual work pages exist as destinations for the links, but their layouts are not described in this document and should be designed as calm extensions of the same system if needed. Exact hero letter-stagger timing, backdrop cycling interval, and scroll-reveal choreography were not recorded; the implementations chosen for those moments are interpretations, not measurements. The second-language companion paragraphs should be genuine translations of the fictional English copy, written by the builder, not copied from any real site.

## What does not exist

There is no cookie or consent banner, no newsletter signup, no contact form, no search box, no filter or sort control, no pagination, no pricing, no shop or cart, no testimonial, no client logo strip, no team grid, no blog feed, no social icon row, no chat widget, no back-to-top button, and no light mode. There are no colour accents, no gradients, no drop shadows of consequence, no rounded card containers, and no decorative illustrations. The five category counts are fixed at twenty each; there is no live counter, progress bar, or animated number ticker. If a feature is not described in this specification, do not add it.

## Build

Build a single static homepage with semantic landmarks: a header containing the wordmark link and menu button, a navigation panel listing the five categories, a main element containing hero, overview, five category chapters, and learning sections in that order, and a footer containing the banner link and the quiet footer line. Use one stylesheet driven by custom properties for the seven palette values, the type scale steps, and the twelve-column grid. Split the hero headline and sub-headline into per-letter spans in markup or with a small script, keeping the full text readable to assistive technology via an accessible label on the heading. Implement the menu toggle with a button that flips an expanded state, animates the two lines and the panel clip, traps no focus, and closes on Escape. Implement the "view more" fill with a background layer whose width transitions over 400 ms. Cycle the hero alternate placeholders with a slow cross-fade of your choosing, pausing when the tab is hidden and respecting reduced-motion preferences by showing a single static backdrop. Honour prefers-reduced-motion throughout: letter assembly, reveals, and cycling collapse to instant, fully visible states. Every image is a placeholder box with a visible caption and an accessible description; reserve aspect-ratio space so nothing shifts as placeholders render. Links point to fictional paths under https://hundredfold.example/ such as /invention/, /inquiry/, /craft/, /voice/, and /play/.

## Verify

Check the finished page at 1440 by 900 and 390 by 844. Confirm the header shows only the wordmark and two-line button, the menu opens as a compact top-right black panel listing Invention, Inquiry, Craft, Voice, and Play with thumbnail wells, and the lines morph into a close glyph over 400 ms. Confirm the hero reads "100th Projects" and "a diverse range of creations" over a dark placeholder backdrop with the five category labels and the parenthesised year range. Confirm the overview has its bilingual paragraphs and one large plus one small image on the grid. Confirm five category chapters appear in order, each stating twenty works with its fictional description and an inverting "view more" link whose fill grows over 400 ms. Confirm the Learning section is text-only and the footer banner is a single wide link reading "Go to each work's page". Confirm no colour outside the seven measured values appears anywhere, no real names or copied copy are present, no banner or modal interrupts the page, keyboard focus is visible on every interactive element, reduced-motion mode presents a complete static page, and nothing overflows horizontally on mobile.
