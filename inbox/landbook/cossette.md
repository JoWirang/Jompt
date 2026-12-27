---
title: Maison Verve — Build Your Legend
sourceUrl: https://cossette.com
siteType: Agency & Studio
author: tole
tags: agency, creative, branding, editorial, bold-type
---

# Maison Verve — Build Your Legend

## Role

You are a senior front-end engineer and motion designer recreating a bold, editorial creative-agency homepage as a single self-contained page. Work from this specification only. Every name, headline, project, award, office and date below is fictional placeholder content written for the replica; keep the structure, proportions, colour discipline and motion behaviour, and swap in the fictional copy exactly as given.

## Goal

Build a long, confident agency homepage that sells one idea — helping brands become legends — through oversized condensed typography, a strict black / white / signal-yellow palette, full-bleed campaign imagery, a numbered selected-work index, a services-and-industries matrix, a latest-news strip, an awards list and a multi-office footer. The page should feel like a printed poster that happens to scroll: huge uppercase display lines, thin rules, small precise labels, and imagery that fades and scales rather than bouncing.

## Rules

- One page, no routing, no backend, no real data. All links point to `https://maisonverve.example/...` paths or `#` anchors; any email uses the `.example` domain, for example `hello@maisonverve.example`.
- Media are labelled placeholder boxes only: a solid or softly graded rectangle with a centred caption such as `[Placeholder: hero campaign film still, 16:9]`. Never hotlink, embed or imitate real photography, logos, client marks or award badges.
- Colour discipline is absolute: black, white, greys and one signal yellow. No gradients except a subtle black scrim over imagery for legibility. No drop shadows on cards; separation comes from rules, spacing and background flips.
- Display type is always uppercase, bold, condensed and tightly leaded. Body type is a neutral grotesque sans. Never use a proprietary or named commercial font; describe and approximate by character only.
- Motion is restrained and mechanical: fades, underline sweeps, image scale, nav hide/reveal and smooth scrolling. No bounce, no elastic, no parallax gimmicks beyond a gentle media drift, and respect `prefers-reduced-motion` by disabling non-essential movement.
- Do not build any cookie banner, consent dialog, newsletter pop-up, chat widget or modal. The newsletter is an inline footer-adjacent block only.
- Keep every interactive element keyboard reachable with a visible focus outline in signal yellow offset from the element.

# Replica Specification

## §1 Palette and type

Measured palette, used exactly and nowhere exceeded:

- Signal yellow `#FFEE00` — theme colour, hero accents, hover fills, focus outlines, the giant manifesto band. Treat it as a flat poster colour, never a gradient.
- Ink black (pure black) — primary text on light grounds, dark section backgrounds, footer ground.
- Paper white (pure white) — page ground, text on black, pill-button hover fill.
- Light grey `#F0F0F0` — alternating section wash and placeholder-box fill.
- Mid light grey `#DFDFDF` — hairline rules on light grounds, disabled-looking labels, thumbnail backing.
- Mid grey `#767676` — secondary meta text: dates, categories, office labels on light grounds.
- Near-black `#171717` — deepest panel ground where pure black would be too harsh next to imagery.
- Optional dark grey `#262626` — only for secondary text on yellow if pure black feels too stark; do not introduce any further hues.

That is the whole system. If a component seems to need another colour, solve it with black, white, grey, yellow, or imagery.

Type system, described by character:

- Display face: a bold condensed grotesque, uppercase only, tight letterforms, flat terminals, designed to be set enormous. Fallback character: a narrow Arial/Impact-like condensed sans. Weights: regular and bold; headlines almost always bold.
- Text face: a neutral humanist-grotesque sans with open apertures, regular and medium weights, used for paragraphs, labels, navigation and meta. Slightly tight tracking on larger text sizes (about −0.02em), normal tracking at small sizes.
- Fluid root sizing: the layout scales from a 1512px-wide design canvas on desktop and a 375px canvas on mobile, so display sizes below are canvas pixels that scale proportionally with viewport width. Implement with a fluid root font size or `clamp()` equivalents that preserve the ratios.
- Display scale on the desktop canvas: giant manifesto word about 300px, line-height 0.9, uppercase bold; primary hero headline about 80px, line-height 1.05; section headline about 50px, line-height 1.0; large statement lines about 60px, line-height 1.1, medium weight with variable-width character; sub-headlines about 32px and 24px in the display face.
- Text scale: lead paragraphs about 22px / 1.125, body about 17px, small body and meta about 15px, captions and legal about 13px and 12px. Mobile text steps down roughly 2px (lead 20px, body 15–16px).
- Labels and eyebrows: 12–15px text face, sometimes uppercase with modest tracking, always paired with a date, index number or category so the page reads like an indexed archive.
- Numbers are a graphic device: work items are numbered 1–5 in display type, the founding year is set huge, and dates use a plain `DD/MM/YYYY` format in meta rows.

Spacing system: a 10px gutter unit, with steps of 5, 10, 20, 30 and 40px; section spacers of about 100px on desktop and 50px on mobile; navigation height about 100px desktop, 60px mobile; a centred reading column of about 740px for manifesto text; corner radius is small and consistent, about 5px on cards and thumbnails, fully rounded on pill buttons.

## §2 Global chrome — navigation and language switch

A fixed floating top bar offset by the 10px gutter from the viewport top, about 100px tall on desktop, its link cluster sitting on a light-grey `#F0F0F0` rounded backing with pill-shaped link hover states in `#DFDFDF`. Left: the wordmark `MAISON VERVE` in bold condensed uppercase, roughly 24–32px. Centre/right: six text links in the text face at about 17px — `Work`, `About`, `Services`, `News`, `Careers`, `Contact` — each with the signature underline sweep on hover (see §8A). Far right: a compact language switch showing the alternate language code as two spaced letters, for example `e n`, linking to `https://maisonverve.example/en`. The bar hides by translating up out of view while scrolling down and returns on scroll up; on first load it starts translated up by about 100px and slides in. On mobile the links collapse behind a plain text `Menu` button (no hamburger icon theatrics) that opens a full-screen black panel with the six links set in large display type, the language switch at the bottom, and a `Close` text button. No search icon, no cart, no account link — the chrome stays editorial.

## §3 Hero — “Build your legend”

Full-viewport opening on white. The headline `BUILD YOUR / LEGEND` is set in the display face at about 80px on the desktop canvas, uppercase, bold, line-height 1.05, left-aligned inside the gutter, occupying the upper-left two-thirds. Beneath or beside it, a full-bleed campaign media area: a labelled placeholder box `[Placeholder: hero campaign film, 16:9, cast mid-celebration under studio light]` with a circular signal-yellow play button on it, uppercase label `Play`, scaling up from zero on load, plus a runtime caption in the form `(01:24)`. A small news ticker line sits under the headline: a date in meta grey, for example `30/10/2025`, followed by a one-line announcement link such as `Maison Verve takes the podium at Agency of the Year 2025`, with the underline sweep on hover. The hero media fades in from transparent on load while the headline lines rise a short distance and settle; nothing loops. A thin black rule closes the hero before the manifesto. On mobile the headline drops to about 42px, the media becomes 4:5, and the ticker wraps to two lines with the date above the announcement.

## §4 Manifesto — “What is a legend?”

A white section with a centred reading column of about 740px. Eyebrow/headline in display type about 50px: `WHAT IS A LEGEND?` Body copy in lead size, three short paragraphs in the spirit of: “Big ideas that outlive their moment. Living brands, built to last on purpose. Here, we build legends — real ones — carried by people with heart and vision. A state of mind that has driven us for more than fifty years.” Keep the copy fictional and generic in exactly that register; do not name real clients. To the sides or below, a loose collage of small square placeholder thumbnails (about 200px on desktop canvas, 50px on mobile, 5px radius, absolutely positioned, slightly overlapping the column edges) suggesting an archive wall: `[Placeholder: archive still — print poster]`, `[Placeholder: archive still — stadium crowd]`, `[Placeholder: archive still — product packshot]`, and so on, eight to sixteen of them, each fading in as it enters the viewport. The collage must never obscure the text; on mobile the squares shrink and tuck to the margins.

## §5 Services and industries matrix

Two labelled columns under small uppercase eyebrows `SERVICES` and `INDUSTRIES`, separated by hairline rules in `#DFDFDF`. Services list, eight rows, each a link with underline sweep at about 22px: `Content & Influence`, `Brand & Design`, `Artificial Intelligence`, `Multicultural & Regional Marketing`, `Media`, `Digital Experiences`, `Production`, `Advertising`. Industries list, twelve rows in two sub-columns at about 17px: `Food`, `Insurance & Finance`, `Retail`, `Culture`, `Education`, `Finance`, `Fashion`, `Non-profits`, `Health`, `Public Sector`, `Sport`, `Technology`, `Tourism` — trim or wrap to fit the grid, keeping the archival list feel. Rows are separated by hairlines, hover shifts the label a few pixels right and sweeps the underline; there are no icons, no cards and no descriptions. On mobile the two columns stack, services first, industries in a single column.

## §6 Latest news

Section headline `LATEST NEWS` in display type about 50px. Three article rows or cards, each with a placeholder thumbnail `[Placeholder: news thumbnail, 4:3]`, a headline at about 22–24px, a date in mid grey `04/12/2025`, and a category label such as `Perspectives` or `Work`. Fictional headlines in the same editorial register, for example: “Imported data, local blind spots: the hidden cost of global media models”, “A northern territory turns winter into the country's most unexpected festival”, “A grocer believes you deserve to see yourself this holiday season”. Whole card is a link; hover scales the thumbnail image slightly inside its frame and sweeps an underline under the headline. Dates and categories sit on one meta line under the headline. On mobile cards stack full-width with the thumbnail on top.

## §7 Selected work index 1–5

The signature section: a numbered index of five projects. Each row shows a large index number (`1` to `5`) in display type, the project title at about 32px display uppercase, and two meta labels — a service and an industry — in mid grey. Fictional entries in the observed pattern, for example: `1 — Close-Up Cowboys / Content & Influence / Food`; `2 — The Roses / Sport / Fashion`; `3 — Pushing the limits of evolution / Sport / Technology`; `4 — Phantasmagoria / Brand & Design / Culture`; `5 — Sorry / Health / Non-profits`. Rows are divided by black hairlines on white; on hover (desktop, hover-capable pointers only) a large placeholder preview panel appears beside the row or the row background flips to signal yellow with black text, and the title shifts right slightly. Each row links to `https://maisonverve.example/work/project-1` and so on. On mobile there is no hover preview: each row shows a full-width placeholder thumbnail above the number/title/meta stack.

## §8 About statement and giant type band

A statement block in large text (about 60px, line-height 1.1, medium weight) inside the centred column: “Building legends takes nerve. Standing up for your ideas. Going further, starting over, breaking conventions. Provoking movement to open space in a saturated world. Surrounding yourself with different talents and voices, united by one obsession. That is how legends are born.” Followed by a pill-outline button `About us` (2px black border, fully rounded, generous horizontal padding; hover fills black with white text, or on dark ground fills white with black text). Then the giant band: on signal yellow `#FFEE00`, the words `HAVE / NERVE` set at about 300px display bold uppercase, line-height 0.9, black on yellow, edge to edge, possibly clipped by the viewport sides. Adjacent or beneath, a repeating marquee-like lockup `1 MAISON VERVE — SINCE 1974` appears twice in display type on black or white; if it moves, it drifts slowly and linearly and pauses under reduced-motion. On mobile the giant word scales to about 90px on the 375 canvas and the statement drops to about 35px.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as “not recorded” — do not invent timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Top navigation bar | Starts translated up 100px, slides down to rest | 1000ms | custom ease-out curve (fast start, long settle; rendered as a sampled linear() curve) | rendered capture, both viewports |
| Page load | Page shell / hero frame | Border/frame settle animation on the full-viewport white shell | 1000ms | same custom ease-out curve | rendered capture, both viewports |
| Load / in view | Hero and section media (images and video posters) | Opacity fades from 0 to 1 | 250ms | ease | rendered capture (dominant event type) |
| Hover | Nav pill links | Background colour shifts light grey to mid light grey | 250ms | ease | rendered capture |
| Hover | Text links with underline device | 1px underline sweeps in from the left, scaleX 0 → 100%, transform-origin left | 150ms in stylesheet; 250ms rendered for related transitions | ease | measured stylesheet + rendered capture |
| Hover | Pill outline buttons | Background and text colour invert (black↔white) | 250ms | ease | rendered capture (background-colour transitions) |
| Load | Yellow circular play button | Scales from 0 to full size while fading in | 250ms | ease | rendered capture with sampled transform |
| In view / hover | News panel card | Fades in while scaling from 0.98 to 1 | 250ms | ease | rendered capture with sampled transform |
| Click | Mobile menu button lines | Three bars rotate/translate into a close cross; middle bar scales to 0 | 250ms | ease | rendered capture, mobile |
| Click | Mobile menu overlay | Full-screen dark overlay fades/slides in | 500ms | custom ease-out curve | rendered capture, mobile |
| Click | Desktop overlay panel | Fixed full-height overlay animates in | 750ms | linear | rendered capture, desktop |
| Scroll down / up | Top navigation bar | Hides on downward scroll, reveals on upward scroll | not recorded | not recorded | script literal (translateY −100px state) |
| Scroll | Whole page | Smooth, eased scrolling with inertia (lenis-style) inside an overlay-scrollbar container | not recorded | not recorded | script library presence |
| Hover | Selected-work rows | Preview panel fades/scales in, or row flips to signal yellow | not recorded | not recorded | impression only |
| Idle | `1 MAISON VERVE — SINCE 1974` lockup | Slow linear drift if animated at all | not recorded | linear if used | impression only |
| Any | Script-driven reveals generally | Script literals include durations of 100, 150, 200, 250, 300, 350, 500, 750 and 1200 (units as written in script) | as listed | not recorded | script literals, element mapping not recorded |

Implementation guidance from the table: rendered capture shows 250ms ease as the working micro-interaction timing (opacity, background-colour and scale transitions), even though the stylesheet default transition token reads 150ms; prefer the rendered 250ms. The nav entrance and page-shell settle run 1000ms on a custom ease-out curve with a fast start and long tail — approximate it with a strong ease-out cubic-bezier and label it as an approximation. Overlays run 500ms (mobile menu) to 750ms (desktop panel). Never add bounce, spring overshoot or staggered letter theatrics; the observed character is flat, fast and poster-like.

## §9 Awards and newsletter

On white or light grey `#F0F0F0`: eyebrow `RECENT DISTINCTIONS`, then three award rows separated by hairlines, each a link with underline sweep: award name at about 22px, year right-aligned in mid grey. Fictional examples: `Grand Prix Craft / Production — 2025`, `Design Agency of the Year (Gold) — 2025`, `Type Design Awards — 2025`. Below, a newsletter block: one line of lead text (“Get the legends in your inbox.”) and a pill-outline button `Subscribe to our newsletter` linking to `https://maisonverve.example/newsletter`. No email input on the homepage, no pop-up; the button is the whole interaction. On mobile award rows wrap with the year under the name.

## §10 Footer — offices and legal

Black ground, white text. Top row repeats the six nav links in white with underline sweeps. Then an offices grid, six fictional offices in the observed pattern — city name in display or bold text type, street address beneath in mid grey, each address a link to `https://maisonverve.example/offices/city`: for example `Montreal — 525 West Example Avenue`, `Quebec City — 300 Example Street`, `Toronto — 32 Example Avenue`, `Halifax — 1684 Example Street`, `West Coast — 1095 Example Street`, `Calgary — 700 Example Street, 19th floor`. Social row as plain text links, no icon fonts: `Facebook`, `X`, `Instagram`, `YouTube`, `LinkedIn`, `Behance`, each to `https://maisonverve.example/social/name`. Language link `English`. Legal row in 12–13px mid grey: `Privacy notice`, `Privacy policy`. A final giant wordmark `MAISON VERVE` may close the footer in display type, white on black, cropped at the baseline. On mobile offices stack two per row, then one per row under 375px, and the giant wordmark scales down proportionally.

## Responsive

- Breakpoint character: a single main switch at 768px width, with hover-only behaviours gated behind hover-capable pointers, and a wide-layout adjustment near 1265px. Below 768px the fluid canvas basis becomes 375px; above it, 1512px.
- At 1440×900: nav 100px, hero headline about 76px effective, giant band word about 285px effective, services/industries side by side, news in three columns, work index rows full width with hover previews, offices in a multi-column grid.
- At 390×844: nav 60px with `Menu` button, hero headline about 44px effective, giant word about 94px effective, everything stacks in one column, archive squares shrink to about 52px, work rows show thumbnails instead of hover previews, pill buttons stretch or centre with side gutters, footer offices two per row.
- Touch targets at least 44px tall on mobile; hover underline and preview effects must not be required to understand or reach any content.
- Text never overflows its column: display lines may clip at viewport edges by design in the giant band only; all other headlines wrap.

## What does not exist

- No cookie or consent banner, dialog or preferences panel of any kind.
- No pop-up, modal, chat widget, exit-intent overlay or timed newsletter prompt.
- No search, cart, account, login or pricing anywhere on the page.
- No client logo wall with real marks; no real photography, film, logos or award badges — placeholder boxes only.
- No carousel with arrows/dots, no accordion, no tabs, no form fields on the homepage.
- No gradients (beyond an image scrim), no drop shadows, no rounded cards with elevation, no icon font.
- No second accent colour: if it is not black, white, grey or signal yellow, it does not ship.

## Build

Build one self-contained HTML page with embedded CSS and a small script. Structure in order: fixed nav, hero, manifesto with archive collage, services/industries matrix, latest news, selected work index, about statement, giant yellow band with since-lockup, awards, newsletter block, black footer. Use semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` for the hero headline, section headlines as `h2`. Implement fluid sizing with a root font-size tied to viewport width (1512 basis desktop, 375 basis mobile) or equivalent `clamp()` values preserving the stated ratios. Implement smooth scrolling with a lenis-style inertia or native `scroll-behavior: smooth` as a fallback, nav hide-on-scroll-down / reveal-on-scroll-up, IntersectionObserver fade-ins for media and archive squares, underline sweeps and pill inversions at 250ms ease, work-row hover previews on hover-capable pointers only, and a full-screen mobile menu. All placeholder media are labelled boxes with the caption text given in this specification. All links use `.example` URLs; the only email pattern allowed is `hello@maisonverve.example`.

## Verify

- Open at 1440×900 and 390×844: nav height, hero scale, giant band word and stacking match the Responsive section; no horizontal scroll except the intentional giant-band crop.
- Check the palette: only black, white, `#FFEE00`, `#F0F0F0`, `#DFDFDF`, `#767676`, `#171717` (and optionally `#262626`) appear; no other hex values anywhere.
- Hover every link and pill: underline sweeps left-to-right and pill colours invert, both completing in about 250ms with no bounce.
- Scroll the full page: nav hides going down and returns going up, media and archive squares fade in once, smooth scrolling feels eased, and nothing loops or autoplays with sound.
- Keyboard-tab through the page: every link and button is reachable with a visible yellow focus outline; the mobile menu opens, traps focus reasonably and closes with its `Close` button.
- Confirm absences: no consent banner, no pop-up, no form, no search/cart/account, no real brand names, logos, photography or non-`.example` links.
- Enable reduced motion: fades and drift are disabled or instant, content is fully visible without animation, and the page remains completely usable.
