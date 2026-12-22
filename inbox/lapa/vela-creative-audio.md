---
title: Vela — Creative Audio Agency
sourceUrl: https://qude.audio/
siteType: Agency & Studio
author: tole
tags: podcast, audio agency, dark editorial, scroll animation, studio
---

# Vela — Creative Audio Agency

## Role

You are a front-end builder recreating a single-page, dark, editorial website for a fictional creative audio agency that conceives, produces and distributes podcasts. Build it as one long scrolling page with a fixed header, a full-height hero, a manifesto, a client-work index with playable-looking audio cards, a three-step services sequence, a light "trades" section, a studio block, and a full-height recording/contact footer. All copy, names, clients, places and contact details in this specification are fictional placeholders — use them as written and do not substitute real brands, real people or real places.

## Goal

The page should feel like a recording studio at night: near-black background, oversized confident type, small uppercase micro-labels, pastel colour chips, round play buttons, and motion that is musical rather than decorative. A visitor should understand within one screen that this is a podcast agency, be able to browse past productions as a list of audio cards, read the three services (creation, production, distribution), meet the trades behind the work, see the studio, and finish by leaving a voice message through a record-your-message panel. Every audio control is a visual placeholder in the rebuild: pressing play may toggle its icon and a progress-looking state, but no real audio file is required.

## Rules

- Single page, in English, with the fictional copy supplied below. Do not invent prices, statistics or client results.
- Dark theme throughout except the one light "trades" section, which inverts to an off-white background with near-black text.
- No cookie banner, consent bar, newsletter modal, chat widget, preloader gate or age gate of any kind.
- Media are labelled placeholder boxes: write the label inside the box (for example "Placeholder — studio photograph, wide") instead of hot-linking images or video.
- Links are in-page anchors or clearly fictional destinations. The only email shown is hello@vela.example. Never use a real domain for email or external links.
- Type is described by character only: a clean grotesque sans with tight tracking for display, and the same family at small uppercase sizes for labels. Do not load a proprietary typeface by name; a system grotesque stack is acceptable.
- Colour comes only from the measured palette in §1. Do not add extra hex colours; tints must be opacity variations of those colours.
- Motion timings come only from §8A. Where §8A says "not recorded", use a plain fade or no animation rather than inventing a duration.
- Keyboard interaction in the hero (pressing V, E, L, A) is a playful extra: it must never block scrolling, typing in the contact form, or screen-reader use.
- Respect prefers-reduced-motion: disable the infinite pulsing loops, the elastic keyboard bounce and scroll-scrubbed transforms, and show all content in its final state.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven colours, plus opacity variations of them:

- Near-black ink / page background: #141212
- Off-white: #fff
- Pale lilac: #e1dbfd
- Soft teal: #90c3cd
- Coral orange: #ff764a
- Leaf green: #47b172
- Warm amber: #ffb84f

The five pastel/accent colours cycle in that order (lilac, teal, coral, green, amber) across the client cards and small tags, always with near-black text on top. Body text on the dark background is off-white; secondary text is off-white at reduced opacity. Hairline dividers are off-white at low opacity on dark, near-black at low opacity on the light section. A burnt-orange-red is used in words only for the small recording dot and the studio call-to-action disc — render those in the coral orange above so the palette stays at seven colours.

Type character: one grotesque sans family throughout. Display headlines are very large, medium weight, tight line-height (around 0.95–1.05) and slightly tight tracking, often with a macron-style accent over one vowel as a graphic quirk in eyebrow words (for example "Rēferences", "Tēam", "Trādes"). Eyebrows and nav labels are tiny — around 9–12px — uppercase, with wide tracking. Body copy is 16–18px with generous line-height. Section headlines step through roughly 44px, 75px and 105px at desktop widths; the hero headline is the largest text on the page, and the four giant hero letters are larger still, in the region of 300px at full desktop width, clipped by their containers. Numerals for durations and counts use the same sans, tabular where possible.

Shape language: cards and image placeholders have a modest 10px radius; pills, play buttons and call-to-action chips are fully round (44–50px radius or 100%); small tags use a 3–5px radius. Borders are 1px hairlines. There are no drop shadows except a soft bottom gradient on mobile behind the fixed menu button.

Layout rhythm: page side padding is 20px on small screens and 50px from tablet up. Sections breathe with large vertical gaps — up to roughly 240–270px of empty dark space before the services block on desktop. Content is left-aligned and editorial; centre alignment is reserved for the hero letters, the menu overlay and the footer call to action.

## §2 Fixed header and menu overlay

A fixed header spans the top: a three-column grid with the wordmark left (a small SVG-style text logo, about 97px wide, reading "vela" with a registered-style dot), a centred "Menu" button, and a right-aligned pill call to action "Book a call" with a small dot. Header padding is about 10px vertical on mobile, 25px on desktop, with 50px side padding on desktop. On mobile the logo sits top-centre and the Menu button moves to a fixed position at the bottom centre, over a 70px-tall gradient strip that fades from near-black at 90% opacity to transparent, so the button stays readable over content. The "Book a call" pill is off-white with near-black 9px uppercase text, 44px radius, and inverts on hover. Near the very bottom of the page the pill fades out so it does not compete with the footer.

Pressing Menu opens a full-screen navigation overlay: near-black panel, centred large links — References, Services, Team, Book a call, Contact — each line masked and rising into place with a stagger (see §8A). The Menu button label cross-fades as it toggles to a close state. While the overlay is closed it must be pointer-events: none and removed from the tab order. Escape closes it. Anchor links scroll to the matching section and close the overlay.

## §3 Hero — "Let's record"

The hero fills the first viewport on desktop (full screen height, three rows: top row, flexible middle, bottom row) on the near-black background. Top-left eyebrow: "Let's record". The headline reads, over two masked lines:

"Creative
Audio Agency"

followed by a baseline paragraph: "Creation, production & distribution of podcasts. In Brindleford. And everywhere else." To one side, a round play disc (about 100px, coral) labelled "Play" with a triangle glyph; it scales slightly on hover.

The lower hero is dominated by four giant letters — V E L A — set side by side at roughly 300px, each in its own column, off-white outline or solid depending on state, with the caption "With your keyboard" and the letters repeated small beneath, plus a "Scroll or play" hint at the bottom edge. Pressing the matching physical key (or tapping a letter) makes that letter pop with an elastic scale and settle back with a bounce (timings in §8A), and toggles a short placeholder audio state. On load, an intro sequence plays once: the four letters rotate/rise into place with staggered timing, the headline lines rise from their masks, then header, baseline and play disc fade in. The intro overlay itself then fades and is removed from layout — it must never trap the visitor if scripts fail; content is visible by default and the intro is an enhancement.

## §4 Manifesto and rotating questions

Below the hero, a manifesto block: a large quote, "Making a podcast is giving someone a voice", beside or above a column of body copy in the founder's voice — childhood fascination with music and radio, falling for the power of the voice, the podcast as sound and meaning in synergy, helping each person share a passion and land a message with craft and pleasure. Sign-off: "Mara Ellison — Founder of Vela", with a pill button "Listen to the manifesto" and a duration label. A large soft circle in coral sits at the edge of this block and gently pulses in opacity on a 2-second loop (see §8A); it is decorative and aria-hidden.

Then a sequence of large rotating questions, one visible at a time, cross-fading and sliding horizontally as the visitor scrolls or on a timer: "You have a (vague) idea?" / "A (wild) urge?" / "A message (to shout)?" / "Need a small hand?" / "Or shall we handle everything?" / "You are in the right place." A "Contact us" pill follows. Exact rotation timing was not recorded — use a calm interval and pause on hover/focus, or tie the change to scroll position; do not present an invented millisecond value as measured.

A summary band follows: "Together, let's put your project — In shape. In sound. Online." with a line listing who it is for: "Institutions, companies, independent creators, sports clubs, associations, brands… and tomorrow, who knows? The introverts, the avant-garde, the originals, the expansive, the elders, the dreamers, the spiritual? You?" Under it, a row of small skill tags: Concept, Writing, Voice-over, Sound identity, Recording, Editing, Sound design, Mixing, Distribution. On desktop a set of these tags can pin/follow as fixed labels while scrolling the client list; on mobile they are a simple wrapping row. If pinning is complex, a static row is an acceptable honest simplification — say so in code comments, not on the page.

## §5 References — client productions

Section eyebrow "Rēferences" with a masked rising headline. A grid/list of nine production cards. Each card: a pastel background cycling lilac → teal → coral → green → amber, 10px radius, a placeholder box labelled "Placeholder — cover artwork" (some cards use a muted looping-video placeholder box instead, labelled as such), the client name as a headline, a year or year range, a count line such as "5 podcasts", and a round play button with a duration such as "Listen 00:14". Fictional entries, in order:

1. Northwind Racing — 2021 — 5 podcasts
2. Harbor Roasters — 2021 — 12 podcasts
3. Kingsway Rugby — 2021–2022 — 10 podcasts
4. Paperplane Press — 2021–2023 — 28 podcasts
5. Orbit Ledger — 2021–2023 — 6 podcasts
6. Shockwave Radio — 2021 — 6 podcasts, with a small flame-style badge "Golden Mic 2021" as text
7. Riverbend Region — 2020 — internal communications, 6 podcasts, marked "Confidential"
8. Stadium Club — 2019–2020 — 31 podcasts
9. Brindleford City — 2020–2023 — 4 podcasts

Cards reveal on scroll: artwork scales/translates into place with scroll-scrubbed motion, and a row of small client wordmark placeholders (text only, e.g. "Placeholder — client wordmark") fades/rises with a stagger once the section bottom approaches. Hovering a card lifts its play button colour/opacity; pressing play toggles the icon to pause and animates a thin progress bar across the card footer — progress timing follows the labelled duration only as a visual, and only one card may appear to play at a time. Card width transitions (the progress/underline width) run at 300ms ease as recorded in §8A.

## §6 Services — Creation, Production, Distribution

Eyebrow "Services". Three oversized masked words stack as a visual index — "Creation / Production / Distribution" — rising with scroll-scrubbed motion beside placeholder imagery that scales into place. Then three numbered article cards that stack/stick as the visitor scrolls (each card pins briefly while the next slides over, scroll-scrubbed; on mobile they simply stack in flow):

1. Creation — "You have an idea? We have the method." Body: there are a thousand and one ways to make a podcast; the team helps find yours, choosing format, editorial construction, duration, narration style, voices, packaging and technical needs so the message shines.
2. Production — body in three beats: pre-production (script writing, voice casting, sound identity), recording (in the Brindleford studio, on site, or in a mobile studio), post-production (editing, sound design, mixing, mastering). A dedicated team of selected professionals joins at each step, as needed.
3. Distribution — "Having a podcast is good. Getting it heard is better." Hosting, publishing to listening platforms, an embeddable player, presentation text and artwork, audience optimisation and listening statistics — handled end to end, if the client wishes. A row of generic platform chips follows, labelled as placeholders: "Placeholder — podcast platform" repeated, rather than real platform names or logos.

A closing statement in large type: "At Vela there are no small or big projects. Only people, creativity and sharing. Every podcast should be a succession of moments of pleasure — exceptional moments. Conception, production, distribution. And listening."

## §7 Trades, studio and record-a-message footer

Trades ("Our trādes") is the single light section: off-white background, near-black text, 25–50px padding. A list of seven roles, each a row with the role name large and a "Listen" pill with a duration: Authors 00:26, Project leads 00:25, Graphic designers 00:25, Sound engineers 00:32, Journalists 00:36, Directors 00:32, Voice actors 00:35. Rows are separated by hairlines; hovering a row shifts its background/colour over 500ms ease; a single floating preview card (placeholder box labelled "Placeholder — portrait") follows the active row on desktop and scales in at 300ms. On mobile the preview card is omitted and rows are full-width tap targets.

Studio: a dark block with the word "Studio" repeated as a graphic stack (four lines, alternating alignment), placeholder photographs labelled "Placeholder — studio photograph", and the line "Come and discover or book the studio" with a fictional address, "14 Lantern Yard, Brindleford", a "See on a map" text link (fictional destination), and a "Book a visit" pill. A large coral disc acts as the section's call to action and pulses gently; its recording-dot companion blinks on a 1-second loop.

Footer / record: full-height on desktop, near-black, eyebrow "Start recording", huge headline "Let's talk". Copy: "First contact, a testimonial or a simple hello… Leave us an audio message and your details if you would like a reply. No recording will be used without your consent." A recorder panel with buttons Start / Listen / Download / Delete / Send, a red recording dot, and a simple form (name, email, message) beneath; the consent sentence repeats under the panel. Buttons are functional-looking placeholders: Start toggles a recording state and timer, Delete resets it, Send shows an inline thank-you state — no real microphone access is requested and no data leaves the page. Contact row: a fictional phone number shown as +00 000 000 000, the email hello@vela.example, a "Book a call" pill, and text links "Photo profile" and "Professional profile" as social placeholders. Bottom line: "Site by Studio Fern" and a "Legal" link. The footer content rises/fades with scroll-scrubbed motion as it enters.

## §8A Motion Table

Evidence hierarchy used: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are only those actually measured; anything else is marked not recorded. Consent, loader, spinner, skeleton and zero-duration no-op artifacts are excluded from the counts and from this table. No consent control was clicked during capture; the only click target exercised was the Menu button, and no banner is replicated.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load (intro) | Four giant hero letters | Rotate / rise to rest, fade in | 900–1200ms per letter | power3.out; first letter delay 400ms, others start together |
| Page load (intro) | Registered-style dot by letters | Rise, fade in | 1000ms | power3.out, delay 100ms |
| Page load (intro) | Intro letter paths | Fade out, then intro removed | 600ms | power3.out, stagger 100ms, delay 400ms |
| Page load | Hero headline masked lines | Rise from mask, un-rotate | 800ms | power3.out, stagger 100ms, delay 200ms |
| Page load | Header, baseline, play disc | Fade in | 3000ms | power3.out, delay 1000ms |
| Page load | "Book a call" pill | Rise, fade in | 400ms | power4.out |
| Key press / tap V, E, L, A | Matching giant letter | Scale to 1.05, then settle to 1 | 500ms out, 500ms back | Elastic ease-out, then Bounce ease-out |
| Menu toggle | Menu button label spans | Cross-fade | 300ms | ease (rendered) |
| Menu open/close | Overlay panel | Slide/fade, transform-origin top centre | 800ms opening, 600ms closing | cubic-bezier(0.25, 0, 0, 1); closing delay 500ms |
| Menu open | Overlay links | Rise from mask | 400ms each | cubic-bezier(0.85, 0, 0.79, 0.99); delays 0, 50, 100, 150, 200, 250, 300ms |
| Menu open | Overlay sub-items | Fade + rise | opacity 700ms, transform 500ms | cubic-bezier(0.25, 0, 0, 1) / cubic-bezier(0.15, 0.8, 0.4, 1); delays 200–500ms in 50ms steps, reversed order |
| Hover / state | Logo, menu button, pills, links, trade rows | Opacity / colour / background-colour change | 500ms | ease (rendered, both viewports) |
| Hover / state | Header gradient, header links, call-to-action pill | Opacity change | 400ms | ease on desktop; cubic-bezier(0.25, 0, 0, 1) on mobile |
| Hover / playing | Card progress / underline width | Width transition | 300ms | ease (rendered, desktop) |
| Ambient loop | Manifesto circle (::before) | Opacity 1 → 0 → 1 | 2000ms, infinite | linear overall, ease per keyframe |
| Ambient loop | Underlined play highlight word | Opacity 1 → 0.3 → 1 | 2000ms, infinite | linear overall, ease per keyframe |
| Ambient loop | Recording dot | Opacity 1 → 0 → 1 | 1000ms, infinite | linear (rendered on mobile) |
| Scroll (scrubbed) | References headline lines | Rise from mask | scrubbed over 500px of scroll — ms not recorded | power3.out |
| Scroll (scrubbed) | Reference artwork / video placeholders | Translate + scale to rest | scrubbed over 500px of scroll — ms not recorded | power3.out |
| Scroll (enter) | Client wordmark row | Fade + rise | 350ms | power3.out, stagger 80ms |
| Scroll (scrubbed) | Services index words + imagery | Rise / scale to rest | scrubbed over 500px of scroll — ms not recorded | power3.out |
| Scroll (scrubbed) | Service article cards | Stack / pin while next card covers | scrubbed — ms not recorded | not recorded |
| Scroll (scrubbed) | Trades section, footer record block | Translate / fade into place | scrubbed over 280–400px of scroll — ms not recorded | not recorded |
| Hover (desktop) | Floating trade preview card | Scale to rest | 300ms | not recorded |
| Rotating questions | Question lines | Fade + horizontal slide | not recorded | power4.in out, power4.out in (script literal, no duration) |

Rendered capture summary: desktop viewport 1440×900 produced 148 animation events, of which 101 were started genuine animations (the rest cancellations); mobile viewport 390×844 produced 395 events, of which 229 were started genuine animations after excluding two zero-duration no-ops. The dominant rendered transitions were 500ms ease colour/opacity/background changes, 400ms ease opacity changes, and 300ms ease width changes on desktop. A handful of very short fractional durations appeared during scroll scrubbing; they are scrub artifacts, not design timings, and are not used above. Script-driven intro and keyboard motion (power3.out, Elastic, Bounce) is specified from script literals because those tweens do not surface as stylesheet animations in the capture.

## Responsive

Breakpoints measured in the stylesheet: 370px, 640px, 768px, 1024px, 1200px and 1536px (min-width), with matching max-width rules at 767px, 999px/1000px, 1023px and 1200px. Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured, so the following is observed, not assumed: page height is roughly 9935px on desktop and 6966px on mobile. Below 1024px the header logo centres at the top, the Menu button docks fixed at the bottom centre over its gradient strip, and the hero is no longer locked to full screen height. Side padding drops from 50px to 20px. Giant hero letters scale down with the viewport and remain in one row of four; headline sizes step down through the 105px / 75px / 44px scale. Client cards go from a multi-column grid to a single column; service cards stop pinning and stack in flow; the trades preview card is hidden and rows become full-width; the footer keeps its recorder panel full-width with stacked buttons. Touch targets for play buttons and pills stay at least 44px. Between 768px and 1023px a two-column card layout is acceptable. Nothing may overflow horizontally at 390px width; the repeated "Studio" stack and giant letters must clip inside their containers.

## What does not exist

- No cookie or consent banner, and no consent settings dialog.
- No prices, pricing table, checkout, cart or booking calendar — "Book a call" is an anchor to the footer only.
- No blog, news list, search, filters, pagination or separate sub-pages; everything is this one page.
- No real audio files, waveform editor or microphone capture; all playback and recording is a visual placeholder state.
- No client logos as images — wordmarks are text placeholders only.
- No map embed; the studio address link is a fictional text link.
- No newsletter signup, pop-up, chat widget or social feed embed.
- No light-mode toggle; the trades section is light by design, everything else stays dark.

## Build

Build a single static page (semantic header, main with sections, footer) with one stylesheet and one small script; a framework is unnecessary. Structure: fixed header + menu overlay, hero with intro letters and keyboard play, manifesto, rotating questions, summary/tags, references grid, services index + three stacking cards, trades list with floating preview, studio block, record footer. Use CSS custom properties for the seven palette colours. Implement masked headline rises with overflow-hidden wrappers and transform transitions; implement scroll reveals with an intersection observer and the scrubbed effects with a scroll listener mapping scroll progress to transform, honouring the §8A timings and the not-recorded notes. The intro sequence runs once on load and removes itself; if the script fails, all content remains visible. Audio cards and the recorder are state machines in the script (idle / playing / paused; idle / recording / recorded / sent) with aria-pressed and live-region announcements. All placeholder media are divs with visible labels and the correct aspect ratios. Keep the whole page self-contained: no external fonts, images, trackers or libraries are required, though a tween helper may be used if it reproduces the §8A easings faithfully.

## Verify

- Header: logo left, Menu centre, pill right on desktop; logo top-centre and Menu docked bottom-centre with gradient on a 390px viewport; overlay opens with staggered links, closes on Escape and on anchor click, and is not focusable while closed.
- Hero: intro letters and headline rise once, header/baseline/play fade in, pressing V, E, L, A pops only the matching letter with the elastic/bounce settle, and typing in the footer form never triggers the letters.
- Palette: only the seven §1 hex values appear in the stylesheet; pastel cards cycle lilac, teal, coral, green, amber with near-black text.
- References: nine fictional cards with years, counts and durations as listed; only one card shows a playing state at a time; progress width animates at 300ms ease.
- Services: three numbered cards in order with the supplied copy; platform chips are generic placeholders with no real platform names.
- Trades: light section, seven roles with durations, 500ms hover transitions, floating preview on desktop only.
- Footer: recorder buttons cycle through their placeholder states without requesting microphone access; email reads hello@vela.example; no real brand, person, place or domain appears anywhere on the page.
- Motion: spot-check §8A timings (menu links 400ms with 50ms stagger steps, ambient loops 2000ms and 1000ms, hover transitions 400–500ms ease); scrubbed effects track scroll rather than playing on a timer; prefers-reduced-motion disables loops and scrub transforms.
- Responsive: no horizontal overflow at 390px, 768px, 1024px and 1440px; giant letters and the Studio stack clip cleanly; tap targets are at least 44px.
- Absence check: no cookie banner, no prices, no map embed, no external requests for fonts or images.
