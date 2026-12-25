---
title: Alder & Quill Studio — A New Version Is on Its Way
sourceUrl: https://makeover.studio/
siteType: Agency & Studio
author: agot
tags: holding-page, minimal, editorial, dark-mode, typography
---

# Alder & Quill Studio — A New Version Is on Its Way

## Role

You are a senior front-end engineer rebuilding a one-screen holding page for a fictional independent design studio, Alder & Quill Studio. The studio is between versions of its own website: the old site has been taken down, the new one is being prepared, and this single page carries the whole public presence in the meantime. It must do three jobs at once. It announces that a new version is coming, it reassures visitors that the studio itself is open and taking work, and it offers exactly one way to make contact. There is no navigation, no portfolio grid, no client list, no form and no footer. The restraint is the design: one small symbol centred at the top, one short column of text left-aligned in the middle of the viewport, one pill-shaped contact button, and two footnotes set in faint type.

Evidence note: motion rows labelled CDP were captured from the rendered page in a headless browser at 1920 by 1000 pixels with pointer hovering over every link, plus a 390 by 844 pixel mobile pass. A second capture that stopped at document-ready recorded zero animation events, which is expected because nothing on this page moves until a pointer hovers. Rows labelled CSS were measured in the served stylesheet. The served page contains no script at all, no video element, no canvas and no image element; the only graphic is an inline vector symbol and a small inline icon inside the button. No separate live visual inspection was available, so states are described from rendered capture and measured code values only.

## Goal

Build one self-contained page that reads like a well-set printed notice. The visitor should understand within five seconds that a new site is on its way, that the studio is nevertheless open for interface, brand and product work, and that one button starts the conversation. The page is vertically centred but optically weighted toward the upper middle through a large top padding clamp. Colour is near-black ink on warm off-white paper in light mode, inverting to warm off-white ink on near-black paper when the visitor prefers a dark scheme. Type is a single grotesque family at a slightly enlarged root size, with a strict three-step scale for title, body and footnote detail. Motion is limited to two hover transitions: the header symbol grows slightly, and the contact button fades slightly. Nothing animates on load, nothing moves on scroll because the page fits one screen, and nothing loops.

## Rules

- Fictional brand and copy throughout. The studio is Alder & Quill Studio; the contact destination is a reserved example address such as social.example/alderquill in running text, never placed at the end of a sentence before a full stop.
- No currency symbols or currency codes anywhere. No prices, rates or budgets are mentioned.
- No real studio name, person, handle, client or place is reproduced. The symbol is an original abstract vector mark drawn for this replica, described below as a placeholder shape, never copied artwork.
- One screen only. The document must not scroll at desktop or mobile sizes under normal text settings; the body is at least 100svh tall and uses a column flex layout.
- No JavaScript is required or permitted for the core page. Hover, focus and colour-scheme behaviour are pure stylesheet behaviour.
- Keyboard access is mandatory: the symbol link and the contact button are real links, focus outlines are visible and offset, and tab order follows reading order.
- Motion must honour reduced-motion preferences. The measured stylesheet removes the symbol transition under reduced motion; this replica extends the same treatment to the button fade so no transition survives the preference.
- Both colour schemes are first-class. Every colour derives from two tokens, paper and ink, so the dark scheme is a token swap rather than a second design.

## Replica Specification

One page with three regions: a fixed symbol header, a centred main column, and nothing else. The root font size is 112.5 percent, so 1rem equals 18 pixels at default browser settings and every rem measurement below should be read against that root. The reading column caps at 720 pixels. Page edge padding is 24 pixels, dropping to 16 pixels below a 47.99rem breakpoint, which is about 768 pixels at the default root. The column width is the smaller of 720 pixels and the viewport width minus twice the edge token, centred with automatic inline margins. Vertical rhythm comes from a top padding of clamp(8rem, 22vh, 12rem), that is 144 to 216 pixels, and a bottom padding of 4rem, that is 72 pixels. The main region flexes to fill the viewport height and centres the column vertically, so on a tall screen the notice floats; on a short screen the top clamp keeps it clear of the fixed symbol.

The copy structure is fixed and short. A two-line title with a superscript footnote marker, one description paragraph, one perspective paragraph with a second superscript marker, one contact button, then two footnote lines in faint detail type. Line breaks in the title are structural: the first line stands alone, and the second line is built from two non-breaking word groups so the break never strands a single short word. Keep that behaviour with block-level line spans and nowrap word spans rather than relying on natural wrapping.

## §1 Palette and type

Palette, measured from the served stylesheet custom properties. Two base tokens generate everything:

- Paper #FCFCFB in light mode, a warm off-white, used as the page background and as the button label colour.
- Ink is rgb(36, 36, 36), equivalent to #242424, used for the title, the symbol and the button ground.
- Muted ink is the ink colour at 72 percent alpha, used for body paragraphs, footnote links and the focus outline colour.
- Faint ink is the ink colour at 36 percent alpha, used for the footnote block.
- Dark scheme paper #111111 and dark scheme ink rgb(245, 245, 243), equivalent to #F5F5F3. Muted and faint keep the same 72 and 36 percent alpha steps against the dark ink, and the button inverts automatically because it is ink ground with paper label.
- There is no accent colour. Links inherit the surrounding colour, the symbol inherits ink, and the only chromatic event on the page is the button fading toward the paper on hover.

Type is one variable grotesque family with Arial and Helvetica fallbacks, optical sizing automatic, ligatures and contextual alternates enabled, letter-spacing minus 0.009em at body scale, line-height 1.5, antialiased rendering and kerning left at the font default. A scale custom property multiplies both size and tracking per element, so tracking tightens proportionally as type grows. The three steps are:

- Title scale 2, giving 36 pixels at the 18-pixel root, weight 600, line-height 1.1, letter-spacing minus 0.018em, balanced wrapping, margin-bottom 2rem (36 pixels). Rendered capture confirmed 36 pixels at both 1920 and 390 pixel widths; the title does not shrink on mobile.
- Body scale 1, giving 18 pixels, weight 400, line-height 1.5, muted colour, maximum width 720 pixels.
- Detail scale 14 divided by 18, giving 14 pixels, line-height 1.5, faint colour, used only for footnotes.
- Button label is a fixed 16 pixels, weight 500, letter-spacing minus 0.011em, line-height 1.25, independent of the root scale.
- Superscript markers inherit size and weight, sit on the baseline, use the font superscript feature, carry 0.06em left margin in body text and zero left margin inside the footnote block, with line-height 0 so they never disturb the text leading.

## §2 Symbol header

A fixed header holds one link containing one vector symbol. The header is positioned at the top with an offset of max(24px, safe-area inset top plus 24px), centred horizontally with left 50 percent and a minus 50 percent horizontal translation, and sized 32 by 32 pixels. Stacking order places it above the main column. The link and the symbol are both block-level at the full 32 pixel square. Draw an original abstract mark for the replica: a rounded organic blob or leaf-like form in a 24-unit view box, filled with the current colour so it follows the ink token in both schemes. It must read as a studio symbol at 32 pixels without resembling any real logo.

On hover the symbol scales from 1 to 1.08 around its centre. That growth is the only motion in the header and is specified as row 1 of the motion table. Focus on the symbol link shows a 2-pixel outline in the muted focus colour, offset 8 pixels, with a 50 percent border radius so the ring reads as a circle around the mark. The link points back to the page root and carries an accessible label naming the fictional studio.

## §3 Notice column

The main region contains one section, the caption column, laid out as a vertical flex column aligned to the start. The title occupies two lines. Suggested fictional wording in the same shape: line one reads "A new version of", line two reads "Alder & Quill is" followed by "on its way" as a non-breaking group carrying superscript marker 1. Keep the word-group structure even if the wording is adjusted: two nowrap groups on the second line, the marker attached to the final group with no intervening space.

The description paragraph, in muted body type, explains that the next version is being prepared: a new site, a clearer way to work together, and a few things being built quietly in the background. The perspective block follows with a top margin of 1.25em and contains one paragraph stating that until then the studio is open, inviting visitors working on an interface, a brand or a product to get in touch about experienced, hands-on design help, closing with superscript marker 2. Paragraphs inside the perspective block carry 1.25em bottom margin except the last, which carries none. Both paragraphs cap at the 720-pixel reading width, which the column already enforces, so text lines stay at a comfortable measure even though the title is short.

## §4 Contact button and footnotes

The actions row sits 2rem (36 pixels) below the perspective paragraph, as a wrapping flex row with a 4-pixel gap, holding a single pill button. The button is an inline flex link with 12-pixel vertical and 20-pixel horizontal padding, a 999-pixel border radius, ink ground, paper label, a 12-pixel gap between icon and text, and a 14 by 14 pixel inline icon filled with the current colour. Use a simple original arrow or speech-mark glyph as the icon placeholder. The label is a short invitation such as "Reach out online". The link opens the reserved example destination in a new tab with the standard noopener and noreferrer relationship values.

On hover the button does not change colour, size or shadow; its whole opacity eases from 1 to 0.86, specified as row 2 of the motion table, and text decoration stays none so the global link underline never appears on the pill. The footnote block follows at 2rem top margin in faint 14-pixel detail type, labelled for assistive technology as notes. Footnote 1 is a dry one-liner confirming that the studio site is indeed getting a new version. Footnote 2 repeats the contact destination as a muted link inside the sentence, with the example address mid-sentence, for example "Messages are open at social.example/alderquill for new projects", so the address is never sentence-final. Footnote paragraphs have no margin except a 1em gap between consecutive notes. Ordinary text links underline on hover with a 4-pixel underline offset, and focus outlines are 2 pixels in the muted colour offset by 5 pixels.

## §8A Motion Table

Trust order: CDP rendered capture first, then CSS measured values, then JS literals. This page ships no script, so there are no JS rows. Genuine captured events: 8 in the load-and-hover variant, made of 4 symbol transform transitions and 4 button opacity transitions as the pointer entered and left each link; 0 in the document-ready variant, confirming nothing animates on load. There are no consent, loader, spinner, player, skeleton or challenge artefacts to exclude because none exist on the page.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|
| 1 | Header symbol, pointer hover in and out | transform scale(1) to scale(1.08), transform-origin centre | 240ms, delay 0ms, no stagger | cubic-bezier(0.22, 1, 0.36, 1) | Fixed header, unaffected by scroll; page does not scroll | Plain CSS transition; free alternative is the same CSS, no library needed | Transition removed entirely; symbol stays at scale(1) | CDP, 4 events, matches CSS |
| 2 | Contact button, pointer hover in and out | opacity 1 to 0.86 | 200ms, delay 0ms, no stagger | ease, the CSS default, declared by omission | In flow; no scroll trigger | Plain CSS transition; free alternative is the same CSS, no library needed | Measured stylesheet does not cover this row; replica removes the transition so opacity changes instantly | CDP, 4 events, matches CSS |
| 3 | Text links, pointer hover | text-decoration none to underline, underline-offset 4px | 0ms, instant, no transition declared | Not applicable | In flow; no scroll trigger | Plain CSS; no library | Already instant; unchanged | CSS |
| 4 | Symbol link and text links, keyboard focus | outline none to 2px solid muted ink, offset 8px on symbol and 5px on text | 0ms, instant, no transition declared | Not applicable | Fixed or in flow respectively | Plain CSS focus-visible; no library | Already instant; unchanged | CSS |
| 5 | Whole page, colour-scheme change | paper #FCFCFB and ink #242424 swap to paper #111111 and ink #F5F5F3 | 0ms, instant token swap, no transition declared | Not applicable | Whole viewport | CSS media query; no library | Unchanged; scheme preference is independent of motion preference | CSS |

Rows 1 and 2 are the complete motion system. Do not add entrance fades, scroll reveals, parallax, a custom cursor or a loading state; their absence is a measured property of the page, and adding them would falsify the replica. If a future version of the fictional studio site needs more motion, it belongs on that future site, not on this holding page.

## Responsive

Two breakpoints matter. Below 47.99rem, about 768 pixels, the edge token drops from 24 to 16 pixels, widening the column on small screens. The title stays 36 pixels at every width; rendered capture at 390 by 844 pixels confirmed a 36-pixel title, no horizontal overflow, and the same single-screen fit. The column width formula, the smaller of 720 pixels and viewport minus twice the edge, handles everything between phone and widescreen without further breakpoints. The top padding clamp scales with viewport height between 144 and 216 pixels, so short landscape windows keep the notice clear of the fixed symbol while tall windows give it air. Safe-area insets are respected at the top through the header offset formula. Text zoom is safe because the root is percentage-based: at 200 percent zoom the rem-based spacing and type grow together, the column narrows, and the page may scroll, which is acceptable and preferable to clipping. The button wraps within its flex row if the label grows, and the footnote block simply lengthens the column.

## What does not exist

There is no navigation menu, no portfolio or case-study section, no services list, no client logos, no team section, no pricing, no contact form, no newsletter field, no footer, no social icon row beyond the single contact button, no imagery, no video, no canvas, no animation loop, no scroll-triggered reveal, no cookie banner and no script of any kind. There is no light-dark toggle; the scheme follows the operating system preference only. There is no date, countdown or launch promise. The superscript footnotes are plain text, not links or tooltips, and they do not jump anywhere. Anything beyond the symbol, the notice column, the button and the two footnotes is out of scope for this replica.

## Build

Build as a single static HTML file with one embedded stylesheet and one external font stylesheet for the variable grotesque, with system fallbacks so the page is fully legible before the font arrives. Define the tokens first: paper, ink as an rgb triplet so alpha variants can be derived, muted at 72 percent, faint at 36 percent, focus at 72 percent, reading width 720 pixels, edge 24 pixels, and the three type-scale steps 2, 1 and 14 divided by 18. Add the dark-scheme token swap and the small-width edge change as media queries. Set the root to 112.5 percent, hide horizontal overflow on the root element, and lay the body out as a column flex container at least 100svh tall. Implement the fixed symbol header, the centred main, the caption column with its clamp padding, the scale utility that multiplies size and tracking together, the title line and word spans, the pill button and the footnote block, in that order. Draw the symbol and button icon as original inline vector placeholders filled with current colour. Add the two hover transitions exactly as tabled, the focus-visible outlines, and the reduced-motion block removing both transitions. No build step, framework or script is needed; if the surrounding project requires a framework, keep this page as a static route with the same markup and tokens.

## Verify

Check the rendered page at 1920 by 1000 and 390 by 844 pixels. Confirm the title measures 36 pixels at both sizes, the column caps at 720 pixels on desktop, the edge is 24 pixels on desktop and 16 pixels on mobile, and there is no horizontal overflow and no vertical scroll at either size. Hover the symbol and confirm it grows to scale 1.08 over 240 milliseconds with the cubic-bezier(0.22, 1, 0.36, 1) easing and returns on pointer leave. Hover the button and confirm opacity eases to 0.86 over 200 milliseconds with default ease. Tab through the page and confirm both links show visible offset outlines in reading order. Switch the operating system or browser to a dark scheme and confirm paper and ink swap to #111111 and #F5F5F3 with the button inverted and footnotes still legible at 36 percent alpha. Enable reduced motion and confirm both transitions disappear while hover states still apply instantly. Confirm the page works with scripting disabled, with the font blocked, and at 200 percent text zoom without clipping. Finally, confirm the fictional brand appears throughout, the example contact address is never sentence-final, and no real name, handle or artwork has been reproduced.
