# Beacon Labs 84 — One-Screen Album Player Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal one-screen music pages with a large album cover, a sliding CD and a horizontal track timeline.

## Goal
Build a 1:1 replica of the Beacon Labs 84 page (fictional, https://beaconlabs84.example): an artist's album player page. One `index.html`, a single non-scrolling screen. English copy verbatim. Every sub-path redirects to this page.

## Rules
- Copy text verbatim. Build NO headings at all (no h1/h2/h3): all text is plain text.
- No audio embeds or iframes: the player area is a labelled panel; controls only change visual state. No `<video>` or `<audio>`, no external resources.
- No prices, products, testimonials, stats, menu, email, address or phone.
- Colour and type in words only: white page, dark navy handwritten wordmark, black text, a large album-cover placeholder with a CD peeking out, outlined active track. Generic font stacks (a handwritten cursive for the wordmark, neutral sans elsewhere).
- Page cannot scroll (user-select none). Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Beacon Labs 84, single-screen album/music player page. OnePageLove gallery.

## §2 Top
Handwritten wordmark "Beacon Labs 84" (plain text) and a pill "Open in Streamify".

## §3 Player
Large album-cover panel with a CD that slides out from behind it (transform 0.8s cubic-bezier(.4,0,.2,1)). Below: "Beacon Labs 84" (small grey), "Hypnotized" (bold), controls previous / play / next.

## §4 Track timeline
14 track thumbnails in a horizontal row: "Hypnotized" (first, outlined/active), "So Long", "Moving On", "Alive", "Every Part of Me", "Isolation", "Escape", "Don't Stop", "Sunshine", "A Little Bit", "Letting Go", "Reminiscence", "Longing For You", "What Is Life". Labels "Aug 25", "<< scroll timeline >>>", "2026". Nav items widen on hover/focus (6em → 7em/8em, 0.5s cubic-bezier(.16,1,.3,1)).

## §5 Footer note
"Made in Sitecraft".

## §8A Motion Table
| # | Motion | Timing | Status |
|---|---|---|---|
| 1 | CD slide | 0.8s cubic-bezier(.4,0,.2,1) | Verified |
| 2 | Width on hover/focus | 0.5s cubic-bezier(.16,1,.3,1) | Verified |
| 3 | Transform/opacity | 0.5s cubic-bezier(.16,1,.3,1) | Verified |
| 4 | Idle motion | None (static screenshots) | Verified |
| 5 | Audio playback | Not played | Not verified |

## Responsive
Breakpoints 991/767/479px: cover shrinks, timeline scrolls horizontally, still one screen.

## What Does Not Exist
No headings, no embeds, no menu, no contact details, no scrolling.

## Build
One self-contained `index.html`, inline CSS and JS, CSS placeholders, generic font stacks.

## Verify
No heading tags; selecting a track outlines it and updates the title; play toggles; CD slides; page does not scroll.
