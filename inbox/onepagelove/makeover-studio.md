---
title: "Lumenfield — A Fresh Chapter Is Nearly Here"
sourceUrl: "https://makeover.studio"
siteType: "Landing Page"
author: tole
tags: minimal, holding-page, typography, dark-mode, one-page
---

# Lumenfield — A Fresh Chapter Is Nearly Here

## Role

You are a front-end developer and typographic designer rebuilding a single, quiet holding page for a small fictional design practice called Lumenfield. Your job is fidelity to restraint: one centred column of text, one small fixed symbol at the top centre of the viewport, one pill-shaped contact button, and two small footnotes. Nothing else. The page must feel calm, confident, and deliberately unfinished in the best sense — an announcement that something new is being prepared, paired with an open invitation to start a conversation in the meantime. Treat whitespace as the main visual material. If an element is not described in this specification, do not add it.

## Goal

Build one static page that:

1. Announces, in a large two-line headline, that a fresh chapter for Lumenfield is nearly here, with a superscript footnote marker attached to the final word.
2. Explains in two short muted paragraphs what is being prepared and that the practice remains open for interface, brand, and product design work during the transition.
3. Offers exactly one prominent contact action: a dark pill button with a small generic social glyph and the label "Message us on Relay", linking to `https://social.example/@lumenfieldteam`.
4. Closes with two faint footnote lines that answer the two superscript markers with dry, understated humour and a plain-text version of the contact address.
5. Adapts automatically to the visitor's light or dark colour-scheme preference, with no toggle, no script, and no stored preference.
6. Works from a narrow phone viewport to a wide desktop viewport with a single centred reading column and generous vertical breathing room.

Success is a page that a visitor can read completely in under thirty seconds, that contains no navigation, no imagery, no form, and no decoration beyond the small symbol mark, and that still feels designed rather than empty.

## Rules

- Use only the fictional names, copy, and links given in this prompt. Do not substitute real brands, real people, real products, or real prices.
- All links must use `.example` addresses. The only outbound destination is `https://social.example/@lumenfieldteam`. The symbol at the top links back to the page root (`/`).
- Media is represented by labelled placeholder boxes or simple generic shapes drawn in code. Do not fetch stock photography, do not hotlink images, and do not reproduce any existing logo artwork. The symbol mark is an abstract placeholder: a simple sprout- or leaf-like geometric glyph you draw yourself with basic paths.
- Never build a cookie banner, consent bar, newsletter pop-up, chat widget, age gate, or announcement ribbon. None of those exist on this page.
- No JavaScript is required. The reference behaviour — hover states, focus states, dark scheme, responsive edges — is achievable with HTML and CSS alone. Do not add a framework, a router, analytics, or a build step unless the host environment forces one; if it does, keep the rendered output identical to this specification.
- Respect `prefers-reduced-motion`: the symbol's hover transition is removed entirely under that preference.
- Respect `prefers-color-scheme`: dark scheme is automatic and complete, including the button inverting with the page.
- Keep the document semantic: one `header`, one `main`, one top-level heading, real paragraphs, a real link styled as the button, and a labelled notes region.
- Colour values are limited to the measured palette in §1. Do not introduce accent colours, gradients, shadows, or borders that are not specified.
- Typography is described by character only. Choose a neutral grotesque sans-serif with a variable or multi-weight range, tight tracking, and clean numerals; do not chase a specific proprietary typeface.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome: warm off-white paper, near-black ink, and two translucent steps of that same ink for secondary and tertiary text. Only two measured hex values are used, one for each scheme's paper:

- Light-scheme paper: `#fcfcfb` — a warm, barely off-white page background.
- Dark-scheme paper: `#111` — a near-black page background.
- Light-scheme ink: a very dark warm grey, measured as `rgb(36 36 36)`, used for the headline, the symbol, and the button background.
- Dark-scheme ink: a warm off-white, measured as `rgb(245 245 243)`, used for the headline, the symbol, and the button background.
- Muted text: the ink colour at 72% opacity, used for both supporting paragraphs and for the link inside the second footnote.
- Faint text: the ink colour at 36% opacity, used for the footnote block.
- Focus outline: the ink colour at 72% opacity, drawn as a 2px solid outline.
- Button text: the paper colour, so the button always inverts against the page in both schemes.

There are no other colours. No accent, no link colour distinct from body text, no selection colour specification, no border colour, because there are effectively no borders. The button is a solid ink pill on paper; the symbol is solid ink on paper; everything else is type at three opacity steps.

Type character: a neutral, contemporary grotesque sans-serif with optical sizing if available, standard ligatures and contextual alternates enabled, slight negative tracking of about -0.009em at body size scaling proportionally with the type scale, and antialiased rendering. The root font size is 112.5% of the browser default, so 1rem equals 18px at default settings. Three type steps exist:

- Title step: 2rem (36px at default settings), weight 600, line-height 1.1, balanced wrapping, used only for the headline.
- Body step: 1rem (18px), weight 400, line-height 1.5, used for the two supporting paragraphs.
- Detail step: 14/18 rem (14px), weight 400, line-height 1.5, used for the footnote block.

The button label is an exception at a fixed 16px, weight 500, line-height 1.25, tracking about -0.011em. Superscript footnote markers use the font's superscript feature where available, inherit the surrounding size and weight, sit on the baseline with zero line-height contribution, and carry a small left margin of about 0.06em in the headline and body; in the footnote block that left margin is removed so the marker aligns with the text edge.

## §2 Fixed symbol header

A single small symbol sits fixed at the top centre of the viewport, above all other content. It is a 32×32px mark inside a link to the page root, with an accessible label naming the fictional practice, for example `aria-label="Lumenfield"`. Its top offset is 24px, or the device safe-area inset plus 24px where that is larger. It is centred horizontally by positioning its left edge at 50% of the viewport width and translating it back by half its own width. The mark itself is a filled abstract glyph in the ink colour — draw a simple, original sprout-like or flame-like placeholder shape with smooth curves; it must read as a symbol, not as a letter, and it must not copy any existing artwork. There is no wordmark beside it, no navigation, no menu button, and no other header content at any viewport width. On hover, the glyph scales up slightly (see §8A). On keyboard focus, the link shows a 2px outline offset by 8px with a fully rounded (50%) radius so the focus ring reads as a circle around the mark. The header does not shrink, gain a background, or change in any way on scroll; the page is short enough that scrolling is minimal on most viewports.

## §3 Announcement headline

The main content is one centred column with a maximum reading width of 720px, centred horizontally in the viewport, with side edges of 24px on wider screens and 16px on narrow screens (see Responsive). Vertically, the column is centred within the viewport height by the page layout, and it also carries large top padding — a clamp between 8rem and 12rem, scaling with viewport height at 22vh — plus 4rem of bottom padding, so the text block never crowds the fixed symbol or the bottom edge even when the viewport is short.

The headline is the only heading on the page, set at the title step (36px, weight 600, line-height 1.1), left-aligned within the column, with a 2rem bottom margin. It is broken into two deliberate lines. The first line reads "A fresh chapter for". The second line groups its words so that "Lumenfield is" stays together and "nearly here" stays together, wrapping only between those groups if the column narrows, and ends with a superscript marker "1" attached to the final word. The full headline text is therefore: "A fresh chapter for Lumenfield is nearly here¹". Wrapping is balanced. There is no eyebrow label above it, no sub-headline element separate from the paragraphs below, and no decorative rule, underline, or highlight anywhere in the headline.

## §4 Supporting paragraphs

Directly under the headline are two muted paragraphs at the body step (18px, weight 400, line-height 1.5, ink at 72% opacity), left-aligned, each limited to the same 720px reading width.

The first paragraph is the announcement proper. Use this fictional copy: "We are preparing the next version of Lumenfield: a new home on the web, a clearer way to work together, and a few quiet things we have been building in the background." It has no top margin beyond the headline's bottom margin and no bottom margin of its own.

The second paragraph is the invitation, separated from the first by a top margin of 1.25em. Use this fictional copy: "Until then, the practice is open. If you are shaping an interface, a brand, or a product and would like experienced, hands-on design help, we would love to hear what you are building²." The superscript marker "2" is attached to the final word before the full stop, matching the headline's marker style. Neither paragraph contains inline links, bold spans, italics, or highlighted words; the only emphasis on the page is the headline's weight and the button's solid fill.

## §5 Contact pill button

Below the paragraphs, after a 2rem top margin, sits a single action row that can wrap, with a 4px gap if more than one item were ever present — but there is exactly one item: the contact button. It is a real link to `https://social.example/@lumenfieldteam`, opening in a new tab with safe `rel` attributes, styled as a fully rounded pill (999px radius) with a solid ink background and paper-coloured text. Padding is 12px vertical and 20px horizontal. Inside, a small 14×14px generic glyph — a simple abstract speech-bubble or paper-plane placeholder shape filled with the current text colour — sits to the left of the label with a 12px gap. The label reads "Message us on Relay" at 16px, weight 500, line-height 1.25. The button has no border, no shadow, and no arrow character. On hover it does not underline; instead its opacity drops to 0.86 (see §8A). On keyboard focus it takes the standard 2px outline at 72% ink with a 5px offset. There is no secondary button, no email link beside it, and no form anywhere on the page.

## §6 Footnote block

After a 2rem top margin below the action row, a notes region labelled for assistive technology (for example `aria-label="Notes"`) holds two short paragraphs at the detail step (14px, line-height 1.5) in faint text (ink at 36% opacity). Each paragraph begins with its superscript marker, and consecutive paragraphs are separated by a 1em top margin. The fictional copy is:

- "¹ Yes, Lumenfield is giving itself a fresh coat of paint."
- "² Direct messages are open at social.example/@lumenfieldteam."

In the second line, the address `social.example/@lumenfieldteam` is a real link to `https://social.example/@lumenfieldteam`, opening in a new tab with safe `rel` attributes, coloured muted (ink at 72% opacity) so it stands slightly proud of the faint surrounding text, and underlined on hover with a 4px underline offset, like every text link on the page. The footnote block is the last element on the page. There is no footer, no copyright line, no legal links, and no back-to-top control after it.

## §7 Overall composition and vertical rhythm

The page is a single column flex layout at least one small-viewport-height tall (`100svh`), with the main region growing to fill the space and vertically centring the text column. Horizontal overflow is clipped at the document level. Every element is left-aligned inside the centred column; the only centred objects are the column itself and the fixed symbol. The vertical rhythm, top to bottom, is: fixed symbol at 24px from the top; then the column with its clamped top padding (8rem–12rem, 22vh preferred); headline; 2rem gap; first paragraph; 1.25em gap; second paragraph; 2rem gap; pill button; 2rem gap; footnote block; 4rem bottom padding. Nothing is positioned absolutely except the symbol. There are no cards, panels, dividers, background images, textures, or section bands. In dark scheme the entire composition is identical with paper and ink swapped; no element changes size, position, or opacity step between schemes.

## §8A Motion Table

Motion on this page is limited to two hover transitions. There is no entrance animation, no scroll-triggered reveal, no looping animation, and no scripted motion of any kind. Durations below are measured values; anything not measured is marked "not recorded" and must not be embellished.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover on | Fixed symbol glyph | Scales from 1 to 1.08, transform origin at its centre | 240ms | cubic-bezier(.22, 1, .36, 1) | Rendered transition, matching the measured declaration |
| Hover off | Fixed symbol glyph | Scales back from 1.08 to 1 | 240ms | cubic-bezier(.22, 1, .36, 1) | Rendered transition, matching the measured declaration |
| Hover on | Contact pill button | Opacity drops from 1 to 0.86, no underline | 200ms | ease | Rendered transition, matching the measured declaration |
| Hover off | Contact pill button | Opacity returns from 0.86 to 1 | 200ms | ease | Rendered transition, matching the measured declaration |
| Hover on | Footnote text link | Underline appears with 4px offset | not recorded | not recorded | No transition declared; state change only |
| Keyboard focus | Any link | 2px outline appears (5px offset; 8px and circular on the symbol) | not recorded | not recorded | No transition declared; state change only |
| Page load | Whole page | No entrance animation observed | not recorded | not recorded | No animation or keyframes declared |
| Scroll | Whole page | No reveal, parallax, or header change | not recorded | not recorded | No scroll behaviour declared |
| Colour-scheme change | Whole page | Paper and ink swap via media query | not recorded | not recorded | No transition declared on colours |
| Reduced-motion preference | Fixed symbol glyph | Hover transition removed entirely (`transition: none`); the scale still applies instantly on hover | 0ms (removed) | not applicable | Measured reduced-motion rule |

Note the asymmetry honestly: under `prefers-reduced-motion`, only the symbol's transition is explicitly removed; the button's 200ms opacity transition remains as declared. Reproduce that behaviour rather than "fixing" it, unless accessibility review in your environment requires removing both — if you change it, note the deviation.

## Responsive

The layout has one width breakpoint and otherwise relies on fluid constraints. At viewport widths above roughly 768px, the side edge is 24px, so the column width is the smaller of 720px and the viewport width minus 48px. At widths of about 768px and below (a `max-width: 47.99rem` query), the side edge tightens to 16px, so the column is the viewport width minus 32px until the 720px cap applies again on larger screens. On a 390×844 phone viewport the column is therefore about 358px wide and the page is only a few pixels taller than the viewport, so at most a tiny scroll is needed; the headline's word groups wrap between "Lumenfield is" and "nearly here" if needed, the paragraphs reflow naturally, the pill button keeps its natural width and left alignment, and the fixed symbol remains centred at the top with its 24px offset. On a 1440px-wide desktop, the column sits at its full 720px cap, centred with wide paper margins on both sides, and the clamped top padding reaches toward its upper range on tall viewports. Type sizes do not change across the breakpoint: the headline stays 36px and body text stays 18px even on phones, which is part of the design's character. The top padding clamp (8rem minimum, 22vh preferred, 12rem maximum) keeps the headline clear of the fixed symbol on short viewports while preserving the airy feel on tall ones.

Honest limits: intermediate widths between phone and desktop, very short landscape viewports, and zoomed text at 200% were not separately verified against a reference render; the behaviour described for those cases follows from the fluid column, the single breakpoint, and the padding clamp rather than from direct observation. Dark scheme was specified from measured colour values, not from an observed dark render. If your implementation reveals crowding at any width, adjust only the edge padding or top clamp within the ranges given; do not introduce new breakpoints, smaller type, or a stacked navigation that does not exist.

## What does not exist

The following are absent and must not be invented: navigation menu, hamburger button, wordmark or logotype text, hero image, photography, illustration beyond the small symbol glyph, portfolio grid, case-study links, client logos, testimonials, services list, pricing, team section, about section, blog or news list, newsletter signup, contact form, email address display, phone number, postal address, map, social icon row (the single button glyph is the only social reference), footer, copyright line, legal or privacy links, language switcher, theme toggle, search, breadcrumbs, pagination, modal, toast, tooltip, accordion, tabs, carousel, video, audio, canvas effect, cursor effect, loading screen, progress bar, cookie or consent banner, and any second page. The headline, two paragraphs, one button, two footnotes, and the fixed symbol are the entire page.

## Build

Build a single static HTML document with an embedded or single linked stylesheet. Structure it as: a `header` containing the symbol link with its inline SVG placeholder glyph; a `main` containing one `section` for the column; inside it, the `h1` with two line spans and word-group spans plus the superscript marker; the first paragraph; a wrapper for the second paragraph; an actions `div` containing the pill link with its 14px glyph; and a notes `section` with the two footnote paragraphs. Define the palette as custom properties on `:root` — paper, ink, muted, faint, focus — and override paper and ink inside a `prefers-color-scheme: dark` query, declaring the matching `color-scheme` in each case. Define the reading width (720px), edge (24px, 16px under the narrow breakpoint), and the three type steps as custom properties so the scale stays consistent. Set the root font size to 112.5%, clip horizontal overflow, make the body a column flex container with a minimum height of `100svh`, and let `main` grow and vertically centre its content. Apply the two measured transitions exactly as specified in §8A, including the reduced-motion removal for the symbol only. Give every link the inherited colour, no underline at rest, underline with 4px offset on hover (except the pill button, which uses opacity instead), and the 2px focus outline with 5px offset (8px and 50% radius for the symbol link). Add a descriptive document title such as "Lumenfield — a fresh chapter is nearly here" and a meta description inviting contact via `https://social.example/@lumenfieldteam`. Include a simple geometric favicon drawn from the same placeholder glyph shapes. No script tags are needed; if the host injects any, they must not alter layout or motion.

## Verify

Check the finished page against this list before calling it done:

1. At 1440×900 in light scheme: off-white paper, near-black ink, symbol centred 24px from the top, 720px column centred horizontally, headline on two lines at 36px weight 600, muted paragraphs at 18px, dark pill button, faint 14px footnotes, and large empty paper margins on both sides.
2. At 390×844 in light scheme: 16px side edges, column about 358px wide, headline word groups wrapping cleanly without orphaned single words or overflow, button fully visible and tappable, footnotes readable, no horizontal scrollbar.
3. In dark scheme at both sizes: near-black paper, off-white ink, button inverted to off-white with dark text, muted and faint steps still clearly distinguishable, symbol in off-white.
4. Hover the symbol: it grows smoothly to 1.08 scale over about a quarter of a second and settles back on mouse-leave. Hover the button: opacity eases to 0.86 with no underline. Hover the footnote link: underline appears with a visible offset.
5. Tab through the page: focus order is symbol link, pill button, footnote link; each focus outline is clearly visible, and the symbol's outline is circular.
6. Enable reduced motion in the operating system or browser: the symbol no longer animates on hover, while the rest of the page is unchanged.
7. Read the copy aloud: headline, both paragraphs, button label, and both footnotes match the fictional text in this prompt exactly, superscript markers 1 and 2 each have a matching footnote, and every link points to a `.example` address or the page root.
8. Confirm absence: no navigation, no images, no form, no footer, no banner, no pop-up, and no script-driven behaviour appears at any viewport or after any interaction.
9. Resize slowly from desktop to phone width: the only discrete change is the side edge tightening from 24px to 16px near 768px; everything else reflows fluidly, and the headline never collides with the fixed symbol.
