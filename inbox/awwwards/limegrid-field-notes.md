---
title: Limegrid Field Notes
sourceUrl: https://www.creativewebmanual.com/
siteType: Landing Page
author: tole
tags: editorial, grid, typography, motion, guide
---

# Limegrid Field Notes

## Role

You are a front-end builder recreating a long-form, chapter-based editorial guide to designing expressive digital pages. The fictional publication is called Limegrid Field Notes, put together by two fictional makers, Mara Voss and Theo Lind. Build it as one very long scrolling page that teaches by showing: every chapter explains an idea in plain language and immediately demonstrates it with a live, interactive specimen on the page itself. The tone is a printed field notebook crossed with a design-studio wall — mono-spaced annotations, bracketed labels, chapter numbers, specimen blocks, and oversized display type on a pale grey ground.

## Goal

A visitor should arrive, watch a short loading counter resolve into a bold hero, then scroll through numbered chapters covering why expressive pages matter, grids and layouts, typography, colour, and motion, finishing with an encouragement chapter and a curated resource list. The page itself is the proof of its lessons: the grid is visible, the type is the specimen, the colour swatches are live, and the motion examples respond to hover. Nothing is sold; there is no checkout, no account, and no form beyond navigation. Success means the page reads like a beautifully typeset notebook that happens to move.

## Rules

- Use only the fictional names, people, projects, and copy given in this specification. Invent no real brands, studios, books, courses, or people.
- Every external-looking link points to a `.example` address, for example `https://books.limegrid.example/sans-in-use`. Contact details, if shown, use an `.example` address such as `hello@limegrid.example`.
- Media are labelled placeholder boxes: a bordered rectangle with a centred mono-spaced caption describing what belongs there, for example `[ placeholder: project still — kinetic type poster ]`. Do not hot-link imagery.
- Do not build any cookie, consent, or privacy banner, popup, or gate of any kind.
- Keep the palette to the measured colours in §1. Do not introduce additional hues; tints and shades are made by mixing those colours with transparency.
- Type is described by character only. Use a neutral grotesque sans for display and body, a mono-spaced face for annotations, and an old-style serif italic for occasional accent words.
- Motion values must match §8A exactly where a duration is given. Where §8A says "not recorded", choose a tasteful value yourself and do not present it as measured.
- The page is one long document with in-page anchor navigation. Do not add extra routes, a shop, a blog index, or a sign-up flow.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Pale ground: `#eaeaea` — the page background, a light neutral grey rather than white.
- Near-black ink: `#070707` — primary text and rules.
- Soft black: `#262626` — secondary panels, dark blocks, and softer text.
- Mid grey: `#515151` — muted annotations and secondary copy.
- Signal lime: `#c6fb50` — the single loud accent, used for highlights, selection, active markers, and small fills.
- Warm amber: `#ffb700` — a sparing secondary accent for small markers and warm-tone demonstrations.
- Panel grey: `#ebebeb` — barely-different raised panels and specimen backgrounds.

Borders are mostly the ink colour at roughly twenty percent opacity. Text selection is lime behind near-black text. Buttons invert on hover: pale fill with ink text becomes ink fill with pale text.

Typography, by character:

- Display and body: a neutral grotesque sans, regular and medium weights, tight letter-spacing of about `-0.02em`, line-height `1.1` for headings and `1.5` for body copy.
- Display size fluidly scales from `5rem` to `9rem`; the largest heading level scales from `3.3rem` to `6.6rem`; second level `2rem` to `4rem`; third level `2.25rem` to `3rem`.
- Body text scales from `1rem` to `1.125rem`; large body text `1.125rem` to `1.25rem`; small text `0.75rem` to `0.875rem`.
- Annotations, labels, coordinates, and metadata: a mono-spaced face, usually uppercase or bracketed, at small size.
- Accent words inside display lines may switch to an old-style serif italic for contrast.
- Headings are left-aligned, tightly tracked, and often broken across lines by hand so each line is a deliberate phrase.

Layout system: a twelve-column grid with a `1rem` (16px) gutter is the stated and visible backbone. Content sits inside generous side margins with hairline rules between chapters. Spacing follows a fluid scale, roughly `0.375rem` up to `4rem` in steps, so gaps breathe more on wide screens. The whole page is very long — on the order of twenty-eight thousand pixels tall on desktop — and that length is part of the character: it is a document to scroll through, not a screen to glance at.

## Loader and hero

The page opens with a brief loading state: a large percentage counter counting from `0` with a `%` sign, a status line in mono type reading like `[ status : active ]`, a small line of pseudo-code naming the initialisation steps, and a copyright line for the fictional publication with a season tag such as `© Limegrid — FW25` and `a project by Mara + Theo`. The loader resolves into the hero without a click; its exact timing is not recorded, so keep it short and never let it block reading.

The hero states the premise in oversized type: a line equivalent to "The process of crafting stand-out digital pages", set across several lines with one accent word in serif italic. Around it, mono-spaced furniture: an "active ingredients" label listing two fictional ingredients, a chapter index (`01. about`, `02. design + build`), and small coordinate readouts in the corners formatted like `[X] . 0 px` and `[Y] . 0 px` that follow the pointer. A menu trigger sits top-right labelled `Menu [ + ]`. The hero bottom edge carries a wide strip with the makers' credit links on the left and a small icon block on the right. Keep the hero mostly empty: pale ground, huge type, hairlines, and annotations. No photograph is required; if a visual is used, it is a labelled placeholder box.

## Navigation overlay

Activating `Menu [ + ]` opens a full-screen overlay in the pale ground colour with a `Close [ x ]` control. The overlay lists the chapters as large links — About; Design + Build with sub-items `2.1 Grids & layouts`, `2.2 Typography`, `2.3 Colour`, `2.4 Motion`; and Resources — each row separated by a hairline, with chapter numbers in mono type. A footer line inside the overlay repeats the makers' credit. Links jump to the matching chapter anchors and close the overlay. The overlay's open and close timing is not recorded; the menu button label itself uses the measured label-flip hover described in §8A.

## Chapter 1 — Why expressive pages

A chapter header block: mono label `chapter 1: about`, a large heading equivalent to "Why expressive pages?", an arrow glyph, and the word `EXPRESSION` set very large with a small emoticon-like glyph pair beside it. Below, a statement paragraph in large type, broken into short lines: expressive pages sit at the intersection of imagination and technical craft, forming bespoke digital experiences that spark emotion. One word, "emotion", is picked out in serif italic and followed by a full stop set apart with a space.

An "about" column follows with two short paragraphs: the project is dedicated to the methodology behind pages that push boundaries, and the process values curiosity, iteration, and experimentation. Keep the measure narrow, the type large, and the surrounding space empty. A small mono index at the side lists the chapter's position in the document.

## Chapter 2 — Design and build index

A divider chapter: mono label `chapter: 02`, a large heading "Design & Build", and a numbered index of the four sub-chapters — `2.1 grids & layouts`, `2.2 typography`, `2.3 colour`, `2.4 motion` — each row a hairline-separated link that anchors down the page. This acts as a table of contents in the middle of the document. Rows use the measured link hover: text colour and a duplicated label sliding through, per §8A.

## Chapter 2.1 — Grids and layouts

Header: mono label `chapter 2.1: grids & layouts`, a large heading "Grids & Layouts", and a spec block in mono type reading `CURRENT GRID SPECS`, `columns 12`, `rows none`, `gutter / gap 1rem / 16px`. Body copy explains that a grid assists in cohesive, precise, satisfying layouts by aligning and grouping elements, and that the twelve-column grid is the most used because of its flexibility.

Then a live demonstration headed "try these different layouts" with a down arrow. Three switchable layout specimens, labelled `layout 1`, `layout 2`, and `layout 3`, each showing the same fictional studio block — a heading, a paragraph beginning "We are a multidisciplinary studio specialising in bespoke residential projects", a `See projects` link, and two identical pill buttons labelled `Button Text` — rearranged three ways: text left with media right, media full-bleed with text overlaid, and an asymmetric broken-grid arrangement. The media areas are labelled placeholder boxes. Switching layouts animates the blocks between positions; the exact duration is not recorded.

The chapter closes with the counterpoint in large type: grids are just guidelines, and breaking out of a grid can form completely different designs — set with a diagonal arrow glyph and a short string of symbols as decoration. This closing block deliberately breaks the column alignment used above it.

## Chapter 2.2 — Typography

Header: mono label `chapter 2.2`, a small label "Type Fundamentals", and the word "Typography." repeated three times in huge type, stacked, each repetition perhaps in a different weight or alignment. Body copy: typography sets the foundation of any expressive page; whether establishing a first impression or communicating a message, the type has to be dialled in and aligned with story and identity.

A specimen block lists the house settings in mono type: typeface described by character ("neutral grotesque"), letter-spacing `-3%`, line-height `1.1em`, beside a giant specimen glyph or word. Then a sub-section, "Type usage in award-winning pages", introduces three fictional case studies, each with a title, a paragraph, a mono line listing the typefaces by character, and a traits line:

- "Solstice Motors" — a fictional car launch page where a contemporary sans paired with a mono face mirrors technical precision and raw emotion.
- "Harbour Murals" — a fictional mural studio using a condensed black display face to claim the bold position in a safe market, balanced by a quiet grotesque for body copy.
- "Fieldstone Gallery" — a fictional gallery using a kinetic, distorted type treatment with chromatic fringing as its signature.

Each case study sits beside a labelled placeholder box for the project still. Keep the three blocks rhythmically identical: title, paragraph, mono metadata, placeholder.

## Chapter 2.3 — Colour

Header: mono label `chapter 2.3`, a large heading "Colours". Opening statement in large type: every award-winning page shares one thing — intentional colour; it is not picked from a palette, it is designed to evoke, to direct, and to tell a story.

Two tone panels follow. A cool-tones panel, filled with a desaturated blue-grey derived from the palette's greys, explains that cool tones evoke calm, sophistication, and trust. A warm-tones panel, using the amber accent, explains that warm tones evoke energy, passion, and anger. A short paragraph notes that colour on a page is rarely picked from ready-made palettes; it is a combination of accent colour highlighting a specific element, supported by primary and secondary colours.

Three fictional examples, each with a placeholder still, a title, and a paragraph: "Alder Architecture" uses a monochromatic system reflecting a minimalist philosophy, with subtle shade variations adding dimension; "Harbour Murals" builds a monochrome foundation positioning the work as fine art, with yellow and blue accents injecting playful energy at critical moments; "Northlight Institute" explores generative imagery in fine art with rich teals and dark tones balanced by warm creams. Accent swatches inside these blocks may use the lime and amber from §1; do not introduce a rainbow.

## Chapter 2.4 — Motion

Header: mono label `chapter 2.4`, large headings "Motion", "Animation", and "Interaction" stacked. Opening copy: animation can truly make a page come to life, tastefully enhancing the experience by drawing attention and establishing a feeling.

A methods index lists four numbered methods — `01 text`, `02 hover`, `03 icons`, `04 scrolling` — as large rows. Then a passage on craft: use delays, staggers, and easings to make more organic animation; nothing in nature moves in straight lines, and every motion influences the next. Beside it, a mono spec block states the house values exactly as the page itself declares them: `Duration 1.5 sec`, `Easing 0.23, 0.32, 0.23, 0.2`, `stagger 0.025 sec`.

A micro-interactions section follows, introduced by copy explaining that well-crafted micro-interactions turn a plain page into an engaging, memorable experience. Two live specimens:

- A large `HOVER ME` label whose letters animate individually on hover using a split-text method. Its stated spec: `Duration .6 sec`, `easing 0.87, 0, 0.13, 1`, `method split-text`.
- A `Hover me` button whose duplicated label overlaps and follows through on hover. Its stated spec: `Duration .45 sec`, `Easing 0.16, 1, 0.3, 1`, `Method Overlap & Follow through (CSS)`.

Each specimen shows its spec block in mono type beside or beneath it, so the demonstration and its recipe are read together. These stated values are content on the page; implement the specimens to match them.

## Chapter 3 — Final word and resources

Header: mono label `chapter 3: Final word`. A large statement: "And last but not least, it is important for you to constantly…" followed by the payoff in display type, "Put in the reps". Two short paragraphs encourage making passion projects, experimenting with animation, exploring new design ideas, making connections, refining taste, and having fun. The chapter is mostly type and air.

Then the resources section: a heading `RESOURCES`, a mono line `CURATED BY MARA AND THEO`, and three grouped lists — Books, Courses and Communities, Inspiration. Each entry is a row with a title, an author or source in mono type, and an outward arrow glyph, linking to a `.example` address. Fictional entries in the same spirit: "Sans in Use" by Northlight Press; "Display in Use" by Northlight Press; "Serif in Use" by Northlight Press; "Grid Systems in Graphic Design" by a fictional author, Jonas Feld; "The New Utilitarian" by Northlight Press; "Thinking with Type" by a fictional author, Marta Ellison; "The Design of Everyday Things" by a fictional author, Daniel Normanby; "Don't Make Me Think" by a fictional author, Steven Kruger. Courses: a fictional shader blog, a fictional 3D course, two fictional video channels, a fictional component library, and a fictional animation-principles list. Inspiration: a fictional gallery index, a fictional awards index, a fictional footer gallery, a fictional minimal gallery, and a fictional type-in-use index. Rows use the measured resource-link hover from §8A: the label duplicates and slides while colour transitions.

## Footer

A closing strip repeating the hero furniture: coordinate readouts, the makers' credit, the premise line, the active-ingredients label, and the chapter index `01. about`, `02. design + build`. A final mono line carries the copyright and season tag. No newsletter form, no social icon row beyond text links to `.example` addresses, and no banner of any kind.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured style rules, then values the page itself states in its motion chapter. Anything else is marked not recorded and must not be presented as measured.

| Element / trigger | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- |
| Pill buttons, hover | Border colour on all four sides transitions | 200ms | ease | Rendered capture, both viewports, the dominant event |
| Pill buttons and links, hover | Transform and text colour transition together | 200ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture |
| Buttons and resource rows, hover | Background colour transition | 200ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture |
| Resource row labels, hover | Duplicated label slides through (transform), colour follows | 200ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture |
| Menu button label, hover | Duplicated label flips/slides through | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture, desktop |
| Tooltips and small fades | Opacity transition | 200ms | ease | Rendered capture |
| Arrow / bento icon, hover | Transform transition | 900ms | cubic-bezier(0.055, 0.72, 0.165, 1) | Measured style rule |
| Overlap hover specimen | Label overlap and follow-through | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | Stated on the page |
| Split-text hover specimen | Per-letter animation | 600ms | cubic-bezier(0.87, 0, 0.13, 1) | Stated on the page |
| House motion recipe | General entrance motion with stagger | 1500ms, stagger 25ms | cubic-bezier(0.23, 0.32, 0.23, 0.2) | Stated on the page |
| Loader counter | Percentage count-up, then reveal | not recorded | not recorded | Observed structure only |
| Scroll entrances | Headings and blocks reveal on scroll | not recorded | not recorded | Not isolated in capture |
| Layout switcher (2.1) | Blocks rearrange between layouts | not recorded | not recorded | Not isolated in capture |
| Navigation overlay | Open and close | not recorded | not recorded | Not isolated in capture |
| Pointer coordinate readouts | `[X]` / `[Y]` values follow the pointer | not recorded | not recorded | Observed structure only |
| Smooth scrolling | Eased page scroll | not recorded | not recorded | Behaviour inferred from structure |

Notes: rendered capture recorded hundreds of genuine transition events on each viewport, dominated by the 200ms button border-colour transition, with the 200ms cubic-bezier(0.19, 1, 0.22, 1) transform/colour pair and the 450ms menu-label flip as the other clear signatures. No loader, spinner, or consent artefacts are included in those counts, and none should be built. Scroll-driven reveals exist in the structure but their timing was not isolated, so they stay "not recorded" rather than invented.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured successfully, and the page rendered fully on each: roughly twenty-eight thousand pixels tall on desktop and roughly twenty-six thousand on mobile. Type scales fluidly through the clamp ranges in §1, so display lines shrink rather than wrap awkwardly. On narrow screens the twelve-column specimens stack into a single column, chapter indexes remain full-width hairline rows, the menu trigger stays top-right, and the coordinate readouts may be hidden or reduced to a single corner. Keep tap targets at least 44px tall, keep the mono annotations legible at small size, and never let the oversized display words overflow horizontally. The exact breakpoint values were not isolated; choose breakpoints that preserve the stacking behaviour described here and do not claim them as measured.

## What does not exist

- No cookie, consent, or privacy banner, popup, or gate.
- No shop, cart, pricing, checkout, or account system.
- No newsletter form, contact form, or comment section.
- No blog index, article pages, or extra routes; it is one long page with anchors.
- No search box.
- No social feed embeds and no video player requirement; any moving visual is a labelled placeholder box.
- No dark-mode toggle; the pale grey ground is constant, with dark blocks used only as specimens.
- No real brand names, real people, real books, or real external links; everything is fictional and points to `.example` addresses.

## Build

Build a single static page with semantic landmarks: header with the menu trigger, a navigation overlay, a main element containing the hero and each chapter as its own section with an anchor id, and a footer. Use CSS custom properties for the seven palette colours, the fluid type scale, and the spacing scale. Implement the twelve-column grid with a `1rem` gutter for the layout specimens and chapter scaffolding. Buttons are pill-shaped with a hairline border, a duplicated label for the flip hover, and the measured 200ms transitions. Resource rows duplicate their label for the slide-through hover. The split-text specimen splits its label into per-letter spans on hover. The loader is a short counter overlay that removes itself; it must never trap the reader. Pointer coordinates update from pointer movement, throttled sensibly. Respect reduced-motion preferences by disabling the loader count, split-text, and scroll reveals while keeping content fully visible. All imagery is labelled placeholder boxes with mono captions. No external fonts by name: use a grotesque sans stack, a mono stack, and a serif italic stack matching the characters described in §1.

## Verify

- The page opens with the counter loader, resolves to the hero, and is fully readable with scripting reduced or motion preferences set to reduce.
- Menu opens the overlay, every chapter link anchors to the right section, and close returns focus to the trigger.
- Palette audit: only the seven §1 colours appear as solid fills; everything else is transparency over them.
- Hover a pill button: border colour transitions over 200ms with ease; label and colour move over 200ms with cubic-bezier(0.19, 1, 0.22, 1).
- Hover the menu trigger: the label flips over 450ms with cubic-bezier(0.16, 1, 0.3, 1).
- Hover a resource row: the duplicated label slides through over 200ms.
- The two motion specimens match their stated specs: 600ms split-text with cubic-bezier(0.87, 0, 0.13, 1), and 450ms overlap with cubic-bezier(0.16, 1, 0.3, 1).
- At 390px wide there is no horizontal scrolling, display words fit, and specimens stack in one column.
- Every link points to a `.example` address, every image is a labelled placeholder, and no banner or popup appears at any point.
- Search the finished page for real brand, studio, book, or person names: there must be none; only Limegrid, Mara Voss, Theo Lind, and the other fictional names in this specification appear.
