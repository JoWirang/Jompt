# Sora Takahashi Craft — Experimental Retro-TV Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds experimental full-screen portfolios: a retro TV hero over a huge draggable, zoomable project board with keyboard shortcuts.

## Goal
Build a 1:1 replica of the Sora Takahashi Craft portfolio (fictional, https://soratakahashicraft.example): a senior product designer (B2B SaaS, AI, fintech). One `index.html`: a full-screen board (not a scrolling page) with the TV hero, project canvas, HELP overlay and contact. English copy verbatim.

## Rules
- Copy text verbatim. Do not invent project details beyond names and filters; projects with unrecorded content show only a marker.
- Colour and type in words only: pitch-black background, bright yellow accent (name in the hero, yellow eye logo, "?" button), green diamond "OPEN TO WORK" sticker, one purple project card peeking from the right edge, monochrome cartoon on the TV, white text. Rounded geometric sans for UI and the project list; hero text all caps. Generic font stacks only.
- The page opens straight to a usable hero (no black screen, no preloader). No `<video>`, no external resources, no forms, no cookie banner.
- TV effects (scan lines, vignette, chromatic fringing) must have a static reduced-motion mode.

---

# Replica Specification

## §1 Identity
Sora Takahashi Craft, senior product designer portfolio. OnePageLove gallery. Language English. Desktop observed only.

## §2 Board
Full-screen board that pans (drag, arrow keys) and zooms (wheel, "0%" / "100%" controls). Wheel does not scroll a page. Top bar, yellow "?" button top left, "Open to work" and bottom controls stay fixed.

## §3 TV hero
Retro TV filling the view: scan lines, vignette, chromatic-aberration fringing at the edges, small static glitch squares at left and right. Monochrome cartoon (a character at a computer). Text: "HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER" (name in yellow); "Sora Takahashi Craft — SENIOR PRODUCT DESIGNER"; "12+ years experience — B2B SaaS, AI & fintech"; "120+ Projects — 32 Happy Clients". A "MENU" panel and channel controls; clicking the TV changes the channel. Art by @soratakahashicraft.

## §4 OPEN TO WORK badge
Green diamond bottom right: "OPEN TO WORK Let's Talk"; on hover "SAY HELLO On LinkedIn".

## §5 HELP overlay
Opened by "?" (open by default on first visit), closed by "CLOSE": yellow bar "000 — HELP", "THE BOARD IS ALIVE. — Clicking …", "THE BOARD IS HUGE", "ZOOM IN AND OUT", "SINGLE-KEY SHORTCUTS ON", "Wheel zooms, Drag pans, arrows pan, shortcuts on, Help: keys and gestures", plus "A project needs love, not just logic." / "Open to Work".

## §6 Project canvas
About 45 project cards; recorded names: NUTBUSH, GUMM, QORP, TANK, BUG, Nordline, Pocketwire Wallet, Pocketwire Gifts, Paygate One, Coinwire Daily, Kitsune AI, MapTwo; "Bankr", "Yeet" and "Vault" locked with "Request access". Filters "All / Design / Motion / 3D / Code / AI"; sorting "Newest / Oldest / A–Z / Z–A"; "Single-key shortcuts On / Help keys & gestures"; "R" = Random project. Default view shows 6–8 cards and a "Drag to explore" hint.

## §7 Contact
"hello@soratakahashicraft.example"; social: LinkedIn, Instagram, Dribbble, Behance, Telegram, Product Hunt, GitHub, CodePen, X, Threads, YouTube (no URLs recorded).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Immediate usable hero | Load | No preloader | Verified |
| 2 | No idle motion | Idle | Static frame | Verified |
| 3 | Pan with arrows | ArrowDown/Up | Board moves | Verified |
| 4 | Badge hover | Hover | Text swaps | Verified |
| 5 | HELP open/close | Click "?" / CLOSE | Overlay toggles | Verified |
| 6 | Drag pan, wheel zoom, filters, sort, R shortcut, TV channel | Various | Per Help text | Not verified |

## Responsive
Desktop only observed; on small screens the board stays full-screen and pannable by touch.

## What Does Not Exist
No scrolling sections, forms, CTA on the TV, pop-ups, cookie banner, newsletter, login, prices, video, audio or theme toggle.

## Build
One self-contained `index.html`, inline CSS and JS, CSS-drawn TV and cards, generic font stacks.

## Verify
Hero visible on first paint; "?" toggles HELP; drag/arrows pan; wheel and zoom buttons zoom; filters and sorting reorder cards; reduced motion removes fringing and flicker.
