# Studio Vesper East — Multidisciplinary Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds playful, illustrated personal portfolios exactly as observed, without redesigning them.

## Goal
Build a 1:1 replica of the Studio Vesper East portfolio (fictional multidisciplinary designer, studiovespereast.example): a homepage and one internal project page (Lumenpay) as a JS-switched view, in one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim: no paraphrasing, case changes or punctuation changes. Keep the typo "WEBSITE DESIGN & DEVELOPEMENT" [sic].
- Add nothing: no extra sections, cookie banners, popups, newsletters, badges or tickers.
- Colours: warm cream background `#fefcf4`, bright blue `#2d6dc4` text and buttons, yellow hand-drawn smiley and "GET TALKING" button, dusty blue-grey work section and footer with white header text, dark blue line artwork on the project page. Grey `#9ba1a5` for minor details.
- Type: very large elegant serif headings in blue; small labels and buttons in a clean sans-serif or small serif. Generic stacks only; do not make anything heavier than observed.
- The full-screen greeting preloader ("HELLO" / "こんにちは" / "Hola", about 10 s) is a loader: do NOT build it; load straight to the homepage.
- The stamp strip slides horizontally with scroll (scroll-linked transform, no time duration; about ±560px of travel).
- Imagery (retro TV, project artwork) uses labelled CSS placeholders. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Studio Vesper East". Site type: multidisciplinary designer portfolio. Observed 29 Nov 2026 on desktop (homepage loaded twice, full scroll, project page opened).

## §2 Header
Blue monogram, "[ABOUT]" / "[WORK]" / "[PLAY]", blue pill "WORK WITH ME". The header inverts to white on dusty blue over the work section (not verified as motion).

## §3 Hero
"Multidisciplinary" / "Taking up projects" / "Designing for the future of tech, lifestyle and experience with Studio Halfturn, a creative design studio." / "designer" / "A Brands /" / "B Spaces /" / "C Stories". Visual: a retro television showing a hand holding a yellow camera.

## §4 Work — Stamp Strip
Dusty blue sky section with postage-stamp project cards: "Lumenpay" / "[ EVERYTHING UNDER THE SUN ]" / "2Y"; "Age of Low Code" / "[ MERCH DESIGN ]"; "Onto Design" / "[ WEBSITE DESIGN & DEVELOPEMENT ]" / "3M"; "Brightbeans" / "[ VISUAL IDENTITY & WEBSITE ]" / "2M"; "Toast & Tea" / "[ CREATIVE DIRECTION ]" / "1M". With scroll, a single centred Lumenpay stamp becomes a row of five stamps. A line of another script above "Lumenpay" on its stamp was not transcribed and is not built.

## §5 Call to Action
"Partnering with ambitious founders to design everything you need to move fast, look legit, and drive revenue." / "GET TALKING →" / "build together?" / "WORK WITH ME ↗".

## §6 Footer
"Studio Vesper East" (signature) / "© 2025" / "EMAIL ↗" / "LINKEDIN ↗" / "TWITTER ↗" / "INSTAGRAM ↗".

## §7 Project View — Lumenpay
Top: full-screen dark blue line artwork with no text. Then: "Lumenpay" / "As the founding designer for the Brazil vertical, built everything end-to-end: pitch decks, landing page, social media campaigns, event collaterals, style frames for videos, and the overall visual language that shaped its 0-1 journey." / "YEAR / 2023 - 25" / "CLIENT / Lumenpay (internship + fulltime job)" / "SCOPE / Everything under the sun" / "Skyline Air Expo 2025" / "BOOTH B15" / "SKYLINE AIR EXPO" / "LUMENPAY". Opened by clicking the Lumenpay stamp.

## §8A Motion Table
| No. | Trigger | Element | Motion | Status | Duration |
| --- | --- | --- | --- | --- | --- |
| 1 | Load | Greeting preloader | Greeting changes per load | Not built (loader) | not recorded |
| 2 | Scroll | Stamp strip | Horizontal slide, one stamp becomes five | Verified | scroll-linked, no duration |
| 3 | Scroll | Header | Colour inversion | Not verified | not recorded |
| 4 | Hover | Nav labels | Suspected rolling text | Not verified | not recorded |
| 5 | Hover | "WORK WITH ME" | Colour inversion | Not verified | not recorded |
| 6 | Hover | Lumenpay stamp | No visible change | Not verified | not recorded |

## Responsive
Only desktop was observed. Fallback: hero text scales down and stamps stay in a horizontally scrolling strip on small screens.

## What Does Not Exist
No cookie banner or modal, no video, no preloader in the build, no content for the other four project pages. Truncated labels at the screenshot edge are not completed beyond the copy above.

## Build
One `index.html`: sticky header, hero with TV placeholder, scroll-linked stamp strip, CTA, footer, and a Lumenpay view opened from its stamp.

## Verify
- All copy verbatim, including "DEVELOPEMENT".
- Stamp strip moves with scroll and stops when scrolling stops; no preloader; no external requests, no `<video>`.
