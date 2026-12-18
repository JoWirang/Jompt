# Camber Design Craft — Advertising & Branding Agency 50th Anniversary Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful Japanese agency sites: a white page, a thin grotesk sans, a live clock in the header, a pink balloon character and a big masked "50" intro.

## Goal
Build a 1:1 replica of the Camber Design Craft site, a fictional advertising and branding agency celebrating its 50th year. One `index.html` with two views: the home page and "What We Do" (hash route `#/whatwedo`). Copy is Japanese and English, verbatim.

## Rules
- Copy every quoted string verbatim, Japanese included.
- PARTIAL source: below the header area the home page rendered blank white in the observing browser. Build only the header, intro, the bottom strip and the grey showreel area; do not invent Works, Identity or footer content.
- The live clock top right shows HH:MM:SS and ticks every 1000ms (local time; the raw HTML starts at "00:00:00").
- Intro: a large "50" built from two stacked SVG layers (grey #d9dbda and blue #000096), each revealed by a radial mask animation of 1s cubic-bezier(.25,.46,.45,.94); the blue layer starts 0.35s later. Logo paths rise with transform 1s cubic-bezier(.165,.84,.44,1), staggered 1.42s to 1s.
- The bottom strip "Communication. Brand. Contents." reveals once (transform 1s cubic-bezier(.165,.84,.44,1)) and does not loop.
- The showreel is a labelled grey area; no `<video>` and no playback.
- Hover on the logo and "What We Do" shows no visible change.
- Colours: --black #1C1C1C, --white #FCFEFE, --pearl-gray #F6F6F6, --light-gray #E9E9E9, logo blue #17288B, pink for "URAMACHI" and the balloon, pale turquoise accent on What We Do. Fonts: a grotesk sans, Times-style serif for dots/accents, a Japanese gothic; generic stacks only.
- No cookie banner, no pop-up, no chat widget.

---

# Replica Specification

## §1 Identity / header
- Blue site name "Camber Design Craft" top left.
- Menu: "Top", "What We Do", "Works", "Identity", "Company", "News", "Contact", "Camber Design Craft 50th", "URAMACHI" (pink).
- Top right: "港町, 北都" and the live clock. A pink balloon character floats top right.

## §2 Intro (home)
- Masked "50" intro logo (416.7 × 244.8px on desktop).
- Large Japanese lines: "こんにちは、港町カンバーです。" and "50thサイトできました。".

## §3 Showreel
- Grey video area below the intro, labelled as a showreel, not playing.

## §4 Bottom strip
- Full-width strip at the bottom edge repeating "Communication. Brand. Contents."; font-size max(6.666667vw, 6rem), letter-spacing -.14rem.

## §5 What We Do view (#/whatwedo)
- "私たちができること", large display "What We Do.".
- "愛されるブランドを カルチャー視点でつくる。"
- "広告やコンテンツを中心に、戦略から実装まで。私たちは、ブランドと人のあいだに、長くつづく関係をデザインします。"
- Heading "Brand." with an image (turquoise car illustration placeholder).
- List: "Strategy", "Brand Building", "Contents", "Media / Promotion", "Global", "50th". The same clock top right.

## §8A Motion Table
| # | Trigger | Element | Animation | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Auto | Clock | ticks HH:MM:SS | 1s interval | Verified |
| 2 | Load | "50" intro | two-layer mask reveal | 1s cubic-bezier(.25,.46,.45,.94), blue delay .35s | Verified |
| 3 | Self | Bottom strip | no movement seen over 6s | not recorded | Unverified |
| 4 | Hover | Logo, "What We Do" | no visible change | not recorded | Unverified |
| 5 | Self | Showreel | not playing | not recorded | Unverified |
| 6 | Scroll | Content below header | blank, no reveal | not recorded | Unverified |

## Responsive
Desktop only was observed. Breakpoints in source: 767px, 944px, 1200px. Under 767px the menu hides behind a button and the strip uses 12.8vw.

## What Does Not Exist
Works list, Identity, footer, Privacy Policy and Information Security Policy links (not seen); cookie banner; chat.

## Build
One self-contained `index.html`, inline CSS/JS, inline SVG for the "50" and the balloon, hash routing, prefers-reduced-motion skips the mask reveal and shows the finished state.

## Verify
- The clock ticks once per second.
- "What We Do" opens the second view; "Top" returns home.
