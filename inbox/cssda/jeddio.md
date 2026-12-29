---
title: Larkspur Systems
sourceUrl: https://jeddio.com
siteType: Tech & SaaS
author: tole
tags: business-tools, white-blue, light-headline, news-cards, corporate-homepage
---

# Larkspur Systems — Simple Business Tools Homepage

## Role

You are a senior front-end engineer rebuilding, from scratch, the homepage of a fictional small business-software company called **Larkspur Systems**. The reference is a plain, conventional corporate homepage: a white sticky header with a logo at the left and a short menu, a wide white hero with a very light, large headline on the left and a photograph on the right, a blue call-to-action button, a small row of blue icon links, then a pale news band introducing three article cards with thumbnail images, titles and short excerpts, and finally a dark charcoal footer with link columns and a credits line. Nothing on the page is avant-garde; its character comes from restraint, generous white space, one confident blue, and light-weight headline type. Every name, product, article and sentence in your build is the fictional copy supplied here. Do not copy any real company name, product name, article title, address, email or sentence from anywhere else; if a detail is not specified, invent neutral placeholder content in the same register or omit it.

## Goal

Produce one self-contained, production-quality homepage that reproduces the structure, proportions, palette, typography scale and quiet motion character described below, at desktop (1440×900) and mobile (390×844) sizes. The page should read in under ten seconds: what the company builds, one button to learn more, and the three most recent announcements. Keep the layout in normal document flow with a centred content column, hairline separators, square-cornered cards and a dark footer. Do not add hero video, carousels, parallax, gradient meshes, glassmorphism, dark-mode toggles, chat widgets or any section that is not specified here.

## Rules

- Use only the fictional brand, product names, people, copy and contact details in this specification. Contact links use `.example` addresses only, for example `hello@larkspur.example` and `https://larkspur.example/contact`.
- Media are labelled placeholder boxes, never hotlinked photographs: each box carries a short caption such as "Placeholder — team building a business app" in small grey type centred on a pale grey field, with the aspect ratio stated in its section.
- No cookie banner, consent dialog, newsletter popup, age gate or notification bar of any kind is built or replicated.
- Colour values are limited to the measured palette in §1; do not introduce additional brand colours. Type is described by character only — choose a humanist sans-serif stack available on the system.
- Motion uses only the measured timings in §8A. Anything marked "not recorded" is implemented either not at all or as an instant state change; never invent a duration for it.
- Keep semantic landmarks: one `header`, one `main`, one `footer`, a single `h1`, article cards as `article` elements, and visible focus styles on every link and button.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, used everywhere and nowhere else):

- Paper white `#fff` — page background, header background, card background, footer text.
- Charcoal ink `#313131` — body text, header text, footer background.
- Primary blue `#1e73be` — call-to-action button, icon glyphs, text links, hover accents.
- Bright blue `#4799e2` — button hover and focus background.
- Pale panel `#f7f8f9` — news band and alternating section wash.
- Hairline grey `#eceeef` — card borders, header bottom border, separators.
- Update grey `#E7E9EB` — the wide update strip behind the news introduction.

Mid-grey secondary text (excerpts, captions, footer small print) is a neutral grey between charcoal and the hairline tone; describe it in words in code comments rather than adding another measured value, and keep it clearly lighter than the body ink. There are no gradients in the design; every surface is flat.

Typography character: a humanist sans-serif with open apertures and a friendly, slightly rounded feel, in the family of classic corporate web sans-serifs. Headlines are light weight (around 300) and large; the hero headline measures about 55px on desktop with line-height near 1.15 and no letter-spacing tricks. Section headings sit around 28–34px, also light. Article titles are medium weight (around 500), roughly 20–22px, charcoal, turning blue on hover. Body copy is regular weight, 15–16px, line-height about 1.6, charcoal on white. Small labels, dates and footer text run 13–14px. Buttons use regular weight, sentence case, about 15px, white on blue. Nothing is uppercase except possibly tiny footer column labels; there is no display serif, no monospace and no condensed face anywhere.

Layout constants: content column centred with side padding of about 5% of the viewport on desktop; hero text column roughly 40% wide with the image column taking the remainder; vertical rhythm built from large blocks — hero padding in the 72–110px range, section padding 56–80px, card gaps 24–32px. Corners are nearly square: buttons and cards use a 2px radius at most. Shadows are absent except a soft, shallow shadow under small icon discs and buttons if used at all; the page is essentially flat with hairline borders doing the separation.

## §2 Header

A white sticky header, full width, with a hairline bottom border in the hairline grey. Inside the centred column: the Larkspur Systems logo at the left — a simple wordmark in charcoal with a small blue square or leaf-like mark, roughly 40px tall — and, at the right, a short horizontal menu with two items, "About us" and "Contact", plus a search icon button at the far right. Menu links are charcoal, 15px, regular weight, with an underline that appears on hover; the underline transition timing is not recorded, so implement it as a simple colour change to primary blue if a duration cannot be justified, or use the CDP-measured 300ms ease link colour transition from §8A. The header is transparent over nothing — it is solid white from the top of the page — and it shrinks slightly once the page scrolls (the brand mark scales down); the shrink distance is not recorded but the sticky-wrapper transform transition measured 350ms ease-in-out in CDP capture (§8A), so keep the shrink modest, but do not add a shadow or colour change that is not specified. On mobile the menu collapses behind a hamburger button at the right; CDP capture measured the hamburger lines and panel height at 350ms ease (§8A); use a simple disclosure panel under the header with the same two links and a search field. A "Skip to content" link is the first focusable element, visually hidden until focused.

## §3 Hero

The hero is a white band with two columns on desktop. The left column (about 40% of the content width) holds, top to bottom: the `h1` in light 55px type, "Building the simplest, most efficient tools for business"; a paragraph of body copy, "Learn more about Larkspur Systems and our latest developments — practical software for sales teams, call centres and growing companies, without the bloat."; and a primary blue button, about 170px wide with roughly 16px vertical padding and a 2px radius, labelled "About Larkspur", white text, hover background shifting to the bright blue. Below the button, a row of two small blue icon links (about 23px glyphs) representing the two product lines, each with an accessible label; they are plain glyphs, not discs, in primary blue. The right column holds one wide placeholder image box, aspect ratio about 3:2, labelled "Placeholder — team building the next business app", pale grey field, caption centred. The hero columns align at the top; the left column has comfortable right padding so the headline never touches the image. There is no eyebrow label, no badge, no statistics row and no secondary button in the hero. Entrance animation for the hero text or image is not recorded; render everything visible on load with no fade or rise.

## §4 Update strip and news introduction

Directly under the hero sits a full-width update strip in update grey with 2% side padding inside the content column. It carries two short blocks side by side on desktop: on the left, a small heading "What's new" with one line, "Our latest emailing solution will soon be available."; on the right, a small heading "Larkspur investment" with one line, "What are our latest investments?" Both headings are medium weight, about 17px, charcoal; the lines beneath are body-size grey text. The strip is quiet — no button, no icon, no border beyond its own background. Below the strip, still on white or the palest panel wash, a section heading in light type, about 32px: "Take a look at what is currently being discussed at Larkspur," left-aligned, with generous space above and below. This heading introduces the article cards and is the only section heading on the page.

## §5 Article cards

Three article cards in a row on desktop, equal width, white background, hairline border, square corners, no shadow. Each card contains, top to bottom: a thumbnail placeholder box, aspect ratio about 16:10, labelled with its subject; the article title as a linked medium-weight heading of about 20–22px; and an excerpt of three to four lines of grey body text ending with an ellipsis. The three fictional articles are:

1. Thumbnail label "Placeholder — call-centre dashboard login". Title: "Introducing Callboard: a calmer way to run calling campaigns". Excerpt: "Are you ready to rethink how your business handles outbound calling and lead generation? We are excited to announce Callboard, a tool designed by calling teams, for calling teams, launching early next quarter as one of the most affordable options in its class […]"
2. Thumbnail label "Placeholder — agent workspace with headset". Title: "A customer system built for calling companies". Excerpt: "Our team has been developing a dedicated customer-relationship system tailored to outbound sales. It streamlines communication, improves follow-up and keeps every agent's day in one clear queue […]"
3. Thumbnail label "Placeholder — sequenced email timeline". Title: "Mailstep: our new business email sequencing tool". Excerpt: "In fast-paced business communication, staying connected with clients and prospects is essential. That is why we are releasing the first version of Mailstep, our sequencing software for considered, personal outreach at scale […]"

Card titles turn primary blue on hover. CDP capture measured thumbnail opacity at 350ms ease, caption background/opacity at 300ms ease-in-out (desktop), card overlay-link properties at 600ms ease, and a 100ms ease-in-out transform on the desktop card item (§8A); apply those, no blur or scale beyond them. Cards have no date, author, category chip, tag list or "read more" button — the title link is the only affordance. A pagination or "older posts" link may sit quietly under the grid, right-aligned, small grey text; if included, label it "Older announcements".

## §6 Footer

The footer is a full-width charcoal band with white text at about 90% of body size. Inside the content column, a widget row of two or three columns: a short "Additional links" column with "Contact" and "Privacy Policy" links; a brief company blurb column, "Larkspur Systems builds simple, efficient tools for businesses of every size."; and optionally a contact column with `hello@larkspur.example`. Footer links are white, turning a lighter grey or bright blue on hover with the measured link transition. Below the widget row, a hairline separator in a slightly lighter charcoal, then a credits line in small grey-white text: "© 2026 Larkspur Systems — All rights reserved." Nothing else belongs in the footer: no social icon row is specified, no newsletter form, no back-to-top button, no language switcher.

## §8A Motion Table

Evidence priority was rendered capture first, then measured stylesheet values, then script literals, then impression. Rendered CDP capture (1440×900 desktop and 390×844 mobile, scroll + hover passes, mobile Menu click; no consent/popup target clicked or hovered) recorded 84 raw events desktop / 120 raw mobile, of which genuine started events excluding the loader were 65 desktop / 79 mobile. Durations below are milliseconds exactly as measured in that capture; anything not observed stays "not recorded" — do not round or invent values.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Hero call-to-action button | Background-color and outline-width transition (background shifts from primary blue to bright blue) | 200ms | ease-in-out | CDP capture, desktop + mobile |
| Hover / focus | Arrow glyph in hero button | Font-weight transition | 150ms | ease-in-out | CDP capture, desktop + mobile |
| Hover | Article thumbnail placeholder | Opacity change | 350ms | ease | CDP capture, desktop + mobile |
| Hover | Article card caption | Background-color, background-position and opacity change | 300ms | ease-in-out | CDP capture, desktop |
| Hover | Article card overlay link | Color, outline-width, background-position and z-index transition | 600ms | ease | CDP capture, desktop + mobile |
| Hover | Article card item (desktop) | Transform transition | 100ms | ease-in-out | CDP capture, desktop |
| Hover | Card titles, logo link, search toggle (mobile) | Colour change toward primary blue | 300ms | ease | CDP capture, desktop + mobile |
| Scroll | Sticky header wrapper | Transform transition as header sticks/shrinks | 350ms | ease-in-out | CDP capture, desktop + mobile |
| Scroll / hover | Header logo image | Colour transition | 350ms | ease (desktop) / ease-in-out (mobile) | CDP capture |
| Click | Mobile hamburger | Three lines transition width, transform, background-color (and opacity on one line); menu panel height animates | 350ms | ease | CDP capture, mobile Menu click |
| Click | Search icon | Search field expands | not recorded | not recorded | Not clicked in capture; only its 300ms colour hover above was measured |
| Load | Hero text and image entrance | None observed; render visible | not recorded | not recorded | No genuine load animation in CDP capture (WAAPI snapshots empty) |
| Scroll | Section reveal animations | None observed beyond sticky-header and card hover transitions above | not recorded | not recorded | CDP capture |
| Loop | Any infinite animation | None in the design; a 1250ms loader animation fired on load in both viewports and is excluded as a loader artifact — do not build a spinner | not recorded | not recorded | CDP capture, excluded |

Respect `prefers-reduced-motion`: disable the hover transitions' movement aspects (there is no positional movement to disable) and keep state changes instant. No animation on this page loops, autoplays or moves content across the viewport.

## Responsive

Measured breakpoints in the homepage stylesheets cluster at 576px, 768px, 992px and 1200px, with an additional 800px rule widening an overlay text block from 59% to 90% and column rules that force the hero and news columns to 100% width at or below 768px and 576px. Implement accordingly: at desktop widths the hero is two columns (about 40% text, remainder image) and the article cards form a three-column row; at or below about 992px the cards may step to two columns or stack — the exact intermediate card behaviour is not recorded, so choose stacking to one column by 768px at the latest and state that choice in code comments. At or below 768px the hero stacks with headline, copy, button, icon row, then the image box full width; the update strip's two blocks stack; the header shows logo, search icon and hamburger. At 390×844 the hero headline should scale down to roughly 34–38px so it wraps to three or four lines without overflow; the exact mobile headline size is not recorded. Side padding stays near 5% throughout. Honest limits: tablet behaviour between 768px and 992px and the search expansion were not observed; desktop 1440×900 and mobile 390×844 were rendered in CDP capture, and breakpoint rules above remain inferred from measured stylesheet breakpoints.

## What does not exist

No cookie or consent banner, preferences dialog or vendor list. No hero carousel, slider, video or animated headline. No pricing table, feature grid, testimonial, logo wall, statistics band, FAQ, team section or contact form on the homepage. No sidebar. No breadcrumbs, post metadata, dates, authors, categories or tags on the cards. No newsletter signup, popup, chat widget, back-to-top button or dark-mode toggle. No gradients, glass effects, drop shadows beyond the faintest button shadow, or rounded pill buttons. No second call-to-action in the hero and no button in the update strip or footer. If a component is not named in §§2–6, it does not exist on this page.

## Build

Build a single self-contained page with semantic HTML and one stylesheet; a small script is needed only for the mobile menu disclosure, the search toggle and the sticky-header shrink state. Use the palette and type character from §1, the fictional copy from §§2–6 verbatim where given, `.example` links only, and labelled placeholder boxes for the hero image and three thumbnails with the stated aspect ratios. Keep the content column centred with 5% side padding, hero columns near a 40/60 split, cards in a three-column grid with 24–32px gaps, and the charcoal footer. Implement hover states with the §8A measured timings and nothing else; all other state changes are instant. Ensure keyboard focus is visible on the skip link, menu links, search button, call-to-action, icon links, card titles and footer links, and that placeholder boxes expose their labels to assistive technology as image alternatives.

## Verify

Check at 1440×900: white sticky header with logo left and two menu items plus search right; light 55px hero headline in the left 40% column; blue 170px button with bright-blue hover; two blue icon glyphs; hero placeholder at about 3:2; update-grey strip with two blocks; light section heading; three equal article cards with 16:10 placeholders, medium titles and grey excerpts; charcoal footer with link column and credits line. Check at 390×844: hamburger header, stacked hero, full-width image, stacked update blocks, single-column cards, no horizontal scroll, headline wrapping cleanly. Confirm the palette contains only the seven §1 values, no real brand or product name appears anywhere, every link uses `.example`, no consent banner or popup exists, hover timings match §8A, and nothing animates on load or scroll.
