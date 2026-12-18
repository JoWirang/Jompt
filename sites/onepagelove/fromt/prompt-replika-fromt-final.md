# Vespera 36 — Local Font Preview Tool Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds small product landing pages exactly as observed, copying text verbatim and inventing nothing.

## Goal
Build a 1:1 replica of Vespera 36 (vespera36.example), a fictional local-first utility to preview, shortlist, pair and export fonts already installed on the user's computer. One `index.html` with the landing (header, scroll-driven hero card stack), a left "About" side panel, a "What's new" changelog overlay and a Privacy view (`#/privacy`).

## Rules
- Copy text verbatim; keep capitals and punctuation as written.
- Only the Price row of the comparison table and the answer "Nothing." were read; other table cells use plain check/cross marks and other FAQ answers stay closed and empty.
- "Show my fonts" does nothing beyond a short note (local font access was never requested).
- No loader, video, marquee, counter, autoplay, cookie banner or pop-up.
- White page, near-black text and cards, grey secondary text, light grey panels, blue links. Generic font stacks; zero images.

---

# Replica Specification

## §1 Identity
Name "Vespera 36"; title "Vespera 36 — Preview your local fonts"; site type: font tool landing (Tech & SaaS). Observed 26 Nov 2026. Sub-paths /pricing, /about, /blog, /contact, /careers serve the same landing.

## §2 Header
Left to right: "About" (opens side panel), "Vespera 36" logo, "EN", "RU".

## §3 Hero
- H1 "Pick the voice for your project", split in two halves around the card stack.
- Subtext "A fast way to preview and compare the fonts already on your computer, and send the best ones to Framewise"; "No sign-up. No uploads."; button "Show my fonts".
- Scroll/drag-driven stack of four cards with dot navigation:
  - Browse — "Browse installed fonts with live text and sizes"; "Font pairs"
  - Shortlist — "Save the fonts you like and compare them side by side"
  - Study — "Put two fonts together and check they behave as a pair"; "Open the pair board"
  - Export — "Send a shortlist to Framewise or save it as SVG or PDF"; "Framewise plugin — coming soon"

## §4 Side panel — About
"Vespera 36 is a small local-first utility. It reads the fonts installed on your computer and helps you pick the right ones for a project — without uploading anything, creating an account or installing an app." Closed with "X".

## §5 Side panel — WHAT'S DIFFERENT
Table columns "Vespera 36", "Typemark", "Managers"; rows "Sees local fonts", "Live preview text", "Shortlist", "Font pairs", "Framewise sync", "Price". Price row: "Free" / "Free + Pro" / "Free–$59".

## §6 Side panel — FAQ
"Do my fonts leave my computer?"; "Which formats can I preview?"; "How does Framewise sync work?"; "What does it cost?" (answer "Nothing."); "Why can't I see all my fonts?"; "Does it work on Linux?"; "Can I use it in another language?"

## §7 Side panel — Feedback form and footer
"Share a problem or an idea"; "What is it about" with "Bug" / "Idea"; textarea "What happened, and what did you expect instead?"; "Email for a reply, optional"; "Send" (disabled while the message is empty); "Page address and browser are attached". Footer: "© 9pines . 2026", "What's new", "Privacy", "EN", "RU".

## §8 What's new overlay
H1 "What's new"; "How Vespera 36 is growing: new features, improvements and honest notes from under the hood. Big strokes, not every commit." 15 dated entries 12 Aug–4 Nov 2026 tagged "New", "Improved", "Fixed", "Explained"; recorded examples: 4 Nov 2026 "Font pairs", "A quieter compare page"; 15 Sep 2026 "A shortlist you can send". Closed with "X".

## §9 Privacy view
H1 "Privacy"; "Updated 4 November 2026"; "Vespera 36 runs in your browser. Font files never leave your computer. There are no accounts, no cookies and no ad trackers."

## §8A Motion Table
| # | Movement | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Hero cards rotate Browse → Shortlist → Study → Export (tilt/scale/fade) | Scroll / drag | in 0.48s cubic-bezier(.32,.72,0,1); out 0.48s cubic-bezier(.4,0,.2,1) | Verified |
| 2 | H1 halves slide ±88px and fade | Scroll / drag | 0.98s cubic-bezier(.16,1,.3,1), delay 0.1s + 380ms | Verified |
| 3 | Dot indicator follows active card | Scroll / drag | not recorded | Verified |
| 4 | About side panel opens | Click | not recorded (build 0.4s) | Verified |
| 5 | What's new overlay opens | Click | not recorded (build 0.3s) | Verified |
| 6 | Loader, video, marquee, counter, autoplay, cookie banner | — | — | Not on site |

All motion off under `prefers-reduced-motion`.

## Responsive
Desktop observed. Under 1024px the H1 animation uses 0.86s; build stacks H1 halves above and below the card.

## What Does Not Exist
Pricing, blog, contact or careers pages; images; video; loader; cookie banner; autoplay.

## Build
One self-contained `index.html`; inline CSS/JS; card stack driven by wheel and drag; hash route for Privacy; no external requests.

## Verify
- Wheel/drag cycles four cards and dots; About panel and What's new overlay open and close.
- "Send" stays disabled with an empty message.
- No external URLs or media tags.
