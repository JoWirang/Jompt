---
title: Marigold & Moss — Framed Studio Screen with a Looping Work Strip
sourceUrl: https://ephnystudio.com/
siteType: Agency & Studio
author: tole
tags: design studio, framed layout, work strip, intro reveal, light dark toggle
---

# Marigold & Moss — Framed Studio Screen with a Looping Work Strip

## Role

You are a senior front-end engineer and visual designer rebuilding the homepage screen of a fictional design and brand studio, Marigold & Moss, whose work is made for brands built around women and which is led by two co-founders. You do not fetch or imitate any real studio, founder, client, project, product, tool, logo, photograph or copy. Every name in the build — the studio, the twenty-one work items, the services, the tool groups and the two founders — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment and leave the timing unclaimed.

## Goal

Build one self-contained page whose first screen feels like a single framed poster rather than a scrolling website. Four small corner tick marks frame the viewport. A slim top bar carries a local-time line at the left, a centred studio wordmark, and four navigation links at the right separated by commas. Below the bar, a full-width horizontal strip of portfolio panels runs edge to edge. Beneath the strip, a centred heading and a short lede sit in a narrow measure. A footer row closes the frame: a light/dark mode toggle at the left, a copyright line, and an updated note. On load, a pale intro screen with a soft glow and a blurred wordmark plays and fades away while the frame, header, main and footer reveal in a staggered blur-and-rise. After it, a team section presents service and tool lists beside two co-founder profiles in the same file. The mood is quiet, exact and gallery-like: white ground, black text, muted grey secondary text, square corners, and colour arriving only through the work panels and portraits.

## Rules

- Fictionalise everything: the studio is Marigold & Moss. Do not name any real person, project, client, company, product, tool or publication as if it belonged to this page. Generic words such as "approach", "packages", "about", "contact", "brand", "web" and "packaging" are fine.
- One page only. Do not build approach, packages, contact, project-detail or shop pages. Navigation links, work items and profile links are inert placeholders that must not navigate away, submit anything or open a real profile.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, newsletter prompt, chat widget or age gate.
- No real photography, logos, screenshots or artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: packaging photograph". Never hotlink an image and never include a video or audio element that actually plays.
- All links are inert placeholders pointing at example destinations such as `https://marigold-and-moss.example/` paths or `#` anchors. Contact details, if shown at all, use `.example` domains only, for example `hello@marigold-and-moss.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. Work-panel colours beyond those are described in words only; do not invent extra hexes and present them as measured. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: one clean, neutral grotesque sans throughout, at medium weight, tighter and larger only in the headings.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it. In particular, the sideways looping speed of the work strip was not recorded, so the build must not claim a loop duration.
- Respect `prefers-reduced-motion`: with it set, the intro screen is skipped or removed instantly, the staggered reveal collapses to the final visible state, and all fades become instant. No content may depend on an animation finishing in order to be readable.
- Keep the page accessible: one `main` landmark, a logical heading order, visible focus states, real buttons where a control is a button, an accessible name on the work strip, and captions on placeholder boxes. The intro overlay is aria-hidden and must never trap focus or block interaction after it fades.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the intro exit, the clock and the theme toggle. No frameworks, no external requests, no analytics, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- White `#fff` — the page background in light mode, and the primary text colour in dark mode.
- Black `#000` — primary text in light mode, and the wordmark and frame marks.
- Muted grey `#8b8c8c` — secondary text in both modes: the time line, the lede's quieter words, footer notes, role lines and list labels.
- Pale grey `#d9d9d9` — the placeholder fill behind work panels and portraits while they would load, and quiet panel surfaces in light mode.
- Near-black `#0d0d0d` — the page background in dark mode.
- Dark grey `#262626` — placeholder and panel surfaces in dark mode.
- Cool pale grey `#cbcdd1` — the soft glow behind the intro wordmark in light mode; in dark mode the glow is a darker grey described in words only.

Described in words only, with no measured hex claimed: the twenty-one work panels range across soft botanical and cosmetic tones — blush, cream, sage, butter, clay, powder blue, lilac, peach, stone and deep forest — because colour on this page comes from the work itself, not from the chrome. Render each panel in a flat tone from that family, derived from the palette above by opacity where needed, and do not assign the panels invented hex values. The dark scheme, reached through the footer toggle, inverts the ground to the near-black with white text and the same muted grey for secondary text; the frame marks, wordmark and toggle dot follow the foreground colour.

Typography by character: a single clean, neutral grotesque sans at medium weight (around 500) for everything. Headings are 32px with tight letter-spacing of about −0.64px, dropping to 28px at small widths. Founder names are 22px. Body and list text is 16px on a 20px line height. Header, footer, labels and list titles are 14px, dropping to 13px at small widths and 12px at the narrowest. Group labels, role lines and profile links are 12px and uppercase. The homepage heading sits in a measure no wider than about 440px and the lede in about 364px, both centred. Corners are square on the work items, panels and frame; the only round shapes are the small dot in the theme toggle and fully round pill details if any are added. There are no visible borders around the strip or the text blocks; separation comes from space and the corner ticks alone.

## §2 Page structure at a glance

The page is one file in two movements:

1. The framed screen (at least one full viewport tall, non-scrolling at desktop size): intro overlay, four corner tick groups, header, work strip, centred heading and lede, footer.
2. The team section, after a plain divider label that is a build navigation aid rather than studio copy: service and tool lists in a left column, and a large heading with two co-founder profiles in the right column, inside the same frame language with the header and footer treatment repeated only once.


## §3 The framed screen — header, strip, heading, footer

Four corner groups sit at the extreme corners of the frame — top-left, top-right, bottom-left, bottom-right — each made of three thin tick and cross marks. They are decorative and aria-hidden; simple border-drawn corner marks are an acceptable rendering. Header padding is generous, about 42px at the top with roughly 68–76px at the sides; footer padding mirrors it at about 41px at the bottom.

The header is a single row in three parts. At the left, a small time line in muted grey in the spirit of "Local time ( --:-- )": the build may fill the reading from the visitor's clock with a small script or leave the placeholder reading static, but it must not claim a real city's time. In the centre, the wordmark "Marigold & Moss" set as text in the sans face, linking inertly home; a second alternate wordmark layer exists in the reference at zero opacity and is not built. At the right, four navigation links separated by commas, in this invented-but-generic spirit: Approach, Packages, About, Contact. Hovering the navigation dims the non-hovered links (see §8A).

The work strip is a full-width horizontal band directly below the header. Its height is about min(402px, 27.92vw) on desktop, with an 8px gap between items. It holds twenty-one work items in a single row; each item is a button carrying one placeholder panel at its own aspect ratio (ratios range from square to about 1.78 wide) and an accessible name for the project. In the reference the strip auto-scrolls sideways in a continuous loop, built from three repeated sets of the twenty-one items so the loop never shows a seam, and only the middle set is keyboard-focusable. The loop's speed was not recorded, so the build renders one set of twenty-one panels in a single row inside an overflow-hidden band, or allows plain manual horizontal scrolling, and claims no loop timing. The strip region carries the accessible name "Selected work"; that label is not rendered as visible text. The twenty-one invented items, in order, each a placeholder panel with a short caption:

1. "Marigold identity" — a warm wordmark panel.
2. "Campaign still life" — a product photograph panel.
3. "Botanical website" — a homepage screenshot panel.
4. "Seed packet packaging" — a row of packets panel.
5. "Wellness brand identity" — a stationery panel.
6. "Clinic website" — a booking page panel.
7. "Festival poster" — a large type poster panel.
8. "Landing page" — a campaign page panel.
9. "Music festival website" — a line-up page panel.
10. "Retreat poster" — a calm photographic panel.
11. "Billboard campaign" — a street scene panel.
12. "Companion app" — a phone screen panel.
13. "Manifesto identity" — a bold statement panel.
14. "Social templates" — a grid of post panels.
15. "Editorial cover" — a magazine cover panel.
16. "Facial lotion packaging" — a jar and carton panel.
17. "Assistant product website" — a product page panel.
18. "Software campaign" — an interface panel.
19. "Website section" — a feature section panel.
20. "Website pages" — a spread of page panels.
21. "Icon set" — a sheet of small marks panel.

Below the strip, centred, sits the heading in this invented spirit: "A design and brand studio for women-led brands" — one plain claim, no eyebrow above it and no button below it. Under the heading, a lede paragraph of invented copy in the spirit of: the studio embeds inside a client's business across brand, web and product, and stays until an in-house hire is ready to take over. The lede's middle phrase is emphasised in the darker foreground colour while the rest sits in muted grey.

The footer is a single row in three parts. At the left, the theme toggle: a small round dot plus a mode label in the spirit of "Light mode", with an accessible name offering a switch to dark mode. Clicking it switches the whole frame between the light and dark schemes in §1, and hovering it grows its dot (see §8A). In the centre or beside it, a copyright line carrying the fictional studio name and a year. At the right, a short updated note in muted grey, in the spirit of "Updated 11 / 2026" with invented figures.

## §4 Intro screen and reveal

On load and reload, a fixed full-screen intro layer covers the frame: a pale ground, a soft radial glow in the cool pale grey, and the centred wordmark, initially blurred, transparent and shifted slightly down. The glow fades and settles in, the wordmark unblurs, fades in and rises, then the exit state lifts the glow away while it flattens, blurs the wordmark back out as it rises, and the whole intro container fades to transparent and stops receiving pointer events. The exact moment the exit begins was not recorded; the build starts the exit once the entrance has completed, and claims only the durations in §8A. The intro wordmark width is fluid, roughly clamp(170px, 15vw, 250px).

As the intro clears, eleven reveal elements — the four frame corners, the time line, the header wordmark, the navigation, the main region, the footer toggle wrapper, the copyright line and the updated note — transition together from transparent, shifted and blurred to their final state, each with its own delay (see §8A). Header elements start shifted up by about 10px with a 6px blur, the main region starts shifted down by about 18px, footer elements start shifted down by about 10px with a 6px blur, and the frame corners fade with no shift and no blur. With JavaScript disabled or reduced motion set, the page is simply shown in its final state with no intro at all.

## §5 Team section — lists and founders

After the framed screen and a plain divider, the team section keeps the same frame language. The left column carries a small team label in the spirit of "— Our team", then a services list under a heading in the spirit of "— What we do" with twelve invented-but-generic service names: creative direction; brand strategy; brand identity; pitch decks; packaging; photo and video editing; print design; website design; web development; apps and interface design; graphic design; interaction design. Below it, a tools list under a heading in the spirit of "— What we use", split into two groups with slash-prefixed uppercase labels in the spirit of "/ Design tools" (four entries) and "/ AI tools" (five entries). Tool entries are invented generic names in the spirit of "Vector Studio", "Photo Lab", "Clip Editor", "Motion Canvas", "Image Generator", "Writing Assistant", "Moodboard Engine", "Chat Companion" and "Code Partner".

The right column carries a large heading in the spirit of "Meet your future senior founding design team", then two co-founder profiles side by side. Each profile holds a portrait placeholder panel, the founder's invented name as a heading, an uppercase role line, an inert profile link, and a two-paragraph biography of invented copy. The first founder, in the spirit of "June Hartley", carries a role line like "/ Co-founder & Art Director" and a biography about leading the design side and looking after the visual side of every project: playing with design since her teens, working professionally for the better part of a decade across digital and print before falling for websites, and wanting clients to stay happy with visuals they will see every day. The second founder, in the spirit of "Rosa Lindqvist", carries a role line like "/ Co-founder & Brand Designer/Strategist" and a biography about leading brand strategy, helping clients start a brand from nothing or improve the one they have, keeping an open mind about mistakes, and asking clients for high expectations because collaboration is where the work grows. Profile links carry an underline that animates on hover (see §8A) and point only at example destinations.

## §6 Small controls and states

The navigation hover dims the links that are not hovered while the hovered link stays at full opacity. Work items show a grab cursor over the strip viewport and a zoom-in cursor over each item in the reference; clicking an item there opens a zoom overlay with a blurred backdrop, but that overlay was not observed in capture, so the build renders the items as static panels with no overlay and claims no zoom behaviour. The theme toggle's dot grows on hover and the page colours fade on theme change. The clock, if scripted, updates the time line once a minute; no timing is claimed for it. There is no form, accordion, dropdown, search box or carousel control anywhere; the strip is the only moving region besides the intro.

## §8A Motion Table

Evidence key: "captured" means the animation was started in a rendered capture of the reference page at desktop (1440×900) and/or phone (390×844) width; "measured" means the value was read from the reference stylesheet for an element present on the page. Anything else is not recorded and must stay static or instant.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Intro glow fades and settles in | Page load | Intro glow layer, from transparent at 1.04 scale to full opacity at natural size | 700ms | 0ms | ease-out | Captured on desktop and mobile |
| 2 | Intro wordmark unblurs, fades in and rises | Page load | Intro wordmark, from transparent, 14px blur and 6px down to clear and settled | 900ms | 150ms | cubic-bezier(0.16, 1, 0.3, 1) | Captured on desktop and mobile |
| 3 | Intro glow fades out and lifts away | Intro exit | Intro glow layer, to transparent while rising and flattening to 0.42 vertical scale | 1500ms | Not recorded | cubic-bezier(0.65, 0, 0.35, 1) | Captured on desktop and mobile; the exit moment itself was not recorded |
| 4 | Intro wordmark blurs and fades out | Intro exit | Intro wordmark, to transparent, 16px blur and 8px up | 1000ms | Not recorded | cubic-bezier(0.65, 0, 0.35, 1) | Captured on desktop and mobile; the exit moment itself was not recorded |
| 5 | Intro screen fades away | Intro exit | Intro container opacity to zero, pointer events removed | 500ms | Not recorded | cubic-bezier(0.65, 0, 0.35, 1) | Captured on desktop and mobile |
| 6 | Frame, header, main and footer reveal | Page load, as the loading state clears | Eleven reveal elements: opacity, transform and filter together | 900ms | 0ms time line; 90ms header wordmark; 120ms frame corners; 180ms navigation; 260ms footer toggle wrapper; 300ms main; 320ms copyright; 380ms updated note | cubic-bezier(0.2, 0.8, 0.2, 1) | Captured on desktop (all eleven) and mobile (the visible subset) |
| 7 | Work strip viewport settles | Page load | Strip viewport, from transparent at 1.04 scale to settled | 900ms | 300ms | linear | Captured on desktop and mobile as a script-driven animation |
| 8 | Navigation links dim on navigation hover | Hover on the navigation | Non-hovered navigation links, opacity down and back | 200ms | 0ms | ease | Captured on mobile; measured in stylesheet |
| 9 | Work strip auto-scrolls sideways in a loop | Page load, continuous | Strip track with three repeated sets of twenty-one items | Not recorded | Not recorded | Not recorded | Observed moving continuously; no CSS animation targets the track and the script timing was not measured, so the build keeps the strip static or manually scrollable and claims no duration |
| 10 | Work item background fade | Hover on a work item | Work item background colour | 300ms | Not recorded | Not recorded | Measured in stylesheet; no dramatic hover change was observed, so the build may apply it quietly or leave items static |
| 11 | Theme toggle dot grows; page colours fade | Hover on, then click, the footer toggle | Toggle dot transform; page background and text colour | 300ms | Not recorded | Not recorded | Measured in stylesheet; the toggle was not clicked in capture |
| 12 | Profile link underline | Hover on a founder profile link | Underline transform | 400ms | Not recorded | cubic-bezier(0.65, 0, 0.35, 1) | Measured in stylesheet |
| 13 | Zoom overlay large image fade | Click a work item | Zoom overlay image opacity, backdrop blur 8px | 300ms | Not recorded | Not recorded | Measured in stylesheet only; the overlay was not observed and is not built |

Motion rules: nothing loops except the strip's unrecorded sideways drift, which the build does not reproduce as timed motion. The intro plays once per load and never repeats on scroll. Hover fades are short and quiet; nothing bounces. Under `prefers-reduced-motion`, the intro and reveal durations collapse to effectively instant (the reference cuts them to 1ms) and the page rests in its final state.

## Responsive

Honest account: the reference was captured rendered at desktop width (1440×900) and phone width (390×844), and its stylesheet carries measured breakpoints at 359px, 600px, 768px and 900px, plus height conditions. At or below 900px the time line is hidden, the wordmark moves to the left, header and footer side padding shrinks to about 56px, and the team section collapses from two columns to one with the lists moving below the founders and the two profiles stacking. The strip height becomes about 48vw at or below 768px. At or below 600px the frame corners and the updated note are hidden, header and footer padding shrinks to about 16px, the heading drops to 28px, header and footer text drops to 13px (12px at or below 359px), and the strip grows taller relative to the width at about 64vw (about 56vw on short screens). The framed screen is a single non-scrolling viewport at desktop size; on phone width the same order — header, strip, centred heading and lede, footer — fits one tall screen, and the team section follows below. Intermediate widths between the two captured viewports were not separately verified beyond the measured breakpoints; the build follows the breakpoint structure above rather than claiming a checked reproduction at every size.

## What does not exist

- No cookie, consent or privacy banner or dialog, in any language.
- No second page in the build: no approach, packages, contact or project-detail pages; navigation is inert.
- No form, search box, newsletter signup, login, cart or checkout.
- No playing video or audio, no music player and no sound toggle.
- No zoom overlay on work items, despite the measured stylesheet values for one.
- No alternate wordmark state, no third colour theme and no announcement bar.
- No real names, logos, photographs, client marks, tool brands or external links; every destination is an example placeholder.
- No testimonial carousel, pricing table, FAQ accordion or footer sitemap.

## Build

Single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure: an aria-hidden intro overlay (glow layer plus wordmark text), then one framed screen containing the four corner groups, a header (time line, centred wordmark, comma-separated navigation), a main region holding the work strip section with its accessible name and twenty-one placeholder work panels in the order specified, the centred heading and lede, and a footer (theme toggle with dot and label, copyright line, updated note); then the team section with its divider, the services and tools lists, the large heading and the two founder profiles with portrait placeholders, role lines, inert profile links and invented biographies. JavaScript, if used, covers only the intro exit, the clock reading and the light/dark toggle, using exactly the §8A timings; the page must remain complete and readable with JavaScript disabled, shown directly in its final light-mode state with no intro blocking it. No external requests of any kind: no fonts, images, scripts, stylesheets, embeds or trackers. Colours come only from the seven measured hexes in §1, with work panels in words-described tones derived by opacity. Type uses a generic sans-serif stack described by character. All links point at `.example` destinations or `#` anchors and do nothing.

## Verify

- The first screen shows the framed layout: corner ticks, time line, centred wordmark, comma-separated navigation, full-width work strip, centred heading and lede, and the footer row — with no sidebar, hero photograph or form.
- Twenty-one work panels are present in one row at varied aspect ratios with an 8px gap, each captioned as a placeholder, and the strip region carries its accessible name without rendering it as visible text.
- On load the intro glow settles over 700ms, the wordmark unblurs over 900ms after a 150ms delay, the exit lifts the glow over 1500ms and blurs the wordmark out over 1000ms while the container fades over 500ms, and the eleven frame elements reveal over 900ms at their staggered delays; under reduced motion or without JavaScript the page simply rests in its final state.
- Hovering the navigation dims the non-hovered links over 200ms; the theme toggle switches light and dark with a 300ms colour fade and its dot grows over 300ms on hover; profile-link underlines animate over 400ms.
- No timed sideways loop is claimed for the strip; it is static or manually scrollable, and no zoom overlay opens.
- The team section lists twelve services, four design-tool entries and five AI-tool entries with invented names, beside two founder profiles with portrait placeholders and invented biographies.
- At or below 900px the time line hides and the wordmark moves left; at or below 600px the corner ticks and updated note hide and the heading drops to 28px; at 390px wide nothing overlaps and labels stay legible.
- No cookie or consent dialog appears, no video or audio plays, no link leaves the page, and no real name, logo, tool brand or photograph appears anywhere.
- Only the seven hexes from §1 appear in the CSS; all other colour is opacity over those values or words-described panel tones.
