---
title: Ledgerlane
sourceUrl: https://www.werk.pro/
siteType: Finance
author: tole
tags: finance, payroll, invoicing, minimal landing, splash page
---

# Ledgerlane

## Role

You are a front-end developer building a single, extremely restrained entry page for Ledgerlane, a fictional onchain finance platform for invoicing and payroll. Your job is fidelity to restraint: one centred brand mark, one call to action, one warm off-white field, and nothing else competing for attention. Treat empty space as a designed material, not as a gap waiting to be filled. Every measurement, colour, and timing in this specification is deliberate; where a value is described as not recorded, do not invent a substitute flourish to fill the silence.

## Goal

Produce a full-viewport splash page that does exactly one thing: it presents the Ledgerlane wordmark and offers a single button that takes the visitor into the product. There is no marketing copy, no feature tour, no navigation, and no footer. A visitor should understand within a second that this is a quiet doorway into an application, and the only decision on the page is whether to walk through it. The page must feel calm, warm, and confident at desktop and mobile sizes alike, with the composition optically centred and the button reachable by mouse, touch, and keyboard.

## Rules

- Build one page only. Do not add routes, sections, menus, or secondary pages.
- Use only the five measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, borders, gradients, or placeholder fills.
- The brand mark is a labelled placeholder box, not a drawn logo, not an icon font glyph, and not an external image. Label it clearly so a designer can swap in real artwork later.
- All names, copy, and links are fictional. The single outbound link points to a `.example` address. No real company, product, person, or place may be named anywhere on the page.
- Do not add any banner or notice bar, chat widget, newsletter form, social icons, or analytics notice of any kind.
- Do not add entrance animations, scroll effects, parallax, marquees, carousels, or decorative motion. The only motion on the page is the button's colour transition specified in §8A.
- Keep the document semantic: one `main` landmark, one top-level heading wrapping the brand mark, and one real anchor element styled as the button.
- Respect safe-area insets on notched devices exactly as specified in the layout section.
- The page must work with JavaScript disabled. Nothing on it may depend on a script to appear.

# Replica Specification

## §1 Palette and type

The palette is warm, pale, and deliberately narrow. Five colours carry the entire page:

- Page background and focus-ring offset: `#faf8f5`, a warm off-white with a faint cream cast. This colour fills the whole viewport edge to edge; there is no contrasting panel, card, or band anywhere.
- Foreground ink: `#14120e`, a near-black warmed with brown. It is used for the button label and would be the colour of any text, though the button label is the only visible text on the page.
- Primary fill: `#ddd49e`, a muted pale brass or straw tone. This is the resting background of the button and also the colour of the keyboard focus ring.
- Primary hover fill: `#9d8f4a`, a deeper olive-brass. The button background moves to this colour while the pointer hovers over it.
- Primary active fill: `#7f7239`, the darkest brass in the set. The button background moves to this colour while it is being pressed.

No other colours exist. There are no borders to colour, no divider lines, no shadows, no gradients, and no secondary text grey. If a state or element seems to need a sixth colour, the correct response is to remove the element, not to extend the palette. The placeholder brand box should be outlined or filled using only colours from this list, for example a transparent fill with a dashed outline in the foreground ink at low visual weight, with its label set in the same ink.

Typography is a clean, neutral grotesque sans-serif in the character of a modern neo-grotesque: even stroke weight, open apertures, unadorned letterforms, no display quirks. Use a system sans-serif stack or any neutral grotesque with that character; do not use a serif, a rounded sans, a condensed face, or a geometric display face. Only one text size appears on the page: the button label at 16px with a line height of 1.5 and a medium weight of 500. There is no headline, no body copy, no caption, and no small print, so no type scale beyond that single size should be defined for visible content. Letter spacing is normal; do not track the button label out or tighten it. Text rendering should be antialiased and the label should sit on a single line that never wraps.

## §2 Page frame and layout

The page is a single full-height column. The `main` element fills at least the full dynamic viewport height, so the composition stays centred even as mobile browser chrome shows and hides. Inside it, a vertical flex column centres its two children both horizontally and vertically: the brand mark first, then the button below it. Horizontal padding is 24px on each side, which keeps the composition clear of the screen edges on narrow devices without visibly affecting wide ones. Vertical padding is 40px at top and bottom, but each of those values is a floor rather than a fixed number: the top padding is whichever is larger, 40px or the device's top safe-area inset, and the bottom padding is whichever is larger, 40px or the bottom safe-area inset. On a notched phone in landscape or portrait, the content therefore never slides under the notch or the home indicator, while on ordinary screens the padding is a plain 40px.

There is no maximum content width, no container, and no grid, because there is nothing to contain: the two centred elements define their own widths. The page does not scroll at ordinary viewport sizes; its height is the viewport height. If an unusually short viewport forces overflow, the column should simply grow and scroll naturally rather than clipping the button. The background colour covers the full document so that overscroll areas show the same warm off-white rather than white.

## §3 Brand mark

The brand mark sits inside the page's single top-level heading, with the heading's default margin removed and balanced text wrapping enabled. The mark itself is a wide, short wordmark shape: 224px wide with its height following its natural aspect ratio, roughly a 3.8-to-1 width-to-height proportion, giving a rendered height of about 59px. It is centred horizontally as part of the column.

In this build the mark is a labelled placeholder box of exactly that footprint: 224px wide and about 59px tall, containing a short label such as "Ledgerlane wordmark placeholder" in the foreground ink. The placeholder must not imitate a real logo, must not contain a drawn symbol, and must keep the same box dimensions at every viewport size, including small phones, where 224px still fits comfortably inside the 24px side padding. The heading gives the page its accessible name; the placeholder's label serves as the text alternative, so a screen reader announces the brand rather than an unlabelled graphic. Do not scale the mark up on large monitors: the restraint of a modest 224px mark floating in a large field of off-white is the design.

## §4 Call to action

Below the brand mark, separated by a 40px top margin, sits the page's only interactive element: a single anchor styled as a button, labelled "Open workspace". It links to `https://app.ledgerlane.example/` and is a plain navigation link, not a form submit and not a script-driven control.

Its geometry is precise. Height is 48px. Minimum width is 176px, with 20px of horizontal padding inside, so the button is wider than its label requires and reads as a calm, generous target. The label is centred both ways using inline flex alignment. Corners are rounded with a 12px radius on all four corners. There is no border and no shadow in any state.

Its colours follow §1 exactly. At rest the background is the pale brass `#ddd49e` and the label is the warm near-black `#14120e`. On pointer hover the background deepens to `#9d8f4a`. While pressed, the background deepens further to `#7f7239`. The label colour never changes. Touch behaviour should use manipulation handling so taps register without the legacy double-tap zoom delay, and the tap highlight should not introduce any colour outside the palette.

Keyboard focus must be clearly visible without disturbing the layout. On focus-visible, remove the default outline and draw a 2px ring in the pale brass `#ddd49e`, offset by 2px from the button's edge, with the offset gap showing the page background `#faf8f5`. The ring follows the button's rounded corners. Focus that arrives by mouse click should not show the ring; only keyboard-style focus does.

## §5 States and interaction model

The complete interaction model fits in one paragraph, and that is intentional. A visitor can hover the button, press it, tab to it, and activate it. Nothing else on the page responds to input: the brand mark is not a link, there are no menus to open, no accordions, no toggles, no hover reveals, and no scroll-triggered changes. Pressing the button navigates away to the application address; there is no in-page confirmation, loading state, or transition screen specified, and none should be invented.

Because the page is a doorway, its states are limited to the button's resting, hover, active, and focus-visible appearances described in §4. There is no disabled state, no error state, no empty state, and no success state. If the destination is unavailable, that is the destination's concern; this page does not check, prefetch visibly, or announce anything.

## §6 Accessibility

The page has one landmark, one heading, and one link, and assistive technology should encounter them in that order. The heading contains the brand placeholder with its text label, so the page's identity is announced before the action. The link's text, "Open workspace", describes its purpose without relying on surrounding copy, of which there is none. The button's 48px height and 176px minimum width exceed minimum target-size guidance, and the 40px gap between the mark and the button prevents accidental activation. Colour contrast between the near-black label and each of the three brass backgrounds must be preserved by using the exact measured values; do not lighten the label or the fills. The focus ring described in §4 must remain visible against the off-white background. Motion sensitivity needs no special handling beyond the fact that the only animation is a brief colour fade, but honouring a reduced-motion preference by removing even that fade is acceptable and must not change any layout or colour. The page language should be declared, the document title should be the fictional brand name, and the viewport meta should allow normal scaling rather than locking zoom.

## §7 Metadata and document shell

The document shell is as spare as the visible page. The title is the fictional brand name alone. A theme colour matching the page background `#faf8f5` should be declared so mobile browser chrome blends with the page field. A canonical link and social sharing tags may point at the fictional `.example` address with the brand name as their title text; no sharing image is required, and if a placeholder is used it must be a labelled box in the same spirit as the brand placeholder rather than a photograph or illustration. A favicon, if supplied, should be a simple placeholder derived from the palette, not a copy of any real mark. No third-party scripts, fonts from a tracking CDN, chat loaders, or notice managers belong in the shell.

## §8A Motion Table

Motion on this page is a single colour transition. Everything else is still, and the stillness is part of the specification.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Pointer enters the button | Call-to-action background | Background colour fades from the resting pale brass to the deeper hover brass | 150ms | cubic-bezier(0, 0, 0.2, 1) |
| Pointer leaves the button | Call-to-action background | Background colour fades back from the hover brass to the resting pale brass | 150ms | cubic-bezier(0, 0, 0.2, 1) |
| Button is pressed | Call-to-action background | Background colour moves to the darkest active brass | 150ms | cubic-bezier(0, 0, 0.2, 1) |
| Button is released | Call-to-action background | Background colour returns toward the hover or resting brass | 150ms | cubic-bezier(0, 0, 0.2, 1) |
| Page load | Whole page | No entrance animation; content is simply present | not recorded | not recorded |
| Scroll | Whole page | No scroll-linked motion; the page does not scroll at ordinary sizes | not recorded | not recorded |
| Hover over brand mark | Brand placeholder | No change of any kind | not recorded | not recorded |
| Keyboard focus arrives | Call-to-action ring | Focus ring appears; no animated draw-in is specified | not recorded | not recorded |

Notes on the table: the transition applies to colours only, so the button does not scale, lift, cast a shadow, or shift position in any state. The 150ms duration and the ease-out curve above are the measured values for this transition; do not substitute a longer, springier, or bouncier timing. No keyframe animations exist on the page, no looping or ambient motion exists, and no element fades, slides, or scales in on load. On touch devices there is no hover, so the transition is simply not observed there; the pressed state still applies while a finger is down. Any motion not listed here does not exist and should not be added.

## Responsive

The composition is fluid by construction rather than by breakpoint. The column centres its two children at any width, the side padding stays at 24px, the brand placeholder stays 224px wide, and the button keeps its 48px height and 176px minimum width. No media-query breakpoints change the layout, type size, or spacing at tablet or desktop widths; a wide monitor simply shows more of the warm off-white field around the same centred pair. This was confirmed at a 1440 by 900 desktop viewport and a 390 by 844 mobile viewport, where the only difference was the size of the surrounding empty field and the absence of hover on touch. Tablet behaviour is breakpoint-inferred from that fluid construction rather than separately observed: expect the identical centred composition with intermediate amounts of empty space, and do not introduce a tablet-specific layout. On very short viewports, such as a phone in landscape, the 40px vertical padding floors and safe-area insets still apply and the page may scroll slightly; the button must never be clipped or overlapped. On very narrow viewports below about 272px, the 224px mark plus side padding reaches the screen edges; allow the placeholder to shrink proportionally rather than causing horizontal scrolling, while keeping the button at its minimum width for as long as it fits.

## What does not exist

To protect the restraint of the design, the following are explicitly absent and must not be added: a navigation bar or menu; a footer; headline or body marketing copy; feature lists, pricing, testimonials, logos of customers, or statistics; screenshots or product imagery; illustrations, photography, video, or background patterns; a sign-up or email capture form; secondary links of any kind, including help, legal, or social links; a language switcher; a theme toggle; search; breadcrumbs; and any banner, popup, modal, toast, or notice bar. There is no second page in this build, no loading screen, and no error page. If a future version needs any of these, it is a different design, not an extension of this one.

## Build

Build the page as a single static document with embedded or linked styles; no framework, bundler, or script is required, and the page must render identically with scripting disabled. Structure it as a `main` element containing an `h1` that wraps the labelled brand placeholder box, followed by the single anchor. Style the column with flexbox, centre alignment on both axes, full dynamic viewport height, 24px horizontal padding, and vertical padding computed as the larger of 40px and the corresponding safe-area inset. Define the five palette colours once as custom properties and reference them everywhere, including the focus ring and its offset. Set the button's transition to colours only, 150ms, with the ease-out curve from §8A. Keep the stylesheet short enough to read in one sitting; if it grows beyond what the two elements need, something has been added that should not exist. Use a neutral grotesque system sans stack at 16px, weight 500, line height 1.5 for the label, and antialiased rendering. Give the document the fictional brand as its title, declare the theme colour, and point the anchor at the `.example` application address.

## Verify

Check the finished page against each of these points before calling it done:

1. At a desktop viewport around 1440 by 900, the brand placeholder and button sit centred as a pair, surrounded by uninterrupted warm off-white, with no scrollbar.
2. At a mobile viewport around 390 by 844, the same pair is centred, the mark is still 224px wide, and the button is fully visible above the home-indicator area.
3. The placeholder box measures 224px wide and about 59px tall, is clearly labelled, and contains no drawn logo or external image.
4. The button measures 48px tall and at least 176px wide, with 12px corner radius, 20px side padding, and a 40px gap above it.
5. Resting, hover, and pressed backgrounds match the three brass values in §1 exactly, and the label colour never changes.
6. Hovering fades the background over 150ms with the specified ease-out curve, and the button does not move, scale, or gain a shadow.
7. Tabbing to the button shows the 2px brass ring offset by 2px; clicking it with a mouse does not leave a ring behind.
8. Only the five measured colours appear anywhere in the rendered page and stylesheet.
9. There is exactly one heading, one landmark, and one link; a screen reader announces the brand, then the action.
10. No navigation, footer, copy blocks, forms, banners, or secondary links exist anywhere in the document.
11. The page renders identically with JavaScript disabled and makes no third-party requests.
12. On a notched device or with simulated safe-area insets, content clears the notch and home indicator while keeping at least 40px of vertical padding.
13. Reduced-motion settings, if honoured, remove only the colour fade and change nothing else.
14. The single outbound link points to the fictional `.example` address, and no real brand, person, or place is named anywhere.
