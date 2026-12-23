---
title: Kindred Circuit — Night Courier Home
sourceUrl: https://adhocstudio.com/
siteType: Music, Film & Entertainment
author: tole
tags: game, storytelling, warm, playful, slider
---

# Kindred Circuit — Night Courier Home

## Role

You are a front-end developer building a single-page marketing home for a fictional independent game team. Everything named in this specification is invented: the team, its game, its people, its places, and its numbers. Build the page from the structure, proportions, palette, type character, and motion timings described below. Do not fetch, copy, or hotlink any real asset, logo, screenshot, font file, or text from anywhere.

## Goal

Produce one long, warm, slightly mischievous scrolling page that does four jobs in order: introduce the team with a big dark hero, capture an email address in a playful signup card, state the team's manifesto on a paper-coloured card, and showcase one featured game in a full-screen slider panel, then close with a tall light footer. The mood is printed matter meets arcade cabinet: cream paper, charcoal ink, a confident mustard yellow, thick borders, small corner radii, uppercase display type with tight tracking, mono labels, and one handwritten annotation voice used sparingly for jokes in the margin.

## Rules

- Fictional content only. Use the invented names and copy given here, or invent equivalents in the same spirit. Never use a real company, game, person, place, award, or sales figure.
- Media is represented by clearly labelled placeholder boxes (for example a box labelled "Placeholder: key art, courier on a rooftop, 1600 by 1000"). No external images, no stock photos, no generated imagery, no video files.
- Links and email addresses use the .example suffix only, for example hello@kindredcircuit.example and https://kindredcircuit.example/games/night-courier.
- Do not build any cookie banner, consent dialog, age gate, or tracking notice. None of that belongs in the replica.
- Keep the measured colour values exactly as listed in the palette section and introduce no additional hex colours anywhere. Tints must be made with opacity over those colours.
- Motion timings must match the motion table. Where the table says "not recorded", either leave the element static or use a plain, unadorned state change; do not invent a duration and present it as measured.
- Respect reduced-motion preferences: the film-grain loop and all hover transforms stop when the visitor prefers reduced motion.
- The page must work with a keyboard: visible focus states on every link, button, and input, in the same order as the visual layout.

# Replica Specification

## §1 Palette and type

Measured palette, seven values total, used for everything:

- Charcoal ink: #252422 — body text on light surfaces, the dark hero and slider backgrounds, thick borders.
- Mustard primary: #F8CA43 — the main accent: hover faces of buttons, highlights, the signup card's loud moments, small badges.
- Powder blue secondary: #94B5C4 — a cooler supporting accent for links on hover and quiet secondary fills.
- Bronze tertiary: #A27035 — sparing warm metal tone for rules, stamps, and small decorative marks.
- Paper: #E8E4DB — the main light surface, card backgrounds, text on charcoal.
- Off-white: #F7F5F0 — the lightest surface, input fields and raised panels on paper.
- Warm grey: #E2DED4 — hairlines, disabled fills, and soft panel separations on paper.

Colour behaviour: the page is organised as alternating dark and light chapters. The hero and the featured-game slider are charcoal chapters with paper text; the signup, manifesto, and footer are paper chapters with charcoal text. Mustard is the single loud voice and appears mostly as a state change — a button face that flips to mustard on hover — rather than as large static fills, so the page feels calm until touched. Powder blue is the hover colour for text links on light ground. Bronze never carries text; it is trim only.

Type character, four voices, described rather than named:

1. A condensed-feeling grotesque display sans, bold, almost always uppercase, with tight negative tracking (around minus four to minus six percent) and very tight leading (84 to 90 percent). This carries the navigation labels, buttons, section kickers, and the largest headlines. Sizes run from 14px labels up through 16px and 20px button text to display sizes in the 40px to 72px range, with the biggest hero words reaching well past 100px on wide screens.
2. A neutral humanist sans for longer reading text at 16px to 18px with comfortable leading, used for the manifesto paragraph and the featured-game description.
3. A monospace for labels, counters, and annotations: 14px to 20px, uppercase, tight leading, used for the "since" line, section numbers, the loader percentage, and footer small print.
4. A handwritten marker voice, regular weight, sentence case, slightly rotated (about minus 1.4 degrees), around 35px, positioned as a marginal note overlapping the corner of a word or card, often with a small hand-drawn arrow or scribble underline. Use it at most twice on the page.

Corner radii are small and systematic: 4px, 6px, 8px, and 12px cover nearly everything, with 8px the default for buttons and cards and 12px for the navigation bar and large panels on desktop. Borders are thick and honest: 2px to 3px solid in the current ink colour. Shadows are soft and warm, never harsh black; panels feel like stacked printed cards with a slight lift.

## §2 Intro loader overlay

On first load a full-screen charcoal overlay covers the page, arranged as a three-row grid. The middle row holds a large centred placeholder box labelled "Placeholder: team wordmark, paper on charcoal". The bottom row holds a monospace percentage counter in paper, counting from 0 percent to 100 percent, and a thin progress bar with an inset, slightly embossed track. A soft radial vignette darkens the edges of the overlay. When loading completes the overlay leaves and the hero is revealed; the exact reveal choreography and its duration were not recorded, so implement a simple fade or slide of your choosing without claiming a measured timing, and make sure the page is fully usable if the overlay is skipped entirely. The counter and bar are decoration: they must not block interaction once the page is ready, and the overlay must never reappear on in-page navigation.

## §3 Fixed navigation bar

A fixed bar floats 16px from the top and both sides of the viewport, with a 12px radius, horizontal padding around 20px (30px on large screens), and vertical padding of 12px rising to 16px, then 22px on large screens. It is transparent at rest over the hero, with a paper-coloured 2px frame outline and a soft radial underlay glow behind it; as the visitor scrolls into light chapters, a paper panel fades in behind the bar so the charcoal labels stay readable. That panel fade is measured at 500ms. The bar itself slides with a 300ms ease-in-out transform when it hides or returns on scroll.

Left cluster: three text links — "About", "News", "Night Courier" — set in the display sans, uppercase, 16px, each inside a rounded 8px pill with a 2px transparent border and 7px vertical padding. On hover the pill border appears and the label colour transitions over 500ms. Centre: a placeholder box labelled "Placeholder: team logo mark" with a small monospace caption under it reading "Since 2019", and a larger wordmark placeholder that starts oversized near the top centre of the hero and shrinks into the bar as the visitor scrolls; the shrink uses 300ms translate transitions. Right cluster: a "Shop" link, a "Contact" link in the same pill style, and a "Socials" button. The Socials button uses the two-face button pattern described in the motion section: a default outlined face and a mustard hover face that rolls into place. Activating it opens a small dropdown list of fictional social links (for example https://social.example/kindredcircuit), whose opacity transitions over 150ms.

On narrow screens the left and right link clusters collapse away and are replaced by a single "Menu" button: uppercase display type, 14px growing to 24px on small tablets, inside a 4px-radius 2px border. It opens a full-height mobile menu panel that slides in from the right over 700ms; the panel contains the same links stacked large, plus the social links. Closing returns it the same way. The bar's frame outline colour transitions over 300ms when the chapter theme changes.

## §4 Dark hero

The hero is a charcoal chapter, 66 percent of viewport height on mobile and a full viewport height on large screens, content centred in a column with generous top padding (about 80px on mobile, none extra on large screens where the composition centres itself). A radial gradient lightens the centre behind the composition, and an animated film-grain layer sits over the whole chapter: a repeating noise texture at low opacity whose background position jumps in five steps, looping every 600ms with step-end timing, so it flickers like projected film rather than drifting. It is pointer-transparent and stops under reduced motion.

The composition is a single centred stack: a placeholder box labelled "Placeholder: hero key art, the courier silhouetted against a mustard moon" occupying most of the width, the team wordmark as a placeholder beneath or overlapping it, and the monospace line "Since 2019" in paper, uppercase, around 14px to 20px, its colour transitioning over 300ms when the theme flips. There is no headline paragraph and no call-to-action button in the hero; the artwork and the wordmark carry it. Keep generous empty charcoal around the stack so the chapter feels like a title card.

## §5 Email signup card

Immediately below the hero, overlapping the boundary into the light ground, sits the signup card on a paper background that gradients softly from the paper tone. A small label in the display sans reads "Get the latest updates from us". The headline is set in two stacked lines of large uppercase display type: "Unlock the good" then "stuff", with the word "stuff" carrying a handwritten annotation and scribble underline in the marker voice, rotated slightly, overlapping the line above. After a successful signup the headline swaps to "Check out your" then "inbox", in the same treatment.

Below the headline is a single row: an email input and a block button labelled "unlock" in lowercase display type. The input is an off-white field with a 6px radius, a 2px transparent border that turns charcoal on focus over 150ms, centred text, 20px horizontal padding and 8px vertical padding. The button is the two-face pattern: outlined default face, mustard hover face, 6px radius, 8px horizontal and 7px vertical padding, 16px uppercase text. While the input is empty or invalid the button is disabled at 50 percent opacity with a not-allowed cursor. Submitting a valid address swaps the headline, clears the field, and shows a short confirmation line; no real address is stored or sent anywhere, and the form action points at https://kindredcircuit.example/subscribe. Validation messages appear in the mono voice under the row. The whole card is centred with wide side margins on desktop and near-full width on mobile.

## §6 Manifesto card

A light chapter with large vertical padding, about 72px top and 120px bottom on mobile, rising to roughly 118px top and 242px bottom on large screens, so the card floats in paper. At its top, a small mono kicker row: "Founded in 2019" on the left and the section number "02" on the right. The headline, in large uppercase display type with tight leading, reads: "We are an award-winning team of interactive storytellers." Use fictional awards only; the sentence itself is the claim, with no real prize named anywhere. Beneath it, a reading-sans paragraph of about 16px, indented well to the right on larger screens (a left margin around 150px) and capped at a narrow measure around 372px, widening on very large screens: "We make story-driven games where the choices and the consequences are yours. What that looks like is scattered across this page. We are hard at work on more."

Below the paragraph, a wide placeholder strip labelled "Placeholder: repeating team wordmark band" repeats the invented team name four times across the width in outlined display type, like a printed tape. It is decorative and must be hidden from assistive technology. The card itself has an 8px radius on mobile and 12px on desktop, a soft warm shadow, and the grain layer does not appear here; this chapter is clean paper.

## §7 Featured game slider

A dark chapter at least one full viewport tall. Its header row mirrors the manifesto card: a mono kicker "The makers of Night Courier" and the section number "03". The headline in large uppercase display type reads "We made a thing". Under it, a reading paragraph: "In autumn 2024 we released our debut title, Night Courier, praised for its rare blend of character-driven story and player agency. It took off: more than two million players, a billion trailer views, and a shelf of fictional trophies. Not bad for a thing." All figures are invented and must stay invented. A two-face text button labelled "Find out more" links to https://kindredcircuit.example/games/night-courier.

The lower half is the slider stage: a large placeholder box labelled "Placeholder: Night Courier key art, courier seated backwards on a chair, desktop crop" with a separate mobile crop placeholder swapped in on narrow screens, plus a small ratings-badge placeholder in one corner labelled "Placeholder: age-rating badge". Over the artwork, two lines of display type: "Manage a team of couriers" and "Become one yourself", with a mono caption "Night Courier — launched 2024". Previous and Next buttons sit at the stage edge: each is a wide rounded 8px control with a label ("Prev" or "Next") and an arrow wrapper about 56px wide and 61px tall; the arrow wrapper translates over 300ms on hover. With only one featured title the slider still shows both controls; pressing them cycles a small set of fictional slides (for example three key-art placeholders with different captions) or, if you keep a single slide, the controls visibly respond but stay on the same slide. Slide-change animation timing was not recorded; use a plain crossfade or cut and do not present it as measured. The grain layer returns over this dark chapter, same 600ms stepped loop.

## §8 Footer

A light chapter at least 75 percent of viewport height on mobile and exactly half the viewport height on large screens, so the page ends with a tall quiet field of paper. Near the top, a large placeholder box labelled "Placeholder: footer wordmark, charcoal on paper" spans much of the width. Below it, a row of small links in the display sans with the two-face hover treatment at text size: "Careers", "Press kit", "Terms and conditions", "Privacy policy", each pointing at a .example address, and a contact line with hello@kindredcircuit.example. The legal line reads "© 2026 Kindred Circuit, Inc." in mono. Link colour transitions run 300ms, with some footer items delaying their colour and opacity transitions by 300ms so the row ripples gently when the chapter theme flips. There is no newsletter form, no social icon row beyond text links, and no back-to-top button in the footer.

## §8A Motion Table

Timings below are reconciled from rendered observation first, then measured styles, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Element / trigger | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- |
| Film grain over dark chapters, always running | Background position jumps through five offsets, looping | 600ms | 0ms | step-end (steps of 1 per keyframe) |
| Two-face button, hover in (large variant) | Hover face translates, rotates, and scales into place; default face fades | 500ms translate, 550ms rotate and scale, 100ms opacity | 50ms | cubic-bezier(0.32, 0.72, 0, 1); opacity linear |
| Two-face button, hover out (large variant) | Faces return; default face fades back | 500ms translate, 550ms rotate and scale, 100ms opacity | 100ms on transform, 75ms on opacity | cubic-bezier(0.32, 0.72, 0, 1); opacity linear |
| Two-face button, hover (small variant) | Same roll, tighter | 400ms translate, rotate, and scale; 100ms opacity | 0ms to 50ms | cubic-bezier(0.32, 0.72, 0, 1); opacity linear |
| Two-face button, press | Face scales down slightly (text to about 0.955 by 0.925, icon to 0.925) | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Two-face button, focus ring | Box-shadow ring appears | 300ms | 0ms | ease |
| Navigation pill links, hover | Border and label colour change | 500ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Navigation bar, hide and return on scroll | Whole bar translates vertically | 300ms | 0ms | ease-in-out |
| Navigation paper panel, chapter change | Panel opacity fades in or out | 500ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Navigation frame outline, theme change | Border colour change | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Oversized hero wordmark, scroll | Wordmark translates and shrinks toward the bar | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Socials dropdown, open and close | List opacity | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Mobile menu panel, open | Panel translates in from the right | 700ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Email input, focus | Border colour turns charcoal | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Text links on light ground, hover | Colour shifts toward powder blue | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Slider Prev and Next arrow wrappers, hover | Arrow translates within its wrapper | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Footer link row, theme change | Colour and opacity ripple | 300ms colour, 150ms opacity | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Loader percentage count and overlay exit | Counter runs, overlay leaves | not recorded | not recorded | not recorded |
| Section reveal on scroll (headlines, cards) | Elements enter as chapters arrive | not recorded | not recorded | not recorded |
| Slider slide change | Artwork and caption swap | not recorded | not recorded | not recorded |
| Smooth scrolling behaviour | Page scroll easing | not recorded | not recorded | not recorded |
| Handwritten annotation draw-in | Scribble or arrow strokes in | not recorded | not recorded | not recorded |

Notes: the button roll is the signature interaction and must feel mechanical and springy, with the hover face arriving slightly rotated before settling flat. Hover-only motion applies only where the device has a fine pointer and the visitor has not requested reduced motion. Scroll-linked reveals exist in spirit — chapters arrive rather than simply being present — but since their timing was not recorded, implement them plainly or not at all.

## Responsive

Measured breakpoints cluster at 456px, 640px, 768px, 1024px, 1280px, 1440px, and 1660px, with further steps at very wide sizes. The layout is designed desktop-first in feel but must hold together at 390px wide.

- At 1440 by 900 the page is roughly 3900px tall; at 390 by 844 it is roughly 3300px tall. Treat those as proportions to aim for, not exact targets.
- Below 1024px the hero drops from full viewport height to 66 percent, the navigation link clusters collapse into the Menu button, the manifesto paragraph loses its large left indent, card radii step down from 12px to 8px, and the slider artwork swaps to its mobile crop placeholder.
- Below 640px the navigation bar padding tightens, the Menu button text drops to 14px, the signup row stacks input above button at full width, and display headlines step down through the measured size scale rather than shrinking fluidly without limit.
- The footer is at least 75 percent of viewport height on mobile and half the viewport height on large screens.
- Type sizes step at breakpoints: labels 14px to 16px to 20px, body 16px to 18px, headlines through the 40px to 72px range and beyond on very wide screens. Nothing may overflow horizontally at any width; the repeating wordmark band clips inside its card.
- Honest limits: only the two end viewports and the breakpoint set were verified. Intermediate widths, landscape phones, and very wide screens beyond the largest breakpoint are extrapolated from the measured steps, not directly observed, so keep the layout fluid between steps and do not hard-code positions that only work at one width.

## What does not exist

- No cookie banner, consent dialog, or privacy notice of any kind.
- No pricing, plans, store grid, or checkout; the Shop link leaves the page.
- No team roster, portrait grid, or biography section.
- No news list or article cards on this page; News is only a navigation link.
- No video player, trailer embed, or audio.
- No search field, filter, or sort control.
- No testimonial carousel, review scores, or press quote wall.
- No map, address block, or contact form; contact is a link and an email address.
- No dark-mode toggle; the dark and light chapters are fixed by scroll position.
- No back-to-top button, progress rail, or side navigation.

## Build

Build a single self-contained page with semantic landmarks: a header containing the navigation, a main element with the hero, signup, manifesto, and slider sections in that order, and a footer. Use one stylesheet with custom properties for the seven palette colours, the four type voices (system font stacks chosen for character: a condensed grotesque stack, a humanist sans stack, a monospace stack, and a handwritten stack), the radius steps, and the motion durations from the table. Implement the two-face button once as a reusable pattern: a clipped wrapper containing a default face and a mustard hover face stacked in a grid, rolling on hover and focus-visible alike. Implement the grain as a repeating noise placeholder layer with the five-step 600ms loop, pointer-transparent, removed under reduced motion. The loader overlay, mobile menu, socials dropdown, signup validation, and slider controls need only small amounts of script; everything else is layout. All placeholder boxes share one style: dashed or solid 2px border in the current ink, centred mono label naming what belongs there, and the correct aspect ratio for its slot. Keep the total page free of external requests.

## Verify

- The page contains exactly the seven listed hex colours and no others, and every name, figure, and address on it is fictional with .example links only.
- At 1440 by 900 the hero fills the viewport, the navigation floats with its frame visible, and hovering any two-face button rolls the mustard face in over about half a second with the slight rotation settle.
- At 390 by 844 the hero is two-thirds of the viewport, the Menu button opens the panel from the right, the signup row stacks, and nothing scrolls horizontally.
- The grain flickers in steps over both dark chapters and is absent from the light chapters and under reduced motion.
- Scrolling flips the navigation between its transparent hero state and its paper-panel state with the 500ms fade, and the oversized wordmark settles into the bar.
- The signup button stays disabled at half opacity until a valid-looking email is typed, then submitting swaps the headline to the inbox message.
- Keyboard focus reaches every link, button, and the input in visual order with a visible ring, and the decorative wordmark band is hidden from assistive technology.
- No cookie banner or consent element appears at any point, and no external asset is requested.
