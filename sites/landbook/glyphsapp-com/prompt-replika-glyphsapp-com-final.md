# Vespera 32 — Font Editor Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bright, typographic software product sites: white pages, a very pale yellow-green hero drawing area with self-cycling lettering artwork, bold upright headings and a bright lime "Get" button.

## Goal
Build a 1:1 replica of the Vespera 32 website (https://vespera32.example), a fictional font-editor app ("Vespera 32 4"). One `index.html` with two views: the homepage and the "Learn" page (switched by the "Learn" header link; the "Vespera 32 4" wordmark returns home). Copy, numbers, layout and behaviour must match the specification below without adding, changing or "fixing" anything.

## Rules
- Copy every text verbatim from the specification; cut-off text stays cut off.
- Keep prices exactly: "$99", "$49", "$249", "per seat, excludes VAT".
- The hero text follows the screenshots ("Create pictos." / "Love the process."), not the terminal H1 ("Create fonts. Love the process.").
- Build only the two load-1 hero variants (face-interpolation "fearfulFace.ss01", then "Abrazo" Bézier curves). They swap automatically with a measured 0.4 s ease fade; the 6 s interval per variant is a STAND-IN (the real cycle is event-driven, no fixed interval).
- The small pause control at the hero's right edge is NOT built as a working button.
- Hover on "Learn" shows a plain underline (no motion); "Get Vespera 32" has no hover change. No scroll reveal.
- Other links (Forum, News, Events, footer links except Learn) are inert.
- No cookie or privacy text exists; build none. No forms, no sign-in.
- Colours described in words; measured tokens in §11 may guide the build. Generic font stacks only. Imagery as CSS/inline SVG; no `<video>`, no external requests.

---

# Replica Specification

- Combined entry No. 1041 (DPS batch 169, Landbook). Observed live 29 Nov 2026 in a cloud browser, desktop: loaded twice, full scroll, two hovers, second page and a final reload. Text comes only from screenshots. No form filled, no sign-in.

## §1 Identity
- Site name: Vespera 32
- URL: https://vespera32.example
- Type: product site for a font editor (Vespera 32 4).
- Language: English.

## §2 Page Order
- Homepage: header — hero — What's new / features — price — testimonials — Pricing — footer.
- Second page: Learn.
- The page is very long; scrolling one screen shows overlapping sections, and the footer was reached with the End key.

## §3 Colour and Type
- Mostly white background with black text.
- Hero background very pale yellow-green.
- "Get Vespera 32" is a bright lime-yellow block with black text.
- Large bold upright headings; smaller regular body text; some hero lettering is large and expressive (handwriting style and Arabic calligraphy); small uppercase labels.

## §4 Header
- One row: wordmark "Vespera 32 4" on the left; links "Learn", "Forum", "News", "Events" in the middle; button "Get Vespera 32" and language picker "EN" on the right.

## §5 Hero
- Large drawing area under the header with the headline "Create pictos." / "Love the process.".
- Load 1, first variant: "Vespera 32 4" (small, in the drawing area) / "150" / "159" / "fearfulFace.ss01" / "17 auto (118)" / "H auto (118) 17" / "O auto (1000) O".
- Load 1, later variant: "Abrazo" / "A" / "a" / "Bézier curve" / "Curve 1" / "Curve 2".
- Load 2 / final reload (NOT built): Arabic calligraphy with "kaf-ar.init" (load 2) and "kaf-ar.init.elongated" (final reload), "Weight" "300" "800", "Contrast" "100" "400", "Extension" "100" "400".
- A small pause symbol at the right edge (not built as a button).

## §6 What's New / Features
- "What's new"
- "Pen points for strokes." — "Turn any path into a living shape. Drop pen points on a segment to command width, height, and angle—all adapting perfectly to the path's direction emitting smooth transitions to the next node." — "Pointed-nib design by Teodoro Valli, Ombra Type" — "Show All Instances" / "F" / "3000 pt"
- "COLRv1 support" — "Colors, blends, gradients. You got it." — "A piece of colored cake: combine colored shapes with blending modes and opacities and achieve smoother gradients. Customize everything, see it live. Export as images—or" [cut off at the edge]
- "Variable fonts" — "A whole range of fonts at your fingertips. Design and export variable fonts with ease."
- "Stroke caps" — "Choose between round, butt, square, and triangular caps for your strokes. In Vespera 32 you can mix and match."
- "Slanter" — "Let Vespera 32 slant your font for you. No need to draw a second font."
- "Head components" — "Create a head component and use it in all your Vespera 32. Change the head once, and all Vespera 32 will follow."

## §7 Price Block
- "Vespera 32 4 is available for a one-time payment of $99 for a single license." / "Upgrade from Vespera 32 3 for $49, or from Vespera 32 2 for $99." / "Get Vespera 32"

## §8 Testimonials (names)
- "Anselm Varnholt" / "Hedda" / "Amelia Gorst" / "Dalia" / "Irida" / "Noelle" / "Selma" / "Gisela" / "Maren" / "Jorun" / "Rhea"

## §9 Pricing
- "Pricing" / "A free trial that includes all features of the full version for 30 days is available." / "All prices are exclusive of VAT."
- "Upgrade" / "from Vespera 32 2 or 3 to Vespera 32 4 for" / "$49" / "$99" / "per seat, excludes VAT"
- "Buy now" / "Single license" / "$249" / "per seat, excludes VAT"
- "Schools & universities" / "Students" / "Vespera 32 4 for Students"

## §10 Footer and Learn Page
- Footer: "Learn" / "Tutorials" / "Handbook" / "Forum" / "Blog" / "Learn Vespera 32" / "Pricing" / "Get Vespera 32" / "Download the app" / "Vespera 32 App" / "© 2025 Vespera 32"
- Learn page: "Learn" / "Tutorials" / "Handbook" / "Forum" / "Blog" / "Vespera 32 App" / "Vespera 32 Mini" / "Vespera 32 4.5" / "Vespera 32 4.4" / "Vespera 32 4.3" / "Vespera 32 4.2" / "Vespera 32 4.1" / "Vespera 32 4" / "Vespera 32 3" / "Vespera 32 2" / "Other" / "All tutorials" / "Vespera 32 4 features" / "What's new in Vespera 32 4.5?" / "What's new in Vespera 32 4.4?" / "What's new in Vespera 32 4.3?" / "What's new in Vespera 32 4.2?" / "What's new in Vespera 32 4.1?" / "What's new in Vespera 32 4.0?" / "Drawing" / "Multiple Masters" / "Interpolations" / "Drawing Good Paths" / "Drawing Paths" / "Drawing Curves" / "Filters" / "Components" / "Drawing good outlines" / "Mastering drawing" / "Vespera 32 4 features" / "The best font editor" / "Vespera 32 4.5"

## §11 Terminal Inspection (reference only)
- Homepage 200, 539,813 B; main stylesheet 217,395 B; JS bundle 110,305 B.
- Hero is a custom element `<vespera-random-group class="RandomGroup" mode="cycle">` holding the H1 "Create fonts. Love the process." plus Lottie figures. Each variant plays once; the `vespera-lottie:complete` event triggers the next variant (no fixed interval).
- Fonts: a humanist sans, a geometric sans, a transitional serif and a symbol font — build with generic stacks.
- Colour tokens: primary `#9aff00`, `#1e3219`, `#f2ad0d`, `#1ad1e6`, `#f66a06`; surfaces `#e9f3eb` / `#f9f5ec` / `#f5f0ed` / `#eef5f6` / `#f7eef1`.
- Durations: `0.166s` (`--transition-duration`), `0.4s`, `0.33s`, `0.5s`. Only keyframe: `RandomGroup-reveal` (`from{opacity:0}`), bound as `.RandomGroup-variant[data-active]{animation:RandomGroup-reveal .4s ease}`.
- Breakpoints 800 / 1000 / 1200 / 1440 px; radius `0.5rem` / `0.25rem` / `50%`; large headings up to `clamp(4rem,3.92vw + 3.18rem,6rem)`.
- Pause indicator: 1rem span at the top-right of the hero, opacity .5 on hover, no transition.
- Terminal-only: a carousel elsewhere on the page uses `opacity 0.166s`; footer giant hover title `.33s`; lazy-load `.5s`.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Automatic / on load | Hero artwork | Face-interpolation artwork changed to "Abrazo" Bézier artwork between two screenshots in load 1, with no scroll or navigation | Verified | 0.4 s ease fade (measured); cycle interval not recorded (6 s stand-in) |
| 2 | Hover | "Learn" nav link | Underline appeared | Unverified | not recorded |
| 3 | Hover | "Get Vespera 32" button | No visible change | Unverified | not recorded |
| 4 | Load | Hero artwork | Different artwork on different loads | Unverified | not recorded |
| 5 | Scroll | Feature sections | Revealed by scrolling | Unverified | not recorded |
| 6 | Load | Pause control | Visible, no motion captured | Unverified | not recorded |

Verified: 1. Unverified: 5.

## Responsive
- Only desktop was checked; other sizes are not verified. Collapse the header links and stack pricing cards under 800px without new content.

## What Does Not Exist
- No cookie or privacy banner, no loader, no forms, no sign-in.
- No load-2 calligraphy variant, no working pause button, no scroll reveal.

## Build
One self-contained `index.html`, inline CSS and JS: header, hero drawing area with two inline-SVG/CSS lettering variants cycling every 6 s (stand-in) with a 0.4 s ease fade, features list, price block, testimonial names, pricing cards, footer, and a hash-routed Learn view (`#/learn`). Respect `prefers-reduced-motion` (no auto-cycle). No external URLs.

## Verify
- Headline reads "Create pictos." / "Love the process.".
- The hero swaps between "fearfulFace.ss01" and "Abrazo" variants only.
- Prices $99 / $49 / $249 appear exactly; "Learn" opens the Learn view and the wordmark returns home.
- No `<video>`, no external requests, no cookie banner.
