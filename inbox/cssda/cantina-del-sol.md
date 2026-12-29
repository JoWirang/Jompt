---
title: Casa Brasa Verde — Playful Mexican Kitchen
sourceUrl: https://cantinadelsol.it
siteType: Restaurant & Hospitality
author: tole
tags: restaurant, mexican, playful, illustration, booking
---

# Casa Brasa Verde — Playful Mexican Kitchen

## Role

You are a front-end developer recreating a joyful, illustration-led restaurant homepage. Build a single-page site for a fictional Mexican kitchen, with oversized display type, hand-drawn-feeling decorative shapes, a horizontal photo strip, an award story, and a loud booking call to action.

## Goal

Recreate the layout, hierarchy, colour system, typography character and measured motion of the reference homepage, using entirely fictional branding and copy. The page should feel warm, festive and slightly chaotic in a controlled way: cream ground, deep brown ink, chilli red and lime accents, giant stacked words, and small illustrated shapes that jitter in stepped loops.

## Rules

- Use only the fictional name, copy, people, places and contact details given here. Invent nothing that resembles a real business.
- All photography and illustration is a labelled placeholder box (for example "Placeholder: dining room, warm light"). Never hotlink or fetch external media.
- Links and email addresses use the `.example` suffix only, for example `https://book.casa-brasa-verde.example` and `hola@casa-brasa-verde.example`.
- Use only the measured hex values listed in §1. Do not introduce additional hex colours.
- Describe type by character only; do not name any proprietary typeface.
- Do not build a cookie banner, consent dialog, marketing popup, or page loader overlay.
- Motion timings come only from the measured table in §8A. Anything not listed there is not recorded; do not invent millisecond values.
- Keep the page fully usable with JavaScript disabled: content must not depend on scroll animations to become visible.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Warm cream ground: `#FFECD5`
- Deep cocoa-brown ink for headings and body emphasis: `#593434`
- Near-black maroon for the darkest surfaces and footer text: `#230000`
- Bright chilli red for buttons, borders and highlights: `#FF3D3D`
- Lime green for illustrated foliage and pepper shapes: `#A6D853`
- Saturated signal red used inside illustrations: `#EE0019`
- Dusty pink for soft illustrated shapes and secondary surfaces: `#E0ADAD`

White may be used only as plain white text on coloured shapes; express it as a keyword, not an extra hex value.

Type character:

- Display face: a chunky, condensed, all-caps poster sans with tight letterforms and a slightly hand-cut, sign-painted feel. Used for the hero name, section headlines, buttons and the footer name. Line-height is very tight, around 0.85, so stacked lines nearly touch.
- Text face: a clean humanist sans for paragraphs, navigation and small labels, regular weight with medium-weight emphasis.
- Small labels are uppercase, letter-spaced, around 12–14px.
- The hero and footer display words scale with viewport width (roughly 23vw on small screens, 24vw on large screens), so the name always spans nearly the full width.

## §2 Announcement bar and navigation

A slim announcement bar sits at the very top on the cream ground, about 50px tall on mobile and 30px from the tablet breakpoint up. Left-aligned small text reads "NEW: online booking is open" with "online booking" as an underlined link to `https://book.casa-brasa-verde.example`. A small × button at the right dismisses the bar.

Below it, a fixed header row: a circular illustrated logo mark centred at the top (a smiling pepper character inside a ring, drawn as a labelled placeholder), a "Menu" pill toggle with a small circle icon, and a language switcher showing "EN" underlined. On scroll down the header fades out; scrolling up brings it back. Opening the menu reveals a full overlay list — Home, The Kitchen, Menu, Book, Contact — in large display type, with a "Close" label replacing "Menu". The language switcher opens a small centred list (EN / ES) over a dimmed overlay. Keep both overlays keyboard-dismissible and focus-trapped in spirit; exact overlay choreography beyond the measured fades in §8A is not recorded.

## §3 Hero

The hero fills the first viewport height. The restaurant name is stacked in three giant display lines — "CASA", "BRASA", "VERDE" — in cocoa-brown, each row full width, the last row wrapping on mobile and spreading space-between on desktop. Around the words, scatter small illustrated placeholder shapes: a chilli pepper near the top, leaves, a sun-like badge, stars and squiggles in lime, signal red and dusty pink. Several shapes carry the stepped jitter loop from §8A.

At the bottom of the hero, a centred "Scroll down" cue: a small downward arrow icon and uppercase 12px text over an irregular blob shape. Beside it, a short welcome line in the text face: "Welcome to Casa Brasa Verde — dive into a one-of-a-kind culinary experience and discover true Mexican cooking." Keep generous empty cream space; the type and shapes are the decoration.

## §4 Intro statement

A large statement section on cream: a small uppercase eyebrow, then a big display-font paragraph at tight line-height, roughly: "AUTHENTIC MEXICAN COOKING — every day we serve traditional dishes made with passion, always-fresh ingredients and true flavour." Emphasised words may switch to chilli red. Below, an outlined pill button "Discover the kitchen" (chilli-red border and text, fully rounded, generous padding) with a duplicated label layer for the hover roll described in §8A. The text block is capped near 93% width on larger screens and about 86–90% on mobile.

## §5 Photo strip

A full-bleed horizontal strip of eight tall portrait photo placeholders (labelled, for example "Placeholder: tacos on a ceramic plate", "Placeholder: chef tossing a pan", "Placeholder: colourful dining room", "Placeholder: margarita glasses", "Placeholder: market vegetables", "Placeholder: churros with chocolate", "Placeholder: tiled wall detail", "Placeholder: friends sharing plates"). Each panel keeps a portrait aspect ratio near 1 : 1.45. Panel width is about 73% of viewport width on mobile, 54% from the tablet breakpoint, and 36% from the desktop breakpoint, with a 10px gap, so the strip always overflows and invites sideways scrolling or drag. Images use cover fitting. Whether the strip auto-scrolls, drags, or is scroll-driven was not established by rendered capture: implement native horizontal scrolling with snap, and record any auto-motion as not recorded.

## §6 Award story

A two-part section. First, an oversized display headline, right-aligned on the first row: "WINNER OF THE GOLDEN TACO AWARD 2025", with small illustrated shapes flanking the rows. Then a text column: "Since 2022 we have been part of an international guide that celebrates restaurants sharing the food culture of Mexico." A large year numeral "2025" anchors the composition. Below, a second statement paragraph: "Casa Brasa Verde is a restaurant for everyone, where care and quality in every ingredient create a unique experience that will win you over." Follow with an outlined pill button "Discover the menu". On desktop the section becomes a row layout with a large bottom margin (about half the viewport height) before the next section; on mobile everything stacks.

## §7 Booking call to action and footer

A centred closing section: three illustrated placeholder shapes (for example a churro stack, a lime wedge, a smiling pepper) arranged around a giant display headline "BUEN PROVECHO!" in cocoa-brown, then a filled pill button "Book now" in chilli red with cream text, linking to `https://book.casa-brasa-verde.example`. The button label uses the same duplicated-layer roll on hover as the outline buttons.

The footer repeats the giant stacked name "CASA / BRASA / VERDE" at the same viewport-scaled size, with a small logo mark and social icons (labelled placeholders) in the title zone. Below: phone "+00 000 000 0000", email `hola@casa-brasa-verde.example`, a language switcher (EN / ES), and a legal line "CASA BRASA VERDE S.R.L. — fictional example business" plus "Privacy Policy" and "Credits" links pointing to `.example` addresses. Do not include any cookie-preferences control.

## §8A Motion Table

Measured by rendered CDP capture at 1440×900 (desktop) and 390×844 (mobile); both passes loaded fully and produced genuine animation events (79 started on desktop, 63 on mobile, excluding cancellations; no loader, spinner or consent artifacts). Rows below are measured CDP rows only.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Continuous loop | Illustrated shape outlines (SVG paths, 12 observed per viewport) | Stepped transform jitter, infinite | 800ms, infinite | steps(1) per keyframe |
| Continuous loop | Illustrated shape inner images (12 observed per viewport) | Stepped transform jitter, offset start, infinite | 800ms, infinite, 200ms delay | steps(1) per keyframe |
| Scroll direction | Fixed header | Opacity fade out scrolling down, fade in scrolling up | 300ms | ease |
| Menu toggle click | Announcement bar | Opacity fade | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Menu toggle click | Header logo | Opacity fade, delayed start | 400ms, 250ms delay | ease |
| Menu toggle click | Menu toggle icon and open/close labels | Transform roll/rotate between states, delayed start | 420ms, 200ms delay | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover (desktop) | Pill button content and background layer | Transform and opacity roll | 420ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover (desktop) | Pill button duplicated label layer | Transform and opacity roll, delayed start | 420ms, 200ms delay | cubic-bezier(0.215, 0.61, 0.355, 1) |

Interrupted reversals were also observed (header opacity transitions completing in roughly 11–12ms when scroll direction flipped mid-fade, and a button hover-out completing in roughly 212ms); these are remaining-time remnants of the rows above, not separate declared durations. Everything else — hero entrance order, photo-strip behaviour, shape parallax, language-overlay choreography, page transitions — is not recorded. Do not invent values for them. Honour `prefers-reduced-motion` by disabling the jitter loops and reveal transforms.

## Responsive

Measured breakpoints in the stylesheet cluster at 375px, 640px, 768px, 1024px, 1280px, 1440px and 1536px, with 768px and 1024px carrying most layout changes.

- Below 768px: announcement bar 50px tall; hero name about 23vw with the last row wrapping; photo panels about 73vw wide; statement text about 86–90% width; award and footer sections stack; header logo offset smaller.
- From 768px: announcement bar 30px; photo panels about 54vw; statement text up to about 93% width.
- From 1024px: hero name about 24vw, last row on one line spread space-between; photo panels about 36vw; award section becomes a row with a half-viewport bottom margin; buttons grow (filled-button label up to about 32px); footer padding increases.
- Rendered capture completed at both 1440×900 and 390×844 (see §8A for measured motion); the layout rules above remain stylesheet-derived.

## What does not exist

- No cookie or consent banner, and no marketing popup, in the replica.
- No page-loader overlay, spinner, or splash screen.
- No online ordering, cart, checkout, or account area; booking is an external `.example` link only.
- No menu page, price list, or dish catalogue on this homepage — only the two "discover" buttons.
- No testimonial carousel, blog, newsletter form, or map embed on the homepage.
- No dark mode; the cream ground is constant.

## Build

Build one static page with semantic landmarks: header, main with hero, statement, photo strip, award, and call-to-action sections, then footer. Use CSS custom properties for the seven palette values and the shared easing curve. Implement the jitter loops with keyframes and step-end timing, the button label roll with a duplicated span inside an overflow-hidden pill, and the header hide-on-scroll with a small scroll-direction listener. The photo strip is a native horizontal scroller with snap points. Menu and language overlays are simple toggled panels with the measured 420ms fade. All media is labelled placeholder boxes with aspect-ratio preserved; no external assets, fonts, or scripts are fetched.

## Verify

- The fictional name appears in hero and footer at viewport-scaled size; no real-world brand, place, or person is named anywhere.
- Exactly the seven listed hex values appear in the stylesheet; no other hex colour is present.
- Every link and email uses `.example`; no external media is loaded.
- Buttons roll their label on hover over 420ms; illustrated shapes jitter in 800ms step-end loops; header fades on scroll direction over 300ms.
- At 390px wide the hero stacks without overlap, the photo strip scrolls sideways, and text remains readable; at 1440px the last hero row spreads across the full width.
- With reduced motion enabled, loops and reveals are disabled and all content is visible.
- No cookie banner, popup, or loader appears at any point.
