---
title: Vardane Index
sourceUrl: https://artmilitonian.com
siteType: Portfolio & Agency
author: tole
tags: portfolio, minimal, typographic, index, monochrome
---

# Vardane Index

## Role

You are a front-end developer building a single-page personal portfolio index for a fictional independent designer. The page is not a marketing site, not a case-study gallery, and not a scrolling story. It is one quiet, white, typographic sheet: a short statement in very large type, a short list of internal destinations, a short list of external destinations, and a contact line, all set over faint layered artwork, with microscopic fixed annotations in the corners and a small black circular mark at the bottom edge. Build it as a faithful, self-contained replica of that composition and behaviour, using the fictional identity and copy supplied in this specification. Every name, place, product, and address below is invented; do not substitute any real person, studio, platform, or publication.

## Goal

Recreate the experience of landing on an almost empty white page that turns out to be a complete index. Within the first viewport the visitor should read who this designer is, see three internal destinations (about, design, journalism), see a run of external profiles separated by slashes, and find one contact line. Nothing should compete with the type: the artwork behind it is pale, grainy, and low-contrast, the annotations in the corners are deliberately tiny, and the only saturated colour anywhere in the system is a single blue reserved for a secondary link style that the main index does not even use. The page should feel like a printed title page that happens to be interactive — links announce themselves with a thin black underline that disappears on hover while a soft black text-shadow blooms behind the letters.

The finished page must work as one screen. The composition is designed on a fixed canvas of roughly 1024 by 1562 units and scales proportionally to fit the viewport rather than reflowing into a conventional responsive layout. On a desktop window the whole sheet, including its fixed corner annotations and bottom mark, is visible without scrolling; on a phone the same sheet is scaled down as a whole. Preserve that behaviour: proportional scaling of one composed sheet, not breakpoint-driven rearrangement.

## Rules

- Use only the fictional identity in this document: the designer is Nils Vardane, the product he co-founded is Lumen, the cities are Port Sable and Kestrel Bay, and every link points to a `.example` address or an in-page anchor. Never use a real person's name, a real company, a real social platform name, or a real email address anywhere in the build.
- The palette is closed. Use only the seven measured colours listed in §1, plus black and white at the opacities specified there. Do not introduce accent colours, gradients (other than the 1px underline technique described in §1), shadows on cards, or tinted backgrounds.
- Type is a neutral grotesque sans-serif throughout, described by character in §1. Do not load or name any proprietary typeface; a system grotesque stack with medium and regular weights is correct.
- All artwork is placeholder artwork. The three layered images and the dotted background must be labelled placeholders or procedurally drawn equivalents (faint contour linework, a single thin crossing line, a grainy monochrome standing figure, a sparse dot grid). Do not fetch, hotlink, or imitate any real photograph or illustration.
- There is no cookie banner, no consent dialog, no newsletter form, no pop-up, no preloader, and no navigation bar. Do not add any of them, even as decoration.
- Motion is limited to what §8A records. Do not invent entrance animations, scroll reveals, parallax, marquees, hover lifts, or page transitions beyond the recorded rows. Anything §8A marks as not recorded must stay still or change instantly.
- Links are text only. No buttons with fills, no pills, no cards, no icons next to link labels, and no arrow glyphs. The slash separators between external links are literal text characters.
- Keep the corner annotations genuinely microscopic. They are part of the composition's texture, not a footer to be read comfortably, and they must not be enlarged for legibility.
- The page must remain fully usable with a keyboard: every link is a real anchor, focusable in reading order, with a visible focus indication that does not rely on colour alone.
- Respect `prefers-reduced-motion`: when it is set, the text-shadow hover bloom and the picture opacity fade are removed and state changes are instant.

# Replica Specification

## §1 Palette and type

### Palette (measured, closed set of seven)

- `#FFFFFF` — page background and the ground of every placeholder image. The sheet is white first and everything else second.
- `#000000` — all primary text, the circular bottom mark, and the underline under index links. Also used at 80% opacity for a secondary link hover state, at 37% opacity for the bottom privacy microtext, and at 32% opacity for the current-page link state.
- `#282828` — the default body text colour underneath the composed sheet; effectively indistinguishable from black, but it is the measured base colour and should be the document default.
- `#0080FF` — a single saturated blue, used only by the secondary link styles defined below. The main index links are black; the blue exists in the system for inline links inside prose on sub-pages. Include the style, but do not recolour the index with it.
- `#C3C3C3` — the hairline underline colour paired with the blue link style.
- `#E2E2E2` — the pale square outline drawn inside the black circular mark at the bottom edge, at 70% opacity.
- `#A2A2A2` — text selection background. Selecting any text on the page highlights it in this flat mid-grey.

No other hex values are permitted. Where the artwork needs greys, derive them from black at low opacity over white, or from the greys above.

### Link styles

Three link treatments exist in the system; implement all three, even though the homepage index uses only the first.

1. **Index link (primary).** Black text, no text-decoration, with a 1px solid black underline drawn as a repeating linear-gradient background positioned at the bottom of the text (background size 1px by 6px, repeated horizontally, 1px of bottom padding). On hover the underline background is removed entirely and the text stays black; simultaneously the text-shadow bloom described in §8A appears. The current-page variant drops the underline and renders the text in black at 32% opacity.
2. **Prose link (blue, hairline).** Text in `#0080FF` with a 1px `#C3C3C3` underline drawn the same gradient way at 96% height. On hover the underline disappears and the text becomes black at 80% opacity.
3. **Prose link (blue, thick).** Text in `#0080FF` with a 6px-tall blue underline band at the very bottom. On hover the band disappears and the text becomes solid black.

In all three, hover removes the underline rather than adding one — the resting state is the decorated state. There is no recorded transition on the underline itself, so it switches instantly; only the text-shadow animates.

### Type character

One neutral grotesque sans-serif family carries the entire page: even stroke weight, closed apertures, no calligraphic contrast, nothing quirky in the letterforms. It is used at weight 500 (medium) for almost everything and weight 400 (regular) for the two small section labels. Letter-spacing is tight at display sizes and slightly open in the microtext.

- **Statement and index size:** 60px on the design canvas, line-height 61px, weight 500, letter-spacing −1.5px. This is the size of the opening statement, the three internal destinations, the external link run, and the contact line. At a 1440 by 900 viewport the canvas scaling renders this at roughly 40px on screen; the proportions, not the absolute pixels, are what must hold.
- **Section label size:** 34px, line-height 35px, weight 400, letter-spacing −1.5px. Used only for the two lowercase labels `index:` and `links:`.
- **Microtext size:** 8px, line-height 9px, weight 500, letter-spacing 0.5px, uppercase for the top annotations. Rendered through the canvas scale this is close to the edge of legibility, which is intentional.
- **Privacy microtext:** the same 8px/9px setting, sentence case, black at 37% opacity, set as one very long line along the bottom edge.
- **Spacer lines:** the vertical rhythm between blocks is created by empty lines set at a much larger nominal size (157px) with a 35px line-height, producing tall blank bands. Reproduce the resulting gaps, not the mechanism: roughly one blank display line between the statement and the `index:` label, and similar breathing room before `links:` and before the contact line.

All text is left-aligned. Nothing is centred except the circular mark, which sits at the horizontal centre of its fixed container near the bottom-left region of the sheet. Headings, if semantic headings are used, carry no default margins.

## §2 Fixed corner annotations

Four blocks of microtext are fixed to the top edge of the viewport, spread across the width in columns, each 306 units wide on the design canvas, starting 7 units from the top. They do not scroll (the sheet does not scroll), and they sit above the artwork and the main text in stacking order. From left to right:

1. Two lines, uppercase: `NILS VARDANE IS AN AWARD-WINNING DESIGNER.` / `WITH INTERESTS IN VISUAL ART, AI, JOURNALISM.`
2. One line: `VER. 8 / UPDATED DEC. 2025`
3. One line: `POWERED ON PAPERPLANE` — a fictional platform credit, set exactly like the other annotations.
4. Two lines: `BASED IN PORT SABLE,` / `ORIGINALLY FROM KESTREL BAY`

The first block begins at the left margin of the composed sheet (its column starts 752 units left of centre on the canvas, aligned with the privacy line below). The remaining columns step across the width at roughly even intervals, the last ending near the right margin. All four blocks are solid black at full opacity — unlike the bottom privacy line, the top annotations are not faded. They are plain text, not links, and they must not wrap into more lines than specified: each block is one or two lines by construction, and if the viewport is narrow the whole sheet scales down rather than the columns reflowing.

These annotations are the page's only header. There is no logo lockup, no menu button, and no site title in the top area beyond the first annotation naming the designer.

## §3 Statement and layered artwork

### The artwork stack

Behind the text, three placeholder images are layered over the white ground and a sparse dot grid, in this order from back to front:

1. **Dot grid background.** A white field with a regular grid of tiny, pale grey dots, widely spaced (roughly one dot every 90 to 100 units), covering the whole sheet. It is barely visible; if a visitor has to look for it, the contrast is right. Draw it procedurally (a repeating radial-gradient or an inline SVG pattern) and label it in code as a placeholder background.
2. **Contour map layer.** A very large, tall image (1500 by 2279 units on the canvas, positioned so it bleeds off the top-left, starting at −239, −132) showing faint, hairline, mirrored contour linework — like a symmetrical topographic or coastline drawing — in light grey on white. It extends well beyond the visible sheet and is cropped by it. Keep the linework at the edge of visibility; it should read as texture behind the statement, not as an illustration competing with it. Placeholder label: "Placeholder — faint mirrored contour linework".
3. **Crossing line layer.** A 589 by 684 unit image placed around x 217, y 116, containing a single thin, dark, hand-drawn line that crosses itself once, running from the top edge down to the bottom-left with a long horizontal arm. One continuous stroke, no fill. Placeholder label: "Placeholder — single thin crossing line".
4. **Figure layer.** A 258 by 542 unit image around x 383, y 187: a grainy, high-noise, monochrome full-length standing figure rendered almost white against a darker horizontal-banded ground, face obscured, hands at the sides. The grain is heavy and the figure is blown out to near-white; it sits behind the index links so the black type crosses over it. Placeholder label: "Placeholder — grainy monochrome standing figure".

All three image layers sit below the main text block in stacking order and none of them is a link. They have no hover behaviour of their own. Because the text runs over them, keep their contrast low enough that 60px black type stays perfectly legible everywhere.

### The statement

The main text block begins near the top-left of the sheet (x −65, y 99 on the canvas, 1165 units wide, so it deliberately bleeds slightly off the left edge of the design canvas and its lines run close to the right edge). Its first element is the statement, set at the 60px display size, weight 500, tight tracking:

> Nils Vardane — award-winning designer. Founding Designer at Lumen (decentralised) social app shaping the internet of tomorrow.

The word "Lumen" is an index-style link (black, 1px underline, hover removes the underline and blooms the text-shadow) pointing to `https://lumen.example/`. The rest of the statement is plain black text. The statement wraps naturally across roughly three lines at canvas width; do not insert manual line breaks, and do not shorten it. After the statement there are two tall blank spacer lines before the next section, creating a pause of roughly two display lines.

## §4 Index of internal destinations

Below the statement, the label `index:` appears at the 34px label size, weight 400, lowercase, with its colon. Under it, three internal destinations are listed, each on its own line, each indented 84 units from the left edge of the text block (a hanging indent relative to the label and the statement), each set at the 60px display size, weight 500:

- `about` → `https://vardane.example/about`
- `design` → `https://vardane.example/design`
- `journalism` → `https://vardane.example/journalism`

Each label is a single lowercase word, an index-style link with the resting black underline. There are no numbers, no descriptions, no thumbnails, and no dates. The three lines are consecutive with the standard 61px line-height and no extra gaps. After the third destination, two tall blank spacer lines separate this section from the next.

## §5 External links run

The label `links:` appears at the 34px label size, weight 400, lowercase with colon, aligned with the `index:` label. Below it, indented 84 units like the index destinations, the external profiles run as continuous text at the 60px display size, wrapping across multiple lines, with each profile name an index-style link and the separators and status notes set as plain text:

> photo journal / link archive / mood board / portfolio network (not active) / awards index / short posts (not active) / channel (in translation)

Link targets, all fictional:

- `photo journal` → `https://photos.example/vardane`
- `link archive` → `https://archive.example/vardane`
- `mood board` → `https://boards.example/vardane`
- `portfolio network` → `https://network.example/vardane`
- `awards index` → `https://awards.example/vardane`
- `short posts` → `https://posts.example/vardane`
- `channel` → `https://channel.example/vardane`

The slashes are literal ` / ` text between links, including after the parenthetical notes: the pattern is `portfolio network (not active) / awards index`, so the note belongs to the preceding link's line but is not itself part of the anchor. The `(not active)` notes and the `(in translation)` note are plain black text at the same size and weight as the links — they are not smaller, not greyed, and not italic. The whole run wraps as ordinary inline text; do not force it into a list, a grid, or one link per line. After the run, one tall blank spacer line precedes the contact line.

## §6 Contact line

The final line of the main text block, indented 84 units, at the 60px display size, weight 500:

> contact with Nils (email)

Only the word `email` is a link, index-style, pointing to `mailto:hello@vardane.example`. The parentheses are plain text hugging the link with no spaces inside them: `(email)`. There is no contact form, no address printed in full, and no call-to-action button. This line ends the composed sheet; below it there is only white space, the fixed bottom annotations, and the circular mark.

## §7 Fixed bottom edge: privacy microtext and circular mark

### Privacy microtext

Fixed along the very bottom edge, starting at the same left margin as the first top annotation and running 1502 units wide on the canvas, a single block of 8px microtext in black at 37% opacity reads, in full:

> At vardane.example, your privacy is my priority. This website uses an analytics tool to collect anonymised data about visitor interactions, such as page views and time spent on the site. This data helps me improve the content and user experience. The analytics tool operates using cookies — small data files stored on your device — to gather insights. However, I have configured it to respect your privacy to the fullest extent possible by enabling IP anonymisation and refraining from sharing data with third parties. I value your trust and strive to ensure a transparent, respectful browsing experience. The website was crafted without code. If you see some technical issues or something broken or a typo, please contact me via email or on other social media, thank you!

It is set as continuous prose in a shallow fixed strip (16 units tall on the canvas, 4.55 units above the bottom edge), wrapping within its width. It is not a banner: it has no background, no border, no buttons, and nothing to dismiss. It is simply the smallest text on the page, present as texture and as a good-faith notice. Do not turn it into a consent mechanism of any kind.

### Circular mark

Near the bottom of the sheet, offset toward the left, sits the page's only graphic mark and its only non-text link: a solid black circle, 72 by 74 units on the canvas, containing a pale square outline — a rounded-corner square (corner radius 4 units in a 200-unit viewBox) stroked in `#E2E2E2` at 70% opacity, inset from the circle's edge. Draw it as inline SVG: a filled black circle with a stroked, unfilled rounded square centred inside it. The mark is a back-to-top link (href `#top` or the page root) with an accessible label such as "Back to top". It sits in the fixed layer above the artwork, roughly 17 units above the bottom edge, horizontally centred on a point about 502 units left of the sheet's centre. It has no text label, no caption, and no recorded hover animation of its own — the generic picture-hover opacity rule in §8A explicitly does not apply to it because it carries its own hover-animation flag; in this replica it simply stays as it is, changing only the cursor.

## §8A Motion Table

Only the rows below are recorded. Durations and easings are measured values; anything not listed here is not recorded and must not be animated.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover on / hover off | Any index-style link label (statement product link, index destinations, external run, email link) | A soft black text-shadow (0 offset, 4px blur, black at full strength in the shadow colour, applied at half ratio) fades in behind the letters on hover and fades out on leave; the 1px underline is removed for the duration of the hover | 100ms | ease | Rendered capture: 63 genuine text-shadow transitions started on desktop, each 100ms ease (a few reversed early at roughly 22ms and 57ms when the pointer left mid-transition) |
| Hover | A linked picture without its own hover animation | Picture opacity fades from 1 to 0.8 | 200ms | ease | Measured stylesheet rule for linked pictures on desktop; the circular mark is exempt from this rule |
| Page / view change | Entering and leaving views | Opacity fade in on entry; on exit, opacity fades out and visibility flips after the fade | 100ms | ease-out | Measured stylesheet fade classes (entry: opacity 100ms ease-out; exit: opacity 100ms ease-out with visibility delayed 100ms) |

Notes on what the evidence does and does not support:

- The text-shadow bloom is the page's signature interaction and the only motion the rendered capture actually fired: 63 genuine transitions on desktop, all of them text-shadow, all 100ms with `ease`. On the mobile capture, zero animations started — there is no hover on touch, and nothing animates on load, on scroll, or on tap. Do not add a touch equivalent.
- A keyframed animation exists on the circular mark's container, but both its keyframes hold opacity at 1 and offset-distance at 0, so nothing visibly moves; its duration is not recorded. Treat the mark as static.
- The underline removal on hover has no recorded transition; it is instant. Do not fade or slide the underline.
- No entrance animation, scroll-triggered reveal, parallax, marquee, cursor follower, or looping ambient motion is recorded. A custom cursor is enabled in the page configuration, but its shape and behaviour are not recorded; use the default cursor, with the standard pointer over links.
- Loading-spinner and font-loading artefacts exist in the underlying system styles; they are not part of this page's design and must not be replicated.

## Responsive

The composition is a single fixed canvas (1024 by 1562 units) that scales proportionally to fit the viewport, with the fixed corner annotations and bottom strip scaled along with it (the fixed layer carries a zoom factor of about 0.677 relative to the canvas at desktop size). This was verified at two sizes: at 1440 by 900 the whole sheet fits one screen with no scrolling, and at 390 by 844 the same composition — statement, index, links run, contact line, corner annotations, privacy strip, and circular mark — is present, scaled down as a whole, still fitting one screen with no scrolling and no rearrangement. The large type remains large relative to the screen, the microtext becomes smaller still, and the indents and column positions keep their proportions.

Implement this as proportional scaling: design the sheet at canvas size and scale it with a transform or an equivalent fluid unit so that the entire composition is always fully visible, centred, on white. Do not introduce breakpoint layouts, hamburger menus, stacked columns, or enlarged touch targets that break the composition; the links remain the size the scaling gives them. Intermediate viewport sizes and landscape phones were not verified; the proportional-scale approach should cover them by construction, but that is an expectation, not a verified fact. The underlying system stylesheet contains generic breakpoints at 1024px and 768px, but the composed sheet itself does not reflow at them.

## What does not exist

- No navigation bar, menu button, breadcrumb, or footer navigation.
- No hero image, portrait photograph, project thumbnails, case-study cards, or gallery grid.
- No headings hierarchy beyond the statement and the two lowercase labels; no subheadings, captions, or body paragraphs on the homepage.
- No buttons of any kind — no filled, outlined, or pill buttons anywhere.
- No contact form, newsletter signup, search field, or any other input.
- No cookie banner, consent dialog, privacy pop-up, or dismissible notice of any kind. The bottom privacy microtext is static text with nothing to click.
- No preloader, loading spinner, progress bar, or splash screen in the replica.
- No social media icons; external profiles are text labels only.
- No prices, products for sale, cart, or checkout.
- No testimonials, client logos, award badges, statistics, or counters.
- No scroll-triggered animation, parallax, marquee, video, audio, or ambient looping motion.
- No dark mode; the sheet is white at all times.
- No second column of content, sidebar, or aside. The only columns are the four microtext annotations at the top.

## Build

Build a single self-contained page. Structure it as: a white stage that centres and proportionally scales one composed sheet; inside the sheet, the dot-grid background, the three labelled placeholder image layers in their stacking order, and the main text block (statement, `index:` label and destinations, `links:` label and external run, contact line); above the sheet, the fixed layer with the four top annotation columns, the bottom privacy strip, and the circular mark link.

Use semantic HTML: a `main` element for the sheet, the statement as the page's top-level heading or a paragraph styled as such, the two labels as second-level headings or plain paragraphs, and real anchors for every link with the `.example` targets given above. Placeholder images should be inline SVG or CSS-drawn equivalents with `role="img"` and the placeholder labels from §3 as their accessible names; purely decorative layers may be hidden from assistive technology, but their placeholder nature must be clear in the code.

Implement the three link styles from §1 exactly, including the gradient-drawn underline and its instant removal on hover. Implement the text-shadow bloom as a 100ms `ease` transition on `text-shadow`, from a fully transparent shadow (0 offset, 4px blur, transparent) to the black shadow at half ratio, triggered by hover and by keyboard focus alike. Implement the linked-picture opacity rule (200ms `ease`, to 0.8) for completeness, exempting the circular mark. Implement the view fade classes (100ms `ease-out`) if the build includes view switching; on this single sheet they may simply be defined and unused.

Set the selection colour to `#A2A2A2`. Set the document background to `#FFFFFF` and the default text colour to `#282828`, with composed text in `#000000`. Use a system grotesque sans stack at weights 400 and 500 only. Scale the sheet proportionally with a resize-aware transform so the full composition fits the viewport at any size, and keep the fixed annotations attached to the sheet's edges rather than the window's, so the proportions hold on ultrawide and narrow screens alike.

All copy must match this specification verbatim, including the lowercase labels, the slash separators, the parenthetical notes, and the privacy microtext. Do not add a title tag naming any real person; the document title is "Vardane Index".

## Verify

- Open the page at 1440 by 900: the entire sheet is visible without scrolling — four microtext columns at the top, the statement over faint artwork, `index:` with about / design / journalism indented, `links:` with the slashed external run, the contact line, the privacy strip along the bottom, and the black circular mark near the bottom-left. Nothing is cut off and no scrollbar appears.
- Open the page at 390 by 844: the same composition, scaled down as a whole, still fits one screen with no rearrangement, no menu button, and no enlarged text.
- Hover each index link: the black underline disappears instantly and a soft black text-shadow blooms behind the letters over 100ms with an ease curve; moving the pointer away reverses the bloom over 100ms and restores the underline. Confirm no other element moves, scales, or changes colour.
- Tab through the page: focus reaches Lumen, about, design, journalism, each external profile in order, the email link, and the circular mark, each with a visible focus indication; the text-shadow bloom appears on focus as it does on hover.
- Select a passage of text: the highlight is flat `#A2A2A2`.
- Check the palette: only `#FFFFFF`, `#000000`, `#282828`, `#0080FF`, `#C3C3C3`, `#E2E2E2`, and `#A2A2A2` appear, with black additionally at 80%, 37%, and 32% opacity where specified. The blue appears nowhere in the visible homepage composition.
- Confirm there is no cookie banner, no form, no button, no icon, no preloader, and no animation on load, on scroll, or on tap.
- With `prefers-reduced-motion` enabled, hover changes are instant and no transition runs.
- Read the copy once through: every name, place, product, and address is the fictional one from this specification, and every link target is a `.example` address or a `mailto:` to the fictional domain.
