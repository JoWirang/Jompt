# Meridian Vale — Motorsport Driver Portfolio (1:1 Replica Prompt)

## Role
Rebuild the observed motorsport driver portfolio as a self-contained single-page preview that serves fans, media and potential sponsors.

## Goal
Preserve the black/white/racing-yellow editorial system; stats-first hero; manifesto and partner CTA; sponsor wall with a pinned helmet composition; five-step history; editorial carousel; 2026 race calendar; sponsor-guide CTA; showreel poster; gallery arc; contact form; and compact footer.

## Rules
- Use this prompt only; do not browse or copy source code, imagery, names or logos.
- Fictional brand and driver identity: `Meridian Vale`. Use generic motorsport series, venues, team names and sponsor wordmarks. No real person, team, manufacturer, championship, sponsor, website or font names.
- Preserve the recorded numerical results and schedule dates, but do not introduce additional facts. Keep the inconsistent next-race timer honest with `TBA`.
- Use one standalone `index.html`, inline CSS/JS, CSS-created visual stand-ins, no external requests, and no media tags. The showreel is a static poster with a nonfunctional sound control; do not simulate a playable video.
- Unobserved menu contents and contact form submission are not invented. Forms remain local and non-sending; unknown actions use labelled inert controls.
- Use accessible labels/alt text and keyboard-safe controls. Respect `prefers-reduced-motion` and offer static versions of scroll-driven scenes.

---

# Replica Specification

## §1 Identity and visual direction
Stand-in brand/driver `Meridian Vale`, a fictional racing driver. Single page, English for this sanitized preview. Descriptive palette only: black, white, racing yellow; pale grey dividers/watermarks. Generic bold condensed all-caps sans for headings; plain sans for body; small sans labels. No named font or monospace. Racing photographs are represented by CSS illustration-like poster shapes without logos or claims to be actual photos.

## §2 Header and hero
Sticky header, `MV` mark at left, `MENU` label and yellow square menu control on the right. Menu overlay was not observed; keep its button inert. Hero: black background with high-contrast CSS silhouette composition at right. Large white `98`, `Meridian Vale`, quote `For me, racing is about more than chasing speed, it’s about chasing my limits. Every lap is a test.` Next race label and `TBA`, with `98`. Stats: `98 / Car number`, `17 / Career podiums`, `14 / Circuits raced`, `Rotterdam / The Netherlands`, `10+ / Years in motorsport`, `21 / Years old`. Caption `Every lap is a test. Not just of the car, but of myself.`

## §3 Manifesto and sponsor wall
White manifesto section with small `ABOUT` label, large all-caps statement: `I’M DRIVEN BY PROGRESS, BY FINDING THAT ONE PERCENT OF IMPROVEMENT THAT MOST PEOPLE OVERLOOK. EVERY MISTAKE IS A LESSON, EVERY SESSION A CHANCE, TO BECOME SHARPER, MORE FOCUSED, MORE COMPLETE.` Include abstract race-car and helmeted-driver CSS illustrations and a yellow `Become partner` control.

Sponsor section has no visible heading. A large central helmet silhouette and staggered columns of fictional sponsor names on white, changing subtly in size/position on scroll; do not represent any real sponsor mark. `Become partner` yellow button at the bottom. The original scroll-driven angle changes were observed; full 360° rotation, dragging and buttons were not. Provide a static fallback and do not invent those interactions.

## §4 The Foundation / History
Black pinned-style section with heading `THE FOUNDATION`, right-side copy, central abstract image slot, counter `1/5`–`5/5`, and `Skip` control. Use the five fictionalized story beats:
1. `THE FOUNDATION` — began karting at age ten; progressed from hobby to serious training, competing in a senior kart class by 2020.
2. `FIRST VICTORIES` — won a fictional X30 senior kart series in 2021; made an endurance-car debut in 2022 and earned a class win with a teammate.
3. `PROVING SPEED` — moved to sprint racing, won each class race in a fictional season, then stepped up to a demanding one-make GT cup in 2024.
4. `GOING INTERNATIONAL` — earned overall podiums and a first win in 2025; a guest appearance abroad brought rookie pole and two podium finishes.
5. `POLE POSITION` — aims to compete in an international GT cup in 2026 and take part in a final home-round event; seeks partners who share an interest in performance, precision and ambition.

Keep minor controls `drag`, `See more`, `Sound on` only as inert visual labels if represented; their section membership was not verified. Static fallback on reduced motion; no forced pinning.

## §5 Media and articles
White section with pale `MEDIA & ARTICLES` watermark and heading `Media & articles`. Manual carousel with `1 / 5`, disabled `Previous slide` initially and `Next slide`. Five fictional editorial entries with original dates and generalized copy:
- `25-05-2025` — `Driver Meridian Vale claims a first victory in the regional cup — “A strong start”`
- `29-07-2025` — `Meridian Vale takes a win at the summer race meeting`
- `21-09-2025` — `Meridian Vale earns a podium in the regional cup`
- `27-02-2025` — `Balancing a racing career with business studies`
- `18-10-2021` — `Karting champion Meridian Vale reflects on a successful season: “My first title, super…”` (observed title was truncated; do not complete it).
Keep date tags yellow and imagery as abstract CSS thumbnails. Carousel switching was not tested; leave controls inert or switch only among these captured entries.

## §6 Race calendar
White section, centered `RACE CALENDAR 2026`, pale checkered fade below, top-down CSS race-car silhouette in the center. Ten full-width rows, preserve the observed order and dates; replace actual venues/series with fictional equivalents:
1. `Race 3 - Circuit Solana` — `Vale Sprint Challenge South` — `20-21.02.2026`
2. `Race 4 - Circuit Costa Brava` — `Vale Sprint Challenge South` — `27-28.02.2026`
3. `Race 1 - Endurance Cup North` — `Meridian GT Cup` — `17-19.04.2026`
4. `Race 2 - Alpine Ring` — `Meridian GT Cup` — `24-26.04.2026`
5. `Race 3 - Ardennes Park` — `Meridian GT Cup` — `15-17.05.2026`
6. `Race 4 - Dune Coast Circuit` — `Meridian GT Cup` — `22-24.05.2026`
7. `Race 5 - Lausitz Park` — `Meridian GT Cup` — `19-21.06.2026`
8. `Race 7 - Eifel Ring` — `Meridian GT Cup` — `14-16.08.2026`
9. `Race 6 - Circuit Northsea` — `Vale One-Make Cup — Last edition` — `21-23.08.2026`
10. `Race 8 - Rhine Ring` — `Meridian GT Cup` — `09-11.10.2026`
Preserve order exactly, do not normalize numbering or chronology. Do not add unobserved start times. Any row highlight is decorative only.

## §7 Sponsor guide and showreel
White guide section over a faint checkered transition. Heading `Want to know more about the championships I compete in?`; body `My Sponsor Guide 2026 gives an in-depth look at the series I race in, including the Meridian GT Cup and the Vale One-Make Cup at Circuit Northsea.` Yellow `Download sponsor guide 2026` button is inert; no file was observed.

Showreel section is a full-bleed black poster panel with abstract yellow-and-black race-car/helmet composition and a yellow `SOUND ON` button. No video element or playback simulation; source playback was inconsistent and not verified.

## §8 Gallery
White section with pale `GALLERY` watermark. Three-card curved arc composition: center color race-car illustration; side monochrome illustrations, gently angled; a thin curved line and yellow `DRAG` pill, plus `<<` and `>>` controls. Label the first caption `20 - 22 June 2026`. Drag/click movement was not tested; controls can remain inert. Use no actual competitor/race photos or likeness.

## §9 Contact and footer
Black contact section with dark `CONTACT` watermark, white `Contact` heading, and `Ready to support or just have questions?`. White form card: `First Name`, `Last Name`, `Email`, `Message`; fictional placeholders `Alex`, `Morgan`, `hello@meridianvale.example`, `Type your message here...`; `Submit`. No submission endpoint; prevent network submission and show no fabricated success state.

White three-column footer: `Menu` — `About`, `History`, `Calendar`, `Gallery`, `Contact`; `Socials` — `Instagram`, `LinkedIn`; `Contact` — `Email Meridian Vale`. Copyright `© 2026 Meridian Vale Motorsports. All Rights Reserved.` Links `Web Credits`, `Disclaimer & Privacy Policy`; no source-maker identity or direct phone.

## §10 Motion, responsive behavior and unknowns
Observed original interactions included hero parallax, manifesto word reveal, pinned sponsor helmet angle changes, five-step history, pinned calendar car/row highlight, and continuously changing showreel frames. Exact timings/easing and implementation were not measured. The preview may use subtle scroll/opacity effects only where supported by reduced-motion fallback; never invent video playback. Desktop only was observed, so narrow layouts are preview fallbacks.

| Element | Trigger | Recorded behavior | Preview |
|---|---|---|---|
| Hero | Scroll | Hero shifts as manifesto rises | Simple section transition; reduced-motion safe |
| Manifesto | Scroll | Words darken and flank visuals appear | Keep copy visible; optional gentle reveal |
| Sponsor helmet | Scroll | Pinned angle changes; reversible on a short return pass | Static CSS helmet or subtle position change; no 360°/drag controls |
| Foundation | Scroll/Skip | Five-step pinned story and counter | Keyboard-accessible step controls or static stack; Skip moves to next section |
| Calendar car | Scroll | Pinned car and row highlight | Static illustration; no invented data interaction |
| Showreel | Time | Frames changed; playback inconsistent across loads | Static poster, inert sound control, no media tag |
| Gallery | Drag/click | Controls visible, movement untested | Static composition and inert controls |
| Contact form | Submit | Not tested | Required fields; prevent network submission |

## What Does Not Exist
No verified font, source hex values, full menu overlay, submission behavior, sponsor download file, showreel playback reliability, carousel movement, helmet rotation controls, countdown value beyond `TBA` fallback, mobile behavior, or real contact number. No real person, venue, team, manufacturer, championship, sponsor, logo, URL or font appears in the preview.

## Build
Single standalone `index.html`; inline CSS/JS only; all visual assets are CSS-created abstract stand-ins. No external URLs or media tags. Local anchors work; unknown controls are inert. All motion respects reduced-motion and provides a static alternative.

## Verify
Check top-to-bottom section order, 6 hero stats, 5 history steps, 5 media cards, 10 calendar rows in captured order, fictional names and brands, no external resources or media tags, form has no network submit, menu and unknown actions are honest, keyboard focus and reduced-motion behavior.
