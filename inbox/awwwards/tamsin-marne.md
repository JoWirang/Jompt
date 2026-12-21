---
title: Tamsin Marne — Two-Screen Designer Introduction over a Gradient Sky
sourceUrl: https://ingahampton.com/
siteType: Portfolio
author: tole
tags: portfolio, gradient, oversized type, portrait, minimal
---

# Tamsin Marne — Two-Screen Designer Introduction over a Gradient Sky

## Role

You are a senior front-end engineer and visual designer rebuilding the two-screen personal page of a fictional product and brand designer and illustrator, Tamsin Marne. You work from this specification alone. You do not fetch, copy or imitate any real designer, employer, social account, photograph, place or piece of copy. Every name in the build — the designer, her handle, her employer, her village, her animals and every sentence she writes about herself — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static or instant treatment and leave the timing unclaimed.

## Goal

Build one self-contained page made of exactly two full-viewport screens stacked vertically, with no conventional navigation, no section headings and no footer. The first screen is a soft cream-to-orange-to-red-to-blue gradient with a fine grain overlay, carrying a small name mark at the top, one very large introductory paragraph with a handful of inline links and italic serif emphasis words, a small contact line at the bottom, and a down-arrow that jumps to the second screen. The second screen is black, carrying one large black-and-white portrait panel, a social handle overlaid on the portrait, two social links at the lower right, and an up-arrow at the lower left that jumps back to the top. The mood is quiet, confident and slightly playful: almost everything is type, the colour comes from the sky-like gradient, and the whole page can be read in under a minute. There is nothing to buy, nothing to submit and nowhere else to go; the page is a calling card, not a portfolio grid.

## Rules

- Fictionalise everything: the designer is Tamsin Marne, her handle is @tamsinmarne, her employer is the invented software company Northloop, and she lives on a small farm above the invented village of Bramblewick. Do not name any real person, company, product, social account or place as if it belonged to this page. Generic words such as "designer", "illustrator", "contact", "twitter" and "instagram" are fine as plain labels.
- One page, two screens only. Do not build a work grid, project pages, an about page, a blog, a shop or a contact page. The inline links, the handle, the social labels and the email address are inert placeholders; only the down-arrow and up-arrow do anything, and they only jump between the two screens of this same page.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, intro loader, splash screen, percentage counter or enter gate: the page loads straight into the gradient screen, with the gentle text fade described in §8A.
- No real photography, logos or artwork. The gradient background and its grain are rendered with CSS only. The portrait is a labelled placeholder media box: a flat monochrome panel with a short caption such as "Placeholder: black-and-white portrait". Never hotlink an image and never include a video or audio element that actually plays; the reference background is a muted looping video with a poster, and the build represents it with the static gradient panel alone.
- All links are inert placeholders pointing at example destinations such as `https://tamsin-marne.example/` paths or `#` anchors. Contact details use `.example` domains only, for example `hello@tamsin-marne.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. The gradient stops are described in words only — cream, orange, red and blue — because no measured hex was recorded for them; do not invent gradient hexes and present them as measured. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a plain grotesque sans for the intro paragraph, name mark, handle and social links; a light italic serif for the emphasis words inside the intro; and a monospace face for the small contact line.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the load fades become instant and all content is simply visible and still; the arrow jumps may remain instant anchor jumps.
- Keep the page accessible: one `main` landmark, the intro paragraph readable as the page's primary text, visible focus states on every link and arrow, aria-labels on the two arrows, and a caption on the portrait placeholder.
- The build is a single self-contained HTML file with embedded CSS and, at most, a tiny amount of vanilla JavaScript if needed for the fades. No frameworks, no external requests, no analytics, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these five values and no other hexes:

- Black `#000000` — the second screen's background and the name-mark and email link colour at rest and on hover.
- White `#ffffff` — the handle and social link colour on the black screen, at rest and on hover, and the lightest text tone.
- Soft black `#111111` — the intro inline link colour at rest and on hover; hover changes the underline, never the colour.
- Near-black `#101011` — a measured deep neutral used for the darkest text and panel edges.
- Charcoal `#222222` — a measured secondary dark neutral for quiet borders or the portrait panel's darker half.

Measured text colours were also recorded as rgb values: white `rgb(255, 255, 255)` and near-black `rgb(16, 15, 17)`. Treat the near-black rgb as the first screen's main text colour; it sits a breath away from pure black and keeps the huge paragraph from feeling harsh against the gradient.

Described in words only, with no measured hex claimed: the first screen's background is a soft vertical-feeling gradient that moves from pale cream through warm orange and a muted red into a dusty blue, like a sky just after sunset, with a fine photographic grain laid over the whole screen at low opacity. Render the gradient as a smooth multi-stop CSS gradient in those named colour families and the grain as a subtle repeating noise effect or a very low-opacity pattern; do not assign the stops invented hex values, and keep the near-black text legible over every part of the gradient it crosses. The portrait on the second screen is black-and-white; its placeholder panel is a flat monochrome field split between the charcoal and near-black tones above, or a mid-grey derived by opacity, with a caption.

Typography by character: the intro paragraph is set in a plain grotesque sans at a very large size — measured between 44px and 55px depending on viewport variant — with tight, even line spacing, left-aligned, occupying most of the first screen's width. Inside it, selected emphasis words switch to a light italic serif at the same size, creating a gentle rhythm of sans and serif without any change of colour or weight. The name mark at the top and the contact label use the same plain sans at a measured 20px to 38px across variants. The email address and the second screen's social links measure 20px to 30px. The contact line's small text uses a monospace face, giving the bottom of the first screen a typewritten, matter-of-fact counterpoint to the huge paragraph above it. There are no headings anywhere on the page: every piece of text is a paragraph or a link. Corner radii are effectively absent — measured values are inherited or zero — so both screens, the portrait panel and every control are plain rectangles with square corners. There are no cards, no pills and no drop shadows doing structural work.

## §2 Page structure at a glance

The page is two full-viewport screens stacked vertically, scrolled as one document:

1. First screen — Gradient introduction: grain-covered cream-to-blue gradient, small name mark at the top, one oversized intro paragraph with four inline links and italic serif emphasis words, a contact line at the bottom, and a down-arrow linking to the second screen.
2. Second screen — Portrait: black background, one large black-and-white portrait placeholder panel, the social handle overlaid on the portrait, "twitter" and "instagram" links at the lower right, and an up-arrow at the lower left linking back to the top.

There is no header, navigation bar, menu, section heading, footer, sitemap or copyright line. Scrolling, the down-arrow and the up-arrow are the only ways to move, and they only move between these two screens.

## §3 First screen — the gradient introduction

The first screen fills the viewport exactly. Its background is the cream-to-orange-to-red-to-blue gradient with the fine grain overlay described in §1; in the reference this background is a muted, looping video with a poster still and a separate grain image, but it reads as a still, slowly luminous sky, so the build renders the static gradient and grain with CSS only and includes no video element. Nothing on this screen is boxed or carded: text sits directly on the gradient.

At the top sits a small name mark, in the spirit of "tamsin png" — the designer's first name followed by a playful file-extension joke — set in the plain sans at the measured name-mark size, in black, as a link back to the top of this same page. It is the closest thing the page has to a logo, and it is deliberately tiny compared with the paragraph below it. It carries no underline at rest or on hover.

The middle of the screen is dominated by the intro paragraph (§4). At the bottom sits the contact line: the small label "contact" and the email address `hello@tamsin-marne.example` as an inert mailto-style placeholder link, the small text in the monospace face, in black, with no underline at rest or on hover. A down-arrow graphic — a simple downward arrow glyph or a small inline SVG arrow, aria-labelled "Scroll to portrait" — sits as a link to the second screen, inviting the one scroll the page asks for. The arrow is quiet: no bouncing loop, no label text beside it, no circular button chrome.

The overall spacing is generous and asymmetric in feeling even where it is simple in structure: name mark pinned to the top, paragraph filling the optical centre, contact and arrow anchored to the bottom edge, and the gradient breathing around all of it. On a tall viewport the paragraph must not stretch to fill; the empty gradient above and below it is part of the design.

## §4 The intro paragraph and its inline links

The intro is a single paragraph of invented copy, set at the measured 44px to 55px, near-black on the gradient, left-aligned, wrapping across most of the screen width. It introduces Tamsin in the first person, in this invented spirit: she is a product and brand designer and illustrator, currently designing at the invented software company Northloop, previously at two other invented companies, living on a small farm above the invented village of Bramblewick, where she keeps goats, grows more courgettes than anyone can eat, and draws deliberately overcomplicated doodles in the evenings. Write four to six sentences of fresh copy in that spirit; do not reuse any real biography, employer history or place.

Four inline links sit inside the paragraph, in the soft black `#111111`, indistinguishable from the surrounding text at rest except by context:

1. Her social handle, "@tamsinmarne", as an inert example link.
2. A short phrase linking to an invented social post, in the spirit of "overcomplicated doodles".
3. A short phrase linking to an invented on-site page, in the spirit of "proud goat keeper" — in the build this is an inert example link like the others; no such page is built.
4. Her employer's name, "Northloop", as an inert example link.

On hover, each inline link gains a heavy underline with no colour change; the underline's timing was not recorded, so the build applies it instantly as a plain `:hover` state with no transition declaration (see §8A). Keyboard focus shows the same underline plus a visible focus outline. Scattered through the paragraph, a handful of emphasis words — in the spirit of "illustrator", "small farm" and "evenings" — are set in the light italic serif at the same size and colour, so the paragraph alternates between grotesque sans and italic serif as it is read. The emphasis is typographic only: no highlight, no colour shift, no weight change.

## §5 Contact line and the down-arrow

The contact line is the first screen's only call to action, and it is deliberately understated: the word "contact" in small monospace, followed by or sitting above the email address `hello@tamsin-marne.example` at the measured 20px to 30px, in black, as an inert placeholder link with no underline at rest or on hover. There is no contact form, no copy-to-clipboard button, no subject line and no other contact channel on this screen. The measured stylesheet does carry a colour transition on the name-mark and email link style, but the hover colour equals the rest colour, so nothing visibly changes; §8A records the value for completeness and the build may include or omit the declaration, since it produces no visible motion either way.

The down-arrow is an in-page anchor to the second screen. Activating it moves the visitor to the portrait screen; whether that jump is smooth-scrolled was not recorded, so the build uses a plain instant anchor jump and claims no scrolling animation. The arrow itself does not bounce, pulse or fade in a loop.

## §6 Second screen — the black portrait screen

Scrolling past the first screen, or activating the down-arrow, reveals the second full-viewport screen: a flat black `#000000` background carrying one large black-and-white portrait. In the build the portrait is a labelled placeholder media box — a flat monochrome panel in the charcoal-to-near-black family with the caption "Placeholder: black-and-white portrait" — sized large, occupying most of the screen's height and a generous share of its width, with square corners and no border, frame or shadow. No real photograph is loaded and no face is drawn.

The social handle "@tamsinmarne" is overlaid on the portrait panel itself, in white `#ffffff` plain sans, as an inert example link with no underline at rest or on hover. At the lower right of the screen sit the two social links, "twitter" and "instagram", in white at the measured 20px to 30px, as inert example links; on hover each gains an underline with no colour change, applied instantly, since no transition duration was recorded for them. At the lower left sits an up-arrow graphic, aria-labelled "Back to top", linking back to the first screen as a plain instant anchor jump.

That is the entire screen: portrait, handle, two social labels and an up-arrow on black. There is no biography repeat, no work list, no footer text, no copyright line and no further scroll; the document ends at the bottom of this screen.

## §7 Links, hover and behaviour

Every link on the page except the two arrows is an inert placeholder pointing at a `.example` destination or a `#` anchor; activating one must not navigate away, open a real profile or send mail. The complete link inventory is: the name mark (back to top), the four inline intro links (handle, invented post, invented on-site page, employer), the email address, the down-arrow (to the portrait screen), the overlaid handle, the "twitter" and "instagram" labels, and the up-arrow (back to top). There are no buttons, no form fields, no search box, no menu, no accordion, no carousel and no dropdown anywhere on the page.

Hover behaviour is uniform and quiet: inline intro links and the two social labels gain an underline with no colour change; the name mark, email and overlaid handle gain neither underline nor colour change. No hover timing was recorded for the underline changes, so they are instant. Nothing follows the cursor, nothing parallaxes on scroll, and no element animates continuously: once the load fades finish, the page is completely still until the visitor scrolls or hovers a link.

## §8A Motion Table

Evidence key: "captured" means the animation was started in a rendered capture of the reference page at desktop (1440×900) and/or phone (390×844) width; "measured" means the value was read from the reference page's own stylesheet or page data for an element present on the page. Anything else is not recorded and must stay static or instant. The page carries no keyframe definitions and no CSS animation declarations at all; its only measured motion is the appear-fade data and one link-colour transition below.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Text appear fade | Page load | Name mark, intro paragraph, contact block and contact text, and the second screen's social text links: opacity from near 0 to 1, no movement | 1000ms | 100ms | cubic-bezier(0.44, 0, 0.56, 1) | Captured on desktop and mobile; also measured in page data |
| 2 | Footer and up-arrow appear fade | Page load | Up-arrow wrapper and the second screen's footer containers: opacity from near 0 to 1, no movement, slight spring character | 400ms | 0ms | Linear as rendered (spring, bounce 0.2, in page data) | Captured on desktop and mobile; also measured in page data |
| 3 | Name-mark and email link colour transition | Hover on the name mark or email link | Link colour — hover colour equals rest colour, so no visible change | 400ms | 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Captured on desktop and mobile during hover; also measured in stylesheet |
| 4 | Gradient background fade-in | Page load | First screen gradient background and grain | Not recorded | Not recorded | Not recorded | Observed as the background loaded; no measured duration maps to the background, so the build renders it statically |
| 5 | Inline link hover underline | Hover on an inline intro link | Inline intro links: heavy underline appears, colour unchanged | Not recorded | Not recorded | Not recorded | Observed; no transition duration is declared for the underline, so the build applies it instantly |
| 6 | Social link hover underline | Hover on "twitter" or "instagram" | Second-screen social links: underline appears, colour unchanged | Not recorded | Not recorded | Not recorded | Measured hover state; no duration declared, applied instantly |
| 7 | Arrow jump between screens | Click the down-arrow or up-arrow | Document scroll position | Not recorded | Not recorded | Not recorded | In-page anchors; no smooth-scroll timing recorded, build uses instant jumps |
| 8 | Scroll between screens | Scrolling | The two stacked full-viewport screens | Not recorded | Not recorded | Not recorded | Plain document scroll; no scroll-linked animation observed or measured |

Motion rules: the two appear fades happen once per load and never repeat on scroll; nothing on the page loops, bounces in place, parallaxes or follows the cursor. The fades move opacity only — no element translates, scales or rotates as it appears. Under `prefers-reduced-motion`, both fades become instant and all content is simply visible; the reference stylesheet carries no reduced-motion rules of its own, but the build adds this safeguard without changing any measured value.

## Responsive

Honest account: the reference was captured rendered at desktop width (1440×900, document height 1800px — exactly two screens) and phone width (390×844, document height 1688px — exactly two screens), and its markup carries five measured breakpoint variants — large at 2001px and above, desktop from 1200px to 2000px, tablet from 810px to 1199px, phone from 390px to 809px, and small phone at 389px and below — with the intro paragraph, portrait, handle, email and social links each rendered per variant and text sizes stepping within the measured ranges: intro 44px to 55px, name mark and contact 20px to 38px, email and social links 20px to 30px. Beyond the two captured viewports and those measured variants, intermediate widths were not separately verified, so the build follows them structurally rather than claiming a checked reproduction at every width: the two screens stay stacked full-viewport panels at every size; the intro paragraph steps down toward 44px and wraps to more lines on narrow screens while keeping its italic serif emphasis words and inline links; the name mark, contact line and arrows stay anchored to the top and bottom edges; and on the black screen the portrait panel shrinks to fit the width, the handle stays overlaid on it, and the social links and up-arrow keep their lower-right and lower-left corners without overlapping. Text must never shrink below the measured minima, and the gradient must keep the near-black paragraph legible at phone width.

## What does not exist

- No header, navigation bar, menu, section heading, footer, sitemap or copyright line.
- No second page: no work grid, project pages, about page, blog or shop; the invented on-site intro link is an inert placeholder.
- No cookie, consent or privacy banner or dialog, in any language.
- No form, search box, newsletter signup, login, cart or checkout; the email address is a plain inert link.
- No playing video or audio; the gradient background video is represented by the static CSS gradient and grain.
- No real names, handles, employers, photographs, logos or external links; every destination is an example placeholder.
- No intro loader, splash screen, percentage counter or enter gate.
- No cards, pills, rounded corners, drop shadows, accordion, carousel, dropdown or cursor-following effects.

## Build

Single self-contained HTML file with embedded CSS and, at most, a tiny amount of vanilla JavaScript for the load fades. Structure: one `main` containing two full-viewport sections. The first section holds the name-mark link, the intro paragraph with its four inert inline links and italic serif emphasis words, the contact line with the inert email link, and the down-arrow anchor, all over the CSS cream-to-orange-to-red-to-blue gradient with a subtle grain overlay. The second section is black and holds the portrait placeholder panel with its caption, the overlaid handle link, the "twitter" and "instagram" links at the lower right, and the up-arrow anchor at the lower left. The appear fades use exactly the §8A timings; the page must remain complete and readable with JavaScript disabled, all text simply visible. No external requests of any kind: no fonts, images, video, scripts, stylesheets, embeds or trackers. Colours come only from the five measured hexes in §1 plus the measured near-black rgb, with the gradient stops in named colour families only. Type uses generic grotesque sans, light italic serif and monospace stacks described by character. All links point at `.example` destinations or `#` anchors and do nothing, except the two arrows, which jump between the screens.

## Verify

- The page is exactly two full-viewport screens with no header, navigation, headings or footer.
- The first screen shows the grain-covered cream-to-blue gradient, the small name mark, one oversized intro paragraph with four inline links and italic serif emphasis words, the monospace contact line and a down-arrow.
- On load the name mark, intro and contact fade in over 1000ms after a 100ms delay, and the up-arrow and second-screen footer fade over 400ms with the spring character; under reduced motion everything is simply visible.
- Hovering an inline link or a social label adds an underline instantly with no colour change; the name mark, email and handle do not change on hover.
- The down-arrow jumps to the black portrait screen and the up-arrow jumps back, both instantly.
- The second screen shows the portrait placeholder panel with its caption, the overlaid handle, "twitter" and "instagram" at the lower right and the up-arrow at the lower left, with nothing below it.
- At phone width the intro steps toward 44px and wraps without overlap, and both screens keep their anchored corners.
- No cookie or consent dialog appears, no video or audio plays, no link leaves the page, and no real name, handle, employer or photograph appears anywhere.
- Only the five hexes from §1 appear in the CSS; the gradient stops are named colours with no invented hex claimed as measured.
