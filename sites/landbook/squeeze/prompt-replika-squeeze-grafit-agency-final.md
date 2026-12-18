# PixelDrift Studio — macOS Compression App Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer rebuilding the PixelDrift Studio landing page (a macOS video and image compression app) exactly 1:1 as observed on 26 Nov 2026.

## Goal
One self-contained index.html: the single-page landing site plus a short second view for the studio's agency page (opened from the footer credit). Build only from this specification.

## Rules
1. Copy text verbatim, including the original typos "fileand", "Saveonly" and "tools,no" — do not fix them.
2. Do not change numbers. The homepage shows "30+ minutes", "< 3 minutes", "14 days", "30 days", "macOS 12 or later". No price appears on the homepage — never show one.
3. Add nothing: no extra sections, buttons, forms, cookie banner, newsletter, marquee or badges.
4. FAQ is a numbered single-open accordion; item 01 open by default.
5. Download buttons do not start a download (flow not observed): show an honest note.
6. Photos become described CSS panels; no `<video>`, no external assets, generic font stacks only. Colours are described in words in the source; no hex values were published.

---

# Replica Specification

## §1 Identity
- PixelDrift Studio — https://pixeldriftstudio.example. Tab title "PixelDrift Studio – Video & Image Compression for macOS". English. Desktop observed only.

## §2 Look
- Hero: full-bleed photo of furry, grassy rolling hills in teal, purple and orange under a dark blue-grey sky, a translucent blue retro all-in-one desktop at bottom centre.
- Accent: bright lime-yellow highlight blocks behind key words; a pixel serif for highlighted words; sans body.

## §3 Header
- Over the hero. Logo "PixelDrift Studio" (white squeezed-square mark + white wordmark); anchor links "Old vs new", "Features", "About", "FAQ"; white pill "Get the app".

## §4 Hero
- "Stop compressing like it's 1996" — "1996" in pixel serif on a lime-yellow block.
- "Drop any file into PixelDrift Studio and get it web-ready in seconds — smaller, sharper, and ready to share. No subscriptions, no uploads, no compromise."
- White pill "Get the app" with a black square download icon. Blur-to-sharp fade-in on load (850ms cubic-bezier(.23,1,.32,1)).

## §5 Your workflow is broken
- Black background. "Your workflow is broken, so we fixed it" — second line black on lime highlight; letters scramble/distort into place on scroll.
- Two-column grid, four numbered features with image left and text right:
  - "01 Drop any file" — "Just drag and drop any fileand get it web-ready in seconds. No menus, no settings to fiddle with — PixelDrift Studio handles it all."
  - "02 See the difference" — "Compare your original and compressed files side by side. See exactly what you're saving — in quality and file size — before you commit."
  - "03 Save only when you're happy" — "Saveonly when you're happy with the result. No forced saves, no accidental overwrites. You're always in control."
  - "04 Replace your toolbox" — "One app replaces ClipBrake, PicTrim, ShrinkPNG, and all the other tools you've been juggling. No extra tools,no extra costs."
- "Drop a file to see it shrink" above a Before / After comparison with a drag handle (drag not tested).

## §6 Old vs new
- Sticky left nav ("Old vs new" active black with down arrow; "Features", "About", "FAQ" grey), highlights the visible section (500ms cubic-bezier(.175,.885,.32,1.275)).
- Grey card "Without PixelDrift Studio": red X items "Multiple apps", "30+ minutes", "Clunky workflows".
- Card "With PixelDrift Studio" (label on lime highlight): green check items "1 app", "< 3 minutes", "Simple & fast".

## §7 About
- "Made for people who hate waiting."
- "We built PixelDrift Studio because we were tired of waiting for files to compress. We wanted something fast, simple, and beautiful — so we made it. PixelDrift Studio is made by PixelDrift Studio, a design and development studio that builds tools for the web."
- Portrait photo panel; labels "Made by PixelDrift Studio", "For macOS".

## §8 FAQ — Questions & answers
- "answers" on lime highlight. Open number turns lime, chevron flips.
- "01 What formats does PixelDrift Studio support?" — "PixelDrift Studio supports all major video and image formats, including MP4, MOV, WebM, JPG, PNG, WebP, and AVIF."
- "02 Does PixelDrift Studio upload my files?" — "No. PixelDrift Studio works entirely on your Mac. Your files never leave your computer."
- "03 Is there a free trial?" — "Yes. You can try PixelDrift Studio for free for 14 days. No credit card required."
- "04 Does it work on Apple Silicon?" — "Yes. PixelDrift Studio is optimized for Apple Silicon and works on Intel Macs too."
- "05 Can I get a refund?" — "Yes. If PixelDrift Studio isn't for you, we'll refund you within 30 days. No questions asked."

## §9 Download CTA
- Same hills photo. "Get PixelDrift Studio" ("Get" pixel serif; name black serif on lime). "One-time purchase. Yours forever."
- White pill "Download PixelDrift Studio for macOS"; "macOS 12 or later · Apple Silicon & Intel"; a laptop showing the app on the hills.
- "Made with ♡ by PixelDrift Studio" opens the agency view.

## §10 Second View — Agency page (brief)
- Black theme. Nav "Services ▾", "Our Work ▾", "Company ▾", "Resources ▾", glowing-dot label "AVAILABLE FOR Q4", white pill "Let's talk growth".
- "GROWTH DESIGN AND DEVELOPMENT FOR B2B TECH" / "Growth design for category leaders. We help B2B tech companies turn their website into their best salesperson."

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero headline + button | Blur-to-sharp fade-in | VERIFIED | 850ms cubic-bezier(.23,1,.32,1) |
| 2 | Scroll | Workflow heading | Letter scramble/distort-in | VERIFIED | not recorded |
| 3 | Scroll | Section content | Fade in | VERIFIED | not recorded |
| 4 | Scroll | Sticky Old vs new nav | Active item updates | VERIFIED | 500ms cubic-bezier(.175,.885,.32,1.275) |
| 5 | Click | FAQ | Single-open expand, number turns lime | VERIFIED | not recorded |
| 6 | Drag | Before/After handle | Reveal | NOT OBSERVED | — |

## Responsive
- Only desktop (1919 × 998) observed; tablet and mobile not verified. Build stacks columns below 860px.

## What Does Not Exist
- No loader, cookie banner, pop-up, newsletter or homepage price.

## Build
- Single index.html with inline CSS/JS; hills and computers as gradient panels; working FAQ, sticky nav highlight, scramble heading, a draggable before/after built as a neutral demo labelled "not verified"; all motion off under prefers-reduced-motion.

## Verify
- Typos preserved; no price on the homepage; no external requests; no `<video>`.
