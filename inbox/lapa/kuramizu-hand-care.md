---
title: Kuramizu — Quiet Hand Care from a Sake Brewery
sourceUrl: https://maikasui.com/
siteType: Fashion & Beauty
author: tole
tags: hand care, sake brewery, japanese beauty, minimal, time of day
---

# Kuramizu — Quiet Hand Care from a Sake Brewery

## Role

You are a senior front-end engineer and visual designer rebuilding a single, immersive brand homepage for a fictional Japanese hand-care label, Kuramizu, made by a fictional sake brewery. You work from this specification alone. You do not fetch, copy, or imitate any real brand's name, logo, copy, photography, product names, company name, contact details, shop links, or legal claims. Every name, company, place detail, figure, and contact detail in the build is invented for Kuramizu or is a generic placeholder. Where this specification gives a measured value, use that value exactly; where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured — choose a plain, sensible static or generic treatment instead and keep the honest label in your own notes.

## Goal

Build one self-contained homepage that feels like a quiet room at the edge of a brewery town: a brief black intro with a small white handwritten wordmark, then a cream page with a delicate header of outlined pill buttons, a wide muted photographic band that changes character with the time of day, a live-feeling clock labelled with a fictional brewery town, a scroll-driven sequence in which the band slowly expands toward full screen, six small "+" hotspots resting on the imagery, and two calm product panels — a hand cream and a nail and cuticle oil — reached from those hotspots. An "about" overlay tells the story of the name in three columns. The mood is hushed, spacious, and typographic: handwritten script for the logo only, small widely spaced monospace for everything else, black hairlines and pill outlines on cream and blush, dusty pink-grey imagery, and almost no colour beyond black, cream, and pale blush. Motion is slow and breathing — a blinking clock colon, gentle colour shifts inside the pill buttons, a long fade as the footer veil lifts — never bouncy, never busy, never a sales funnel.

## Rules

- Fictionalise everything: the brand is Kuramizu; the brewery is the invented Hoshikura Brewing Co.; the town is described only as a brewery town in western Japan. Never use a real brand, brewery, retailer, marketplace, or social-network name as if it belonged to this label. Generic words such as "sake", "rice", "yeast extract", "ceramide", "vegan-certified", and region names are fine.
- One page only: the brand homepage. Do not build a shop, a checkout, a product detail page, an account flow, or a working store locator. Shopping is represented by a region dropdown whose entries are inert placeholder links.
- No cookie or consent banner of any kind, in any language. No announcement bar, no newsletter pop-up, no chat widget, no exit-intent overlay.
- The black intro is brief and non-blocking in spirit: it shows the wordmark, then fades away on its own, and it must never trap the visitor — a click, a key press, or scrolling dismisses it immediately, and with reduced motion it does not appear at all. Its exact duration was not recorded; do not claim a measured timing for it.
- No real photography, logos, product shots, or video files. Every image or video area is a labelled placeholder media box: a flat dusty or blush rectangle with a short caption inside it describing what would sit there (for example "Placeholder: morning light over the brewery yard"). Never hotlink an image or a video.
- All links are inert placeholders pointing at example destinations such as `https://kuramizu.example/` paths or `#` anchors within the page. The only email shown is `hello@kuramizu.example`. Social and marketplace entries are plain text labels such as "Social" and "Marketplace store", never real network names, handles, or logos.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; neutrals may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a flowing handwritten script for the wordmark, and a plain monospace for body text, labels, and clock digits, both from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, there is no intro, no blinking colon, no pinned expansion, and no colour-shift transitions; all content is simply visible in its final state.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states, sufficient contrast for body text on cream and blush, captions on placeholder boxes, real buttons for hotspots and pills, a keyboard-operable about overlay and product panels with proper close behaviour, and a clock that is decorative for assistive technology rather than announced every minute.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the intro dismissal, the clock, the scroll sequence, the about overlay, the shop dropdown, and the product panels. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Black `#000000` — the intro screen, body text, pill outlines and pill text, the clock digits, hotspot marks, and hairline rules.
- White `#ffffff` — the wordmark on the black intro, text and pill outlines when they sit over the darker evening imagery, and small highlights inside placeholder boxes.
- Pale blush `#FFEEED` — the product panels and other soft pink surfaces; the warmest tone on the page, used in large calm areas rather than as an accent.
- Warm cream `#F6F3ED` — the main page background behind the header, the about overlay, and the footer.
- Off-white stone `#F0EEEB` — secondary panels, the about columns' backing, and quiet divisions between cream areas.
- Dusty mauve-grey `#BFB3B2` — the placeholder imagery tone: the muted pink-grey of the photographic band, carousel panels, and name-icon drawings.
- Warm mid-grey `#807777` — secondary text, captions, tick marks on the ruler strip, and muted labels that must recede behind the black text.

Colour behaviour: the page is mostly cream and blush with black linework; colour never shouts. The photographic band carries the only saturated feeling, and even that is dusty and desaturated — morning pale, afternoon warm, evening dim. When the evening scene is active, header pills and footer labels invert to white outlines and white text so they stay legible over the darker imagery; in morning and afternoon they remain black on cream. Soft dividers are black or warm mid-grey at low opacity rather than a separate grey hex. There is no bright accent colour anywhere; emphasis comes from weight, spacing, and the blush panels.

Typography, by character:

- Wordmark: a flowing handwritten script, lowercase, loose and personal, drawn as text in a script stack — never a copied logo. It appears small and white on the black intro, then in black in the header, and again as a signature-like mark inside the about overlay. It is the only script on the page.
- Body and labels: a plain monospace at small sizes (roughly 11–15px), widely letter-spaced, sentence-case or lowercase, with generous line-height. Paragraphs are short and airy, set in narrow columns with a great deal of empty space around them.
- Key lines: the same monospace in a bolder weight — the tagline pill, product titles, and the few lines the eye is meant to land on. Bold here is quiet emphasis, not shouting; sizes stay close to body size.
- Clock digits: large, light monospace numerals with tabular figures, separated by a colon, sitting beside the town label in the footer timeline. The digits are the largest type on the page after the wordmark, yet they remain thin and calm.
- Buttons: pill-shaped outlines with small monospace labels inside; the outline is a hairline, the interior transparent or cream, and hover fills or inverts the pill gently (see §8A).

Layout rhythm: very wide margins, a content measure that can stretch to roughly 1250–1450px on large screens while text columns stay narrow (around 630px at most for reading matter), hairline dividers, small radii only where they occur at all (about 4–8px on panels, fully round pills and hotspot rings), and long stretches of empty cream. Nothing is boxed in heavily; the page breathes.

## §2 Intro screen

The page opens on a full-screen black panel with a single small white handwritten wordmark, "kuramizu", centred slightly above the middle, roughly 65px wide in spirit — small, not monumental. There is no percentage counter, no progress bar, no tagline, and no button. After a few seconds the panel fades out and the cream homepage is revealed beneath it; the exact duration and easing of that fade were not recorded, so implement a plain, gentle fade without claiming a measured timing. Any click, key press, or scroll dismisses the intro immediately. Under `prefers-reduced-motion` the intro never appears and the homepage is simply there. The intro must not block content for assistive technology: the homepage content exists in the document from the start, and the intro is presentational.

## §3 Header

A slim header sits at the top of the cream page, in three groups. On the left, the handwritten wordmark in black, modest in size. In the middle, a single outlined pill carrying the tagline in bold monospace: "quiet hand care from the brewery". On the right, a row of outlined pill buttons: "about", "contact us", "Social", and "shop hand-care". The first three are simple actions — "about" opens the story overlay (§4), "contact us" is a placeholder mail link to `hello@kuramizu.example`, and "Social" is an inert placeholder link. "shop hand-care" carries a small dropdown: hovering or focusing it reveals a short list of region entries — "Japan", "Korea (soon)", and "Europe" — plus a plain "Marketplace store" entry, all inert placeholder links. The reveal motion of the dropdown itself was not recorded; the region entries fade and settle with the measured staggered timing in §8A. The header stays visible and legible as the photographic band expands beneath it, inverting to white outlines and text over the evening scene. On narrow screens the header compacts to the wordmark, the shop pill with its region list, and a social entry; the tagline pill may drop away. No announcement bar sits above the header.

## §4 About overlay — the story of the name

Clicking "about" opens a full-page overlay on cream, replacing the view rather than floating as a small modal, with a clear way back (a close pill or the same "about" pill toggled). Its opening motion was not recorded; use a plain fade or none, without claiming a measured timing. Inside, three columns with wide gutters:

- First column: three small placeholder drawings stacked vertically, each a dusty mauve-grey panel captioned with one part of the name — "ku", "ra", and "mizu" — suggesting simple line icons of a storehouse, a sheaf, and a water drop. The captions are small monospace labels beneath each drawing.
- Second column: the heading "about" in bold monospace, then the name broken into its three parts with a short gloss for each — "ku", the storehouse where the sake rests; "ra", the rice field in late light; "mizu", the water that begins every brew — followed by a placeholder panel captioned "Placeholder: brewery crest drawing", standing in for an ideogram-like mark.
- Third column: three short paragraphs in small widely spaced monospace, written for this fictional brand: an introduction explaining that the label comes from a sake brewery that has made rice wine for well over a century (the fictional figure used on the page is 118 years) and that the hands of its brewers inspired the products; a paragraph unfolding the name — storehouse, field, and water — as the three things the brand tries to keep in balance; and a paragraph on ingredients and packaging, describing rice-derived and yeast-derived ingredients, plant-based ceramide, and plain, refill-minded packaging. Below the paragraphs, the company line "Hoshikura Brewing Co." and a quiet line noting that both products are vegan-certified, presented as this fictional label's own claim. A signature-like script wordmark may close the column.

On narrow screens the three columns stack in the same order — icons, name breakdown, paragraphs — with the same copy. The overlay is keyboard-operable: focus moves into it on open, Escape closes it, and focus returns to the "about" pill.

## §5 The time-of-day band

Below the header, the page is dominated by one wide photographic band — in this build a placeholder media panel in dusty mauve-grey, captioned for the scene it stands in for. The band has three states named for the time of day: Morning, Afternoon, and Evening. Only one state shows at a time, chosen by the visitor's local time in the spirit of the original behaviour: a pale, cool morning scene; a warmer, brighter afternoon scene; and a dim, blue-grey evening scene with a dark veil over it. Each state is a placeholder panel with its own caption ("Placeholder: morning light over the brewery yard", "Placeholder: afternoon sun on the storehouse wall", "Placeholder: evening windows lit along the river"). Switching between states cross-fades the panels with the measured opacity timing in §8A; the underlying moving imagery itself is not reproduced and no video file is loaded. The three state names are noted discreetly in the footer timeline (§6) rather than as big headings. The band begins as a wide strip with cream above and below it; as the visitor scrolls, it expands (§7) until it fills the viewport, at which point a ruler and tick strip appears along its bottom edge — fine warm mid-grey ticks with slightly longer marks at intervals, like the edge of a measuring rule, purely decorative.

## §6 Footer timeline, clock, and hotspots

Pinned to the bottom of the viewport over the band sits the footer timeline. On the left, a small outlined pill labelled "now" marking the current point in the day. Beside it, the timeline label: the words "a brewery town, western Japan" in small monospace, and the live clock — four large light monospace digits in hour and minute pairs separated by a blinking colon (see §8A for the blink). The clock shows the visitor's local time and updates each minute; the digit-change motion itself was not recorded, so digits simply change, or roll with an obviously generic treatment that claims no measured timing. A thin horizontal timeline runs beneath, divided into three stretches for Morning, Afternoon, and Evening, with the "now" pill positioned along it according to the time of day; the pill and label slide into place with the measured timing in §8A when the page loads.

Resting on the band are six "+" hotspots, two associated with each time-of-day state, each a small plus sign inside a thin circular ring. The rings carry a slowly rotating conic highlight in spirit; the rotation was declared in the measured styles but could not be confirmed as running in the fetched files, so treat it honestly — either a plain static ring, or a gentle rotation presented as a generic treatment without claiming a measured duration. Hotspots are real buttons with accessible labels such as "Open hand cream details". A magnetic pull toward the cursor was present in the measured styles but not observed in behaviour; do not build magnetic behaviour, and give the hotspots only the measured colour-shift hover from §8A. Tooltips are not built. On narrow screens the timeline, clock, and hotspots remain, simplified: the town label may shorten, the digits scale down, and the hotspots keep comfortable touch targets. A compact mobile footer also carries "Social", "contact us", the vegan-certified line, and the company name in small monospace.

## §7 Scroll sequence

Scrolling drives one long, slow sequence: the photographic band, pinned in place, gradually expands from a wide strip toward full screen, advancing only a little with each scroll gesture, while the header and footer timeline stay in place over it. When the band reaches full screen, the ruler and tick strip fades in along the bottom edge, and the six hotspots become the natural focus. The sequence is scroll-driven rather than time-driven; no duration or easing for it was recorded, so implement it as a direct mapping from scroll position to band size without claiming measured timings, and make sure the page still reads perfectly if the effect is absent — the band at full width, the ruler visible, the hotspots usable. Under `prefers-reduced-motion`, skip the pinned expansion entirely and present the band at full width statically. The sequence must never trap scrolling: the visitor can always scroll back up, and the product panels (§8) are reachable without completing any gesture. There is no other scroll-jacking, parallax, or pinned chapter on the page.

## §8 Products

Two product panels, reached from the hotspots, each presented as a calm card on pale blush with rounded corners (about 8px), or — when the scroll sequence is not run — as two static cards in the page flow. Each panel contains a plus-icon close button, a three-panel carousel of placeholder product imagery (dusty mauve-grey panels captioned "Placeholder: hand cream tube on blush" and similar, with simple previous/next controls), and a detail block: the product title in bold monospace, the size, two or three short sentences of description written for this fictional label, and a small list of feature lines. The carousel advance motion and the panel open/close motion were not recorded; use plain cross-fades or instant changes without claiming measured timings. The two products:

- "rice hand cream" — 45ml. A description in the spirit of: a soft cream built on rice-derived ingredients and yeast extract, made for hands that work with water all day, absorbing without a sticky film. Feature lines: "vegan-certified"; "non-sticky hydration"; "with yeast extract and plant-based ceramide"; "forest-inspired scent".
- "rice nail & cuticle oil" — 5ml. A description in the spirit of: a light oil for nails and cuticles, brushed on in a single stroke, carrying the same rice and yeast story in miniature. Feature lines: "vegan-certified"; "with yeast extract and plant-based ceramide"; "forest-inspired scent".

Prices are not shown. There is no add-to-cart button, no quantity selector, and no checkout; a quiet placeholder link such as "shop hand-care" may close each panel, pointing at an example destination. Panels are keyboard-operable with Escape to close and focus returned to the hotspot that opened them.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values, rendered and confirmed in a live capture at desktop and phone sizes; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Clock colon blink | Continuous, from load | The colon between hour and minute digits | 2000ms per cycle, infinite | 0ms | linear overall, with ease at the keyframe stops (0%, 70%, 100%) | The colon fades in and out on a slow two-second cycle, holding through most of the cycle. It is the only endlessly running animation confirmed on the page. Stopped under reduced motion, where the colon is simply visible. |
| 2 | Footer veil fade | Page load, after the intro | The soft veil layer behind the footer timeline | 4000ms opacity | 3000ms | ease | A very slow four-second fade beginning three seconds in, so the footer settles in long after the rest of the page. Confirmed at both desktop and phone sizes. |
| 3 | "now" pill slide-in | Page load | The "now" pill on the timeline | 300ms, horizontal position | 0ms | ease-out | The pill glides a short distance into its place on the timeline as the page settles. |
| 4 | Shop region entries | Hover or focus on "shop hand-care" | The region list entries (Japan, Korea (soon), Europe, Marketplace store) | 800ms opacity and outline | Staggered 100ms, 200ms, 300ms down the list | ease | Entries fade in one after another down the dropdown. The dropdown container's own reveal was not recorded; only the entries carry this measured timing. |
| 5 | Pill button colour shift | Hover / focus | Header and footer pill buttons — label text | 300ms colour for some pills, 500ms colour for others | 0ms | ease | Labels shift colour gently inside their outlines; keep the change subtle — black toward warm mid-grey, or white toward blush over the evening scene. |
| 6 | Pill outline shift | Hover / focus, and when the scene changes | The drawn outline paths of the pill buttons and the social icon | 500ms stroke and fill | 0ms for direct hover; 500ms delay on scene-change variants | ease | The hairline outlines redraw their colour a beat after the label, especially when inverting for the evening scene. |
| 7 | Time-of-day cross-fade | Time-of-day state change | The photographic band panels | 500ms opacity, with a matching 500ms filter shift on the imagery | 0ms | ease | Morning, afternoon, and evening panels cross-fade rather than cut; the filter shift carries the light change. In this build the placeholder panels cross-fade the same way. |
| 8 | Intro fade-out | Page load, after a few seconds | The black intro panel with the white wordmark | Not recorded | Not recorded | Not recorded | Observed as a fade after several seconds; no measured duration exists. Implement a plain gentle fade, dismissible at once by click, key, or scroll, and absent under reduced motion. Do not claim a timing. |
| 9 | Pinned band expansion | Scroll | The photographic band growing toward full screen, ruler strip appearing | Not recorded | Not recorded | Not recorded | Scroll-driven, not time-driven. Map scroll position directly to band size; the page must read correctly with the effect absent. |
| 10 | Clock digit change | Each minute | The four clock digits | Not recorded | Not recorded | Not recorded | Digits simply change, or use an obviously generic roll claiming no measured timing. Only the colon blink in row 1 is measured. |
| 11 | About overlay open / close | Click on "about" | The three-column story overlay | Not recorded | Not recorded | Not recorded | Use a plain fade or instant change. Keyboard behaviour (focus in, Escape, focus return) matters more than motion here. |
| 12 | Product panel open / close and carousel advance | Click on a "+" hotspot; carousel controls | The two blush product panels and their three-panel carousels | Not recorded | Not recorded | Not recorded | Plain cross-fade or instant change; no measured timing may be claimed. |
| 13 | Hotspot ring rotation | Continuous | The circular rings around the six "+" hotspots | Not recorded | Not recorded | Not recorded | A rotating conic highlight was declared in the measured styles but could not be confirmed as running. Use a static ring, or a gentle rotation presented as generic — never as measured. |
| 14 | Magnetic hotspot pull | Hover near a hotspot | The six "+" hotspot buttons | Not recorded | Not recorded | Not recorded | Present in measured styles, not observed in behaviour. Do not build it; hotspots get only the row 5/6 colour shifts. |

General motion character: everything is slow, soft, and ease-based; nothing overshoots, bounces, or snaps. The fastest measured motion is the 300ms pill label shift; the slowest is the four-second footer veil. The page should feel like it is breathing at the pace of the blinking colon. There is no parallax beyond the single pinned expansion, no cursor follower, no marquee, and no animated background.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844, both rendered in a live capture. Design fluidly between and beyond them, but do not claim other sizes were checked.

- At 1440×900: the header spreads across three groups with the tagline pill centred; the band is a wide strip that expands to full screen on scroll; the footer timeline, town label, large clock digits, and six hotspots sit over the imagery; the about overlay shows three columns; product panels float as blush cards with carousel and details side by side. The desktop page is essentially one screen tall before the scroll sequence.
- At 390×844: the header compacts to wordmark, shop pill, and social entry; the page becomes a taller scrolling document (the capture measured a page height well beyond one screen); the about columns stack; the clock digits scale down but remain the largest type; hotspots keep touch targets of at least 44px; product panels stack carousel above details; the compact mobile footer carries social, contact, the vegan-certified line, and the company name.
- Between those sizes, use fluid scaling in the spirit of the measured behaviour — a single switch between compact and full layouts at roughly 40em (about 640px), content measures capped around 1250–1450px, reading columns around 630px — but treat intermediate behaviour as sensible engineering, not as verified observation.
- No horizontal scrollbar at either verified size; the expanding band is clipped by the viewport, and the ruler strip never pushes the page sideways.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No announcement bar, promotional ribbon, or sale banner.
- No percentage counter, progress bar, or enter gate on the intro; the intro is a wordmark that fades and can be dismissed instantly.
- No shop, checkout, cart, prices, account, or sign-in flow; region entries are inert placeholder links.
- No real photography, product shots, logo artwork, crest artwork, or video files; placeholder media boxes only.
- No real brand, brewery, retailer, marketplace, or social-network names, handles, or logos; no real registration numbers, addresses, or certification seals.
- No tooltips on the hotspots, and no magnetic cursor behaviour.
- No newsletter form, chat widget, pop-up, or timed overlay of any kind.
- No parallax beyond the single pinned band expansion, no marquee, no cursor follower, no animated gradient background.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a presentational intro panel; a header with wordmark, tagline pill, and pill navigation including the shop dropdown; a main element containing the time-of-day band with its three placeholder scene panels, ruler strip, and six hotspot buttons; an about overlay section with the three story columns; two product panel sections with carousels and detail blocks; and a footer holding the "now" pill, town label, clock, timeline, and the compact mobile footer line. Style with embedded CSS using custom properties for the seven measured hex values from §1. Implement the clock with a small script that sets the four digits from local time each minute and positions the "now" pill along the timeline, with the colon blinking on the measured 2000ms cycle and stilled under reduced motion. Choose the morning, afternoon, or evening scene from local time and cross-fade panels over the measured 500ms; invert header and footer pills over the evening scene with the measured 500ms outline shift. Implement the scroll expansion as a direct scroll-position mapping with a static fallback, skipped entirely under reduced motion. The about overlay and product panels use small vanilla JavaScript with proper button semantics, Escape to close, and focus management; their motion is a plain fade claiming no measured timing. The shop dropdown opens on hover and focus, its entries fading in with the measured 800ms staggered delays. All placeholder media boxes are divs with a flat fill from the palette, a hairline border where needed, and a centred caption. All links point to `#` anchors or `https://kuramizu.example/` paths; the only email shown is `hello@kuramizu.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page opens on the black intro with the small white script wordmark, fades to the cream homepage on its own, dismisses instantly on click, key, or scroll, and never appears under reduced motion.
- The header shows wordmark, tagline pill, and the four pills; the shop dropdown entries fade in staggered over 800ms with 100/200/300ms delays.
- The band shows the scene matching local time, cross-fades over 500ms between morning, afternoon, and evening placeholder panels, and expands toward full screen on scroll with the ruler strip appearing — or sits at full width statically when the effect is off.
- The clock shows local time in large light digits, the colon blinks on the 2000ms cycle, the "now" pill sits at the right point on the timeline after its 300ms slide-in, and the footer veil completes its slow 4000ms fade.
- Six "+" hotspots rest on the band as real buttons; each opens the correct blush product panel with its three placeholder carousel panels, title, size, description, and feature lines; Escape closes and returns focus.
- The about overlay opens from the header pill and shows the three columns — name-part drawings, name breakdown with crest placeholder, and the three story paragraphs with company and vegan-certified lines — and closes cleanly by keyboard.
- Only the seven measured hex values from §1 appear as brand colours; evening inversion keeps pills and labels legible in white.
- Script type appears only in the wordmark; everything else is small, widely spaced monospace, with bold reserved for key lines.
- Every image and video area is a captioned placeholder box; there are no external image, font, script, or stylesheet requests.
- No real brand, brewery, retailer, marketplace, or social names appear anywhere; the fictional brand is Kuramizu throughout, and contacts use `.example`.
- At 1440×900 the three-group header, expanding band, timeline, and three-column about hold; at 390×844 the compact header, stacked columns, and single-column flow hold with no horizontal scrolling and touch targets of at least 44px.
- There is no cookie banner, announcement bar, chat widget, pop-up, tooltip, or magnetic effect anywhere in the build.
