---
title: Rowan Ellery — Designer Portfolio
sourceUrl: https://www.abdulsamad.co.uk/
siteType: Portfolio
author: tole
tags: portfolio, dark-editorial, acid-yellow, project-grid, custom-cursor
---

# Rowan Ellery — Designer Portfolio

## Role

You are a front-end developer building a one-page portfolio homepage for Rowan Ellery, a fictional independent brand and web designer based in a fictional northern city. The page is a long, dark, editorial scroll: a brief loading veil, a fixed header with a compact wordmark and four navigation links, an oversized introductory statement broken across several lines with small award rosettes tucked between the words, a short invitation to scroll, then a very long two-column field of thirty-nine project cards. Every card carries small uppercase discipline labels, a project title, a "View project" cue with an arrow, and a rich placeholder visual panel that behaves like a miniature animated scene rather than a flat thumbnail. The page ends with an availability line, a large closing invitation, a contact button, and a spare footer.

Everything named in this prompt is fictional: the designer, every client, project, award, place, statistic, and interface vignette is invented for this build. All imagery is represented by labelled placeholder panels drawn with CSS shapes, gradients made only from the palette colours at varying opacity, and small inline SVG-like geometric motifs. Never embed photography, never load external images, fonts, scripts, or stylesheets, and never hotlink anything. Outbound links point only to .example addresses or in-page anchors.

Add nothing beyond this specification: no blog index, no pricing table, no services price list, no team grid, no testimonials carousel, no newsletter field, no search box, no account area, no chat widget, and no second page. In particular, do not add any consent banner, cookie notice, or cookie-settings control anywhere, in any state.

## Goal

One self-contained page that feels like a designer's showreel unrolled vertically: near-black ground, warm cream type, one acid-yellow accent used sparingly for highlights and interactive states, muted olive and warm grey supporting tones, and huge condensed-feeling display lines set against tiny uppercase micro-labels. The rhythm alternates between the calm, text-led hero and the dense, playful card field, where each card's placeholder scene has its own small looping or scroll-scrubbed behaviour — a recording dot pulsing, a driver-profile card counting up, a tint meter filling, a smart-home panel glowing, a chat bubble typing. Motion is smooth and physical throughout: eased reveals as cards enter, gentle parallax inside card artwork, a custom cursor that grows over interactive elements on fine-pointer devices, and soft page-transition veils when a card or navigation link is chosen. Measured motion values are given in §8A; anything marked "not recorded" there must keep its movement but use a plain, unremarkable default timing, and no invented millisecond figure may appear in code comments or visible copy.

## Rules

- Use only the fictional names, project titles, labels, and copy written in this prompt. Do not substitute any real designer, client, brand, award body, or place. Counts are exact: four navigation links, thirty-nine project cards, one closing contact button, three footer links.
- Keep the palette to the seven measured hex values in §1. Do not introduce further hex values anywhere, including shadows, gradients, borders, placeholder fills, chart bars, and focus rings. Tints and shades must be made with opacity of those seven colours layered over one another.
- Type is described by character only. Do not name or load any proprietary or web font. Use a tall, narrow, slightly condensed grotesque stack for display lines, a clean geometric humanist sans stack for body and UI text, and reserve a soft serif stack only inside one or two card vignettes that imitate printed matter.
- Motion must follow §8A exactly where values are recorded. Respect a reduced-motion preference by disabling looping vignette animation, parallax, the custom cursor, and scroll-scrubbed effects, leaving content fully visible.
- Media is labelled placeholder panels only: a filled or bordered box in palette colours with a short uppercase label such as "CASE ARTWORK" plus the drawn scene described for that card. No embedded photography, no video files, no external asset URLs.
- The contact action is presentational: it points to a .example address and sends nothing. There is no working form on this page.
- No consent banner, no cookie notice, and no cookie-settings button anywhere.
- Every interactive element must be keyboard reachable with a visible focus ring in the acid accent, and card links must announce their project title and disciplines.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Near-black ink `#121212` — page ground, card grounds, footer ground.
- Pure white `#fff` — brightest text on dark, small highlights inside vignettes.
- Acid yellow `#eefd53` — accent: availability dot, hover states, focus rings, selected discipline chips, cursor ring, key numbers.
- Warm cream `#f0e7d6` — primary display and body text on the dark ground, light card panels.
- Warm mid grey `#8a8a86` — secondary text, discipline labels, footer microcopy, hairlines at reduced opacity.
- Muted olive `#67794b` — supporting fills in card artwork, chart bars, secondary badges.
- True black `#000` — deepest shadow layers and vignette letterboxing, always at partial opacity over the near-black ground.

No other hex value may appear. Where a card scene needs an intermediate tone, layer cream, olive, grey, or acid at reduced opacity over ink or black.

Type character:

- Display: a tall, narrow grotesque with tight letter-spacing and compact line-height, set very large — the hero statement uses a fluid size in the spirit of clamp(40px, 5vw, 84px) and may exceed it on wide screens for the largest words. Weight is medium, never black; the drama comes from scale and line breaks, not thickness.
- Body and UI: a clean geometric humanist sans, regular weight, 15–18px, generous line-height, cream at full or slightly reduced opacity.
- Micro-labels: the same sans in uppercase, 10–12px, letter-spaced, grey or cream; discipline labels on cards sit at this size and never compete with titles.
- Card titles: display stack at roughly 26–40px depending on card width, cream, tight leading.
- Numerals inside vignettes use tabular figures so counting animations do not jitter.

## §2 Loading veil and page transition

On first load, a full-screen near-black veil covers the page with a small centred wordmark and the single word "Loading" in micro-label style beneath it, plus a thin acid progress hairline. The veil lifts once the page is ready, revealing the hero with its lines rising in sequence. The exact veil duration is not recorded; keep it brief and never trap the reader — if anything fails, the veil must remove itself. Choosing any navigation link or project card plays a soft transition veil in the same near-black, with the destination title fading in at centre, before following the .example link; the transition must be cancellable by keyboard and must never block the back button. Under reduced motion, both veils are simple fades or absent.

## §3 Header and navigation

A fixed header sits over the dark ground: left, a compact wordmark reading "Rowan Ellery" in the display stack at small size; right, four text links — Home, About, Insights, Contact — in micro-label uppercase, cream, with an acid underline that draws in on hover and focus. The header background is transparent at the top and gains a near-black fill at high opacity with a hairline bottom border once the reader scrolls. On narrow screens the links collapse behind a burger button labelled "Open menu"; opening it reveals a full-screen near-black overlay with the four links set large in the display stack, staggered upward, and a "Close menu" button. The overlay traps focus while open and closes on Escape. A small floating "thought" pill may appear at the lower corner after some scrolling, reading "Just a thought… Any thoughts on the work? I'd love to hear what you think." and linking to the contact .example address; it must be dismissible and must not cover card content on small screens.

## §4 Hero statement

The hero occupies roughly the first viewport. The statement reads, across deliberate line breaks: "Hi, I'm Rowan, an award-winning designer based in Northmere." The words "award-winning" carry the acid accent or an acid underline flourish. Between and around the lines sit five small award rosettes — circular badges with a year (2016, 2019, 2021, 2022, 2024) and the words "The Awards" curved or stacked inside — drawn as bordered circles in cream and grey with tiny star or laurel motifs, each gently bobbing on its own slow loop and tilting slightly toward the pointer on fine-pointer devices. Beneath the statement, a short paragraph: "Let's dive right in. Here's a look at some of my recent work." Then two cues side by side: a text link "Find out more about me →" pointing to a .example about address, and a muted scroll cue "Keep scrolling to see my portfolio ↓" that anchors to the work grid and whose arrow nudges downward in a slow loop. Behind the type, a very faint oversized globe or orbital ring motif in grey at low opacity rotates almost imperceptibly; it is decoration only and must not reduce text contrast. Hero lines reveal on load with masked upward movement, line by line.

## §5 Work grid and discipline filtering

The work section is a two-column masonry-like field on desktop — cards of varying heights in two offset columns so the scroll feels editorial rather than tabular — collapsing to a single column on narrow screens. Above the grid, a row of discipline chips (Branding, Print, Web Design, Web Development, Social, Campaigns, AI Automation) lets the reader toggle combinations; selecting chips filters the cards to those carrying all selected disciplines, animating cards out and in with fade and slight scale, and when no card matches, the grid is replaced by the single muted line "No projects in this combination yet." Clearing all chips restores all thirty-nine cards. Each card is one large link containing: discipline labels in micro uppercase at top, the placeholder artwork panel, the project title, and a "View project →" cue whose arrow slides right on hover while the artwork scales very slightly and a hairline acid border draws around the card. Cards reveal as they enter the viewport with a masked rise and fade, once only. Several cards contain miniature interface vignettes inside their artwork, described per card below; those vignettes animate on loop or scrub with scroll position, but they are never separate links or buttons.

The thirty-nine fictional projects, in order, with disciplines:

1. Verdant Scoop Parlour — Branding, Print. Cream panel, olive scoop shapes stacking.
2. Aurelia Lane — Web Design, Web Development. Boutique storefront wireframe panel.
3. Bright Smiles Studio — Web Design. Dental booking card with calendar dots.
4. Ember & Oud — Branding, Web Development, Web Design, Print. Dark panel, smoke curl lines.
5. Deploy AI Assistant — Web Design, Web Development, AI Automation. Chat panel with typing dots and a tick drawing itself.
6. Wander Rail Travel — Print, Web Design, Web Development. Ticket stub with perforated edge.
7. Elowen Bridal — Branding. Serif monogram panel.
8. Brightpath Academy — Branding, Print. Stacked workbook spines.
9. Northgate Property — Branding, Web Design, Web Development. Building elevation linework.
10. Lantern Films — Branding, Print. Camera viewfinder vignette: red-free recording dot in acid, "Rec", "Recording in progress", "Shot captured", and a small readout "4K · 24 fps · T2.8".
11. Aroma Atelier — Branding, Print. Perfume bottle silhouette with rising scent lines.
12. Fieldstone Coaching — Branding, Print. Whistle-and-clipboard motif, stopwatch ring.
13. Voices Together — Social, Campaigns. Speech bubbles multiplying.
14. Prince's Yard Tavern — Web Design, Web Development. Pub menu board panel.
15. HaulRight Recruit — Web Design, Web Development, Print. Driver-profile vignette: "Driver profile", a match percentage counting up, a fictional driver name, licence lines, and five skill bars (Safety, Tanker, Long-haul, Punctuality, Eco-driving) filling to labelled values, plus three outcome counters for revenue growth, lead conversion, and ROI counting up as the card scrolls into view.
16. Summit Wealth Forum — Web Design, Web Development. Rising chart line over olive bars.
17. Founders Circle — Web Design, Web Development. Ring of avatar circles.
18. Metro Climate Issue — Brand, Web Design. Newspaper front page with a warming stripe graphic.
19. Dr Amara Clinic — Web Design, Web Development. Appointment card with pulse line.
20. StreetWorks Tint Bay — Branding, Print. Ceramic tint meter vignette: "Visible light 70%", "Nano-ceramic film", "99% UV · 94% IR rejected", with a glint sweeping the panel.
21. Locked & Co Security — Branding, Print. Padlock shackle opening and closing.
22. Instant Dental — Web Development. Tooth outline with sparkle.
23. StreetWorks Bay Two — Branding, Print. Second tint-bay panel, roller shutter lines.
24. Crown Ark Estates — Web Design, Web Development. Crown-and-roofline mark.
25. Festival of Music & Dance — Web Development. Stage lights beams crossing.
26. Sana's Snacks — Branding, Print. Snack packet shapes with steam curls.
27. Scientific Sweets — Branding, Print. Flask and lollipop motifs, bubbles rising.
28. Exquisite Elowen — Branding, Print. Jewellery glint on dark.
29. Matcha Trail Guide — Branding, Web Design, Web Development. Chat vignette: "Best place for matcha?", a reply naming a fictional café, five stars, and a line about going viral.
30. Blinds For You — Branding, Web Design, Web Development. Venetian blind slats tilting.
31. Diabetes Care Trust — Branding, Print. Careful, calm panel with a droplet and ring.
32. Party Warehouse — Print. Confetti shapes drifting.
33. Curtains Direct — Web Design, Web Development. Curtain folds swaying.
34. Zero Tax Homes — Web Design, Web Development. House outline with a drifting cloud, bobbing roofline, and tiny birds crossing.
35. Marquetry House — Branding, Print. Geometric inlay pattern assembling.
36. Sign Stop Studio — Print. Neon-style sign flickering on, drawn in acid outline.
37. Harbour Campaign — Print. Protest placard shapes and a shine sweep.
38. Hearth Home Controls — Web Design, Web Development. Smart-home vignette: a weekday, a clock reading, a date, "Warm up the home 21.0 °C, Heating · Living room", "Light up the home 60%, 2700K · Warm", with a soft glow pulsing behind the panel.
39. Boxed & Ready — Print. Cardboard box flaps opening in sequence.

Card artwork panels vary in aspect ratio — some near-square, some wide, a few tall — and alternate grounds among ink, cream, olive, and grey so the field has rhythm. Every panel carries its small uppercase placeholder label in a corner.

## §6 Closing invitation and footer

After the grid, a centred closing block on the near-black ground: a micro-label with a pulsing acid dot reading "Available for new projects", then a large display line "Plot twist: the next project is yours.", a supporting line "Let's write the next chapter together.", and a pill button "Get in touch" in acid with ink text, linking to the contact .example address, scaling slightly on hover with its arrow sliding. The footer is spare: a hairline top border, a copyright line with the fictional name and current year, and three micro links — Privacy policy, Cookie policy, Sitemap — all pointing to .example addresses. There is no cookie-settings control in the footer or anywhere else.

## §7 Custom cursor and ambient details

On devices with a fine pointer and hover, the native cursor is supplemented by a small acid ring that follows with slight lag, growing into a filled disc with the word "View" when hovering a project card, and shrinking to a dot over text links. The ring must never hide the native cursor entirely for keyboard or touch users, and it disappears under reduced motion. Selection colour is acid with ink text. Scrollbar styling, if any, is a thin grey thumb on ink. Focus rings are acid, offset, and always visible.

## §8A Motion Table

Evidence order: CDP capture first, then linked CSS, then JS literals, then live observation. Values below are recorded only where measured; everything else is "not recorded" and must not be given an invented figure.

| Behaviour | Trigger | Effect | Duration | Easing |
|---|---|---|---|---|
| Hero line reveal | load | masked rise + fade, staggered | not recorded | not recorded |
| Award rosette bob | loop | gentle vertical drift, alternate | not recorded | ease-in-out character |
| Scroll cue arrow | loop | downward nudge | not recorded | not recorded |
| Card reveal | enter viewport | masked rise + fade, once | not recorded | expo-out character |
| Card hover | hover/focus | artwork slight scale, arrow slides, acid border draws | 500ms (transform transition measured in CSS) | cubic-bezier(.19,1,.22,1) |
| Opacity fades (generic) | various | fade | 300ms / 400ms / 500ms / 600ms variants measured in CSS | ease |
| Long opacity fades | load/scroll | slow fade | 800ms / 1400ms variants measured in CSS | ease |
| Transform transitions (short) | hover | slide/scale | 550ms variant measured in CSS | cubic-bezier(.19,1,.22,1) |
| Availability dot pulse | loop | scale/opacity pulse | 1000ms measured in CDP | ease-in-out |
| Recording dot pulse | loop | opacity/scale ping | 1300ms and 2400ms ping variants measured in CSS | ease-in-out / cubic-bezier(.2,.6,.3,1) |
| Tint glint sweep | loop | highlight sweep across panel | 3600ms measured in CSS | cubic-bezier(.5,0,.5,1) |
| Scan line (profile card) | loop | vertical scan | 2400ms measured in CSS | linear |
| Claw/beam ambient loops | loop | alternate drift | 3600ms / 2300ms / 11000ms / 13000ms measured in CSS | ease-in-out |
| Reel/panel open | enter | clip/scale open with delay | 1100ms, 450ms delay, measured in CSS | cubic-bezier(.16,1,.3,1) |
| Rise-in (about-style blocks) | enter | rise + fade | 1300ms, 50ms delay, measured in CSS | expo-out character |
| Fade-in blocks | enter | fade | 1200ms / 1400ms with 300ms delay variant, measured in CSS | expo-out character |
| JS tween family (reveals, counters) | scroll/hover | counters, bars, panel moves | 300ms–2100ms literals measured in JS (0.3s–2.1s) | power2/power3/expo-out, elastic-out for playful pops |
| Cursor ring | pointer move/hover | lag follow, grow on cards | 200ms–600ms literals measured in JS | power2, back-out overshoot |
| Page transition veil | link choice | veil + title fade | 350ms–1500ms literals measured in JS | expo-out / power3 |
| Filter change | chip toggle | cards fade/scale out and in | not recorded | not recorded |
| Menu overlay | burger | overlay fade, links stagger up | not recorded | not recorded |
| Globe/orbit rotation | loop | near-imperceptible rotation | not recorded | linear character |
| Vignette loops not listed above | loop/scroll | steam, bubbles, sway, flicker, drift | not recorded | not recorded |

CDP capture evidence (1440×900 and 390×844, stepwise scroll, hover and non-anchor click passes): thousands of genuine animation-start events were recorded on each viewport, dominated by transform, opacity, and filter transitions on cards and vignettes, with named loops including a 3600ms tint glint, a 1000ms availability-dot pulse, 1300ms/2400ms recording-dot pulses, and slow ambient drifts up to 13000ms and 24000ms. Consent-banner animation artifacts were excluded from this evidence and are not replicated. Behaviours not observed in capture, CSS, or JS stay "not recorded" above.

## Responsive

- Breakpoints measured in the linked CSS cluster at 1000px, 900px, 820px, 760px, 700px, 600px, and 560px; honour that spirit: two card columns above roughly 900px, one column at and below 760px, tighter gutters and smaller display type at 600px and 560px.
- At 390×844 the hero statement stacks in shorter lines, rosettes shrink and tuck to the margins without overlapping text, the header shows wordmark plus burger only, discipline chips wrap into two rows and remain tappable at 44px minimum height, cards are full-width with artwork above title, and the closing invitation centres with the button full-width up to a sensible maximum.
- At 1440×900 the hero statement spans most of the width, the card field uses two offset columns with generous gutters, and the thought pill floats clear of the grid.
- No horizontal scrolling at any width; vignette text inside cards must wrap or scale down rather than overflow its panel.
- Reduced-motion and hover-none devices get the static, fully visible version of every section.

## What does not exist

No blog or article list on this page, no pricing, no services catalogue beyond discipline labels, no team or staff grid, no testimonials, no client logo wall, no newsletter signup, no search, no account or login, no chat widget, no working contact form, no embedded video or audio, no external images or fonts, no cookie or consent banner, and no cookie-settings control. Project detail pages, about, insights, and contact are separate destinations reached only through .example links; do not build them.

## Build

Build one self-contained HTML file with inline CSS and inline JavaScript; load nothing external. Structure: loading veil, header, menu overlay, main with hero section, work section (chips, grid of thirty-nine card links, empty-state line), closing section, footer, thought pill, custom cursor element, transition veil. Implement filtering with the discipline data on each card; implement reveals with an intersection observer that adds a visible class once; implement counters and skill bars so they animate when their card first enters; implement vignette loops with CSS keyframes using only palette colours; implement the cursor with pointer events guarded by a fine-pointer media check; implement veils so content is never trapped if scripts fail — the page must be readable with JavaScript disabled, with all cards visible and chips inert. Use semantic landmarks, a single h1 for the hero statement, h2 for the closing invitation, and list semantics for the card grid.

## Verify

- Count: 4 nav links, 39 cards in the order and disciplines listed, 7 discipline chips, 1 closing button, 3 footer links, 5 award rosettes.
- Search the file: only the seven §1 hex values appear; no external URLs except .example links and in-page anchors; no consent or cookie banner markup; no real brand, client, or person names.
- Filter test: select Branding + Print and confirm only matching cards remain; select an impossible combination and confirm the empty-state line appears; clear chips and confirm all 39 return.
- Keyboard test: tab through header, chips, every card, closing button, and footer with a visible acid focus ring; open and close the menu overlay with keyboard and Escape.
- Viewport test at 1440×900 and 390×844: no horizontal scroll, hero lines do not collide with rosettes, card vignette text stays inside panels.
- Reduced-motion test: loops, parallax, cursor, and scrub effects stop; all content remains visible.
- Motion audit: every duration in code either matches a recorded §8A value or is an unremarkable default with no invented figure claimed in comments or copy.
