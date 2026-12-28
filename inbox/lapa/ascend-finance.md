---
title: Northloop — Cash and Credit for Real Life
sourceUrl: https://tilt.com/
siteType: Finance
author: tole
tags: finance, credit, snap-scroll, dark-hero, editorial
---

# Northloop — Cash and Credit for Real Life

## Role

You are a front-end developer building a single-page marketing homepage for a fictional consumer-finance brand called Northloop. The page offers three fictional products — a credit card, a small cash advance, and a credit-building line of credit — to people whose income and spending habits say more about them than a single credit score does. You work with a fixed header with a mega-menu, a full-viewport near-black hero with four floating portrait photograph cards around an enormous condensed headline, a three-product card section, a desktop-only full-screen chapter sequence in which a photograph grows from a small centred tile to fill the screen while three short statements take turns, stacked full-screen chapters on smaller screens, an app-tools section, a member-momentum section with large statistics, and a tall dark footer carrying navigation, a join call to action, and dense fictional disclosure copy. Every photograph, portrait, card image, logo, star-rating badge, and app-store badge is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a confident, poster-like finance brand that talks about people rather than scores. The visitor first meets a near-black screen: one huge two-word headline in a tall, heavy condensed grotesque, a short supporting line, a review-rating line, and four portrait photographs of working people that rise into place, drift gently, incline in three dimensions, and lean toward the pointer. Scrolling on desktop does not glide freely through the middle of the page; it steps, one full-screen section at a time, with an 800ms eased move, and inside the chapter section a centred photograph grows under the visitor's wheel or touch until it fills the screen and the first statement fades up over it. Two further statements then slide up over the photograph in turn, tracked by three small progress dots. Below that choreography the page relaxes into pale, quiet sections: three app-tool cards, then member statistics set very large, then a dark footer that is itself at least a full viewport tall on desktop. Success means the contrast is unmistakable — black poster hero, pale product and tools sections, photographic chapters, dark disclosure footer — the typography mixes a heavy condensed display voice with italic serif accent words, and every motion is either a slow ambient drift or a precise, eased step. Nothing looks like a bank template; nothing is decorated without a job.

## Rules

- Fictional content only. The brand is "Northloop"; its products are the "Northloop Card", "Northloop Advance", and "Northloop Line". Invent every product name, card tier, limit, fee, statistic, review count, rating, partner, issuing institution, licence number, person, and disclosure. Do not use any real brand, real bank, real review platform, real payment network, real app store, real regulator, or real person name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — nurse pushing a supply cart down a bright corridor]`, `[CARD PLACEHOLDER — fictional payment card, chartreuse edge]`, `[LOGO PLACEHOLDER — fictional Northloop wordmark]`. Placeholder boxes may carry a subtle gradient, shadow, or the ambient drift described in §8A so motion can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `help@northloop.example` and `https://northloop.example/apply`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice modal, chat widget, or tracking prompt of any kind, even as a visual imitation. A plain "Privacy choices" text link in the footer is allowed; it must not open a consent imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using openly licensed equivalents or system fonts: a tall heavy condensed grotesque for display, an italic serif for accent words, a wide-tracked extended grotesque for some labels, and a neutral grotesque sans for body and interface text.
- Colour is restricted to the measured palette in §1. Do not invent accent colours; the single saturated note is the chartreuse used for primary calls to action and small highlights. Intermediate tones come from opacity over the near-black or the pale ground.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- Financial copy stays fictional and responsible: amounts, eligibility, and outcomes are invented examples, never guarantees. Keep the disclosure section present and legible; do not present invented approval rates or statistics as real-world facts outside the fictional page.
- The whole page must remain usable with a keyboard, with touch, and on a 390px-wide phone. The desktop step-scroll must never trap keyboard users: arrow keys, page keys, tab order, and a visible focus ring all keep working, and under reduced motion the page scrolls natively with every section fully readable in order.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours; everything else is opacity over these or a placeholder-internal tone:

| Role | Hex | Usage |
|---|---|---|
| Near-black | `#0b0b0b` | Hero and chapter-adjacent dark ground, deepest panels |
| Warm ink | `#100f0f` | Headings and body text on pale grounds, header foreground on light sections |
| White | `#ffffff` | Text on dark, pale card fills, light buttons |
| Pale ground | `#fafafa` | Product, tools, and reviews section background |
| Warm paper | `#f7f5ef` | Footer wordmark and light text tints, soft card fills |
| Muted warm grey | `#64635c` | Secondary text, captions, disclosure small print on light |
| Chartreuse | `#e4e24e` | Primary call-to-action fill, progress and highlight accents |

The page alternates hard between near-black and pale: hero near-black, products pale, chapters photographic with white text, tools and reviews pale, footer a dark neutral close to the near-black (use the near-black at full strength; do not add an eighth grey). Chartreuse appears sparingly — the main join/apply buttons and tiny accents — and darkens only by opacity on hover. Secondary text on dark is white at 40–64% opacity; secondary text on pale is warm ink at about 40–70% opacity or the muted warm grey. Hairlines are warm ink or white at low opacity. Do not introduce blues, purples, or a second accent; the review stars and any rating badge are placeholder-internal tones only.

Type character, four voices:

- A tall, heavy condensed grotesque, weight about 900, tight letter-spacing (about -0.01em to -0.005em at display sizes), line-height 1.0 or slightly below, for the hero headline, section headings, chapter statements, and large statistics. It reads like a poster face: narrow letterforms, flat terminals, no softness.
- An italic serif, semibold, used for exactly one accent word inside many display headings — the emotional word of the sentence is set in italic serif while the rest stays condensed grotesque. This mix is the brand signature; never set a whole heading in the serif.
- A wide, extended grotesque, regular and medium, for some navigation and label settings where a broader stance is wanted.
- A neutral grotesque sans, regular and semibold, for body copy, buttons, card text, footer columns, and disclosures.

Measured fluid scale (a fluid unit grows with viewport width on small screens and floors on desktop; implement with clamp-style scaling that lands on these sizes):

- Hero headline: about 70px on a 390px phone, about 80px at tablet width, up to about 188px on desktop, two stacked lines, centred.
- Chapter statements: about 56px fluid, line-height 1.0, balanced wrapping.
- Section headings: about 31px on mobile, 44px on desktop, max-width about 354px mobile / 644px desktop, centred.
- Product and tool card titles: about 20–24px. Card body and supporting lines: 14–16px.
- Body copy: 16px, line-height about 1.4. Small copy 13–14px. Captions, issuer lines, and footnotes: 11–12px, often white at 40% opacity on dark.
- Buttons: 14px on mobile, 16px on desktop, height 40px mobile / 44px desktop, horizontal padding 20px / 24px, fully rounded pill shape.
- Corner radius: pills are fully rounded; cards and photograph tiles use 18–32px radius (32px on desktop chapter and product imagery, 18–20px on smaller cards); small chips about 12px. Nothing on the page is square-cornered except full-bleed section grounds.
- Page gutter: about 24px on mobile, 80px on desktop in the footer; section vertical padding about 64px where sections are not full-viewport.

## §2 Header and mega-menu

A fixed header sits over everything, transparent at rest, its foreground colour adapting to the section beneath: white over the hero and photographic chapters, warm ink over the pale sections. The left holds the wordmark placeholder; the centre/right holds primary links — "Credit Cards", "Cash Advance", "Line of Credit", and a "Company" disclosure button — visible as a row only at extra-wide widths (1280px and up in the measured layout); below that a menu toggle opens the full menu. At the right sit "Log in" and a pill "Sign up" button. Header height is roughly 64–80px including safe-area padding at the top.

The "Company" item and the mobile menu open a mega-menu panel: grouped columns headed "Products" (Cash Advance, Line of Credit, Credit Cards), "Explore Credit Cards" (three fictional card tiers, for example "Starter", "Builder", "Everyday" — invent tier names, never reuse a real tier name), "Company" (About us, Careers, Reviews), and "More" (View all cards, Respond to a mail offer, Download the app, Blog, FAQ, Legal, Terms of Service). Menu links carry an animated underline: a 1px line in current colour grows from 0 to full width over 300ms on hover or focus-visible. The header hides by translating up out of view in some scroll states and returns the same way, a 200ms ease-out transform; over pale sections at narrower widths its background gains a 4px backdrop blur. When the menu is open the header foreground turns white and the panel ground is a dark neutral. Menu list items animate in over 450ms with a slight overshoot (see §8A); the panel ground fade itself was not separately recorded, so keep it within the 250ms family and mark any value you choose as an estimate. The menu must be fully keyboard operable, close on Escape, and return focus to its toggle.

## §3 Hero — poster headline and floating portraits

The hero is exactly one viewport tall, near-black ground, content centred as a column. At its centre, the headline in two lines — for example "Potential" over "counts" — in the heavy condensed voice at the §1 hero size, white, with a soft drop shadow (0 12px 24px black at 50% opacity) so it stays legible over the photographs. Beneath it a short supporting line in the neutral sans, for example "We see you, and we know you are more than a credit score." — invent equivalent fictional copy; do not copy real marketing lines beyond generic phrasing. A review line follows: a small star-rating badge placeholder and text such as "Excellent 4.8 out of 5" with an invented review count, all fictional.

Four portrait photograph placeholders are absolutely positioned around the headline, overlapping the edges of the text block: one upper-right (about 20.5% of viewport width on desktop, aspect about 394/284), one lower-right (about 23.5% wide, aspect about 450/314), one lower-left (about 21% wide, aspect about 406/316), and one mid-left (about 22% wide, aspect about 427/284). Subjects are working people in bright settings — a nurse with a supply cart, a young woman smiling in sunshine, a parent carrying a baby at home, a young man in profile — described in the placeholder labels, never real photographs. On mobile the four tiles reposition by percentage coordinates to frame the smaller headline, widths roughly 33–50% of the viewport, some bleeding toward the edges.

Each tile rises into place on load: starting translated down by a full viewport height, it travels to rest over 1500ms with `cubic-bezier(0.215, 0.61, 0.355, 1)`, delays staggered 0ms, 80ms, 160ms, and 240ms across the four tiles. After arrival each tile drifts forever: a yoyo float of 12–19px vertical travel with 1.6–2.2 degrees of rotation, periods 3800ms, 4200ms, 4600ms, and 5100ms, sine ease-in-out, starting after the rise (delay base 1500ms plus the same 80ms stagger). On desktop each tile also rests at a slight three-dimensional incline (rotationX/rotationY pairs between -6 and 6 degrees) and leans toward the pointer: pointer position normalised to -1..1 on each axis moves tiles by up to 60px scaled by per-tile depth factors 1, 0.55, 0.8, and 0.4, smoothed over 600ms with a power3-out ease, returning to rest when the pointer leaves. When the visitor steps away from the hero on desktop, all four tiles sweep up 600px over 800ms power2-in-out, and sweep back on return. On mobile there is no pointer lean; instead the tiles parallax upward about 220px scrubbed across the hero's scroll-out. Under reduced motion, tiles rest in place with no rise, float, lean, or sweep.

## §4 Products — three offers

On the pale ground, a centred heading of the form "Cash and credit powered by your potential" — with "potential" as the italic serif accent word — above three product cards in a row on desktop, stacked on mobile. Each card is a tall rounded panel (32px radius on desktop) with a photographic or card placeholder, a product title, a one-line promise, two or three short benefit lines with small marker glyphs, a pill "Get started" button, and an 11px issuer/caption line at reduced opacity. Fictional content, for example:

- "Credit Cards" — "Spending power that grows with you"; benefits: pre-qualify with no impact to a credit score, ready to use when approved, limit review after a few months of on-time payments; caption naming a fictional issuing partner, for example "Northloop Cards are issued by Fictional Partner Bank."
- "Cash Advance" — "Up to $500, fast" with invented amounts; benefits: a small invented range such as $10–$500, no interest or late fees, no credit check; caption noting optional instant delivery and possible fees.
- "Line of Credit" — "Up to $1,000, made for building positive credit history" with invented amounts; benefits: all scores welcome to apply, a starting range that can grow over time, flexible repayment; caption naming a fictional issuing partner.

Card grounds alternate between dark neutrals and pale fills with white or warm-ink text accordingly; the call-to-action pill is white on dark cards and inverts on hover (transparent ground, white border and text), colour/background/border/opacity transitioning over 250ms ease-out. The whole card may be a link with the button as its visible affordance; keep one tab stop per card. Entrance timing for this section beyond the shared heading roll (§7) was not separately recorded; do not invent a bespoke stagger and present it as measured.

## §5 Chapters — the growing photograph (desktop)

At 1024px and wider, and only when reduced motion is not preferred, the middle of the page becomes a stepped sequence of full-viewport sections: hero, products, chapters, tools, reviews. Wheel, touch, arrow keys, and page keys move one section at a time with an 800ms power2-in-out translation of the whole content column, a 150ms cooldown after each step, and a native-scroll gate of 120ms so ordinary scrolling resumes cleanly after the sequence ends at the footer. Sections announce enter/leave so their internal animations can play or reset.

The chapters section itself is one viewport tall, pale ground, overflow hidden. At its centre sits a photograph placeholder tile — an artist in her studio, sketches pinned behind her — starting scaled to 0, with a radial darkening overlay (transparent centre to 40% black at the edges) scaling with it. Flanking the tile, two halves of a statement — for example an italic-serif "Fair" plus "access." on the left and "Full stop." on the right — start pushed off toward the screen edges. As the visitor wheels or drags, a progress value scrubs from 0 to 1 across about 1100px of wheel travel (340px of touch travel), smoothed with a 160ms response: the photograph scales up to fill the screen, the two statement halves slide outward and away, and once progress passes 0.8 the first chapter copy fades and rises 24px into place over the photograph. Releasing early snaps the progress to 0 or 1 depending on thresholds (below 0.05 settles back, at or above 0.8 completes), at a settle speed of about 4 units per second. The header foreground flips from warm ink to white once the photograph covers the header band.

Chapter one copy: a 56px statement with an italic accent word, for example "Ready when you are", a paragraph of invented copy about recognising readiness from many signals rather than one score, and a pill "Get started" button. Two further chapters then slide up over the photograph as full-screen layers, each translating from 100% below to rest, their copy fading/rising 24px with a 350ms ease-out transition: chapter two, for example "Finding a day one", about matching an offer that fits; chapter three, for example "Progress you can see", about higher limits and better offers over time. Stepping between chapters animates the layer stack over 800ms power2-in-out; jumping across two chapters takes 1500ms for the first transition plus 800ms for the second, matching the measured step durations 1500ms / 800ms / 800ms. Three progress dots sit at the section edge; the active dot's fill scales horizontally with the transition (scaleX 0 to 1, same duration and easing), and clicking a dot steps directly to that chapter. Under reduced motion, or below 1024px, none of this scrubbing happens: see §6.

## §6 Chapters — stacked full-screen panels (mobile)

Below 1024px the chapter sequence is three separate full-viewport sections, each a full-bleed photograph placeholder with a radial darkening overlay, white text, the 56px statement with its italic accent word, the supporting paragraph, and the pill button. The same three fictional statements as §5 are used, in the same order, with the same invented copy. There is no growing tile, no scrub, and no progress dots; the visitor simply scrolls. The desktop chapters section is hidden entirely at these widths, and the stacked panels are hidden at desktop widths, so assistive technology should only ever meet one copy of the chapter content — use responsive hiding that also removes the hidden copy from the accessibility tree.

## §7 Section headings — rolling words

The tools and reviews headings (and the products heading where it uses the same treatment) animate their words in when their section is entered: each line is masked, words start translated down 100% of their height and rotated 6 degrees around their bottom-left origin, then roll to rest over 800ms power2-out with a 100ms stagger between words, the first line starting after a 150ms delay and later lines overlapping the previous line's timeline by a quarter of its duration. Entering a section from below replays the roll; entering from above (scrolling back up) shows the words already settled. Line masks carry a little extra inline and bottom padding (0.15em / 0.2em, offset by -0.2em margin) so descenders and italic overhang are never clipped. Under reduced motion the headings are simply present. The accessible name of each heading remains the plain sentence; the word spans are presentational.

## §8 App tools

On the pale ground, a centred heading of the form "The tools working harder for you" with "harder" in italic serif, rolling in per §7, above three tool cards in a row on desktop and stacked on mobile. Each card carries a phone-screen placeholder (labelled, for example `[IMAGE PLACEHOLDER — fictional budgeting app screen with spend breakdown]`), a title, and one sentence of invented copy: for example "AutoSave" (set a goal and money moves aside when the budget allows), "Credit Score Monitoring" (track a score with personalised tips), and "Personalized Budgeting" (spend breakdowns and caps the member controls). Invent equivalent tool names and copy; keep the three-card structure. Cards enter with a parallax rise when the section is entered: starting offset by 240px, 300px, and 360px respectively (base 240px plus 60px per card), travelling to rest over a duration derived from a 420px-per-second speed — about 571ms, 714ms, and 857ms — after a 120ms delay, power2-in-out. Below the cards, a dark pill button such as "Get the app" with the same 250ms hover inversion family. On mobile the cards simply stack; whether the parallax rise plays identically at small widths was governed by the same desktop step-scroll conditions in the measured behaviour, so on touch widths keep the cards present without the rise, or mark any rise you add as an estimate.

## §9 Member momentum and statistics

On the pale ground, a centred heading of the form "Real members. Real momentum." with "momentum" in italic serif, rolling in per §7. Below it, a row of member portrait placeholders with short invented testimonial fragments, entering with the same parallax family as §8 but with a 40px travel step: offsets start at 240px and grow by 40px per card, durations derived from the same 420px-per-second speed after a 120ms delay, power2-in-out. Then the statistics, set very large in the condensed voice with small labels: for example an invented member count such as "5M+ customers", an invented total such as "$16B+ in fair cash and credit extended", an invented review count with a "4.8" rating and a star-badge placeholder, and a "Read reviews" link with the 300ms animated underline. Every number is fictional; keep the magnitudes plausible for the fictional brand and never present them as audited. A caption notes the rating is publicly available and subject to change, in generic fictional wording. A chartreuse pill button such as "Join Northloop" closes the section, its hover darkening by opacity over 250ms ease-out.

## §10 Footer and disclosures

The footer is dark (near-black family), white text, at least one viewport tall on desktop, padding about 64px top and bottom on mobile, 80px sides and 96px bottom on desktop. At the top, the wordmark placeholder at about 32px tall on the left (desktop), and navigation columns in the neutral sans: a primary column (Cash Advance, Line of Credit, Credit Cards), a company column (About us, Blog, Careers, FAQ, Reviews), and a legal column (Legal, Terms of Service, Contact Support, Privacy, Privacy choices), plus "Log in" and a pill "Sign up" button. Footer links use the same 300ms animated underline. On mobile the columns stack with generous gaps.

Below, a "Disclaimers and footnotes" block in 11–13px text at reduced opacity carries several paragraphs of dense fictional disclosure: that the brand is a technology company and not a bank; an invented trial and subscription fee with cancellation instructions and a `.example` support email; product availability limits by invented region; advance amount ranges, averages, and fee notes; same-day spending conditions; line-of-credit reporting warnings; limit-increase eligibility; deposit-insurance wording through a fictional partner institution; testimonial editing notes; and fictional licence identifiers such as "Northloop Card, Inc. Licence No. 0000000" with placeholder links. All of it is invented; no real institution, licence, statute, or network name may appear. The bottom row carries a copyright line such as "© 2026 Northloop. All rights reserved." in small muted text. The footer is outside the desktop step-scroll: reaching it hands control back to native scrolling, and scrolling back to the top re-engages the stepped sequence.

## §11 Overlays, menu states, and small controls

The only overlays are the mega-menu / mobile menu (§2) and any sign-up dialog the "Sign up" buttons open. A sign-up dialog, if built, is a centred panel with a fictional email field, a chartreuse pill submit, and a close button; it validates locally, shows a fictional confirmation, and never posts anywhere real. Its open/close timing was not separately recorded; keep it within the 250–300ms family and mark the value as an estimate. Small controls throughout share the measured feedback family: colour/background/border/opacity transitions of 250ms ease-out on buttons, 300ms underline growth on text links, and a playful "shimmy" on certain icon buttons on hover — a 550ms ease-in-out rotation wobble through 7 degrees, -2.6 degrees, and 0.9 degrees back to rest — applied only where an icon sits inside a hoverable group, and disabled under reduced motion. A loading spinner, where one is needed, is a 1000ms linear infinite rotation; it is a utility, not a brand moment, and must not appear as a fake page loader. Focus-visible rings are 2px in a pale tone with offset, visible on both dark and pale grounds.

## §8A Motion Table

Measured rows only. "Rendered" rows were observed running in a real browser capture; "CSS" rows come from the homepage stylesheet; "JS" rows come from homepage script literals. Anything not listed here is not recorded.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero portrait tiles (4) | Rise from translateY(100dvh) to rest, delays 0/80/160/240ms | 1500ms | cubic-bezier(0.215, 0.61, 0.355, 1) | rendered + CSS |
| After rise, looping | Hero portrait tiles | Float yoyo, 12–19px travel, 1.6–2.2deg rotation, delay base 1500ms + 80ms stagger | 3800 / 4200 / 4600 / 5100ms | sine in-out | JS |
| Pointer move (desktop) | Hero portrait tiles | Lean toward pointer, up to 60px × depth 1/0.55/0.8/0.4, rest incline -6..6deg | 600ms smoothing | power3-out | JS |
| Step away from / back to hero (desktop) | Hero portrait tiles | Sweep up 600px / return | 800ms | power2-in-out | JS |
| Scroll out of hero (mobile) | Hero portrait tiles | Parallax up about 220px, scrubbed | scrubbed, no fixed duration | linear (scrub) | JS |
| Wheel / touch / keys (desktop ≥1024px) | Whole content column | Step one full-screen section, 150ms cooldown, 120ms native gate | 800ms | power2-in-out | JS |
| Wheel / touch scrub (desktop) | Chapter photograph tile + overlay | Scale 0 → full screen across 1100px wheel / 340px touch travel, 160ms smoothing response, snap thresholds 0.05 / 0.8 | scrubbed | smoothed follow | JS |
| Scrub progress > 0.8 | Chapter one copy | Fade in, rise 24px | tied to scrub progress | linear with progress | JS |
| Step to chapter two / three | Chapter layer + copy | Layer translateY(100%) → 0; copy fade + 24px rise | 800ms layer; 350ms copy | power2-in-out; ease-out | JS |
| Step across chapters | Chapter stack + progress dot fill | Durations per transition 1500 / 800 / 800ms; dot fill scaleX 0 → 1 | 1500 / 800 / 800ms | power2-in-out | JS |
| Section enter | Section heading words | Roll from translateY(100%) + rotate 6deg to rest, 100ms stagger, first line delay 150ms | 800ms per word | power2-out | JS |
| Section enter | App tool cards (3) | Parallax rise from 240/300/360px, delay 120ms | about 571 / 714 / 857ms (420px/s) | power2-in-out | JS |
| Section enter | Member cards | Parallax rise from 240px + 40px per card, delay 120ms | offset ÷ 420px/s | power2-in-out | JS |
| Hover / focus | Text links | Underline width 0 → 100%, 1px, current colour | 300ms | default ease | rendered + CSS |
| Hover | Buttons and pills | Colour / background / border / opacity inversion | 250ms | ease-out | rendered + CSS |
| Hover (icon in group) | Icon buttons | Shimmy rotation 0 → 7deg → -2.6deg → 0.9deg → 0 | 550ms | ease-in-out | CSS |
| Scroll state change | Fixed header | TranslateY(-100%) hide / return | 200ms | ease-out | CSS |
| Menu open | Mega-menu list items | Web-animation entry with slight overshoot | 450ms | overshoot curve (rendered) | rendered |
| Scroll / hover state | Header wordmark | Colour transition | 150ms | ease-out family | rendered |
| Utility | Loading spinner | Rotation 360deg, infinite | 1000ms | linear | CSS |

Rendered-capture notes: a rendered browser capture confirmed the hero tile rise on both desktop and mobile (four tiles, 1500ms, delays 0/80/160/240ms, per-keyframe `cubic-bezier(0.215, 0.61, 0.355, 1)`), the 300ms underline width transition, 250ms colour/background button transitions, a 150ms colour transition on the header wordmark, and 450ms web-animation entries on mega-menu list items with a slight overshoot easing curve. No consent, spinner, or marketing-dialog animation was counted as evidence. The desktop stepped sequence means a plain scroll capture does not traverse every section the way a wheel-driven visit does, so chapter, heading-roll, and parallax timings above rest on the measured script literals rather than rendered capture.

Not recorded: mega-menu panel ground fade timing, sign-up dialog timing, product-card entrance stagger, footer link timing beyond the shared underline, and any hover effect on the statistic figures. Choose tasteful values inside the families above and mark them as estimates in code comments.

## Responsive

Measured breakpoints cluster at 640px, 768px, 1024px, 1120px, 1280px, and 1536px, with additional height-based adjustments at 900px, 1000px, 1080px, and 1120px viewport height for type and section sizing. The decisive breakpoint is 1024px: at and above it (with reduced motion not preferred) the stepped full-screen sequence, growing-photograph chapters, pointer lean, and parallax card entrances apply; below it the page scrolls natively, chapters become stacked full-screen photographic panels, hero tiles parallax on scroll-out, and cards stack. The header's inline link row appears only at 1280px and up; below that the menu toggle governs. Type scales fluidly with viewport width on small screens (fluid unit anchored to a 402px reference width, floored so text never drops below 11px) and floors at desktop sizes. At 390px wide: hero headline about 70px, section headings about 31px with a 354px measure, chapter statements fluid at about 56px, buttons 40px tall, gutter about 24px, product/tool/member cards full-width stacked, footer columns stacked. Honest limits: exact tile coordinates at intermediate widths, the precise header height at every breakpoint, and tablet-specific chapter behaviour between 768px and 1023px were not separately verified; interpolate from the mobile and desktop rules above and mark interpolations as estimates. The page must never scroll horizontally; overflow is clipped on the root.

## What does not exist

- No cookie banner, consent dialog, privacy modal, chat widget, or tracking prompt, in any form.
- No pricing table, calculator, eligibility checker, application form, or account dashboard on the homepage; calls to action lead to fictional `.example` destinations.
- No blog index, article cards, newsletter signup field, or social feed on the homepage; the footer carries links only.
- No carousel with arrows or autoplay anywhere; the only stepped sequence is the desktop chapter stack with its three progress dots.
- No video background, canvas scene, or WebGL element; all imagery is still photography placeholders.
- No light/dark theme toggle; the dark and pale sections are fixed by design.
- No search field, language switcher, or currency selector in the header.
- No real logos, badges, ratings, licence numbers, or partner names; every such mark is a labelled fictional placeholder.

## Build

Build a single self-contained page (one HTML file with embedded styles and script, or a small component tree if your stack prefers) implementing §§2–11 with the §1 palette and type character. Structure it as: fixed header with mega-menu; hero section; products section; desktop chapters section plus mobile stacked chapters (one copy exposed to assistive technology at a time); tools section; member momentum section; footer with disclosures. Implement the desktop step-scroll as a transform on the content column with wheel/touch/keyboard handlers, section enter/leave events, the chapter scrub with its smoothing and snap thresholds, and a clean hand-off to native scrolling at the footer — all gated behind a 1024px minimum width and a no-preference reduced-motion check, with a fully readable native-scroll fallback otherwise. Implement heading word-roll with line masks and presentational spans, hero tile rise/float/lean/sweep, parallax card entrances, underline links, pill buttons, shimmy icons, and the adaptive header foreground. Use only labelled placeholder boxes for media, `.example` addresses for links and email, and invented copy throughout. Respect reduced motion everywhere: no rise, float, lean, scrub, roll, or shimmy; content simply present. Keep keyboard focus visible and logical, keep touch targets at least 40px, and prevent horizontal overflow at 390px.

## Verify

Check, in order: (1) the hero reads as a near-black poster — huge condensed two-line headline, four labelled portrait tiles rising with the 1500ms staggered timing, then drifting, leaning to the pointer on desktop; (2) stepping on desktop moves exactly one full-screen section per gesture with the 800ms ease, the chapter photograph scrubs from a centred tile to full screen, statement halves slide away, chapter copy fades up past 80% progress, chapters two and three slide over with working progress dots, and the footer returns native scrolling; (3) on a 390px phone there is no step-scroll, chapters are three stacked full-screen photographic panels, cards stack, the menu opens and closes cleanly, and nothing scrolls horizontally; (4) headings roll word by word on section entry and are settled when re-entered from above; (5) tool and member cards rise with the measured offsets and delays; (6) every button inverts over 250ms, every text link underlines over 300ms, icon shimmy plays once per hover; (7) with reduced motion enabled the entire page is static, natively scrollable, and fully readable; (8) keyboard-only traversal reaches every link, button, dot, and menu item with a visible focus ring and no trap; (9) no real brand, bank, platform, network, licence, or person name appears anywhere, every email/link uses `.example`, every image is a labelled placeholder, and no consent or chat imitation exists; (10) palette use stays within the seven measured colours plus opacity.
