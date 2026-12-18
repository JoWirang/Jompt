# Harbor Craft 56 — Anime-Styled Personal Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds cinematic one-page portfolios: a deep blue canvas, cream panels, gold ginkgo leaves, Japanese display characters, a boot loader, a pinned hero, a scroll-driven horizontal gallery and playful AI-companion widgets.

## Goal
Build a 1:1 replica of the Harbor Craft 56 portfolio of KAITO REVEL, a fictional "AI ENGINEER & FULL-STACK DEVELOPER". One `index.html` with the full homepage. The source sub-paths `/pricing`, `/about`, `/blog`, `/contact`, `/careers` simply show the same homepage hero (no 404, no distinct content) — build them as hash routes that show the hero with a small note "no distinct page content". Tab title on every view: "Harbor Craft 56". English copy verbatim (Japanese characters kept).

## Rules
- Copy text verbatim, including "BACK TO TOP ↑ ↑" (two arrows), "Available for freelance and For Hire." (capital F), "/ DESIGN / USABILITY / CREATIVITY /", "創造", "SOUZOU", "研 LAB", "展示", "Koujitsu ~".
- Two H1s on the homepage: "KAITO REVEL" and "INFRASTRUCTURE".
- Chapter words (ABOUT, DEVELOPER, CREATOR, INNOVATOR, FUSION, Harbor Craft 56, AI ART) were listing-only: render them as plain text, not headings. Supporting paragraphs were not readable: summarise, never quote invented copy.
- Gallery follows the visual order (LYRA AI first) and moves horizontally while the page scrolls vertically.
- No prices, testimonials, street address or phone. No modal, pop-up, cookie banner or sign-in wall.
- The source has a background `<video>` in raw HTML that never rendered in the browser: do not build it; no `<video>`/`<audio>` tags at all. The anime illustration and Mochi scene are CSS/SVG placeholders.
- Colours: deep blue `#0e2a5c` background, light cream text `#f5f1e6`, gold `#d4a017`, cream gallery panels `#f2ede3`. Fonts: a grotesque sans for UI, a Japanese sans and serif for kanji, a script face for small flourishes — generic stacks only.

---

# Replica Specification

## §1 Identity
- Name: Harbor Craft 56 — personal portfolio of KAITO REVEL ("AGE 23").
- Type: one-page developer portfolio with a loader, pinned hero, horizontal gallery, interactive AI companion "Mochi", infrastructure modules, contact form and footer.

## §2 Loader
Full-screen blue overlay on every load: "Harbor Craft 56", "INITIALIZE SYSTEM" and a percentage climbing to "100%", then it fades away on its own (duration not measured; keep it short, about 1.5s).

## §3 Hero (pinned for roughly the first two screens of scroll)
- Illustration: anime character with dark blue hair and glasses, patterned clothing, blue panels and gold ginkgo leaves.
- Large white "創造" at the right with vertical "SOUZOU" beside it.
- H1 "KAITO REVEL"; "AI ENGINEER & FULL-STACK DEVELOPER"; "hello@harborcraft56.example"; "github.example/harborcraft56"; "AGE 23"; "/ DESIGN / USABILITY / CREATIVITY /".
- "SCROLL" at bottom centre with a dropping line (2s loop); floating button "研 LAB" bottom right with a soft glow (2.6s, delay .6s).

## §4 Chapters (plain text)
"ABOUT", "DEVELOPER", "CREATOR", "INNOVATOR", "FUSION", "Harbor Craft 56", "AI ART", plus a short developer summary (paraphrased: builds AI products and full-stack web experiences that blend design and engineering). Followed by a pale empty transition panel and one full screen of ginkgo leaves without text.

## §5 CRYSTALLIZE GALLERY 展示
Six H3 cards in visual order, moving horizontally with vertical scroll:
1. "LYRA AI"
2. "SAKURA AI"
3. "LYRA.LIFE" — small text "We are coming to GDX"
4. "NINEFOLD LABS"
5. "MULTIVERSE"
6. "NOCTURNE"
A pale empty area follows the gallery.

## §6 INTERACTIVE MOCHI AI
- H2 "INTERACTIVE MOCHI AI". Mochi is an interactive AI companion that greets visitors and offers a conversation (summary).
- Chat block fades in (.5s): "AURAL LINK ESTABLISHED", typing dots (1.4s bounce), an "AMBIENCE" control with bouncing audio bars (1s alternate), and a rotating cursor text ring (10s).
- The scene shifts from a faint background to a room with Mochi at a desk.

## §7 INFRASTRUCTURE
H1 "INFRASTRUCTURE" with three H3 modules: "MOD.01 CREATIVE FRONTEND", "MOD.02 AI & COGNITIVE SYSTEMS", "MOD.03 PRODUCT INFRASTRUCTURE" (supporting text summarised).

## §8 START A PROJECT
H2 "START A PROJECT"; "Let's create something beautiful together."; fields "NAME", "EMAIL", "MESSAGE"; button "TRANSMIT" (display only).

## §9 Footer
H2 "STATUS" — "Based in Westmark." / "Available for freelance and For Hire."; "FEATURED ON PAGE GALLERY" with a pulsing dot (2s); "Koujitsu ~"; H4 "SOCIALS" — "LinkedIn", "GitHub"; H4 "EXPERIMENTS" — "Harbor Craft 56 Lab"; giant "Harbor Craft 56"; "© 2026 ALL RIGHTS RESERVED."; "DESIGNED & ENGINEERED IN THE DIGITAL REALM."; "BACK TO TOP ↑ ↑".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Loader percentage climbs, overlay disappears | not measured | not measured | Verified |
| 2 | Hero SCROLL line (dropLine) | 2s infinite | cubic-bezier(.77,0,.175,1) | Verified |
| 3 | Scroll indicator pulse | 2s infinite | ease | Verified |
| 4 | LAB button glow | 2.6s infinite, delay .6s | ease-out | Verified |
| 5 | Mochi chat fade-in | .5s forwards | ease-out | Verified |
| 6 | Rotating cursor text | 10s infinite | linear | Verified |
| 7 | Typing dots | 1.4s infinite both | ease-in-out | Verified |
| 8 | AMBIENCE audio bars | 1s infinite alternate | ease-in-out | Verified |
| 9 | Gallery-badge dot pulse | 2s infinite | ease | Verified |
| 10 | Gallery moves horizontally on vertical scroll | tied to scroll | — | Verified |
Other measured transitions: most common .3s ease; clip-path reveals .7s / 1.1s cubic-bezier(.77,0,.18,1); opacity/transform .6s cubic-bezier(.25,1,.5,1).

## Responsive
Gallery cards: 1 column on phones, 2 at 768px, 3 at 1024px when not in horizontal-scroll mode (replica choice). Under 768px disable the pinned hero and horizontal scroll and stack everything.

## What Does Not Exist
Prices, testimonials, address, phone, modals, pop-ups, cookie banner, sign-in, distinct sub-pages, rendered video.

## Build
One `index.html` with inline CSS and JS: loader overlay, sticky hero, sticky horizontal gallery track translated from vertical scroll, CSS keyframes listed above, hash routes for the sub-paths. Respect `prefers-reduced-motion` (skip loader, no pinning or horizontal translation, static dots). No external requests.

## Verify
- Loader shows "INITIALIZE SYSTEM" and reaches "100%" then disappears.
- Two H1s ("KAITO REVEL", "INFRASTRUCTURE"); gallery order LYRA AI → NOCTURNE moving sideways while scrolling.
- `#/about` shows only the hero plus the note; no `<video>`, no external requests.
