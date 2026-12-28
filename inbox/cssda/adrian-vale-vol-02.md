---
title: Adrian Vale — Portfolio Vol. 02
sourceUrl: https://douglus.co/
siteType: Portfolio
author: tole
tags: portfolio, dual-layout, editorial, brutalist, menu-overlay
---

# Adrian Vale — Portfolio Vol. 02

## Role

You are a front-end developer building a single-screen portfolio homepage for Adrian Vale, a fictional independent web designer and front-end developer. This is not a scrolling marketing page and not a case-study index: the entire homepage is one viewport-height stage. On that stage sit, in order, a brief full-screen preloader with a welcome line and a percentage counter; a slim fixed header carrying an availability note, a two-line menu button whose label swaps between "Menu" and "Close", and a small "Archive vol.2" caption; a full-screen menu overlay that pairs five oversized navigation links with a preview panel showing an abstract shape and three stacked cue words per destination; and a hero that exists in two complete, switchable layouts — a calm editorial layout ("Fine") and a loud stacked-type layout ("Bold") — toggled by a small "Layout: Fine / Bold" control pinned near the bottom of the screen. Both layouts present the same person, the same short biography, and the same contact routes; only the composition changes.

Everything named in this specification is fictional: the designer, the biography, the contact details, and every cue word are invented for this build. Media — the portrait silhouette, the abstract background shapes in the menu previews, and the fluid backdrop of the editorial layout — is represented by labelled placeholder panels and inline vector silhouettes in the palette colours, never by embedded photographs, video files, or external assets. Outbound links point to .example addresses or in-page anchors. Add nothing beyond this specification: no project grid on the homepage, no testimonials, no services list, no pricing, no blog, no newsletter field, no search, no account area, no chat widget, and no consent or cookie banner of any kind.

## Goal

Recreate the feeling of a designer's calling-card homepage that proves its craft through restraint and one confident trick. The restraint: an almost monochrome palette of warm off-white and soft near-black, hairline rules, small precise labels, and a single viewport with nothing to scroll. The trick: the same hero composed twice — once as quiet editorial typography with a serif initial letter, once as massive stacked grotesque words — with a one-click switch that cross-fades between them, plus a menu overlay that previews each destination with its own shape and three-word manifesto. A visitor should understand within seconds who this person is, that they are available for work, and how to reach them, and should leave remembering the Fine/Bold switch.

## Rules

- One screen only: the homepage fills exactly one viewport height (use small-viewport units so mobile browser chrome does not crop it) and the body does not scroll on the homepage.
- Fictional content only. Use the invented name, biography, email, and phone number given below exactly; never substitute a real person, city, company, or social network.
- All media are labelled placeholders: a panel that says what would sit there (for example "[Portrait silhouette]"), drawn in palette colours, with no external image, video, or font files loaded from a third party.
- Contact routes use .example addresses (hello@adrianvale.example) and in-page anchors; the phone number is the fictional +00 000 000 0000.
- Motion timings come from the §8A table. Where the table says "not recorded", choose a tasteful value in the same family and do not present it as measured.
- Honour prefers-reduced-motion: with it set, the preloader resolves instantly, reveals appear without travel, and the layout switch is a plain cut.
- The menu button, the Fine/Bold switch, and every link must be real, focusable controls with visible focus states and correct expanded/pressed state announced to assistive technology.
- No consent banner, no cookie notice, no pop-up of any kind, ever.

# Replica Specification

## §1 Palette and type

The palette is measured and deliberately tiny — five values do all the work:

- Warm paper off-white `#fefff8` — the editorial ground, the menu panel ground, and the light text colour on dark areas. It is not pure white; keep the faint warm-green cast.
- Soft near-black `#1e1e1e` — body text on paper, the preloader ground, the Bold layout ground, and the dark text colour. It is a lifted black, never pure black for large areas.
- Warm neutral `#292724` — secondary dark surfaces and the deepest tone of the silhouette placeholder.
- Pale muted grey `#ebebeb` — hairlines, the preloader track, and quiet dividers on paper.
- Blue-black `#1c1d20` — the darkest accent, used sparingly for the Bold layout's background shape and the menu preview masks.

Opacity variants of the near-black and off-white (roughly 35%, 60%, 65%, 80%, and 90% alpha) carry secondary text, overlays, and blend work; do not introduce any other hue. There is no accent colour — emphasis comes from scale, weight, and inversion, not from colour.

Typography pairs two voices. The workhorse is a neutral grotesque sans-serif in light (300), regular (400), and medium (500) weights, used for everything from the 12–14px labels to the giant Bold words. The second voice is a high-contrast serif with elegant, slightly swashy capitals, used only for single initial letters: the first letter of each word of the designer's name in the editorial hero, and the first letter of each menu link. That one serif letter per word is the site's signature — never set whole words in the serif. Use system or self-hosted generic equivalents (a Helvetica/Arial-class grotesque and a Didone-class serif); do not load or name any proprietary typeface.

Type scale, measured: small labels clamp between 0.75rem and 0.875rem; body and biography text clamp between 1rem and 1.125rem at line-height 1.28 with letter-spacing around -0.03em; the editorial name clamps from 2.75rem up to 6.25rem at line-height 0.9 and letter-spacing -0.07em; menu links clamp from 3.25rem to 6.125rem, additionally capped by viewport height so five links always fit; the preloader welcome line clamps from about 1.44rem to 3rem; the Bold layout's stacked words are viewport-width sized, roughly 11.5vw, capped near 12.5rem. Page padding clamps from 20px to 40px (about 2.3vw); on small screens it tightens to 0.75rem. The header zone is about 112px tall on desktop. Corners are essentially square — the only round things are dots and the small circular map indicator in the menu; there is one 10px radius in the whole system, on a minor card edge.

## §2 Preloader

On first load the screen is the near-black `#1e1e1e` ground. Centred on it, an artwork placeholder labelled "[Preloader artwork — abstract figure]" sits behind a column of content: a welcome line, "Hello, welcome to my portfolio", set in the grotesque at the preloader size above, revealed through a mask so the line rises into place; below it a thin progress track in muted grey with a filling bar and a percentage readout that counts from "0%" to "100%". Six small fragment placeholders — slices of the artwork, labelled as such — are scattered around the central figure and drift apart as loading completes. When the count finishes, the content fades, the artwork scales and slips away, and a transition band sweeps the dark ground off the screen to reveal the hero beneath; the band is a solid near-black sheet, not a fade of the whole page. The preloader runs once per session, never blocks interaction for more than a couple of seconds, and with reduced motion it is skipped entirely. Exact percentage pacing is not recorded; tie the count to real asset readiness with a sensible minimum display time.

## §3 Header

The header is fixed across the top, transparent, and blends with whatever is beneath it (difference blend mode on its light elements, so it stays legible over both the paper editorial layout, the dark Bold layout, and the open menu). From left to right: an availability note in small type, "Open for collaborations and new projects.", preceded by a small status dot; the menu button; and at the far side the caption "Archive vol.2" in small type. The menu button is the header's hero: two horizontal lines stacked with a small gap, beside a text label. On hover the lines redraw themselves — each line wipes out and back in through its pseudo-elements — and the label rolls vertically inside its mask. When the menu opens, the two lines morph into a cross (the straight lines retract, two diagonal lines draw in with a stagger), and the label rolls from "Menu" to "Close"; closing reverses the whole choreography. The button must expose its expanded state, and the label swap must not change the button's accessible name confusion — announce it as opening and closing the menu.

## §4 Menu overlay

Opening the menu covers the viewport with a full-screen overlay. Its layout is a stage split in two: on one side a preview area, on the other a navigation panel with generous padding (block padding clamping roughly 1.4rem–2.6rem, inline padding 1.25rem–3rem, the panel inset from the top by a clamp of about 4.75rem–8.25rem and from the bottom by about 1.9rem–2.75rem). The navigation lists five destinations, each link a single word whose first letter is the serif initial and whose remaining letters are grotesque: Home, Works, Playground, About, Contact. The current page's link carries a small indicator dot. Links rise into place through masks when the overlay opens, staggered top to bottom.

The preview area holds five stacked preview items, one per destination, cross-fading as the visitor hovers or focuses each link. Each preview is an abstract shape placeholder (labelled, for example "[Preview shape — Works]") revealed through a clipping mask, with three cue words stacked beside it, each word masked and rising in sequence. The fictional cue words are: Home — "Vision / Start / Everything"; Works — "Build / Create / Deliver"; Playground — "Explore / Make / Play"; About — "People / Story / Values"; Contact — "Connect / Collab / Talk". The first preview is active by default. On touch devices, where there is no hover, tapping a link simply navigates; the preview follows focus where possible but must never block the tap.

The panel footer carries the contact block: the fictional email hello@adrianvale.example, the fictional phone +00 000 000 0000, and a "Professional profile" link to a .example address, each with a rolling duplicate-label hover (the label slides up to reveal an identical copy beneath). Beside it sits a tiny abstract map: five small dots in a row with one highlighted, suggesting the five destinations, the highlighted dot tracking the active preview. Closing the menu — via the header button, the Escape key, or choosing a link — reverses the reveal and returns focus to the menu button.

## §5 Hero — Fine (editorial) layout

The default layout. Ground: warm paper `#fefff8`, with a soft fluid backdrop placeholder labelled "[Fluid backdrop]" occupying part of the frame — an abstract, slowly settling shape in the neutral tones, plus a static background shape placeholder behind it. A portrait silhouette placeholder, labelled "[Portrait silhouette]", stands in the composition as a large dark figure anchored to the bottom edge, drawn as a simple vector silhouette in `#292724`/`#1c1d20` tones.

The name is the headline: "Adrian Vale" on one line, never wrapping, in the grotesque at the editorial size, letter-spacing -0.07em, line-height 0.9, with the "A" and the "V" set in the high-contrast serif. The headline uses difference blend mode so it inverts where it crosses the silhouette. Each word is built from masked pieces — the serif initial in its own track and the remaining letters in a second mask — so the intro can slide the initials in first, then expand the tracks and let the rest of each word follow.

Below the name, the biography in two short masked paragraphs at body size: "Just a designer & developer trying to make good things for the web." and "Based in a harbour city, working with clients worldwide." Then an origin line, "From the harbour with love." Then a row of three contact calls to action, each a masked rolling label: the phone number, the email address, and "Professional profile", pointing at tel:, mailto:, and .example targets respectively. Everything sits on the page-padding grid, left-aligned, with the composition breathing in the lower half of the screen.

## §6 Hero — Bold layout

The alternate layout, same content, opposite temperament. Ground: near-black `#1e1e1e` with a large background shape placeholder in `#1c1d20`. The composition is built from enormous stacked grotesque words at roughly 11.5vw — the discipline words "WEB", "DESIGN", and "DEVELOPMENT" (the last may run edge to edge or crop slightly) — each word revealed through a mask, arranged as a poster that fills the screen. The silhouette placeholder appears again in this layout, repositioned, labelled "[Portrait silhouette — Bold]".

Threaded through the poster, in small type with several lines deliberately shifted right by increasing indents, is the same information as the Fine layout: the name "Adrian Vale", the biography line, the location line, the origin line "From the harbour with love", a prominent "Let's work together!" call to action, then the email, phone, and professional-profile links as rolling labels. The effect is a brutalist poster with a polite caption block hiding inside it. Text is off-white `#fefff8`; nothing is centred; alignment is by the same page-padding grid, with the shifted lines creating the rhythm.

## §7 Layout switch and page behaviour

Pinned near the bottom of the viewport, offset from the right on desktop and moving to the left padding edge on small screens, is the mode control: the word "Layout:" followed by a switch button reading "Fine / Bold", the active word at full strength and the inactive word dimmed, the whole control in difference blend mode so it survives both grounds. Activating it swaps the two hero panels: the outgoing panel hides (visibility and pointer-events off) and the incoming panel reveals with its masked pieces rising in stagger. The switch is a real button with pressed/selected state, operable by keyboard, and the choice may persist for the session but must default to Fine on a fresh visit. There is no scrolling, no scroll-triggered animation, and no content below the fold on this homepage; the other four destinations are separate pages outside this specification, represented here only as links. Page transitions between destinations, if implemented, reuse the preloader's dark band sweep; their exact timing is not recorded.

## §8A Motion Table

Timings below are reconciled in this order: rendered animation events captured from the live page first, then measured stylesheet values, then script literals, then visual impression. "Not recorded" means the value was not observed and must not be presented as measured.

| Trigger | Element | Effect | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| Load complete | Preloader content | Fade/settle out | 220ms | 0ms | ease-in | Rendered event (desktop + mobile) |
| Load complete | Preloader artwork | Scale/slip away | 380ms | 40ms | cubic-bezier(0.87, 0, 0.13, 1) | Rendered event (desktop + mobile) |
| Load complete | Preloader transition band | Dark sheet sweeps off | 580ms | 340ms | linear overall, cubic-bezier(0.87, 0, 0.13, 1) through the middle keyframe | Rendered event (desktop + mobile) |
| Menu button hover | Menu label track | Label rolls in mask | 950ms | 0ms | cubic-bezier(0.17, 0.67, 0.1, 0.99) | Rendered event (desktop) |
| Menu button hover | Menu line pseudo-elements (×4) | Lines wipe out and redraw | 1000ms | 0ms | cubic-bezier(0.17, 0.67, 0.1, 0.99) | Rendered event (desktop) |
| Menu toggle | Menu lines 01 / 02 | Straight lines retract | 250ms | 0ms / 50ms | cubic-bezier(0.17, 0.67, 0.1, 0.99) | Rendered event (desktop + mobile) |
| Menu toggle | Cross lines 01 / 02 | Diagonal lines draw in | 250ms | 280ms / 330ms | cubic-bezier(0.17, 0.67, 0.1, 0.99) | Rendered event (desktop + mobile) |
| Menu toggle | "Menu"/"Close" label states | Roll + cross-fade | 1950ms transform, 1350ms opacity | 0ms | cubic-bezier(0.17, 0.67, 0.1, 0.99) / ease | Rendered event (desktop + mobile) |
| Hero intro (Fine) | Fluid backdrop + static background | Fade, settle from 1.8% offset, scale 1.065 → 1 | 1700ms | base delay not recorded | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet |
| Hero intro (Fine) | Portrait silhouette | Rise from 7% below, rotate -1.4deg → 0, scale 1.075 → 1 | 1500ms | +80ms after base | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hero intro (Fine) | Serif initials | Rise through mask from 115% below | 720ms | +180ms, then 55ms per initial | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hero intro (Fine) | Initial tracks | Track expands horizontally | 1150ms | +600ms | cubic-bezier(0.87, 0, 0.13, 1) | Measured stylesheet |
| Hero intro (Fine) | Rest of each name word | Rise through mask | 900ms | +1060ms, then 75ms per word | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hero intro (Fine) | Biography / origin / CTA reveals | Rise through mask | 950ms | +1120ms, then 60ms per item | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Generic text reveal | Masked lines (small / medium / large) | Rise through mask | 500ms / 700ms / 900ms | 40ms or 80ms per line | cubic-bezier(0.25, 1, 0.5, 1); images cubic-bezier(0.76, 0, 0.24, 1) | Measured stylesheet |
| Menu preview change | Preview shape mask | Clip-path reveal | 800ms | not recorded | cubic-bezier(0.25, 1, 0.5, 1) | Measured stylesheet |
| Menu preview change | Preview shape | Scale settle (1.25× the mask duration) | 1000ms | not recorded | cubic-bezier(0.25, 1, 0.5, 1) | Measured stylesheet |
| Menu preview change | Preview opacity/visibility | Fade in | 450ms | not recorded | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Measured stylesheet |
| Menu preview change | Cue words | Rise + fade, staggered | not recorded | per-word stagger, value not recorded | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet (easing only) |
| Rolling label hover | Contact / CTA labels | Duplicate label rolls up | 950ms–1000ms family | 0ms | cubic-bezier(0.17, 0.67, 0.1, 0.99) | Measured stylesheet |
| Fine ↔ Bold switch | Hero panels | Outgoing hides, incoming masked pieces rise | not recorded | stagger not recorded | not recorded | Not recorded — reuse the intro reveal family |
| Bold layout intro | Stacked discipline words | Rise through masks | not recorded | not recorded | not recorded | Not recorded — reuse the generic reveal family |
| Preloader | Percentage counter pacing | Counts 0% → 100% | not recorded | — | not recorded | Not recorded |
| Menu overlay open/close | Panel + links | Panel reveal, links rise staggered | not recorded | not recorded | not recorded | Not recorded — reuse preview/reveal values |

General easing vocabulary, measured across the stylesheet: the default ease is cubic-bezier(0.25, 1, 0.5, 1); the fast-start ease cubic-bezier(0.17, 0.67, 0.1, 0.99) drives the header and rolling labels; cubic-bezier(0.165, 0.84, 0.44, 1) drives hero entrances; cubic-bezier(0.87, 0, 0.13, 1) is the hard in-out for tracks and the preloader artwork. Script-driven tweens on the reference use short durations clustered around 350ms, 500ms, 650ms, 900ms, and 1100ms with staggers of roughly 30–80ms; use those clusters for any unrecorded micro-interaction rather than inventing new values.

## Responsive

Breakpoints measured in the stylesheet cluster at about 380px, 580px, 640px, 768px, 1024px, 1200px, and 1280px, with additional hover-capable and coarse-pointer queries. Behaviour to implement: the page padding tightens to 0.75rem on small screens; the editorial name scales down through its clamp (floor 2.75rem) and must never wrap or overflow — shrink before wrapping; menu link size gains a viewport-height cap (about 8svh on small screens, floor near 2.75rem–3rem) so all five links plus the footer always fit one screen; the menu preview area shrinks or moves behind the panel on narrow screens, and cue words may hide if space demands, but links and contact footer must remain fully usable; the layout switch moves from its right-offset desktop position to the left padding edge, raised from the bottom (about 12% up) so it clears the biography block; the Bold words scale with viewport width and may crop at the edge rather than shrink below poster scale; hover-only effects (line redraws, rolling labels, preview following) must have focus equivalents and must not be required to reach any link on touch. At every size the homepage remains exactly one screen with no body scroll, and the header availability note may shorten or hide on the narrowest screens while the menu button and archive caption stay.

## What does not exist

No scrolling homepage content, no project grid or case-study cards on this page, no testimonials, no services or pricing sections, no team grid, no blog, no newsletter signup, no contact form (contact is links only), no search, no account or login, no chat widget, no social feed embeds, no real photographs or video, no third-party font or media requests, and no consent or cookie banner. The Works, Playground, About, and Contact destinations exist only as menu links in this specification; do not invent their pages.

## Build

Build a single self-contained page: semantic header, nav overlay, and main hero with two panel sections; inline SVG or CSS shapes for the silhouette, fragments, preview shapes, and backdrop placeholders, each with a visible label; CSS custom properties for the five palette values, page padding, and the easing vocabulary; masked-reveal utility classes driven by the measured duration/stagger tokens (500/700/900ms, 40/80ms steps); a small script for the preloader count and exit, the menu open/close with preview following and Escape handling, and the Fine/Bold switch with correct ARIA state. Keep the difference-blend header and headline, the serif-initial treatment, and the one-screen no-scroll stage exact. No external requests of any kind; outbound links go to .example or in-page anchors.

## Verify

Check, in order: the preloader shows the welcome line, counts to 100%, and exits with the band sweep (220/380/580ms family) exactly once; the Fine hero intro plays initials-first, then word rests, then biography and CTAs, with the silhouette settling from its tilt; the header menu button redraws its lines on hover, morphs to a cross with the 250ms staggered lines, and rolls Menu to Close; the overlay lists five serif-initial links, previews follow hover/focus with the 800ms clip reveal and three cue words each, the map dot tracks the active item, and Escape closes and restores focus; the Fine/Bold switch swaps panels cleanly with correct pressed state and the Bold poster shows the same contact information; at 390×844 and at a narrow desktop width nothing scrolls, nothing wraps awkwardly, and every control is reachable by keyboard and touch; with prefers-reduced-motion everything appears without travel; and a network panel shows zero external requests and zero consent banners.
