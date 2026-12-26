---
title: Tobias Wren — Designer, Tags Still On
sourceUrl: https://www.ormanclark.com/
siteType: Portfolio
author: agot
tags: portfolio, minimal, one-column, spring-entrance, placeholder-headline
---

# Tobias Wren — Designer, Tags Still On

## Role

You are a senior front-end engineer building a single-page personal portfolio for a fictional multidisciplinary designer named Tobias Wren. You care about restraint: one narrow column, a great deal of empty white space, honest typography, and exactly one playful idea — the headline still shows its own template tags and unfilled placeholder tokens, as if the page shipped before anyone replaced them. Build that joke deadpan. Do not polish it away, do not explain it with a banner, and do not add navigation, cards, shadows, gradients, or decoration that the specification does not ask for.

## Goal

Produce one self-contained page that reads, top to bottom, as: a small circular portrait placeholder, a large template-token headline, a short list of four projects with circular icon placeholders, a short list of two social profiles, a five-paragraph biography in larger muted type, and two nearly invisible footer links. The page must feel like a quiet index card pinned to the left side of a very large white wall: at a 1920 by 1000 viewport the content column occupies only the left portion of the screen and the remaining right side stays completely empty. Entrance motion is a soft spring rise of two stacked blocks, staggered by 100 milliseconds. Everything else is still.

## Rules

- Use only the fictional names, projects, handles, counts, and biography written in this specification. Do not invent additional projects, employers, cities, awards, or social accounts.
- Every outbound link points to an address ending in .example and opens in a new tab with rel="noopener noreferrer" — for example https://citruscart.example (note the address is followed by a space, never by a sentence-ending full stop).
- Portrait and project icons are labelled placeholders, never photographs of a person and never copied logo artwork. Each placeholder is a flat coloured circle with a simple geometric glyph drawn in CSS or inline SVG.
- No currency symbols and no currency codes anywhere. No prices are shown at all.
- No header, no navigation bar, no menu, no search, no newsletter form, no contact form, no cookie banner, no chat widget, no back-to-top button.
- No video, no canvas, no WebGL, no parallax, no scroll-jacking, no custom cursor, no marquee.
- The headline placeholder tokens stay literally visible, including the angle-bracket tags at both ends, rendered as text and never parsed as markup.
- Respect prefers-reduced-motion: with reduced motion requested, both entrance blocks render in their final state immediately, with no rise and no fade.
- Keep the page usable with JavaScript disabled: content must be visible by default and only hidden by a script that is about to animate it in, so a script failure never leaves a blank page.

## Replica Specification

### Measurement caveat, stated honestly

This specification was measured from served HTML, CSS, and JavaScript plus a rendered-motion capture in a headless browser at 1920 by 1000 and 390 by 844. No live interactive browser session was used, so hover states that were never triggered in capture are labelled CSS-measured or JS-measured rather than rendered. The mobile layout was captured rendered (headline 32px, no horizontal overflow), and the tablet range is described from the stylesheet breakpoints. The dark colour scheme is CSS-measured from a prefers-color-scheme block and was not rendered in capture. Where a value below says CDP, it was observed in the rendered capture; where it says CSS or JS, it was read from code.

## §1 Palette and type

Light scheme, measured rendered unless noted:

- Page background: #ffffff, flat, full bleed, no texture.
- Primary ink for the headline and project titles: #111111.
- Secondary ink for section labels, project descriptions, biography, and the headline tag tokens: #6c6c89, a muted blue-grey. This colour does most of the talking on the page; the biography is set entirely in it.
- Hairline and placeholder tints available in the token set: #f4f4f4, #e8e8e8, #e0e0e0, #c6c6c6. Use #f4f4f4 only if a placeholder needs a neutral fill; the design otherwise has no visible dividers, borders, or rules between rows.
- Faint footer ink: a handle link in #111111 at 16px sitting inside muted text, and one support link rendered at roughly thirty percent white on white, effectively near-invisible until selected or focused. Reproduce that faintness deliberately; do not darken it for readability, but do keep a visible focus outline for keyboard users.
- Icon placeholder fills, invented for the fictional projects: violet #6d28d9, sky #0ea5e9, near-black #161616, and amber #f59e0b. The portrait placeholder is a warm grey #d6d3d1 circle with a solid amber #fbbf24 disc offset over the upper face area, echoing a sticker placed over a face; keep it abstract, with no facial features.

Dark scheme, CSS-measured from the prefers-color-scheme: dark token block: background #000000, primary ink #ffffff, secondary ink #ffffff at fifty percent opacity, panel tint #161616, muted surface #393939, mid grey #525252, soft grey #f4f4f4 for the portrait ring if needed. The layout, sizes, and motion do not change in dark scheme; only the tokens swap. The near-invisible footer link stays near-invisible in both schemes.

Typography:

- One family everywhere: Inter, falling back to a system sans stack. Weight 500 for the headline and project titles, weight 400 for everything else. No serif, no mono, no display face, no italics, no uppercase transformation anywhere.
- Headline: 48px, weight 500, line-height 56px, letter-spacing -1px, colour #111111, with the opening and closing tag tokens and nothing else recoloured to #6c6c89. At mobile width it drops to 32px with proportionally tighter leading, measured rendered at 390px wide.
- Section labels such as Projects: and Bio: — 16px, weight 400, line-height 24px, colour #6c6c89, sentence case with a trailing colon. They are quiet signposts, not headings with rules or numbers.
- Project and social titles: 18px, weight 500, line-height 32px, colour #111111.
- Project and social descriptions: 16px, weight 400, line-height 24px, colour #6c6c89.
- Biography: 20px, weight 400, line-height 32px, colour #6c6c89, paragraph spacing 32px. It is the largest body text on the page and still muted; that inversion is the design.
- Footer handle and support link: 16px, weight 400, line-height 24px.

Geometry, measured rendered at 1920 by 1000:

- The page root is a left-aligned column 1200px wide at desktop, with 56px left padding and 120px bottom padding, inside a viewport that may be far wider. The right remainder of the screen is empty white. Do not centre the column and do not stretch it.
- Inner content column: maximum width 600px, starting 80px from the left edge of the viewport, top padding 80px.
- Portrait placeholder: 80 by 80px circle, border-radius 40px, top at about 104px from the document top.
- Headline block: width about 552px, starting about 234px from the top, roughly 392px tall across seven lines at desktop size. The narrow measure is essential; the headline must wrap into many short lines.
- Gap from headline end to the Projects: label: about 64px. Label at about 690px from the top.
- Each project or social row is a single link 104px tall including its vertical padding, laid out as a 56 by 56px circular icon at x 80px, then a text block starting at x 160px, 416px wide, with the 18px title over the 16px description. Rows stack with no divider lines and no card backgrounds; the rhythm comes only from the repeated 104px pitch.
- Section groups are separated by larger gaps: about 48px between the last project row and the Social Media: label, and about 48px between the last social row and the Bio: label.
- Biography text measure is 496px wide, narrower than the headline measure, starting at x 80px.
- Total document height at desktop is about 2890px, ending with a long tail of empty paragraph space before the faint footer links at about 2458px and 2722px. Keep a generous empty tail; the page should feel like it trails off rather than ending with a footer bar.

## §2 Portrait and template-token headline

The first entrance block contains the portrait placeholder and the headline. The portrait is an 80px circle labelled, for assistive technology, as a portrait placeholder. Over its upper half sits a solid amber disc about 40px across, slightly right of centre, like a sticker covering a face. Below it, after a 40px gap, the headline reads exactly, with the tag tokens and brace tokens visible as literal characters:

<h1>:wave: I am {name}, a prize-winning multidisciplinary designer based in {location}, with a focus on {ability} and a love of {creative quirk}</h1>

Render the opening tag token and the closing tag token in #6c6c89 and the rest in #111111. The brace tokens stay in primary ink. The colon-wave-colon shortcode stays unrendered as text; do not replace it with an emoji. Line breaks fall wherever the 552px measure puts them; do not insert manual breaks to tidy the rag. The joke depends on the page looking otherwise finished and professional, so the typography must be impeccable while the words remain unfilled.

## §3 Projects list

Label: Projects: in the 16px muted label style. Then four link rows, each with a 56px circular icon placeholder, an 18px title, and a 16px muted description ending with a middle dot and the person's role. The whole row is one link. Fictional content, in order:

1. Citrus Cart — Sell digital goods and small software · co-founder — violet circle with a simple white wedge glyph — link https://citruscart.example
2. Folio Press — Online portfolios for designers · founder — sky circle with a white page glyph — link https://foliopress.example
3. Pixel Pantry — Free resources for designers · designer — near-black circle with a four-square glyph in muted red, green, amber, and blue — link https://pixelpantry.example
4. Glyph Garden — Free icons for designers and developers · partner — amber circle with a white asterisk glyph — link https://glyphgarden.example

Hover behaviour is CSS-measured, not capture-triggered: the stylesheet defines link hover colour through the secondary token, so on hover the title colour shifts from #111111 toward #6c6c89 with no transition declaration anywhere in the stylesheet — the change is instant, 0 milliseconds, no easing. There is no row background change, no underline, no arrow slide, no icon scale. Focus-visible gets a 2px solid outline in #6c6c89 offset by 4px, which is an accessibility addition and should not alter layout.

## §4 Social list

Label: Social Media: in the same muted label style. Two rows in the identical 104px row format, with fictional platform names so nothing points at a real service:

1. Chirp — @tobiaswren · 62k — near-black circle with a white speech-tail glyph — link https://chirp.example/tobiaswren
2. Sketchloop — @tobiaswren · 31k — muted rose #e11d63 circle with a white loop glyph — link https://sketchloop.example/tobiaswren

The follower counts are part of the description text, not badges. No follower buttons, no embedded feeds, no share icons beyond the two rows.

## §5 Biography

Label: Bio: in the muted label style. Five paragraphs at 20px over a 496px measure, all in #6c6c89, paragraph spacing 32px. Write the fictional biography in a plain, confident voice along these lines, keeping five paragraphs and roughly these lengths: an opening paragraph introducing Tobias as a product designer and digital artist in a rainy northern port city, a believer in good design who studies print, interfaces, photography, architecture, and interiors; a second paragraph covering an earlier career as a broadcast engineer and then a decade of marketing strategy work at award-winning agencies; a third paragraph covering an entrepreneurial decade of designing, building, growing, buying, and selling small design-led companies; a fourth paragraph describing the present role as co-founder of Citrus Cart, a small collective helping independent makers earn a living from their work; and a closing one-line paragraph raising a glass to people making things on their own terms. Do not name real cities, real armed forces, real agencies, or real companies, and do not state revenue or supporter figures.

## §6 Faint footer links

After the biography there is a long run of empty space — the equivalent of about ten blank 24px lines — then a single 16px line containing only the handle @tobiaswren as a link in #111111 to https://chirp.example/tobiaswren , then about ten more blank lines, then a final 16px link reading AI customer support, rendered at roughly thirty percent opacity so it is barely visible on the white background, pointing to https://support.example . There is no copyright line, no year, no legal links, no sitemap. The page simply trails off. Keep both links reachable by keyboard with a clear focus outline even though the second is visually faint.

## §7 Dark colour scheme

Under prefers-color-scheme: dark, swap tokens only: background #000000, headline and titles #ffffff, labels, descriptions, and biography #ffffff at fifty percent opacity, headline tag tokens the same fifty percent white, icon placeholders unchanged, portrait placeholder fill #393939 with the amber disc unchanged. No toggle is provided; the scheme follows the operating system. This section is CSS-measured from the token block and was not rendered in capture, so treat exact dark secondary opacity as measured from code rather than observed.

## §8A Motion Table

Motion is deliberately minimal: two entrance blocks and nothing else. The stylesheet contains zero transition declarations and zero keyframe animations, CSS-measured, so every hover change is instant. All entrance motion is a spring driven from JavaScript and rendered through the Web Animations API.

| # | Element | Trigger | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | First block: portrait plus headline | Page load, once | Opacity 0.001 to 1, translateY 40px to 0, no rotation, no scale | 650ms rendered spring settle, delay 0ms | Declared as a spring, stiffness 500, damping 60, mass 1; rendered easing reported as a sampled linear curve approximating that spring, not a plain linear ramp | CDP for duration and rendered easing, JS for spring constants and from-to values |
| 2 | Second block: projects, social, biography, footer | Page load, once | Opacity 0.001 to 1, translateY 40px to 0 | 650ms rendered spring settle, delay 100ms, giving a 100ms stagger behind row 1 | Same spring, stiffness 500, damping 60, mass 1, rendered as the same sampled linear curve | CDP for duration, delay, and rendered easing, JS for spring constants |
| 3 | Both entrance blocks, companion layer | Page load, once | Same opacity and translateY journey on a stacked companion animation per block | 720ms, delays 0ms and 100ms matching rows 1 and 2, two events per block in capture | Rendered easing reported as plain linear, while the declared motion is the row 1 spring; record both and build the spring, not a linear fade | CDP |
| 4 | First block, long companion layer | Page load, once | No visible journey; a 10000ms linear animation was observed on the same container with no perceptible change after settle | 10000ms, delay 0ms | Linear as rendered | CDP, observed only; do not build a visible ten-second motion, and do not let it delay interactivity |
| 5 | Project, social, and footer links | Hover and focus | Title colour #111111 to #6c6c89, no underline, no background, no movement | 0ms, instant, because the stylesheet declares no transition | None | CSS-measured, not capture-triggered |
| 6 | Whole page | Scroll | Nothing animates on scroll; sections below the fold are already in final state when reached, because both blocks animate on load regardless of scroll position | Not applicable | Not applicable | CDP, scroll pass produced no additional animation events |
| 7 | Both entrance blocks | prefers-reduced-motion: reduce | Final state immediately, opacity 1, translateY 0 | 0ms | None | JS-measured; the appear script checks the reduced-motion query before animating |

Implementation notes for the table: use a spring integrator or a motion library spring with stiffness 500, damping 60, mass 1, animating opacity from 0.001 and translateY from 40px. A cubic-bezier approximation is acceptable only if it settles in about 650ms with the same gentle overshoot-free arrival; a plain linear or ease-out fade of the same duration is not acceptable, because the rendered curve rises fast early — roughly fifty percent of progress by the first fifth of the duration — then glides. Free alternative: hand-roll the spring with requestAnimationFrame in about thirty lines, or use the Web Animations API with a sampled linear easing string generated from the spring. No library is required.

## Responsive

Breakpoints are CSS-measured at 1200px and 810px, with the mobile pass also captured rendered.

- Desktop, 1200px and wider: root column 1200px, left padding 56px, content maximum 600px starting at x 80px, headline 48px over a 552px measure, biography measure 496px, bottom padding 120px. On very wide screens the empty right side grows; never centre.
- Tablet, 810px to 1199.98px: root column 810px, left padding 40px, same content column, same type sizes, bottom padding 120px. The empty right side shrinks but the column stays left-aligned.
- Mobile, 809.98px and narrower, captured rendered at 390 by 844: root column 390px at that viewport, no left padding on the root, content inset about 24px, top padding 40px instead of 80px, block gap 32px instead of 40px or 48px, headline 32px, biography still 20px but on the full inset measure, document height about 2986px, no horizontal overflow. Project rows keep the 56px icon and 160px text start scaled to the inset; descriptions may wrap to two lines and rows may grow beyond 104px rather than truncating.
- At every width the portrait stays 80px, icons stay 56px, and no element is hidden on mobile. Nothing reorders.

## What does not exist

There is no navigation, header, footer bar, logo lockup, menu, hero image, hero video, background photograph, gradient, shadow, card, border, divider line, badge, tag chip, skill list, testimonial, client logo wall, case-study grid, image gallery, carousel, modal, tooltip, form, input, button styled as a button, pricing, currency, search, language switcher, theme toggle, cookie banner, chat widget, custom cursor, preloader, skeleton screen, scroll progress indicator, parallax layer, or scroll-triggered reveal. There are no real photographs and no real logos; every visual is a labelled placeholder circle. If a component is not named in this specification, it does not exist on the page.

## Build

Build a single static page with semantic landmarks: one main element, one h1 containing the literal tag tokens as escaped text, h2 labels for Projects:, Social Media:, and Bio:, h3 titles inside each row link, and paragraphs for descriptions and biography. Use CSS custom properties for the light tokens and a prefers-color-scheme: dark block that redefines them. Layout with a single column flex stack and the measured gaps; rows as flex links with a fixed 56px icon and a text block. Entrance motion with a small spring integrator or the Web Animations API sampled easing, started on DOMContentLoaded, second block delayed 100ms, both skipped entirely under reduced motion. Content visible by default; the script sets the initial opacity and offset only in the same frame it starts the animation, so no-JS and script-failure states show the finished page. All links to .example addresses, target _blank, rel noopener noreferrer. No external fonts beyond a system stack if Inter is unavailable; if Inter is loaded, use font-display swap and do not block first paint on it. No analytics, no third-party embeds.

## Verify

Check each item before calling the page done:

1. At 1920 by 1000 the content starts at x 80px, the portrait is an 80px circle near y 104px, the headline is 48px over about 552px with muted tag tokens, and the right half of the screen is empty white.
2. The headline shows the literal opening tag, the colon-wave-colon shortcode, all four brace tokens, and the closing tag, none of them parsed or replaced.
3. Four project rows and two social rows each measure about 104px tall with 56px circular placeholders and text starting at x 160px; no dividers or card backgrounds appear.
4. Biography is 20px muted type on a 496px measure in five paragraphs; section labels are 16px muted with trailing colons.
5. On load, block one rises 40px and fades in with a spring settling near 650ms, block two follows at 100ms delay; nothing animates on scroll afterwards.
6. Hovering a row changes only the title colour, instantly, with no movement or background.
7. With prefers-reduced-motion emulated, the page appears in final state with no rise or fade.
8. At 390 by 844 the headline is 32px, there is no horizontal scrollbar, and every row and paragraph remains reachable in the same order.
9. In dark scheme the background is #000000, primary ink is #ffffff, and secondary ink is fifty percent white, with identical geometry.
10. Every link ends in .example, opens in a new tab, and no currency symbol, real brand, real city, or real person appears anywhere on the page.
11. With JavaScript disabled the full page is visible immediately, including the faint footer links, and keyboard focus outlines are visible on every link.
