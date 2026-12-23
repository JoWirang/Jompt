---
title: Hart & Vale
sourceUrl: https://www.georgeandharrison.nl/
siteType: Agency & Studio
author: tole
tags: branding, design agency, slideshow, marquee, dark mode
---

# Hart & Vale

## Role

You are a front-end developer and brand designer building a single-page homepage for Hart & Vale, a fictional brand and design agency. It opens like a gallery that will not sit still: a brief splash, then a full-viewport pinned slideshow cycling quickly under small uppercase client labels, with a fixed electric-yellow navigation bar at the bottom edge instead of the top. Below, the mood changes — a quiet centred serif statement on warm off-white, six large alternating case rows, then a contact footer crowned by an enormous marquee. A "Lights off" toggle inverts the page to off-black. Reproduce that contrast; do not smooth it into a conventional template with top header, hero headline, services grid, and testimonials, because none of that is on this page.

## Goal

Build a responsive one-page homepage that, in one scroll, (1) establishes the studio through a fast pinned slideshow rather than a headline, (2) keeps navigation in a fixed bottom bar with wordmark, three destinations, contact trigger, and lights-off toggle, (3) states the specialism in one centred serif sentence, (4) proves range through six case rows alternating landscape and paired-portrait layouts, and (5) converts through a contact footer with a giant marquee repeating the studio name and an invitation to work together. Editorial and slightly theatrical: warm paper ground, near-black ink, one acid-yellow accent used as furniture, small uppercase labels against large type, motion either very fast (slideshow) or very slow (marquee).

## Rules

- Use only the fictional brand, people, clients, and copy given in this specification. Every case image is a labelled placeholder box; never draw, trace, or approximate a real company's identity, packaging, signage, or campaign, and never use real client names.
- Colours come only from the measured palette in §1. Do not introduce additional hues, gradients, shadows, or tinted panels beyond the two theme grounds described there.
- Type is described by character only: a clean grotesque sans-serif for interface and labels, and a light, high-contrast serif for the statement and large editorial lines. Do not load or name any proprietary typeface.
- All email addresses and links use `.example` domains (for example `hello@hart-vale.example`). Never use a real address, a real phone number, or a reserved documentation domain; the telephone number below is fictional and must stay fictional.
- Media is labelled placeholder boxes such as `[Case image placeholder: fictional perfume identity, landscape]`. No stock or generated imagery, no external URLs, no real video files.
- Do not replicate any cookie banner, consent dialog, age gate, newsletter popup, or chat widget. Only the brief splash in §2 may cover the first viewport.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", either omit the animation or use an un-timed instant state change; never invent a duration.
- Keep the page to one scrollable document. Work, Profile, Index, and Jobs are navigation labels pointing at `.example` placeholder destinations; do not build those sub-pages. Contact opens the overlay described in §3 rather than navigating away.
- Respect `prefers-reduced-motion`: stop the slideshow on its first slide, stop the marquee, remove the splash fade, and show all content at full opacity immediately.
- Interactive elements must be real links or buttons with visible focus states. The fixed bottom bar, the theme toggle, and the burger control must remain legible and tappable at 390px wide, and the slideshow labels must never be hidden behind the bottom bar.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly as written):

- Warm off-white ground: `#f9f8f6` — the light-theme page background, the alternate ground when the dark theme inverts, and the resting colour of the fixed bottom bar in its quiet state.
- Off-black: `#0f0f0f` — the dark-theme page background after "Lights off", and the alternate ink tone paired with the off-white ground.
- Pure black: `#000000` — primary text on the light ground, the bottom-bar text, the custom cursor fill in its light state, and text selection colour on the dark theme.
- Pure white: `#ffffff` — primary text on the dark ground, slideshow overlay labels on full-bleed slides, and the custom cursor fill in its dark state.
- Electric yellow: `#edfe00` — the single chromatic colour. It fills the fixed bottom navigation bar, forms the text-selection background, and appears nowhere else: no yellow buttons, rules, icons, or section bands. That discipline is what makes the bar feel like a piece of studio furniture dropped onto the page.
- Mid grey: `#999999` — secondary meta text, de-emphasised labels, and quiet footer-adjacent information.
- Pale grey: `#e9e9e9` — hairline-adjacent neutral fills and the lightest placeholder-box tone where a media placeholder needs separation from the off-white ground.

No other colours. In particular there are no card backgrounds in a third tone, no drop shadows, and no gradient overlays on the slideshow; separation is achieved with the two theme grounds, the yellow bar, and empty space.

The two themes are exact inversions of each other. Light theme: off-white `#f9f8f6` ground, black text. Dark theme ("Lights off" pressed, label flipping to "Lights on"): off-black `#0f0f0f` ground, white text, and the alternate surfaces swap with it. The yellow bar and the yellow selection background do not change between themes. Body and main-region background colour cross-fade between themes; the timing is in §8A.

Typography, by character: two families only. A neutral grotesque sans-serif, regular weight, for navigation, labels, case titles, and contact text: navigation and slideshow labels are small, about 0.9375rem, line-height near 1.3333, letter-spacing about 0.005em, slideshow labels uppercase so they read as captions. Body text sits around 0.9375rem–1.0625rem; case titles step up to roughly 1.625rem–2rem. A light serif with delicate contrast for the centred statement: about 1.625rem rising to about 2.1875rem, line-height about 1.05, letter-spacing about −0.02em. The footer marquee is the largest type, uppercase grotesque in viewport units — about 16vw on phones, about 9.9vw on desktop. Sentence case except labels and marquee; no italics or bold display weights.

Corner radius: effectively none. Slides, case media, overlays, and the bottom bar are square-cornered (radius 0). The only round shapes are the small custom cursor dot (fully round) and any circular button treatment, which is a true circle. Nothing uses a small 4px–8px card radius.

Layout grid: a column grid with container margins that grow with viewport — about 1.25rem side margins and 6 columns on small screens, about 2.25rem margins and 8 columns at tablet width, about 5rem margins and 12 columns on desktop — with gutters around 0.75rem–0.9375rem. The fixed bottom bar is about 3.125rem tall (about 2.8125rem in its compact state), and the slideshow reserves exactly that height at its bottom edge so imagery and labels are never covered by the bar.

## §2 Splash and pinned slideshow

On first load a plain splash layer in the theme ground colour covers the viewport with the studio wordmark placeholder centred: `[Wordmark placeholder: Hart & Vale]`. It is brief and purely typographic — no spinner, no progress bar, no percentage counter. The wordmark fades in, the layer then fades out and is removed, and the slideshow starts as it clears; exact timings are in §8A. The splash shows once per session; a returning visit in the same session goes straight to the slideshow. Under reduced-motion, skip the splash entirely.

The slideshow fills the first viewport and is pinned while it is on screen: as the visitor begins to scroll, the slideshow holds its position and the rest of the page slides over or past it, and leaving it pauses the cycle while scrolling back up resumes it. Slides are absolutely stacked full-bleed layers; exactly one is active at a time and the change is a hard cut, not a cross-fade — the restlessness comes from the cutting rhythm, not from blending. Still-image slides advance quickly, on a sub-second beat recorded in §8A; slides that represent motion pieces hold for the length of the piece instead. Plan for a long cycle — the reference carries dozens of slides mixing three framings: full-bleed landscape, contained landscape with margins, and portrait. For this build, eight fictional slides are enough to establish the rhythm, mixing the three framings, for example:

- `[Slide placeholder: fictional perfume identity, portrait]`
- `[Slide placeholder: fictional landscape-architecture identity, full-bleed]`
- `[Slide placeholder: fictional arts-centre signage, landscape]`
- `[Slide placeholder: fictional design-festival campaign, landscape]`
- `[Slide placeholder: fictional cultural-district posters, portrait]`
- `[Slide placeholder: fictional motion identity, video placeholder]`
- `[Slide placeholder: fictional wayfinding system, full-bleed]`
- `[Slide placeholder: fictional light-festival posters, portrait]`

Each slide carries one small uppercase client label near the top, inset by the container margin, for example "FERN & FIELD", "NORTHLIGHT PERFUME", "HALFWAY ARTS", "OPEN PLAY FESTIVAL", "CIVIC QUARTER", "SIGNAL WORKSHOP", "MERIDIAN WAYFINDING", "GLOW PARADE". Labels are white on full-bleed slides and black on contained slides where they sit on the ground colour. No captions, counters, arrows, or dots; slides are not links. A small custom cursor dot follows the pointer over the page and changes its label over interactive regions (previous / next / drag wording where relevant); it is decorative, must never replace the native cursor for keyboard users, and is hidden on coarse pointers. The slideshow must pause when the tab is hidden and must not trap scrolling: a normal scroll gesture always moves past it.

## §3 Fixed bottom navigation, menu, and contact overlay

Navigation lives in a fixed bar pinned to the bottom edge of the viewport, full width, filled with `#edfe00`, black text, about 3.125rem tall, sitting above all page content. Inside, inset by the container margin, a single row: on the left the wordmark placeholder `[Wordmark placeholder: Hart & Vale]` in uppercase, linking to `https://hart-vale.example/`; then the destinations Work, Profile, and Index as text links to `.example` destinations; then a Contact button; and a "Lights off" text button that toggles the theme and relabels itself "Lights on" in the dark theme. Labels are the small grotesque size from §1. Hovering a bar link or button fades its opacity (timing in §8A) rather than changing its colour — the yellow stays yellow. In its quiet state over light content the bar background can rest at off-white and return to yellow; that background change is also timed in §8A. The bar never hides on scroll and never moves to the top.

On narrow screens the destination links give way to a burger control at one end of the bar: two horizontal bars that morph toward a close mark when open, with the small timed bar transitions in §8A. Opening it reveals a full-screen menu overlay on the theme ground with the destinations stacked large — Work, Profile, Index, Jobs, Contact — plus the lights toggle. The overlay open/close timing is not recorded; implement it as an instant toggle or a simple opacity change without inventing a duration, trap focus sensibly, close on Escape, and label the control for assistive technology.

Pressing Contact (in the bar, the menu, or the footer) opens a full-screen contact overlay on the theme ground rather than navigating. It is organised as labelled rows with hairline separation: a "Contact" heading row with the general email and phone; then enquiry rows — general enquiries, new-business enquiries naming a fictional person, careers and internships — each with its own `.example` address; then Location with a fictional street address, Opening Hours "Mon–Fri, 9:00–17:30", and Connect with Instagram and LinkedIn text links to `.example` destinations. Concretely:

- General: `hello@hart-vale.example`, +00 000 000 000
- New business: Mara Veld, `mara@hart-vale.example`
- Careers: `careers@hart-vale.example`
- Location: 12 Canal Yard, Northbridge / NL
- Connect: Instagram, LinkedIn (text links, no icons)

Rows are label-left/details-right on desktop, stacked on phones. Close on Escape or the labelled control, returning focus to Contact; timing not recorded. The same information reappears in the footer (§6).

## §4 Statement

Below the slideshow, after it releases, the page exhales: a centred block on the theme ground with large vertical padding (about 2.375rem above and 4.125rem below at minimum, more on desktop), containing one serif sentence and one small link:

"Specialised in brand identity and creative direction"

Set it in the light serif at the statement size from §1, centred, wrapping naturally over two lines at most, with a small uppercase "READ MORE" text link beneath it pointing to `https://hart-vale.example/profile`, underlined with a 1px rule and a small underline offset. There is no eyebrow above the sentence, no paragraph below it, no client logos, and no statistics. The restraint is deliberate: one claim, one link, then the work itself. No scroll-triggered entrance was recorded for this block; it is simply there when scrolled to.

## §5 Case rows

Six case rows follow, each a large media-led block with a title, a one-line description, and a "VIEW" arrow link, the whole media area acting as the link to a `.example` case destination. Rows alternate two layouts strictly: landscape rows (one wide media block, sometimes with a smaller secondary media beside or below it) and double-portrait rows (two portrait media blocks side by side, occasionally reversed in order). Vertical spacing between rows is large — about 5.4375rem on desktop — so each case reads as its own spread. Titles are grotesque at case-title size; descriptions are one short sentence in smaller text; the VIEW link carries a small arrow that slides sideways on row hover (timing in §8A). Some rows use a motion piece instead of a still: represent it with a labelled video placeholder that would autoplay muted and loop in a real build, with a still poster placeholder beneath it. The six fictional cases:

1. Fern & Field — "Refined by design, ambitious by nature" — landscape row, video placeholder `[Case media placeholder: fictional landscape-architecture identity film]`, VIEW link.
2. Northlight — "A new take on perfume" — double-portrait row, `[Case media placeholder: fictional perfume packaging, portrait]` and `[Case media placeholder: fictional perfume campaign, portrait]`, VIEW link.
3. Paper District — "Quietly making you look twice" — landscape row, `[Case media placeholder: fictional publisher identity, landscape]`, VIEW link.
4. Halfway Arts — "Shaping the space: a visual identity built on detail, craft and clarity." — double-portrait row, reversed, `[Case media placeholder: fictional arts-centre signage, portrait]` twice with different labels, VIEW link.
5. Signal Workshop — "The interplay of light as the language of innovation" — landscape row, video placeholder `[Case media placeholder: fictional light-identity motion piece]`, VIEW link.
6. Civic Quarter — "A versatile identity for a historic site turned iconic destination" — double-portrait row, `[Case media placeholder: fictional wayfinding and campaign, portrait]` twice with different labels, VIEW link.

Under the sixth row, a single centred or left-aligned "View all" text link to `https://hart-vale.example/work`. There are no category filters, no grid of thumbnails, no case metadata tables, no awards badges, and no next-case teaser beyond that link. Hovering a row does not zoom, tint, or lift the media; only the arrow moves and link opacity responds. Media placeholders keep their aspect ratios at every width and never crop their labels out.

## §6 Contact footer and marquee

The footer repeats the contact information as quiet rows on the theme ground: a "Contact" label, general enquiries with `hello@hart-vale.example` and the fictional phone number, new-business enquiries naming Mara Veld with `mara@hart-vale.example`, then a navigation line — Work, Profile, Index, Jobs, Contact — as comma-separated text links, a "Back to top" button that returns to the slideshow, and a short sign-off line "H&V— ©2026" in small text. Footer links underline on hover with a 1px rule and small offset; they do not change colour.

Above or below those rows sits the marquee: one enormous uppercase line repeating "HART & VALE — WE ARE A BRAND AND DESIGN AGENCY — WORK WITH US —" with a small divider glyph between phrases, set at the viewport-unit size from §1, clipped inside a full-width overflow-hidden band, drifting continuously and seamlessly in one direction with duplicated content so the loop never shows a seam. It is decorative proof of confidence, not navigation: not a link, no hover pause, no caption. Its loop duration is width-dependent and recorded in §8A; tune it so the line moves slowly and constantly, never easing or accelerating. Under reduced-motion the marquee is static and fully legible. The footer must clear the fixed bottom bar: add bottom padding at least equal to the bar height so the sign-off line and Back to top are never hidden behind it.

## §8A Motion Table

Evidence hierarchy used here: rendered capture events first, then measured stylesheet values, then embedded script literals. Anything not observed is marked "not recorded" and must not be given an invented duration. Loader, spinner, and consent-related artefacts are excluded from these counts; no consent control was clicked during observation, and no consent banner is to be replicated.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Splash wordmark | Fades from transparent to full opacity | 500ms | power3 ease-in (script literal) | Embedded script configuration |
| Page load | Splash layer | Fades out and is removed, starting after a delay; slideshow starts as it clears | 1000ms, delay 1000ms, after an initial 250ms timeout | power2 ease-in-out (script literal) | Embedded script configuration |
| Continuous | Slideshow, still slides | Hard cut to the next slide on a fixed beat; one active slide at a time, no cross-fade | 700ms per slide | not applicable (cut) | Embedded configuration value on the slideshow |
| Continuous | Slideshow, motion slides | Holds for the length of the motion piece, then cuts onward | duration of the piece; not recorded as a fixed ms value | not applicable | Embedded script behaviour |
| Scroll | Slideshow | Pinned at the top of the viewport while on screen; leaving pauses the cycle, scrolling back resumes it | not recorded | not recorded | Embedded scroll configuration |
| Continuous | Footer marquee | Drifts in a seamless duplicated loop, translating by one set width | 38354ms per loop at 1440px wide; 62026ms per loop at 390px wide; stylesheet default 20000ms before width adjustment | linear | Rendered capture: two running marquee animations at each viewport, infinite iterations |
| Hover | Bottom-bar links and buttons, menu links | Opacity fades down and back | 150ms | ease | Rendered capture: repeated opacity transitions on menu links, plain anchors, and the theme-toggle button, desktop and mobile |
| Click | "Lights off" / "Lights on" toggle | Page ground and main region cross-fade between off-white and off-black; label flips | 500ms | ease | Rendered capture: paired background-colour transitions on body and main region after the toggle was clicked |
| Scroll / state | Fixed bottom bar | Background colour changes between electric yellow and off-white | 100ms | ease | Rendered capture on mobile; stylesheet value agrees |
| Click | Burger control bars | Bars morph in width, position, and rotation toward a close mark | 100ms, with a 50ms delay on the position component | ease | Rendered capture: paired pseudo-element transitions on mobile; stylesheet value agrees |
| Hover | Case-row VIEW arrow, index-style arrows | Arrow slides sideways by about 30% of its width | 250ms | ease-in-out | Rendered capture: repeated pseudo-element transform transitions on mobile; stylesheet value agrees |
| Hover | Buttons generally | Background and text colour cross-fade | 180ms | ease | Stylesheet value only; no rendered timing isolated |
| Hover | Circular buttons | Colour and background cross-fade | 250ms | ease | Stylesheet value only |
| Pointer move | Custom cursor dot | Fades and scales in and out as it changes state | opacity 200ms, transform 300ms | ease | Stylesheet value only |
| Hover | Underlined text links | Underline grows via background-size | 250ms | not recorded | Stylesheet value only |
| Click | Contact overlay, menu overlay | Opens and closes full-screen | not recorded | not recorded | Toggle behaviour observed in structure; no rendered timing isolated |
| Scroll | Statement, case rows, footer | No scroll-triggered entrance recorded; content is present when scrolled to | not recorded | not recorded | Absence in capture and stylesheet |

Rendered-capture summary: desktop 127 genuine started events from 173 raw (46 cancellations): 113 opacity transitions at 150ms ease, 9 interrupted shorter opacity variants, 2 infinite marquees at 38354ms linear, paired 500ms theme background transitions. Mobile 48 genuine from 54 raw (6 cancellations): 150ms opacity, 250ms/100ms pseudo-element transforms, 100ms bar background, 2 marquees at 62026ms linear. No other keyframe animation, spinner, or loader counted. Splash and slideshow values are script literals, used as written. The marquee loop is slower on the narrow viewport — preserve that relationship.

Implementation notes: CSS transitions for opacity, theme, bar, burger, and arrow effects at the exact values above. A timer cuts between stacked slides on the 700ms beat, holds motion slides for their piece length, and pauses off-screen, hidden, or under reduced-motion. Duplicate marquee content once, translate by one set width, scale loop duration to content width. Content must be visible even if the script fails. Under `prefers-reduced-motion`, everything collapses to instant end states, slideshow resting on slide one.

## Responsive

Breakpoints follow a measured ladder: small phones up to about 575px, then min-width steps at about 576px, 768px, 992px, 1280px, and 1920px, with additional portrait/landscape orientation rules and hover-capability rules. Both a desktop viewport (1440×900) and a mobile viewport (390×844) were rendered during observation; intermediate widths are inferred from the stylesheet's breakpoint rules rather than separately rendered, so treat mid-range behaviour as stylesheet-derived, not independently verified.

- Grid: 6 columns / 1.25rem margins on small screens, 8 / 2.25rem from about 768px, 12 / 5rem from about 992px; gutters near 0.75rem–0.9375rem.
- Slideshow: full-viewport at every width, reserving the bar height so labels clear it; on phones its height follows the visible viewport exactly. Labels stay small uppercase.
- Bottom bar: burger replaces destination links on narrow screens; wordmark, Contact, and lights toggle remain. It never becomes a top header.
- Statement: serif steps 1.625rem to 2.1875rem, centred, never body-sized. Case pairs sit side by side on desktop, stack on phones keeping aspect ratios; row spacing compresses but stays generous.
- Contact rows stack on phones; marquee grows to about 16vw and slows per §8A. Hover effects only where hover exists; custom cursor hidden on coarse pointers. No horizontal scrolling; the bar never covers footer content.

## What does not exist

The following are absent from the reference page and must not be added: a top header or top navigation bar; a hero headline, sub-headline, or call-to-action button over the slideshow; slideshow arrows, dots, counters, captions, or progress bars; a services or capabilities section; a client-logo wall; testimonial quotes; team photos or bios; an about paragraph on the homepage; pricing or engagement models; a blog or journal feed; a contact form or any input field; a newsletter signup; a map; awards logos or press mentions; statistics or counters; a search box; breadcrumbs; social icons (social links are text only); a cookie or consent banner; a chat widget; a sticky call-to-action beyond the bottom bar itself; and any third colour theme — the page is off-white or off-black, with yellow only in the bar and selection. If a component is not described in §2–§6, it does not belong on this page.

## Build

Build a single static page (semantic HTML, one stylesheet, and a small script for the splash, slideshow timer, theme toggle, overlays, marquee duplication if not duplicated in markup, and the custom cursor). Structure: splash layer; slideshow section with stacked labelled placeholder slides; statement section; six case rows and the View-all link; contact footer with marquee; fixed bottom navigation bar; menu overlay; contact overlay. Use CSS custom properties for the seven palette colours and the two theme grounds so no stray hex values creep in, and switch themes by toggling one attribute on the root element that swaps the ground and ink variables and flips the toggle label. The slideshow script cuts between slides on the §8A beat, holds motion placeholders for a piece-length interval, pauses when off-screen or hidden, and rests on the first slide under reduced-motion. Pin the slideshow with sticky positioning or an equivalent that never traps scrolling. Overlays are real dialogs or dialog-like regions with `aria-expanded` on their triggers, Escape to close, and focus returned to the trigger. All links point to `.example` destinations except the `mailto:` addresses. No external fonts, images, libraries, or trackers are required; system grotesque and serif stacks with the specified sizes and tracking are the correct type solution.

## Verify

- Header check: title, sourceUrl, siteType, author, and tags present exactly as specified; slug is fictional and unique.
- Palette check: search the built files for hex values; only the seven §1 colours appear, and yellow appears only in the bottom bar and text selection.
- Copy check: no real brand, client, person, place, or domain names anywhere; every email and link uses `.example`; the phone number is fictional; media are labelled placeholder boxes, not drawn identities.
- Layout at 1440×900: splash clears to the pinned slideshow with uppercase labels, yellow bottom bar complete; scrolling releases to statement, six case rows, View all, footer marquee. At 390×844: burger in bar, labels clear the bar, case pairs and contact rows stack, marquee huge and slow, footer clears the bar.
- Motion check: slides cut every 700ms, no cross-fade; marquee linear, slower on mobile; hover, theme, burger, and arrow timings match §8A; reduced-motion stops slideshow and marquee and skips the splash.
- Theme check: Lights off inverts ground and ink exactly, relabels to Lights on, and leaves the yellow bar unchanged; toggling back restores the light theme.
- Absence check: no top header, hero headline, services list, logo wall, testimonial, form, cookie banner, or extra sections have crept in.
- Accessibility check: focus is visible on every link, button, and overlay control; burger and Contact report expanded state; Escape closes overlays and returns focus; placeholder boxes have text labels; the slideshow does not trap keyboard or scroll interaction.
