# Mateo Cruz North — Personal Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, editorial personal portfolios: a pale off-white canvas, a huge friendly headline, four full-height character portraits with coloured script stickers, a custom black dot cursor that morphs into labelled pills, and a compact experience list.

## Goal
Build a 1:1 replica of the portfolio of Mateo Cruz North, a fictional designer who calls themself "a serial design role switcher". One `index.html` with the home page and a second view "Writing" (hash route `#/writing`). English copy verbatim.

## Rules
- Copy text verbatim, including the mixed dash styles "2025 - 2026" (hyphen) and "2022 — 2025" (em dash), the "@" in job titles, "Shrtcts" and the arrows "→", "↗" and "+".
- Keep numbers exactly: "12+ years", "30k+ pages", "2025 - 2026", "2022 — 2025", "© 2026".
- The page shows ONE persona set: Builder / Explorer / Mentor / Co-Chef. The first-load set (Founder / Explorer / Teacher / Co-Chef with pill nameplates) is documented only; the sticker labels "Builder" and "Mentor" are script stickers that glue onto the Founder and Teacher cards after mount. There is no random or per-load persona switch.
- Custom cursor (fine pointers only): an 18px solid black circle that follows the pointer directly (no lerp) and morphs into a labelled pill on card hover: Builder "Check my app" (#FFAC4C bg, #490000 text), Explorer "Check my work" (#FBFF00 / #283c26), Mentor "Know more" (#FF5F90 / #120016), Co-Chef "Current position" (#00197C / #ced0ff). Labels for Builder and Mentor come from code, not screenshots.
- The coloured oval under the figures' feet seen on hover has no code counterpart: do not build it.
- Navigation renders as plain small-caps text links (the later state), not pills.
- No cookie banner, no form, no login exists. The article list on Writing never appeared: do not invent one.
- Colours: page `#f0f0f1`, ink `#120016`, green availability dot `#3ecf6e`, sticker colours orange `#FFAC4C`, yellow `#FBFF00`, pink `#FF5F90`, deep blue `#00197C`. Fonts: a clean sans for body, a grotesque display sans for headings, a handwritten script for stickers — use generic stacks only.
- Portrait photos and the feet/shoes strip are rendered as labelled gradient placeholders (no external images, no `<video>`).

---

# Replica Specification

## §1 Identity
- Name: Mateo Cruz North (personal portfolio).
- Type: single-page designer portfolio with an experiences anchor and a Writing page.
- Language: English. No login.
- Order: navigation — headline — "PICK YOUR Mateo Cruz North" button — four portraits — experiences heading — two jobs — "EXPLORE MORE +" — footer — full-width feet/shoes photo strip.

## §2 Navigation
Fixed bar with a light blurred background (`#f0f0f1` at ~85% opacity, blur 10px): left "MATEO CRUZ NORTH"; then "AVAILABLE FOR PROJECTS IN JUNE" with a small pulsing green dot (pulse 2s infinite); right "EXPERIENCES" (anchor that scrolls to the experiences heading, URL unchanged), "WRITINGS", "CONTACT". 13px, uppercase, letter-spacing .12em; hover lowers opacity to .5 over .2s. Under 800px the links hide behind a hamburger.

## §3 Hero
- H1 centred, two lines: "Hi, I'm Mateo Cruz North," / "a serial design role switcher" (size `clamp(28px,3.4vw,48px)`, fades up from y 30px over .9s).
- Oval outline button below: "PICK YOUR Mateo Cruz North", with two hand-drawn black SVG ellipses drawn around it (stroke-dashoffset .8s ease-out after 1.6s and 1.75s).

## §4 Four portraits
Four tall portrait cards side by side, rising in with a .15s stagger:
1. "Builder" — orange script sticker; orange hard hat, high-visibility vest, rolled blueprints.
2. "Explorer" — yellow script sticker; white lab coat, goggles, flask and test tubes.
3. "Mentor" — pink script sticker; straw hat, pink shirt, denim apron, flowers and a watering can.
4. "Co-Chef" — blue script sticker; tall chef's hat, black chef jacket, holding a pot.
Stickers glue on after mount (delays 600 / 780 / 960 / 1140 ms, .9s glue). On card hover the sticker rotates +8° (.35s) and the cursor morphs into that card's pill.

## §5 Experiences
- Heading (anchor target of EXPERIENCES), two lines: "12+ years of design," / "translated from LinkedIn into English" (fades up from y 20px over .8s when it enters view).
- Job 1: "2025 - 2026" — "Growth Design Team Lead @ Lumen Health" — "Running the growth design team — basically everything that happens before you actually use the product. Acquisition, landing pages, the "ooh interesting" moment, the "okay, sign me up" moment. Hiring people braver than me and trying to keep the bar embarrassingly high." — tags "LEADERSHIP", "GROWTH DESIGN", "ACQUISITION", "HIRING".
- Job 2: "2022 — 2025" — "Staff Designer @ Faraway Inc." — "Built two design systems from scratch — one for the website, one for the brand — and scaled them across 30k+ pages to finally unify the experience. Snuck AI workflows into the team kitchen (Chatterly, Dreamframe, Quillcode) and made sales decks people didn't hate." — tags "DESIGN SYSTEMS", "BRAND SYSTEMS", "SCALE", "AI WORKFLOWS".
- Button "EXPLORE MORE +" (in the source it reveals two more jobs that were never seen; do not invent them).

## §6 Footer
- Top row: "MATEO CRUZ NORTH" and pill "SUBSCRIBE TO MY NEWSLETTER →".
- Columns: "EXPERIMENTS" — "Typewell Space", "The Plate", "Sunset Unplug", "Wine Tints", "Shrtcts"; "PROJECTS" — "Kestrel ↗", "Experiences", "Writings"; "ELSEWHERE" — "LinkedIn", "Behance", "GitHub", "Substack", "Instagram"; "CONTACT" — "Send a message", "© 2026 Mateo Cruz North".
- Bottom: a full-width strip of many pairs of legs and shoes cut at the knee (white boots, sandals, black boots, pink flats, neon trainers, cowboy boots, duck socks, black flats, hiking boots, red trainers, brown boots, white trainers, black Mary Janes).

## §7 Writing view (`#/writing`)
Light grey background; grey heading "Turns out," / "I also write sometimes"; a large empty area; the same footer. No article list.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Timing |
|---|---|---|---|---|---|
| 1 | Scroll into view | Experiences heading | Fades up (first line looked pale mid-transition) | Not verified | .8s, ease [.2,.8,.2,1], once |
| 2 | Card hover | Portrait card | Cursor morphs into a coloured CTA pill; sticker rotates +8° | Not verified | Pill .32s cubic-bezier(.2,.85,.3,1.1); sticker .35s |
| 3 | After mount | Script stickers | Glue onto cards (Founder→Builder, Teacher→Mentor) | Not verified | 600/780/960/1140 ms + .9s |
| 4 | Load | Writing article list | Never rendered | Not verified | — |
| 5 | Pointer move | Black 18px circle | Follows pointer directly | Not verified | rAF, no easing |
| 6 | Load | Navigation | Pill buttons on first load, plain text afterwards | Not verified | Hover opacity .2s |

## Responsive
Only desktop was observed. Under 800px hide the nav links (hamburger), cards become 42vw wide in a horizontal scroll row, footer columns wrap. Touch devices keep the normal cursor.

## What Does Not Exist
Cookie banner, forms, login, the coloured hover ovals, an article list on Writing, the extra jobs behind "EXPLORE MORE +", a random persona switcher.

## Build
One `index.html`, inline CSS and JS: hash routing for `#/writing`, the custom cursor (mousemove + requestAnimationFrame, only on `(hover:hover) and (pointer:fine)`), CSS gradient portraits with inline SVG stickers, IntersectionObserver fade-ups. Respect `prefers-reduced-motion` (no fades, no glue, cursor still works). No external requests.

## Verify
- Four cards Builder / Explorer / Mentor / Co-Chef with coloured script stickers; hovering each turns the cursor into its pill.
- Experiences shows the two jobs verbatim with mixed dash styles; "EXPERIENCES" scrolls to it.
- `#/writing` shows only the heading, empty space and footer; no `<video>`, no external requests.
