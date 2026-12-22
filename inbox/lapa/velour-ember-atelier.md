---
title: Velour Ember Atelier
sourceUrl: https://www.dominiquesire.com/
siteType: Landing Page
author: tole
tags: wellness, courses, editorial, serif, long-scroll
---

# Velour Ember Atelier

## Role

You are a front-end developer building a single, long-scroll marketing homepage for a fictional somatic-education teacher. Work in plain HTML, CSS, and a small amount of vanilla JavaScript. No frameworks, no build step, no external assets. Every photograph, portrait, video still, signature, and texture is a labelled placeholder box with a short caption inside it, so the layout reads correctly before any real media exists.

## Goal

Recreate the feeling of a theatrical, poster-like course homepage: a full-viewport saturated-red hero with enormous condensed uppercase type interrupted by an elegant serif italic, followed by alternating dark, cream, olive, and rose chapters that move from philosophy, to two named virtues, to a featured course, to a list of benefits, to a two-pathway contrast, to an audio lesson, to a journal of short video essays, to a newsletter signup, and finally to a quiet footer. The page is long — roughly fourteen desktop viewports of scroll — and it should feel like unrolling a printed programme rather than browsing a shop, even though a small cart and account links sit in the navigation.

The fictional teacher is Maren Vale, founder of Velour Ember Atelier. All copy, names, course titles, prices, and contact details in this specification are invented for the build and must be used as written. Do not substitute real-world names, brands, or text from anywhere else.

## Rules

- One page only. Navigation links may point to in-page anchors or to placeholder destinations on the `.example` domain, for example `https://velour-ember.example/courses`. Never use a real domain.
- The only email address allowed anywhere is `hello@velour-ember.example`.
- Media is always a labelled placeholder box: a flat colour field or a subtle diagonal hatch, a centred label such as "Portrait placeholder — teacher, three-quarter view", and a small caption. No stock photos, no hotlinked images, no icon fonts, no emoji.
- Colour comes only from the seven measured values in §1. Do not invent additional hex colours; derive tints and shades with opacity over those colours, or use plain black and white words in CSS where a neutral is unavoidable. In practice the seven colours plus opacity should cover everything.
- Type is described by character, not by product name. Use system font stacks that match the character described in §1; do not load webfonts.
- Motion timings come only from the §8A Motion Table. Anything marked "not recorded" must be implemented without a guessed duration — either leave it static or use a plain instant state change. Never invent a millisecond value.
- Do not build a cookie banner, consent dialog, age gate, or newsletter popup. None of those belong in the replica.
- The cart drawer is a visual panel only: it opens, shows an empty state, and closes. No checkout, no payment fields, no real commerce logic.
- Keep the page usable with JavaScript disabled except for the loader curtain, smooth scrolling, and the cart drawer, which may simply not appear.
- Respect `prefers-reduced-motion`: disable the grain animation, the loader curtain, and smooth scrolling for those visitors.

# Replica Specification

## §1 Palette and type

Measured palette — exactly these seven colours, used as CSS custom properties:

- Lava red `#ff2f2f` — the hero field, primary buttons on light sections, accents, hover states.
- Sunlight cream `#f9dcc5` — light section backgrounds, text on red and on dark sections, card surfaces.
- Pastel coral `#ee8782` — secondary fields, gradient transitions between chapters, soft highlights.
- Mahogany `#401714` — the darkest chapter background, footer, body text on cream.
- Clay rose `#b05d70` — muted rose chapter accents, secondary buttons, rules and dividers on cream.
- Chartreuse `#c4b84e` — sparing accent: small stars, markers, the audio section's play affordance.
- Olive `#404628` — the pathway chapter background and deep green text accents.

Neutrals: use white and black only as words (`white`, `black`) and mostly through opacity — for example cream at 70% opacity for secondary text on mahogany, mahogany at 60% for captions on cream. Hairline rules are the section's own text colour at roughly 20–30% opacity.

Type character, two families only:

1. A condensed grotesque sans in three weights — a heavy black weight for display headlines, a medium weight for navigation, buttons, and labels, and a light weight for large supporting lines. Headlines are uppercase, tightly leaded (line-height around 0.9–1.0), with slightly tight letter-spacing. Display sizes are viewport-relative and huge: the hero wordmark lines run at roughly 10vw, section headlines at roughly 5.5–7vw, and oversized background words can reach 15em. Navigation and button labels are small, around 14px, uppercase, with wide tracking.
2. An elegant high-contrast serif display face, used mostly in italic, for the counter-voice: the script-like line inside the hero, pull quotes, course titles, and the large soft statements that interrupt the condensed shouting. Serif lines are sentence case, generously leaded, and often much larger than body text — think 2–3.5em for statements.

Body copy is the light or regular condensed sans at about 18px on desktop with line-height near 1.5, dropping to 15–16px for card text and 14px for meta labels, durations, and footer links. Small eyebrow labels are 11–12px uppercase with letter-spacing around 0.2em. Corner radius is restrained: about 0.3em on buttons and cards, fully round (50%) only for circular badges, play buttons, and avatar placeholders. The overall impression is a printed poster that happens to scroll: flat colour fields, enormous type, thin rules, and very little shadow anywhere.

Layout rhythm: sections are full-bleed colour fields with content padded by roughly 2vw at the sides and generous vertical padding (hero content sits in about 15vh of top and bottom padding). Chapters are separated by soft gradient transition bands that blend one chapter colour into the next rather than hard edges, often split into left and right halves that gradient in opposite directions. A fine film-grain texture overlay sits above the colour fields at low opacity across the whole page.

## §2 Loader curtain and page frame

On first load, a full-screen curtain covers the page: a row of vertical colour columns (the load grid) in mahogany and red tones with the atelier wordmark centred on top. The wordmark fades out, then the columns collapse upward — each column scaling vertically to zero from a top transform origin — revealing the hero beneath. After the collapse the curtain is removed from layout entirely. The exact timings are in §8A; the sequence is delay, then collapse, then removal, and it must never block scrolling for longer than the animation itself. If JavaScript is unavailable, the curtain is simply absent and the hero shows immediately.

Clicking an internal navigation link reverses the trick: the curtain reappears, the wordmark fades in, the columns grow downward from a bottom transform origin to cover the screen, and only then does the browser follow the link. External links, anchor links, and links opening in a new tab are exempt and behave normally. Returning via the back button must not leave the curtain covering the page.

The grain overlay is a fixed, pointer-transparent layer above the colour fields but below the navigation, animated with a stepped jitter (see §8A). It is texture, not content: keep its opacity low enough that text contrast is unaffected.

## §3 Navigation and cart drawer

A slim fixed header, transparent over the hero and legible over every chapter colour (use cream text with a mix-blend or a subtle backdrop treatment; the important thing is that it never gains a solid bar background). Left cluster: "Courses", "About", "Testimonials". Centre: the wordmark "Velour Ember" in the medium condensed weight, uppercase, small. Right cluster: "Account login", "Contact", and a "Cart" button with a count badge showing 0. Labels are about 14px uppercase with wide tracking. On narrow screens the left and right text links disappear; a centred wordmark remains, with an account icon placeholder and the cart button at the right edge.

The cart button opens a right-hand drawer over a dimmed page. The drawer is cream, full height, roughly 420px wide on desktop and full width on small phones. It contains a "Your Cart" heading, a close control, an empty-state line "Nothing here yet", a subtotal row reading "Subtotal — $0.00", and two stacked buttons: "Pay with browser" (outlined, disabled-looking) and "Continue to Checkout" (solid mahogany). Below, a quiet link reads "Find a course". The drawer's entrance motion is the one genuinely rendered transition measured for this page — an 800ms fade of the overlay paired with an 800ms slide of the panel on a strong ease-out curve; see §8A for the exact values and implement the close as the reverse. The count badge never changes; there is no add-to-cart anywhere on the page.

## §4 Hero

A full-viewport (100vh) lava-red field. Centred composition, top to bottom:

1. A small eyebrow line in cream, sentence case, serif italic: "Relearn the language of your own body".
2. A spaced-letter line, each letter separated, small condensed medium uppercase in cream: "T H E   A R T   O F" — letterspaced so wide it reads as a rule of type.
3. The giant wordmark, two lines of condensed black uppercase in cream at roughly 10vw: "EMBER" over "ATELIER", or a single stacked statement of similar mass. A small four-point star glyph in chartreuse sits beside the first line.
4. Interleaved with the giant lines, an overlapping serif italic line in mahogany or cream at roughly 3.5vw: "the art of being present", positioned so it crosses the condensed type rather than sitting in its own row.
5. Below, a short centred paragraph in cream at 18px, maximum width about 34em: "Velour Ember Atelier teaches a slower, more honest relationship with the body — one lesson, one breath, one honest sensation at a time."
6. A pill button, cream background with mahogany text, labelled "Begin the work", linking to the featured course section.

Behind the type, a slightly taller-than-viewport portrait placeholder field (120% height, anchored to the top) in a deeper red tone at about 88% opacity gives the hero depth; its label reads "Hero portrait placeholder — teacher in red light". The hero content is vertically centred with roughly 15vh padding. At the hero's bottom edge, a gradient transition band melts the red into the next chapter's colour. On mobile the giant type scales with the viewport, the serif line moves below the wordmark, and the eyebrow wraps to two lines; nothing is hidden.

## §5 The teachings chapter

A dark mahogany chapter. It opens with a small eyebrow, "The Teachings", then a two-column arrangement: left, a portrait placeholder (label: "Portrait placeholder — teacher seated, window light") with a signature placeholder beneath it (label: "Signature placeholder"); right, three short paragraphs in cream at 18px explaining the school's premise — that most personal-development teaching asks the mind to transcend the body, while this work does the opposite and treats the body's signals as the curriculum. Invent the wording in that spirit; keep each paragraph under sixty words.

Beneath the columns, one enormous serif italic statement in cream spans the width, roughly 3em, centred: "What the body knows, the mind is still learning to say." A small text button under it, underlined, reads "More about this work". The chapter closes with a gradient band into cream.

## §6 Two virtues

A cream chapter headed by a small eyebrow, "On this journey, you will need…" and then two side-by-side panels, each with a background texture placeholder, a spaced-letter giant word, a serif title, a one-line subtitle, and a short paragraph:

- Panel one, pastel coral field: spaced letters "C O U R A G E", serif title "Courage", subtitle "Your instincts live in the quietest room of the body", paragraph about facing unmet fears and old defences without armour.
- Panel two, sunlight cream deepening toward clay rose: spaced letters "H U M I L I T Y", serif title "Humility", subtitle "Your body holds a wisdom the intellect cannot grade", paragraph about letting sensation outrank analysis.

An ampersand in large serif italic sits between the panels at the seam. On mobile the panels stack, courage first, and the ampersand becomes a centred divider. Each panel's background is a labelled texture placeholder ("Texture placeholder — coral wash") so the colour blocking survives without imagery.

## §7 Featured course and benefits

A chapter that returns to red-tinted ground — pastel coral melting into lava at the edges. Eyebrow: "The Ember Series". A large serif title: "Reclaim the principles of presence". Two columns: left, copy describing the flagship course in three short paragraphs and a price line, "The full series — $480, or four payments of $125", with two buttons, "Course details" (solid mahogany) and "Watch the trailer" (outlined cream). Right, a video placeholder box, 16:9, labelled "Trailer placeholder — 16:9", with a circular play badge in chartreuse at its centre and a duration caption "02:14". The play badge is decorative; clicking it may toggle the caption to "Trailer unavailable in this replica" but must not load any video.

Below, still in the same chapter, a benefits block headed "The Benefits of This Work" in condensed black uppercase at roughly 6vw. A list of five benefit statements, each a large serif line (about 2.3em) separated by hairline rules, written as outcomes rather than features. Invent five in this spirit: owning your self-worth without an audience; reading other people with accuracy and without projection; ending the loop of old relationship patterns; trusting the quiet pull of your own desire; keeping your integrity when it costs you. One statement repeats verbatim at the end of the list as a deliberate refrain, exactly as a chorus would. A centred closing line in condensed medium uppercase reads "This is crucial to becoming who you were meant to be", shown twice in succession at two sizes — small, then large — as a typographic echo.

## §8 Pathways, audio lesson, and journal

Pathways: an olive chapter split into two halves. Left half, eyebrow "The pathway to your spirit", giant condensed line "through Your Mind". Right half, eyebrow "The pathway to your soul", giant condensed line "through Your Body". A gradient image placeholder spans the seam behind both halves (label: "Gradient placeholder — olive to chartreuse wash"). The right half carries slightly more visual weight — larger type or a chartreuse star — because the page argues for the body. On mobile the halves stack, mind first, body second, each at least 60vh tall.

Audio: a cream chapter. Eyebrow "The Psychology of the Human Body", then the spaced-letter word "L I S T E N" in condensed black, a serif title "The Metaphor of the Tree", and a minimal audio player: a circular play button in mahogany with a cream triangle, a thin progress track in clay rose, and time readouts "0:00 / 0:00". The player is a visual replica only — pressing play toggles the triangle to a pause mark and back; no audio file is loaded and the times never advance. Beside the player, a large serif statement: "Your body carries an intelligence older and wider than any single thought." A button below reads "Let's Begin" and links to the featured course anchor.

Journal: a mahogany chapter headed "Field Notes of Slow Time" with an eyebrow explaining, in two sentences, that the teacher answers student questions here in short video essays. A "View all" text button sits at the header's right. Below, a row of three video cards (one wide feature card may lead on desktop), each card a 16:9 placeholder labelled "Video still placeholder", a serif title, a one-sentence description, and a duration in 14px meta type. Invent three entries, for example "Learning from Failure" (06:09), "Pain vs Pain" (10:29), and "Anger, Twice" (10:29), each with a fresh one-sentence summary. Cards are links to `https://velour-ember.example/notes` and do nothing else.

## §8A Motion Table

Evidence hierarchy used here: rendered transitions observed in a real browser first, then measured stylesheet values, then script literals. Rows marked "not recorded" were not observed with a trustworthy duration and must not be given an invented one.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Cart drawer overlay, on cart-button click (mobile viewport) | Opacity fade in | 800ms | ease | Rendered transition, observed |
| 2 | Cart drawer panel, on cart-button click (mobile viewport) | Transform slide in from the right | 800ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered transition, observed |
| 3 | Cart drawer, desktop viewport | Same fade and slide intended | not recorded | not recorded | Only cancellation events were observed on desktop; do not assume the mobile values were verified there, though reusing them is the reasonable build choice |
| 4 | Loader wordmark, on page load | Opacity fade out | 700ms | not recorded | Script literal |
| 5 | Loader curtain columns, on page load | scaleY 1 → 0, transform-origin top, after a 500ms delay | 1200ms | exponential ease-out, 1 − 2^(−10t) | Script literal |
| 6 | Loader wordmark, on internal-link click | Opacity fade in | 500ms | not recorded | Script literal |
| 7 | Loader curtain columns, on internal-link click | scaleY 0 → 1, transform-origin bottom, then navigate | 800ms | exponential ease-out, 1 − 2^(−10t) | Script literal |
| 8 | Page scrolling, wheel input on desktop | Smoothed scroll following | 1200ms | exponential ease-out, 1 − 2^(−10t) | Script literal; touch scrolling is not smoothed |
| 9 | Film-grain overlay, continuous | Stepped jitter through eleven translate keyframes (0%, 10%, … 100%), offsets between −15% and +15% | 1000ms, infinite | steps(4) | Measured stylesheet keyframes |
| 10 | Buttons and links, hover | Background and text colour swap | 100ms | not recorded | Measured stylesheet transition |
| 11 | Cards, panels, and generic interactive elements, hover | All-property transition (colour, transform, opacity as applicable) | 300ms | not recorded | Measured stylesheet transition |
| 12 | Image placeholders inside cards, hover | Transform scale | 500ms | not recorded | Measured stylesheet transition |
| 13 | Large media and texture fields, hover or reveal | Transform | 800ms | not recorded | Measured stylesheet transition |
| 14 | Section reveal on scroll, hero entrance choreography, parallax on texture fields | Any | not recorded | not recorded | Not observed with trustworthy timings; build these static or instant |
| 15 | Audio player play/pause toggle, trailer badge, journal card hover lift beyond row 11 | Any | not recorded | not recorded | Not observed; instant state change only |

Notes: a generic 800ms linear infinite spin keyframe exists in the stylesheet for loading indicators; it is a spinner artifact, not page choreography, and must not be replicated as a design element. No consent, cookie, or banner motion is part of this specification. Scroll-triggered reveals, if the builder wants them, must be instant or omitted — there is no measured duration to copy.

## §9 Subscribe and footer

Subscribe: a clay-rose chapter, centred. Eyebrow "Keep up to Date", serif headline "Letters from the slow body", one sentence of invitation, and an email form: a single underlined email input with placeholder "Your email address" and a solid mahogany button "Subscribe". Submitting shows an inline success line, "Thank you — please check your inbox to confirm", without sending anything anywhere; an empty or malformed address shows "Something went wrong — please check the address and try again". No data leaves the page.

Footer: mahogany, cream text. Left: the wordmark large in condensed black, the line "Relearn the language of your own body", and a two-sentence colophon about the atelier. Middle columns: "Explore" (About, Courses, Testimonials, Field Notes) and "Featured Course" (Course details, Watch the trailer). Right: contact block with `hello@velour-ember.example` and a social placeholder link labelled "Instagram" pointing to `https://velour-ember.example/instagram`. Bottom row, 14px, hairline above: "© 2026 Velour Ember Atelier", "Privacy Policy", "Terms & Conditions", each a placeholder link. The footer repeats the fixed header's destinations so the page ends where it began.

## Responsive

Measured breakpoints are 991px, 767px, and 479px (max-width). Behaviour by range:

- Above 991px: full three-cluster header, two-column teachings and course chapters, side-by-side virtue panels and pathway halves, three journal cards in a row, cart drawer about 420px wide. Display type uses the viewport-relative sizes from §1.
- 768–991px (tablet): this range is breakpoint-inferred, not directly rendered during measurement. Reasonable build: header keeps wordmark, account, and cart but drops the left text links; teachings and course columns narrow but stay side by side until they would crush below roughly 320px each; virtue panels stay paired with smaller spaced letters; journal cards go two-plus-one. State this inference honestly in code comments if you like; do not present it as measured.
- 480–767px: single column everywhere. Virtue panels and pathway halves stack; journal cards stack full width; hero type remains viewport-relative so the wordmark still fills the width; body copy drops to 16px; section side padding grows slightly relative to width so text never touches the edge.
- At or below 479px: body copy 15px, meta labels 12px, buttons full width in the course and subscribe chapters, cart drawer full width, footer columns stack with the wordmark first. The spaced-letter lines may reduce letter-spacing so "H U M I L I T Y" never overflows.

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were rendered during measurement; the page is very long on both (roughly 12,950px desktop, 10,775px mobile), so preserve the chapter order and generous vertical rhythm rather than compressing sections to fit. The cart drawer's rendered motion was verified on mobile; on desktop only its cancellation was observed, as noted in §8A row 3.

## What does not exist

- No cookie banner, consent dialog, or privacy popup of any kind.
- No real photography, video, audio, logo artwork, or signature — placeholders only, each labelled.
- No working commerce: no add-to-cart, no quantities, no checkout, no payment fields, no account creation or login form. The login link is a placeholder.
- No search, no filtering, no pagination, no comments, no chat widget, no social feed embeds.
- No pricing table beyond the single featured-course price line, and no other products.
- No scroll-triggered reveal choreography with measured timings — see §8A row 14. Do not invent one and claim it matches.
- No additional pages. Every link is an anchor or a `.example` placeholder.
- No webfonts, icon fonts, emoji, or external scripts and stylesheets of any kind.

## Build

Build a single self-contained page: one HTML file with embedded CSS in a `style` element and embedded JavaScript in a `script` element at the end of the body. Define the seven palette colours as custom properties on `:root` and reference them everywhere; the only other colour keywords permitted are `white`, `black`, and `transparent`, plus opacity adjustments. Structure the body as header, cart drawer, loader curtain, grain overlay, then one `section` per chapter in the order specified (§4 hero, §5 teachings, §6 virtues, §7 course and benefits, §8 pathways, audio, journal, §9 subscribe, footer), with gradient transition bands between chapters.

JavaScript responsibilities, and nothing more: run the loader sequence on load (rows 4–5 of §8A, then remove the curtain); intercept internal-link clicks for the exit curtain (rows 6–7) while exempting anchors, external links, and new-tab links; smooth wheel scrolling on non-touch devices (row 8) using requestAnimationFrame with the exponential ease-out, disabled under `prefers-reduced-motion`; open and close the cart drawer with the row 1–2 transitions, closing on overlay click, close button, and Escape, returning focus to the cart button; toggle the audio and trailer placeholders' visual states; and handle the subscribe form's inline success and error messages without any network request. Keep all copy exactly as specified, including the repeated benefit refrain and the doubled closing line in §7.

Accessibility floor: semantic landmarks, a skip link, visible focus states in chartreuse or cream depending on chapter, alt-equivalent text inside every placeholder via its label, aria-expanded on the cart button, aria-hidden on the grain and curtain, and colour contrast checked for cream on red and cream on mahogany at body sizes (increase weight or size rather than changing colour if a pairing is marginal).

## Verify

Before calling the build done, check each of the following against the rendered page:

1. Palette audit: search the file for hex values; only the seven §1 colours appear, each spelled exactly as given.
2. Leakage audit: search for any real-world brand, person, or domain name; none appears. Every link is an anchor or ends in `.example`, and the only email is `hello@velour-ember.example`.
3. Chapter order and colour sequence match §4–§9, with gradient bands between chapters and no hard colour cuts except where specified.
4. Hero: 100vh red field, spaced-letter line, giant two-line wordmark at roughly 10vw, overlapping serif italic, star accent, pill button, labelled portrait placeholder behind.
5. Cart drawer opens from the header button with an 800ms overlay fade and 800ms panel slide on cubic-bezier(0.19, 1, 0.22, 1), shows the empty state and $0.00 subtotal, and closes via overlay, button, and Escape.
6. Loader: wordmark fades in 700ms on load, columns collapse over 1200ms after a 500ms delay, curtain is removed afterwards, and internal-link clicks replay the cover sequence (500ms fade-in, 800ms column growth) before navigating. Back-button return never leaves the curtain up.
7. Grain overlay jitters in steps over a 1000ms infinite loop, sits below the header, ignores pointer events, and disappears under `prefers-reduced-motion`, as do smooth scrolling and the curtain.
8. Hover transitions use only the measured values: 100ms colour swaps, 300ms generic, 500ms card-media scale, 800ms large-media transform. No other durations exist anywhere in the file, and nothing marked "not recorded" in §8A has been given an invented timing.
9. Responsive passes at 1440×900, 991px, 767px, 479px, and 390×844: header collapses as specified, panels and pathways stack in the right order, spaced-letter lines never overflow, buttons go full width on small phones, and the drawer is full width at 390px.
10. Every media area is a labelled placeholder; there are no image, video, or audio elements loading external files, no webfonts, no emoji, and no cookie or consent UI anywhere.
11. The subscribe form validates inline, shows both specified messages appropriately, and makes no network request; the audio and trailer placeholders toggle visually without loading media.
12. With JavaScript disabled, all chapters, copy, and placeholders are readable and the page is fully scrollable; only the curtain, smooth scroll, and drawer are absent.
