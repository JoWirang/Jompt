---
title: Velmara — Business Branding Studio
sourceUrl: https://asketic.com/
siteType: Agency & Studio
author: tole
tags: branding, agency, minimal, typography, portfolio
---

# Velmara — Business Branding Studio

## Role

You are a front-end developer building a single-page homepage for a fictional business-branding studio called Velmara. The page is almost entirely typography on white: a fixed translucent header, a two-word discipline statement with a contact column, two enormous grey-to-black choice links ("Create a New Brand" and "Upgrade Your Existing Brand"), one full-width featured project film, an "All Work" row, and a very large footer that repeats the invitation and then lists contact details, social and legal links, seventeen services, and seven industries in small text. Every photograph, film frame, logo, and icon is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a confident, ascetic branding studio that lets scale and restraint do the persuading. There is no hero photograph, no gradient, no card grid, and no colour beyond black, white, mid-grey, and a single pure-red hover flash. The visitor reads the discipline ("Business Branding") in small text, sees telephone, email, and address immediately, and is then confronted with two choices set at roughly 90px: the first line of each choice is grey, the second line and its arrow are black, and hovering turns the grey line black, pushes the arrow 10px right, and flashes the whole line red. Below, one wide 16:9 project film carries the only imagery on the page, captioned with a project name and a one-line grey description. The footer is deliberately oversized in content but quiet in styling: a huge "Ready to work on your brand?" invitation, then dense small-text columns separated by hairlines. Success means the page feels stark, editorial, and expensive through whitespace, hairline rules, and precise 200–300ms hover feedback, with slow fades and line-draws on load and scroll.

## Rules

- Fictional content only. The studio is "Velmara"; its featured project is "Solmere", a fictional coastal retreat brand. Invent every project, service description, address, person, and place. Do not use any real studio, real client, real publication, or real product name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[VIDEO PLACEHOLDER — 16:9 brand film still, pale coastal architecture, slow pan]`, `[ICON PLACEHOLDER — account outline icon]`, `[ICON PLACEHOLDER — shopping bag outline icon]`. Placeholder boxes may carry a subtle neutral gradient so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `hello@velmara.example` and `https://velmara.example/work`. Never show a real-looking phone number; write `+00 0000 0000`. The fictional address is "14 Linen Street, North Quay" with no real postcode.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation. Nothing overlays the page on load except the fixed header described in §2.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed geometric-humanist grotesque sans, or a system equivalent.
- Colour is restricted to the measured palette in §1. Do not invent accent colours; red appears only as a hover state, never as a resting fill, badge, or background. Intermediate tones come from opacity over white or black.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The two giant choice links are the primary conversion path. They must remain plain text links with an arrow glyph, never buttons, cards, or pill shapes.
- Keep the page to one column of full-width bands separated by 1px hairlines. Do not add testimonial carousels, logo walls, statistics counters, pricing tables, or FAQ accordions; none exist here (see "What does not exist").

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- `#000` — primary text, hairlines, filled pill buttons, arrow glyphs.
- `#fff` — page background and text on black; the fixed header uses white at 80% opacity over the page.
- `#909090` — the resting grey of the first line of each giant choice link, small grey labels, and the project caption description.
- `#ff0000` — pure red, hover only: the giant choice line and large contact links flash red on hover; never a resting colour.
- `#f1f1f1` — white-smoke, the footer background; the only coloured band on the page, separating the footer from the white body.
- `#333` — secondary body text where pure black would be too hard, for example dense footer small print.
- `#ddd` — light hairline grey for secondary dividers inside overlays such as the cart drawer.

Type is a single geometric-humanist grotesque sans throughout: clean apertures, even stroke, neutral terminals, no serif anywhere. Headings are regular weight (400), never bold, with tight tracking of about -1px at display size and -0.01em in smaller headings. Display headings measure 5.625rem (90px) with a 5.625rem line-height, tightening to a 5.4rem line-height for the black second line of each giant choice; a 92px/92px variant exists for the largest statement. Body text is 16px/20px. Regular descriptive text is 1.125rem (18px) on a 1.4rem line-height. Navigation links are 1.2rem on a 1.2rem line-height. Small labels and footer links sit at 1rem–1.125rem. Corners are square everywhere except pill buttons, which use a 200px radius, and the circular cart-count badge at 99px. Layout gutters are percentage-based: 1% each side in the header on desktop, 3% on smaller screens, and about 5% global page padding for content bands. Vertical rhythm is generous: the hero band carries roughly 10rem of top margin and 8rem of bottom margin on desktop.

## §2 Fixed header

A fixed header spans the full width at the top, minimum height 4.5rem (4rem on smaller screens), background white at 80% opacity so content scrolls faintly beneath it, no shadow and no visible bottom border at rest. Inside, a two-column grid: left, the lowercase wordmark "velmara" as a text logo at about 1.2rem; centre-right, a centred row of five navigation links — Services, Work, Studio, Podcast, Store — each 1.2rem with 0.4rem left and 1rem right margin, 0.2rem vertical padding, and a transparent 1px bottom border. On hover the border becomes solid black over 200ms, producing an underline that grows in place rather than shifting layout. At the right end sit an outlined pill button "Get Started →" (transparent fill, 1px black border, 200px radius, 0.35rem by 1.5rem padding, 1rem text) that fills black with white text on hover over 300ms with a `cubic-bezier(.25,.46,.45,.94)` ease, plus two small outline icon links — account and shopping bag — each a labelled icon placeholder, the bag carrying a tiny count badge showing "0". On tablet and phone widths the link row collapses behind a menu button; opening it reveals a full-width panel of very large white links (about 4.2rem on tablet, 3.3rem on phone) with contact details beneath, animated over 400ms (see §8A).

## §3 Hero statement and contact column

Below the header, after roughly 10rem of top space, a two-column hero band (equal columns, 16px gap) opens with a 1px black hairline that draws itself from 0% to 100% width on load. The left column holds the discipline statement "Business Branding" set at 2rem (32px) on a 36px line-height over two lines — deliberately under-scaled against the 90px choice links in the right column, so the page reads as a label first and a headline second. Beneath it, about 3rem lower, sits a contact block: three rows, each a two-column grid of a 5rem label column and a 20rem value column, baseline-aligned. Rows are "Tel / +00 0000 0000", "Email / hello@velmara.example", and "Address / 14 Linen Street, North Quay", labels in grey small text, values in black regular text, each value a link whose underline disappears on hover over 200ms. The three rows fade and rise into place late in the load sequence, starting 10px, 10px, and 20px below their resting positions respectively (see §8A). The right column, offset about 2.5rem from the top of the band, holds the two giant choice links described in §4. There is no hero image, no sub-headline paragraph, and no scroll indicator.

## §4 The two giant choice links

The centrepiece is two stacked full-width text links, each two lines at display size. The first reads "Create a" in grey (`#909090`) on line one and "New Brand →" in black on line two; the second reads "Upgrade Your" in grey and "Existing Brand →" in black. A 1px black hairline sits above the second link, with about 1rem of space above it and 4rem below the pair before the project section. Each line is regular weight, 90px with a 5.4rem line-height for the black line, tracking tightened by about -1px, and the arrow is the same size as the text, offset 10px from the last word. Hover behaviour is the signature interaction of the page and has three simultaneous parts: the grey first line turns black, the whole inner line flashes pure red (`#ff0000`), and the arrow translates 10px to the right over 300ms with `cubic-bezier(.25,.46,.45,.94)`. On load, each grey line simply fades in, while each black line with its arrow fades in sliding from 20px to the left of its resting position, and the hairlines draw from 0% width. The links point to fictional destinations such as `https://velmara.example/create-a-new-brand` and `https://velmara.example/upgrade-your-existing-brand`. Nothing else competes with them: no supporting copy, no icons, no thumbnails.

## §5 Featured project film

Directly below the choice links, a single featured project occupies the full content width. The media area is a 16:9 frame (56% top padding) containing a labelled video placeholder: `[VIDEO PLACEHOLDER — 16:9 brand film, pale stone retreat architecture at dawn, slow lateral pan, muted loop]`. The film is muted, looping, and autoplays when it enters the viewport; a poster frame sits above it and fades out over 500ms with an ease curve once playback begins, so there is never a black flash. Corners are square, with no border, shadow, or play button. Beneath the frame, a caption row: the project name "Solmere" in black regular text at 24px, and beside it the description "A discreet coastal retreat brand" in grey (`#909090`) at 1.125rem on a 1.125rem line-height. No pagination control is visible. The project item rises into view with a 300ms ease slide-up reveal (see §8A). Only one project is shown on the homepage; do not build a grid of project cards.

## §6 All Work row and back-to-top

Below the featured project, after a large 15rem gap, a full-width row holds "All Work" on the left at 1rem with a right-pointing arrow glyph offset 5px, and a lone "↑" back-to-top link on the right. The row is a flex line with space between, about 0.2rem of bottom padding. Hovering "All Work" nudges its arrow 2px to the right over 200ms with `cubic-bezier(.25,.46,.45,.94)`; a mirrored variant nudges a back arrow 2px left. The "↑" link returns the visitor to the top of the page; its scroll behaviour duration is not recorded. This row is the only route from the homepage into the full portfolio, so keep it plain and unadorned — no thumbnail strip, no count of projects, no filter chips.

## §7 Footer invitation

The footer sits on the white-smoke (`#f1f1f1`) background with 1% side padding. Its top block is about 40vh tall, flexing the invitation and button apart, closed by a 1px black bottom border. The footer opens with the invitation repeated at display scale as a plain black two-line heading, "Ready to work / on your brand?", followed by the filled black pill button "Get Started →" whose arrow nudges 2px right on hover over 200ms. Beneath, the contact block repeats in full — Tel, Email, Address in the same 5rem/20rem label-value grid — because the studio treats contact details as content, not boilerplate. Two further label-value groups follow: "Social" with Instagram, LinkedIn, TikTok, Facebook, and X as plain text links, and "Legal" with Privacy Policy and Cookie Policy text links. All footer links are small (1rem–1.125rem), black, with underlines that vanish on hover over 200ms; large contact links flash red on hover, matching the hero. Social links point to fictional `.example` addresses only, for example `https://velmara.example/social/instagram`.

## §8 Footer service and industry index

The deepest part of the footer is an index, set as two label-and-list groups in a grid of a 5rem label column and an 80% list column, with about 2rem of top margin per group. The "Services" group lists seventeen items as small text links in a flowing multi-column arrangement: Brand Consulting, Brand Strategy, Naming, Design Direction, Visual Identity, Brand Guidelines, Communication Materials, Design Systems, Packaging Design, Signage & Environmental Graphics, Motion Graphics, 3D Visuals, Editorial Design, Exhibition Design, Website, Data Visualizations, and Video. The "Industries" group lists seven: Design & Architecture, Digital Services, Food & Drink, Industrials & Transportation, Lifestyle & Leisure, Organizations & Government, and Technology & Science. Each item has about 0.2rem–0.25rem of top padding and transitions over 200ms on hover, gaining or losing its underline without moving. The page closes with a single small line, "© velmara", left-aligned, with generous space above it. There is no newsletter field, no sitemap columns with headings in bold, and no awards row.

## §9 Cart drawer and menu states

Two overlay states exist and should be built as quiet, functional panels. The cart drawer slides over a dimmed backdrop (black at about 80% opacity) as a white panel between 320px and 480px wide, full height, with a soft shadow (`0 5px 25px` black at 25% opacity), a "Your Cart" heading, an empty-state line "No items found.", a subtotal row showing "$0", and a black pill "Continue to Checkout" button; quantity controls use small plus/minus icon placeholders. The mobile menu state replaces the header link row with the large white links described in §2 plus the contact block beneath. Neither overlay uses colour, imagery, or promotional copy. Opening and closing durations for the cart drawer are not recorded; the menu icon uses the recorded 400ms inOutQuint and the panel the recorded 400ms ease. Focus must be trapped in whichever overlay is open, and Escape must close it.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Load (800ms delay) | Hero top hairline | Width draws 0% → 100% | 900ms | outQuad | JS literal |
| Load (900ms delay) | "Business Branding" label | Fade opacity 0 → 1 | 1000ms | outQuad | JS literal |
| Load (1000ms / 1300ms delay) | Grey first line of each giant choice link | Fade opacity 0 → 1 | 500ms | outQuad | JS literal |
| Load (1100ms / 1400ms delay) | Black second line + arrow of each choice link | Fade in while sliding from -20px horizontal offset | 500ms | outQuad | JS literal |
| Load (1100ms delay) | Hairline between the choice links | Width draws 0% → 100% | 700ms | outQuad | JS literal |
| Load (1200ms delay) | Border above second choice link | Border colour transparent → black | 500ms | outQuad | JS literal |
| Load (1500ms / 1600ms / 1700ms delay) | Contact rows (Tel / Email / Address) | Fade in while rising from +10px / +10px / +20px | 500ms | outQuad | JS literal |
| Load (2200ms delay) | Featured project section | Fade in while rising from +40px | 700ms | outQuad | JS literal |
| Load (0–1200ms staggered delay) | Header wordmark, nav links, pill button, icons, cart | Fade opacity 0 → 1 in sequence, 100–200ms apart | 700ms (1000ms for pill button) | outQuad | JS literal |
| Hover | Giant choice link arrow | Translates 10px right | 300ms | cubic-bezier(.25,.46,.45,.94) | CSS transition |
| Hover | Giant choice link grey line | Colour grey → black; inner line flashes red | not recorded | not recorded | CSS hover rule |
| Hover / load | Navigation link | Transparent underline → solid black underline; opacity fade | 200ms | ease | CDP rendered + CSS transition |
| Hover | Header "Get Started" pill button | Transparent fill → black fill, white text; arrow nudges 2px right | 300ms | cubic-bezier(.25,.46,.45,.94) | CDP rendered + CSS transition |
| Hover | Footer filled pill button | Arrow nudges 2px right | 200ms | cubic-bezier(.25,.46,.45,.94) | CSS transition |
| Hover | "All Work" arrow | Translates 2px right (back variant 2px left) | 200ms | cubic-bezier(.25,.46,.45,.94) | CSS transition |
| Hover | Footer and index links | Underline appears/disappears; large contact links flash red | 200ms | ease | CDP rendered + CSS transition |
| Scroll into view | Featured project film poster | Poster fades out once muted loop starts playing | 500ms | ease | CDP rendered + CSS transition |
| Scroll / load | Featured project item | Slide-up reveal | 300ms | ease | CDP rendered |
| Click | Mobile menu button | Hamburger lines move/rotate into a cross, middle line fades; panel transform opens/closes | 400ms | inOutQuint (icon); ease (panel) | CDP rendered (panel) + JS literal (icon) |
| Click | "↑" back-to-top | Returns to page top | not recorded | not recorded | Markup link |

## Responsive

Breakpoints measured at 991px, 767px, and 479px. At or below 991px the hero band stacks to one column, the left statement column takes about 30vh, display type steps down to 4.1rem on a 4.8rem line-height, the header gutters widen to 3%, and the navigation collapses behind the menu button with 4.2rem white links. At or below 767px the statement column shortens to about 20vh, the contact grid narrows to a 16% label column and a 14.25rem value column, and footer service groups use a 15%/85% split. At or below 479px display type steps down again to 2.2rem on a 2.2rem line-height, menu links shrink to 3.3rem with a 3% left margin, the hero top margin reduces from 10rem to 5rem, and the choice links keep their two-line grey/black structure with the arrow still inline. The 16:9 project frame, hairline separations, and pill buttons keep their proportions at every width; nothing becomes a card, carousel, or horizontal scroller on mobile.

## What does not exist

- No hero photograph, hero video, or background image behind the headline.
- No cookie banner, consent dialog, or privacy prompt of any kind.
- No testimonial, review, rating, or client-logo wall.
- No statistics counters, awards list, or press mentions.
- No pricing, packages, or plan comparison.
- No FAQ accordion, blog feed, or newsletter signup field.
- No project grid or filterable portfolio on the homepage — one featured project only.
- No chat widget, sticky call-to-action bar, or exit-intent popup.
- No gradient, drop shadow on content, rounded card, or coloured section band.
- No serif typeface, italic display type, or bold headline weight.

## Build

Build a single static page with semantic landmarks: a fixed header with nav, a main element containing the hero statement band, the two choice links as large anchor elements, the featured project figure with caption, and the All Work row, then a footer with the invitation, contact/social/legal groups, and the services/industries index. Use one grotesque sans stack by character only, CSS custom properties for the seven palette values, and percentage gutters (1% header, about 5% content) with the three measured breakpoints. Implement load reveals with an intersection observer or load class that animates opacity, translate, and hairline width from the recorded initial states; where the Motion Table says "not recorded", pick a calm value (for example 600–900ms) and comment it as an estimate. The project film is a muted looping placeholder frame with a poster layer fading out over the recorded 500ms ease. Keep all links fictional `.example` addresses, all media labelled placeholders, and the red strictly hover-only. The cart drawer and mobile menu are the only overlays; both must be keyboard accessible with visible focus and Escape-to-close.

## Verify

Check at 1440px and 390px widths: the header stays fixed with its translucent white background; the discipline label is small while the choice links are roughly 90px on desktop and 2.2rem on phone; each choice link shows a grey first line, black second line, and an arrow that moves exactly 10px right on hover while the line flashes red; hairlines draw on load and contact rows rise in sequence; the project frame holds 16:9 with its poster fading over 500ms; "All Work" and pill-button arrows nudge 2px; navigation underlines appear over 200ms without layout shift; the footer lists seventeen services and seven industries in small text; no cookie banner, real brand name, real address, or non-`.example` link appears anywhere; and every motion duration in code either matches the §8A table or is commented as an estimate where the table says "not recorded".
