---
title: Bright Misfits — Bespoke Brand Studio
sourceUrl: https://www.thehappyfew.agency/
siteType: Agency & Studio
author: tole
tags: branding, agency, ticker, slider, scroll-zoom
---

# Bright Misfits — Bespoke Brand Studio

## Role

You are a senior creative developer building a single-page marketing site for a fictional independent brand studio. You care about loud colour, oversized rounded geometry, editorial typography mixed with a playful display face, and scroll-driven motion that feels elastic rather than mechanical. Every visual asset is a labelled placeholder box; you never fetch stock photography, never hotlink a real logo, and never reproduce a real company's identity.

## Goal

Recreate the structure, rhythm, and interaction model of a contemporary Dutch-style bespoke-branding agency homepage, fully fictionalised: a full-screen acid-yellow loader, an award strip, a scrolling ticker, a rounded video hero with a giant headline, a centred manifesto paragraph, a draggable row of five square service cards, a scroll-zooming showreel with a cursor-following play pill, a sticky three-word statement with review badge and client-logo ticker, parallax photo columns, a draggable work slider of five video project cards, a second manifesto, a sentence-style contact form with inline fields and budget radios, a gradient footer, and a two-step "free brand scan" modal. All copy, names, clients, prices, and places are invented. The page must feel finished at 1440×900 and at 390×844, with no horizontal page scroll.

## Rules

- Fictional everything: the studio is "Bright Misfits", based in the invented town of Lindenveld. Clients, people, awards, scores, and budgets below are made up. Do not substitute real brands, real people, or real addresses.
- Media is placeholder only: labelled boxes such as `[VIDEO: studio showreel, muted loop]`, `[PHOTO: service card — strategy workshop]`, `[LOGO: client wordmark]`. Placeholders keep the aspect ratios and corner radii specified, use flat palette fills with a centred caption, and never pretend to be photographs.
- No cookie or consent banner of any kind, in any language, at any point. No newsletter pop-up. The only overlay is the scan modal described below, opened only by an explicit button click.
- Colour discipline: use only the seven measured hex values in §1. Tints for overlays come from opacity on those colours, never from new hex values.
- Type by character, not by product name: a geometric-humanist sans for UI and body, an elegant high-contrast serif for italic accent words, and a chunky rounded display face for the giant statement words. Use system or openly licensed equivalents with those characters; do not name or load proprietary fonts.
- Motion honesty: implement the durations and easings in §8A exactly where given. Where §8A says "not recorded", choose a tasteful value and do not claim it was measured.
- Smooth scrolling with inertia is part of the feel; anchor jumps and modal opening must cooperate with it (pause background scroll while the modal is open).
- Buttons are pills, cards are heavily rounded, the hero is a rounded slab inset from the viewport edges. Sharp 90-degree corners appear only on form underlines and the ticker strip.
- Accessibility: visible focus rings in ink on acid, `prefers-reduced-motion` disables the icon cycle, ticker, parallax, and zoom (content remains fully readable), all interactive cards are real links or buttons, form errors are announced text, not colour alone.
- Contact details use `.example` domains only, e.g. `hello@brightmisfits.example`. No real phone numbers; use a clearly fictional `+31 000 000 000` style placeholder if a number must appear.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, no others:

- Ink, near-black blue-grey `#262a2f` — primary text, dark buttons, logo marks, card text on acid.
- Acid chartreuse `#e9fe47` — the signature fill: loader, ticker, service cards, highlights, primary buttons on dark.
- Pale cream `#fafcd7` — page background, award strip, soft section wash.
- White `#fff` — footer gradient end, modal surface, text on dark video.
- Black `#000` — video letterbox areas, deepest shadows, occasional text.
- Violet `#bc5fff` — sparing accent: one service-card variant state and small graphic marks. Use rarely; it should surprise.
- Signal red `#c62c2c` — form error text and invalid field underline only.

The page background is pale cream from top to bottom, with a fixed, non-interactive cream layer behind everything; sections that look "transparent" simply let that cream show through. Acid is used in big flat fields, never as a gradient. The single gradient on the page is the footer fading from transparent cream to white.

Typography:

- UI/body sans: geometric-humanist, weights 400 and 700. Body copy sits around 18px with 1.4 line height; small labels 14px; buttons 16px bold, uppercase, letter-spacing slight, line-height 1.
- Serif italic accents: an elegant editorial serif, regular weight, used for single emphasised words inside sans headlines and for the giant statement's middle word. It should look like a fashion magazine italic dropped into a poster.
- Chunky display: a rounded, extra-bold, slightly condensed display face for the three-word statement and card letters, uppercase, tight leading.
- Headline scale: hero headline fluid, roughly 4.5rem at desktop, tightening to about 2.4rem on mobile; section titles around 3.1rem; the sticky statement is viewport-scaled (about 3.7vw per word line on desktop, larger relative size on mobile). Form sentence text is large: about 1.75rem, so the contact form reads like a paragraph you fill in.
- Corner radii: hero slab and large cards about 2rem; medium media about 1.5rem; small media about 1rem; pills fully round (999px); circular icon buttons 50%.

Layout grid: content max width about 1440px with generous side padding (roughly 2.5rem desktop, 1.25rem mobile); some sections use a left-aligned wide container that bleeds toward the right edge for sliders, so cards can run off-canvas. Vertical section padding is roomy — the page is long (roughly 10,000px at desktop, 5,500px at mobile in the reference capture) and breathes.

## §2 Loader

On first load a fixed full-viewport acid `#e9fe47` panel covers everything, centred with the studio wordmark in ink as a large SVG-style placeholder logotype. It sits above all content. After load completes, the loader exits in a staged vertical wipe: the wordmark/mask slides up and away first, then a second acid layer follows, then the whole panel translates up off-screen while the hero content rises into place beneath it. The exact measured timing is in §8A (two 750ms masked steps, then an 800ms panel exit overlapping the hero rise). The loader must never trap the user: if assets stall, reveal the page anyway after a sensible timeout, and with reduced motion, fade it out instantly. Do not add a percentage counter, spinner, or progress bar — the reference has none; it is a pure brand-colour curtain.

## §3 Award strip and ticker

Directly under the loader's reveal, at the very top of the page, sits a slim cream award strip: a small trophy-badge placeholder logo, one line of 14–16px sans text — "Bright Misfits is listed among the Top 150 studios in the country!" — and a bold score chip reading "Score 9.55". Centred, compact padding, ink text. It is static; it does not scroll away specially, it simply sits above the ticker.

Below it, a full-width acid ticker strip, about 100px tall, overflow hidden. Inside, a track of repeating groups; each group contains the five service words — "Design", "Implementation", "Brand Strategy", "Visual Identity", "Performance Scanning" — in large ink sans, separated by a small spinning-look asterisk/stirrer glyph placeholder. The track translates left linearly and loops seamlessly (duplicate the group enough times to cover 200% width). Speed is proportional to track width so the px-per-second rate stays constant across viewports; the exact rate is not recorded, so pick a calm reading pace, roughly one service word passing every two seconds. Pause on hover is acceptable but not required; reduced motion stops it with the first group visible.

## §4 Hero

The hero is a rounded slab (about 2rem radius) inset from the viewport with a small cream margin, filled with a full-bleed muted looping background video placeholder: `[VIDEO: fast-cut studio energy — hands sketching, posters on walls, laughing team, muted autoplay loop]`. A dark ink overlay at partial opacity sits above the video so white text stays legible; a soft black gradient rises from the bottom edge.

Inside, top-left, the studio wordmark in acid. The headline occupies the lower-left two-thirds, white, huge, mixed case with serif-italic accent words: "We build unmistakable brands that slice through the noise and hold the gaze." Words such as "unmistakable" and "gaze" are set in the serif italic at a slightly larger optical size. The headline reveals line-by-line with a masked rise after the loader exits (see §8A); the first line's reveal is tied to the loader finishing, not to scroll.

There is no traditional top navigation bar with menu links on this page; the hero header carries the logo only, and conversion is driven by the scan buttons further down. Do not invent a hamburger menu. A small scroll hint is optional; if added, keep it a quiet text label, not a bouncing arrow.

## §5 Intro manifesto

A centred, narrow column (about 760px max) on cream: a two-to-three sentence paragraph in 20–22px sans, ink, with one serif-italic phrase. Fictional copy: "Every brand has its own story, its own ambition, its own reason to exist. That is exactly why we never reach for templates. At Bright Misfits we build brands from the ground up, layer by layer — sharp strategy as the foundation, craft as the engine." Generous vertical padding above and below. The paragraph fades/rises gently on scroll entry; exact timing not recorded, keep it subtle.

## §6 Services slider

Section title "Services" in large ink sans, left-aligned in the wide container. Below, a draggable horizontal slider (grab cursor, momentum, snap-free free scroll with edge resistance) of five square cards, each about 420px on desktop, roughly 78vw on mobile, 2rem radius, acid fill, ink text, padding about 1.25rem, content anchored to the bottom.

Each card contains: a photo placeholder occupying the upper area (`[PHOTO: …]`, 1rem radius), a small cycling icon at top corner (see §8A icon cycle — a 1-second stepped loop swapping four glyphs: dot, pointer, stirrer, stirrer-alt), and a three-line title built from stacked words, e.g.:

1. "Tailored / Service / Branding — view"
2. "Brand / Service / Strategy — view"
3. "Design / Service / Implementation — view"
4. "Performance / Service / Scanning — view"
5. "Visual / Service / Identity — view"

The word "Service" is set in the serif italic; the trailing "— view" is a smaller call-to-action word. On hover (pointer devices only), the card photo scales slightly and the title words shift; the measured transform transition is 550ms with a strong ease-out curve (§8A). Cards are links; clicking may go to `#` placeholders in this replica — do not build subpages. One card may flash the violet `#bc5fff` as a hover state accent, used sparingly. Slider transition speed for programmatic moves is 300ms (§8A); drag itself follows the pointer 1:1 with inertia on release.

## §7 Showreel zoom

A tall scroll section, 200vh, with a sticky inner stage. Centred on the stage is a rounded video placeholder, initially scaled down to roughly 40–55% of the container width, showing `[VIDEO: 45-second showreel, muted until clicked]`. As the user scrolls through the 200vh, the video scales up smoothly (scrubbed, with smoothing) until it fills the container width; scrolling back reverses it. The scrub smoothing factor measured in the reference is equivalent to a 3-unit scrub lag (§8A); the scale range endpoints beyond "small to full" are not recorded, so choose endpoints that never crop the caption.

A circular acid pill labelled "Play with sound" follows the cursor inside this section on pointer devices: it trails with a soft lag (450ms ease-out chase, §8A), scales in from 0.4 to 1 with a fade over 300ms when entering, and shrinks/fades over 200–300ms when leaving or when playback starts. Clicking the video unmutes it, enables native controls, restarts from 0, hides the follower pill, and smooth-scrolls so the video is centred. On touch devices there is no follower; show a static centred play pill instead. Reduced motion: video at full width, no scrub, static play button.

## §8 Sticky statement, reviews, logo ticker, parallax columns

Next, a sticky centred statement section: three giant stacked words — "Personality." / "Performance." / "Prestige" — in the chunky display face, ink, viewport-scaled, with "Performance." optionally mixing a serif-italic syllable for contrast. The text block sticks while surrounding content scrolls past; words reveal with a masked rise and slight stagger on entry (stagger value in §8A is from the navigation reveal; for these words the exact stagger is not recorded — keep it near 70ms per word). Beneath the statement, a short paragraph explains the fictional "Brand Performance Software": "Want to know how your brand really performs? Our in-house scanner measures your brand across six dimensions — from findability to identity, consistency, and a visual-attention heat map. Curious about your score?" followed by an acid pill button: "Take the free brand performance scan". This button opens the modal in §11. Button hover triggers the elastic pulse (§8A).

Below that, a reviews row: a search-engine-style "G" placeholder mark, five star glyphs, and "(20+)" review count, linking to `#`. Then a second ticker, this one on cream, carrying fictional client wordmark placeholders in ink — invent about sixteen: "Noordzee Bank", "Bakker & Zoon", "Veloce Bikes", "Casa Lume", "Frituur Royal", "Helder Zorg", "Papierfabriek", "Studio Kade", "Molenwind Energie", "Tulp & Co", "Rijn Logistics", "Bloemist Anders", "Koffiebranderij Zon", "Woningbouw Delta", "Sporthal Arena", "Kaasmeester". Logos are text wordmarks in varied weights/styles, greyscale ink, evenly spaced, looping linearly like §3. Two rows of logos may appear on mobile via wrapping of the track groups; keep the loop seamless either way.

Flanking or following the statement, three parallax photo columns (desktop) drift at different vertical speeds while scrolling: left column `[PHOTO: studio interior, acid wall]`, middle `[PHOTO: founder portrait placeholder]`, right `[PHOTO: workshop table with proofs]`. Columns are pointer-events-none decoration. Parallax is scrubbed linear with scroll; per-column speed factors are not recorded — use gentle offsets (roughly ±60px over the section). On mobile, collapse to a single column of two stacked photos with no parallax.

## §9 Work slider

Section title "Our work". A second draggable slider, same mechanics as §6, of five project cards. Each card: a video placeholder with a dark bottom gradient, a giant single display letter in acid or white overlapping the media corner, and the fictional project name in large sans:

1. Letter "n" — "Noordzee Bank" — `[VIDEO: banking app launch film]`
2. Letter "v" — "Veloce Bikes" — `[VIDEO: e-bike city ride]`
3. Letter "c" — "Casa Lume" — `[VIDEO: lighting collection reveal]`
4. Letter "m" — "Molenwind Energie" — `[VIDEO: wind farm brand film]`
5. Letter "t" — "Tulp & Co" — `[VIDEO: florist rebrand spot]`

Cards are taller than the service cards (portrait-leaning, roughly 3:4), 2rem radius, media fills the card, name sits bottom-left over the gradient. Hover: media scales subtly (550ms ease-out, §8A), letter nudges. The slider bleeds off the right edge of the viewport to signal draggability; on mobile one card plus a peek of the next is visible.

## §10 Manifesto and contact form

A centred manifesto block, three short paragraphs in 20px sans with serif-italic accents, fictional copy along these lines: "Strong brands do not happen by accident. They are built deliberately, with character and the nerve to be unmistakably themselves." / "We make tailored brands that stand out because they have something to say — not by shouting louder, but by standing firmer." / "A brand must do more than look good. It must work. Every element has a function, every choice feeds growth, and everything your brand shows reinforces who you are and why you matter."

Then the contact section, title "Contact", built as a fill-in-the-blanks sentence form in 1.75rem sans, ink on cream, inline underlined inputs that grow with content:

"We are [your name] and we are looking for help with [your challenge]. We are thinking of an investment of about: (•) €10,000–25,000 ( ) €25,000–50,000 ( ) €50,000–100,000+. You can reach me at [email] and via [phone]. One more thing I would like to add: [free text]."

Budget choices are radio pills; the selected pill fills acid. Inputs have transparent backgrounds, a 1px ink bottom border, and a 300ms border transition on focus (§8A); invalid fields turn the underline and error text signal red `#c62c2c`. Submit is an ink pill button, white uppercase text: "Send message". On submit in this replica, validate inline and show a success line "Thanks — we will reply within two working days." Do not actually send anything anywhere. Beside/below the form, a quiet line: "Send a message or drop by (by appointment) at Bright Misfits, Kanaalkade 21, 0000 AA Lindenveld" plus `hello@brightmisfits.example`.

## §11 Scan modal

A full-screen modal, hidden by default: dimmed black overlay at 50% opacity, and a white dialog panel that slides in from the right (desktop: right-anchored sheet about 560px wide; mobile: full-screen). Open/close motion is measured (§8A): overlay fades in 300ms, panel slides in 500ms expo-out overlapping; closing reverses faster, panel out 400ms expo-in with overlay fading 250ms. A close (×) button sits top-right of the panel. Escape and overlay click close it; focus is trapped inside while open; background scroll is locked.

Step 1, title "Take the free brand performance scan", intro "Leave your details and we will schedule your free scan together." Fields, each with label, input, and reserved error line: Full name*, Role*, Email*, Phone*, Company*, Website, and "Reason for the scan*" as a radio list: "I am curious how my brand is doing" / "I want to compare with competitors" / "My brand has problems I am wrestling with" / "I want to improve my brand" / "I am looking for growth" / "Other (tell us, min. 10 characters)". Validation messages are plain sentences ("Enter your full name.", "Enter a valid email address.", etc.) in signal red. Footer buttons: "Next" (primary acid pill) and, on step 2, "Back" (ghost).

Step 2, title "Schedule your free scan": a calendar-embed placeholder box `[EMBED: scheduling calendar placeholder]` and a repeat of the scan button label. In this replica, "Next" validates step 1 then cross-fades/slides to step 2; no real booking occurs. A small toast component exists for form feedback: it slides in from the right over 500ms expo-out and out over 400ms expo-in (§8A); use it for "Details saved — pick a time" style confirmations.

## §12 Footer

The footer background gradients from transparent cream to white. Top area: a giant acid wordmark placeholder spanning the container width, with a thin ink border line beneath it. Bottom area, small 14px sans, columns/rows: legal line "© Bright Misfits — Terms and conditions", the award badge again with "Score 9.55", a one-line description "Tailored branding studio in Lindenveld", social icon placeholders (two circular outline buttons, labelled `[SOCIAL: professional network]` and `[SOCIAL: photo feed]`), and contact line `hello@brightmisfits.example`. No sitemap columns, no newsletter field. Keep it airy with about 2.5rem top and 5rem bottom padding.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the value was not observed and must not be presented as measured.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Service-card icon, always running | Cycles four glyphs (dot → pointer → stirrer → stirrer-alt) at 0/25/50/75% | 1000ms, infinite | steps(1) per keyframe (step-end) | Rendered capture, both viewports, 5 instances each |
| 2 | Loader mask/logo exit, after load | Slides up out of its mask (yPercent −101) | 750ms | custom ease, name not recorded | Script literal |
| 3 | Loader second layer exit | Slides up further (yPercent −201) | 750ms | same custom ease, not recorded | Script literal |
| 4 | Loader panel exit + hero rise | Panel yPercent −101 while hero content y → 0, overlapping | 800ms | custom ease, not recorded | Script literal |
| 5 | Headline/section underline draw | Width 0 → full | 800ms | power4.inOut | Script literal |
| 6 | Parallax columns / sticky text drift | Vertical scrub tied to scroll, linear | scroll-bound | none (linear) | Script literal (scrub) |
| 7 | Showreel zoom | Scale small → full across 200vh sticky section, scrubbed with smoothing | scroll-bound | linear with scrub lag 3 | Script literal |
| 8 | Cursor follower pill chase | Follows pointer x/y with lag | 450ms | power3 | Script literal |
| 9 | Follower pill enter | Fade in + scale 0.4 → 1 | 300ms | power2.out | Script literal |
| 10 | Follower pill leave | Fade out + scale 1 → 0.4 | 300ms | power2.in | Script literal |
| 11 | Follower pill hide on play | Fade out + scale → 0.4 | 200ms | power2.in | Script literal |
| 12 | Modal open | Overlay fade in; panel xPercent 100 → 0, overlapping −0.2s | 300ms / 500ms | power2.out / expo.out | Script literal |
| 13 | Modal close | Panel xPercent → 100; overlay fade out, overlapping −0.2s | 400ms / 250ms | expo.in / power2.in | Script literal |
| 14 | Toast show / hide | xPercent 120 → 0 fade in; reverse out | 500ms / 400ms | expo.out / expo.in | Script literal |
| 15 | Menu/panel clip reveal (generic pattern) | clip-path inset bottom 100% → 0; items rise yPercent → 0, stagger 70ms, overlap −0.4s | 650ms / 600ms | expo.inOut / expo.out | Script literal |
| 16 | Panel close (generic pattern) | Items yPercent → 110; clip inset → 100% bottom, overlap −0.15s | 300ms / 500ms | power2.in / expo.in | Script literal |
| 17 | Button hover | Elastic pulse: scaleX 1 → 1.12 → 0.94 → 1.06 → 0.98 → 1 | 500ms, forwards, hover-capable devices only | ease-out | Measured stylesheet keyframes |
| 18 | Card media hover | Transform scale | 550ms | cubic-bezier(.16,1,.3,1) | Measured stylesheet |
| 19 | Generic transform hover | Transform | 500ms | ease | Measured stylesheet |
| 20 | Opacity hovers (links/icons) | Opacity | 200ms | ease | Measured stylesheet |
| 21 | Form field focus | Border colour | 300ms | ease | Measured stylesheet |
| 22 | Button colour states | Background + border colour | 200ms | ease | Measured stylesheet |
| 23 | Tickers (services + logos) | Linear leftward loop, repeat infinite, duration = track width ÷ speed | not recorded (width-derived) | none (linear) | Script literal |
| 24 | Sliders (services + work) | Drag 1:1 with inertia; programmatic transition speed | 300ms | not recorded | Script literal |
| 25 | Smooth scroll | Inertial smoothing of native scroll | not recorded | not recorded | Script presence only |
| 26 | Section text reveals on scroll entry | Fade/rise | not recorded | not recorded | Not observed in capture |
| 27 | Loader minimum display time | — | not recorded | — | Not observed |

Reduced motion: rows 1, 6, 7, 17, 23 are disabled or made static; the icon shows its pointer glyph statically. This behaviour is present in the reference stylesheet for the icon and button pulse; extend it consistently.

## Responsive

One main breakpoint at 768px, plus a very-wide adjustment at 1920px where container padding and headline scale cap out. Below 768px: hero headline drops to about 2.4rem, the award strip wraps to two lines, ticker height shrinks and words scale down, service cards become about 78vw wide showing one card plus a peek, the showreel zoom still scrubs but the follower pill is replaced by a static play button, the sticky statement words scale to viewport width, parallax columns collapse to stacked photos, work cards show one plus peek, the sentence form drops to about 1.25rem with inputs full-width on their own lines where needed, budget radios stack, the modal becomes full-screen, and the footer wordmark scales to container width with legal rows stacking. Hover-only effects (elastic pulse, card scale) are gated behind hover-capable pointers and must not stick on touch. Exact mobile values beyond the breakpoint and the captured page heights (desktop about 10,015px, mobile about 5,499px) were not individually measured; treat intermediate sizes fluidly with clamp() rather than inventing extra breakpoints. Nothing may cause horizontal page scroll at 360px width; sliders bleed inside overflow-hidden wrappers only.

## What does not exist

- No cookie/consent banner, no privacy pop-up, no age gate, no intro "enter" gate.
- No top navigation menu, hamburger, or mega-menu; no search; no language switcher.
- No pricing table, no checkout, no account/login, no blog index, no case-study subpages in this replica (cards link to `#`).
- No newsletter signup, no chat widget, no back-to-top button.
- No real photography, real logos, real client names, real people, real addresses, or real contact details — placeholders and `.example` addresses only.
- No additional colours beyond the seven in §1, and no gradients except the footer cream-to-white fade and the black bottom gradient over card/hero media (opacity-based).
- No autoplay sound anywhere; video placeholders are muted until an explicit click.

## Build

Build as a single page with semantic sections in the order §2–§12. Suggested structure: loader overlay; award strip; services ticker; hero; intro; services slider; zoom showreel; sticky statement + reviews + logo ticker + parallax columns; work slider; manifesto; contact form; footer; modal; toast. Use a component approach with small reusable pieces: `Ticker`, `PillButton`, `ServiceCard`, `ProjectCard`, `PlaceholderMedia`, `SentenceForm`, `ScanModal`. Animation via CSS transitions/keyframes for rows 1, 17–22 and a scroll-animation library or IntersectionObserver + requestAnimationFrame for scrubbed rows 6–7, loader sequence rows 2–4, and modal/toast rows 12–14; a draggable-slider implementation with inertia for §6/§9; inertial smooth scroll that can be paused when the modal opens. Keep all copy in one content object so the fictional names can be swapped in one place. Placeholder media must render as labelled boxes with correct aspect ratios even with JavaScript disabled; the loader must not block content if scripts fail (noscript or timeout fallback). Form validation is client-side only; nothing is transmitted.

## Verify

- At 1440×900: loader wipes away in the staged sequence, hero headline is legible over the video placeholder, ticker loops seamlessly with no jump, both sliders drag with inertia and bleed off the right edge, showreel scales from small to full across its 200vh section and the play pill trails the cursor, statement sticks while logos tick beneath, parallax columns drift at visibly different rates, modal opens from both scan buttons and closes via ×, overlay, and Escape with focus trapped, sentence form validates with red error text, footer gradient and giant wordmark render.
- At 390×844: no horizontal scroll, cards show a peek of the next card, static play button replaces the follower, modal is full-screen, form inputs stack readably, ticker still loops.
- Motion audit: icon cycle steps every 250ms within its 1000ms loop; button hover pulse matches the §8A scaleX keyframes over 500ms; modal timings match rows 12–13; reduced-motion emulation stops ticker, icon cycle, parallax, and zoom while keeping all content reachable.
- Content audit: search the built page for any real brand, person, client, or place names — there must be none; every email ends in `.example`; every image/video is a labelled placeholder; the only hex values present are the seven in §1; no consent banner exists in the DOM.
- Keyboard audit: tab order follows visual order, focus rings visible on acid and cream, sliders operable via arrow keys when focused, modal focus trap and return-focus work.
