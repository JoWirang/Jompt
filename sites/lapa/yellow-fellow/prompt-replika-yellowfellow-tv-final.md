# Sightline North — Motion Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds playful studio portfolios: a pale lemon-green page, a single photographic lemon hero, serif navigation, typewriter-style lists and emoji headings.

## Goal
Build a 1:1 replica of Sightline North (https://sightlinenorth.example), a motion studio for graphics packages, explainers and music videos. One `index.html`: the homepage plus the About panel, a full-screen dark-olive overlay on the same URL opened by "ABOUT" and closed by "×".

## Rules
- Copy text verbatim; uppercase text is written in uppercase in the HTML (no `text-transform`). Keep the typo "Honoroble Mention" and the "7%" label near "HIGHLIGHTS 🚩".
- Add nothing: no hero headline, no homepage intro paragraph (it was illegible; it appears only in the About panel), no marquee, no cookie banner (the source has one; it is deliberately not built), no audio.
- The only verified motion: on scroll the hero lemon moves up, blurs/stretches at the top edge, and a small lemon appears top right. Everything else stays still.
- Lemon, trophy photo, thumbnails and the thumbs-up image are CSS/SVG stand-ins; some thumbnails were still blank in the source, so render plain placeholders.
- "WORK" and "CONTACT" click behaviour was not recorded: keep them as plain links (`#work`, `#contact`).
- Respect `prefers-reduced-motion` (no lemon movement).

---

# Replica Specification

## §1 Identity
- Sightline North — motion studio, founded by Noam Tessler. Observed at desktop 1919×998.
- Palette: pale background `#f7ffe4`, dark olive `rgb(31,38,17)` for the About panel, olive `#5C693D`, bright yellow for nav, lemon and starburst badge, white project titles on dark thumbnails.
- Type: a display serif for nav and About text (bold italic emphasis on key phrases); a grotesk/typewriter mono for awards, press and talks; small caps for project titles.

## §2 Top bar
- Small yellow serif capitals: "ABOUT", "WORK", "CONTACT". Small lemon at the top right.

## §3 Hero
- Full-screen pale area with one halved lemon (yellow, small green leaf) in the centre. No text. A large empty pale area follows before the highlights.

## §4 "HIGHLIGHTS 🚩"
- Small "7%" label near the heading. Two video cards: "NIMBUS 2024 EXPLAINER", "STILL HOURS 2025 EXPLAINER".

## §5 "SELECTED PROJECTS 💎"
Rows with small thumbnails, in order:
1. "STACKFORM 2026 TESTIMONIAL" (thumbs-up image + yellow starburst badge "AWARD WINNING PROJECT")
2. "ORBITAL 2026 EXPLAINER"
3. "VELLA 2025 EXPLAINER"
4. "CIPHER 2023 GRAPHICS PACKAGE"
5. "MARLO 2019 MUSIC VIDEO"
6. "AMPHI NORTH 2025 ADVERTISEMENT"
7. "DELTA 2023 GRAPHICS PACKAGE"
8. "REDWOOD 2026 ADVERTISEMENT"
9. "TRIPWISE 2020 ADVERTISEMENT"
10. "CRUNCHERS 2017 ADVERTISEMENT"
11. "HARBOR 2018 PERSONAL"
12. "NIMBUS 2024 EXPLAINER"

## §6 "AWARDS & FESTIVALS 🏆" (two columns, 22 entries)
2026 FRAMEWELL — Framewell Select · 2025 WEBLAURELS — Honoroble Mention · 2025 THE PIXEL DAILY — Website Of The Day · 2025 STYLESHEET AWARDS — Website Of The Day · 2023 DOC COASTAL — Official Selection · 2022 METRO DOC — Official Selection · 2022 HARBORLIGHT DOCUMENTARY FESTIVAL — Official Selection · 2022 SEAVIEW INTERNATIONAL FILM FESTIVAL — Official Selection · 2022 DOC COASTAL — Official Selection · 2022 PRAIRIE FILM FESTIVAL — Official Selection · 2020 THE BLUE NOTE REEL FILM FESTIVAL — Official Selection · 2020 THE SWING CHANNEL CONTENT FESTIVAL — Official Selection · 2019 MOTIONFEST ANIMATION FESTIVAL — Official Selection · 2019 GIGGLE COMEDY FILM FESTIVAL — Finalist · 2019 LE GRAND PLEIN — Semi-Finalist · 2019 ANIMA ANIMATION FESTIVAL — Official Selection · 2018 INTERNATIONAL MOTION FESTIVAL ISLE — Official Selection · 2018 CLIPHOUSE — Cliphouse Staff Pick · 2016 KITE FESTIVAL — Winner, Best Scenario · 2016 ANIMA ANIMATION FESTIVAL — Official Selection (Music) · 2014 ANIMA ANIMATION FESTIVAL — Official Selection (Student) · 2014 CLIPHOUSE — Cliphouse Staff Pick

## §7 "PRESS 🚨" (21 entries)
2025 MUSEFEED · 2025 MARKS IN MOTION · 2025 WE LOVE MAKERS · 2025 TYPE IN USE · 2025 SUPER NOVA · 2024 CORRIDOR TV · 2024 FUNDAYS · 2018 DAILY NERD SHOW · 2018 VOYAGE & PLAY · 2018 LANGEWEILE MAG · 2018 MINDSPARK MAG · 2018 REPLAYER · 2016 FUBLOG · 2014 GRINNING OTTER · 2014 PIXELWORKS · 2014 GADGETRY · 2014 TECH TICKER · 2014 METALOOP · 2014 QUICK COMPANY · 2014 ARTCHRONICLE · 2014 AWESOME AUTOMATA

## §8 "TALKS 📣"
- 2025 MOTION DESIGN - PROCESS & FUTURE — Faculty of Arts, Lakeside College
- 2025 INTERNATIONAL DESIGN WEEK — Faculty of Design, Northgate Institute
- 2025 SLIDE NIGHT — Port Alder
- 2024 MOTION GRAPHICS PACKAGE — Harbor Film School
- 2014 UNDERGROUND CITY SESSIONS — Bayview

## §9 Contact (end of page, no separate footer, no copyright)
"👋 CONTACT" · "+00-555-0142" · "hello@sightlinenorth.example" · "🏠 ADDRESS" · "94 LANTERN ST." · "PORT ALDER" · "PHOTOGRAM" · "FOLIOHUB" · "WORKLINK" · "website design by ILANA GREVE" · "code by ORI SALTER"

## §10 About panel
- Full-screen dark olive, pale olive serif text, round trophy/gold-figure photo on the left, round "×" close button top left.
- "Sightline North, founded by Noam Tessler, is a motion studio driven by design & creative thinking."
- "We specialize in crafting graphics packages for films & series, building design systems for brands, creating stunning explainers and mind-blowing Music Videos."
- "We're grateful to be working with top brands, production houses, ad agencies and music labels to create unique & fresh moving content."
- "We love what we do and we know that hard work pays off."
- Below: the same "AWARDS & FESTIVALS 🏆" and "PRESS 🚨" lists.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero lemon rises, blurs/stretches at the top edge; small lemon appears top right | Scroll | Verified | scroll-linked (not recorded) |
| 2 | About panel replaces the view | Click "ABOUT" | Unconfirmed | CSS: clip-path 150ms, delay 350ms |
| 3 | Thumbnails blank while loading | Load | Unconfirmed | — |
| 4 | Fades / hovers | Any | Unconfirmed | generic 250ms ease |

## Responsive
Only desktop observed. Below 768px: single-column lists, smaller lemon, project rows stack title over thumbnail.

## What Does Not Exist
No hero headline, no homepage intro paragraph, no copyright line, no prices, no autoplay video, no audio, no cookie banner in the build.

## Build
One self-contained `index.html`, inline CSS/JS, no external assets; lemon and photos as CSS gradients/SVG.

## Verify
Lemon scroll effect works; 12 project rows; 22 awards, 21 press, 5 talks; "ABOUT" opens the dark-olive panel and "×" closes it; "Honoroble" untouched.
