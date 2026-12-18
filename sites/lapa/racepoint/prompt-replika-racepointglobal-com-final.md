# Module Nine Studio — Earned-First Creative / PR Agency (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds agency websites 1:1: full-bleed hero media, giant uppercase wordmarks, italic serif statements, numbered overlay menus and big footer type.

## Goal
Build a 1:1 replica of Module Nine Studio (moduleninestudio.example), an earned-first creative and PR agency — the homepage plus the Projects page as a separate view in one `index.html`. Build only from this specification.

## Rules
1. Copy text verbatim, including capitals, "©"/"®" marks and the menu numbering that skips 06.
2. Add nothing: no cookie banner (none exists), no extra sections, no invented award rows, no invented marquee text.
3. The source has an ~8 s intro loader; it is NOT built in the replica (documented difference).
4. Hero video cannot be replicated: build a labelled placeholder "Video placeholder — hero video (looping)" naming the clips seen (skydiving, exoskeleton, tractor, parachute). No `<video>`.
5. Menu overlay and "LATEST PROJECTS" title: letters appear sliced and offset, then settle. Stand-in transition 0.6s (chosen, not measured; §8A stays "not recorded").
6. The About marquee is a static repeated strip; the custom crosshair cursor and the "SOCIAL MEDIA" blur are not built.
7. Never invent hex codes or font names beyond the measured values in §1.

---

# Replica Specification

## §1 Identity
- Name: Module Nine Studio — earned-first creative / PR agency. Observed 29 Nov 2026, desktop 1919×998. Page titles not recorded. Multi-page; Projects reached from "03 PROJECTS" in the menu overlay.
- Palette (described): hero media inside a bright red frame; red italic serif statements; white giant bold sans wordmark; pale grey-green section backgrounds; red/teal crosshair cursor. Measured tokens: primary orange-red `#ff2c14`, dark red `#461810`, mint `#c3d2cf`, light grey `#dfddd6`, dark grey `#302f2c`, off-white `#ece9e4`.
- Type (described): giant bold plain sans uppercase wordmark; large italic serif statements; plain sans body; large uppercase menu items (6.8rem desktop → 4.4 / 3.2 / 2.3rem). Measured stacks: Corvid (primary), Halden (body) — use generic stacks.
- Breakpoints 479 / 767 / 991px.

## §2 Hero
Full-screen hero media (placeholder) with "Module Nine Studio©", logo "M." and a "MENU" button.

## §3 About
"ABOUT US" — "WE'RE THE EARNED-FIRST CREATIVE AGENCY BUILT FOR THE MOMENT WHERE TECHNOLOGY MEETS THE WORLD, AND WHERE VALUE IS EITHER GAINED OR LOST."
Repeating marquee strip, cut at both edges: "Module Nine Studio®" / "THE EARNED-FIRST CREATIVE AGENCY THAT UNLOCKS THE VALUE OF TECHNOLOGY."

## §4 Client Logo Strip
A strip of client logos (wordmarks).

## §5 Featured Projects
Full-bleed photo with "TECHNOLOGY CREATES POSSIBILITY BELIEF DETERMINES VALUE.", "REPUTATION IS EARNED" (twice, in corner brackets), and: "The rules of influence are changing faster than ever. Technology shapes how people work, buy, and engage. Relevance fades quickly, and messages that fail to connect are easily ignored. People don't owe you attention – you have to earn it. That's why we built Module Nine Studio: to connect people to ideas in ways that matter, unlocking valuation, growth, and reputation."

## §6 Services
"EARNED-FIRST CAPABILITIES" — "PR", "INFLUENCER", "SOCIAL MEDIA", "CREATIVE", "CONTENT", "STRATEGY", "EXPERIENTIAL" — with supporting image and text: "REELS. CLIPS. NEWSLETTERS. WE SPEAK IN SUBTITLES AND BRAINSTORM FOR THE FEED. WHETHER IT'S EXECUTIVE THOUGHT LEADERSHIP, DEEP TEXT INSIGHTS, OR BRAND STORYTELLING, WE CREATE BINGE-WORTHY SOCIAL CONTENT TO SPARK CONVERSATION."

## §7 Case Studies
"LATEST" / "PROJECTS" — "ORBITEK (01)", "VELLARO (02)", "HALDANE (03)", "OPEN-CORE (04)", "LUMASIGN (05)".

## §8 Clients
"CLIENTS" — "[ KESTREL ELECTRONICS ]", "Haldane", "Orbitek", "Surge Mobile", "CoreNine", "Vellaro", "LumaSign", "OPEN-CORE", "WanderGo", "SEE MORE →".

## §9 Awards
"AWARDS" — "PROOF THAT WHEN TECHNOLOGY MEETS ITS STORY, THE VALUE IT CREATES GETS NOTICED." First row only: "BRONZE" / "SNAPPY AWARDS" / "OPEN-CORE" / "2024". Later rows not legible — not invented.

## §10 Socials
"SOCIALS" — "The latest from Module Nine Studio—real-time moments where technology meets story, culture, and momentum." Cards: "Winner 2026 Recognized by Halcyon PR Weekly", "come to my company offsite with me", "Day in the life at OneModuleNine earlier this month 🙂↔️", "2027 AGENCY ELITE TOP 120 PRESENTED BY PR WIRE DAILY", "2027 HONOREE".

## §11 Email Band and Footer
"hello@moduleninestudio.example" band; "VIEW OPEN ROLES →"; "Harbor City: 40 Example Street, Suite 100, Harbor City 00001"; "Bay District: 12 Sample Avenue, Suite 350, Bay District 00002"; "Subscribe to our newsletter"; "©Module Nine Studio 2026"; giant "Module Nine Studio" wordmark.

## §12 Menu Overlay
"01 HOME", "02 ABOUT", "03 PROJECTS", "04 TEAM", "05 BLOG", "07 CONTACT" (06 skipped, verbatim), "CLOSE", "Subscribe to our newsletter". Hover: item gets a bright red background block and italic letters (instant swap).

## §13 Projects View
"LATEST PROJECTS", "SCROLL".

## §8A Motion Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Intro loader | Loader shape, then hero | not observed | not recorded (not built) |
| 2 | Load/idle | Hero video | Looping clips | verified | not recorded (placeholder) |
| 3 | Click | Menu overlay items | Letters sliced + offset, then settle | verified | not recorded (stand-in 0.6s) |
| 4 | Navigation | "LATEST PROJECTS" title | Letters sliced + offset, then settle | verified | not recorded (stand-in 0.6s) |
| 5 | Hover | "MENU" button | No visible change | not observed | not recorded |
| 6 | Hover | Menu item | Red block + italic | not observed | not recorded (instant) |
| 7 | Scroll | "SOCIAL MEDIA" item | Blurred in one frame | not observed | not recorded |
| 8 | Scroll | Section content | Appears on entering viewport | not observed | not recorded |
| 9 | Pointer | Crosshair cursor | Follows pointer | not observed | not recorded (not built) |

Measured generic CSS (not §8A): transitions `.3s cubic-bezier(.165,.84,.44,1)`, `.4s cubic-bezier(.55,.055,.675,.19)`; marquee speed 50 px/s.

## Responsive
Only desktop observed; tablet and mobile not verified. Scale menu type by the breakpoints in §1.

## What Does Not Exist
No cookie banner, no newsletter pop-up, no chat widget. Award rows 2+, full marquee text and the targets of "VIEW OPEN ROLES →", "SEE MORE →" and "Subscribe to our newsletter" are not recorded.

## Build
One `index.html`, inline CSS/JS. MENU opens the overlay; "03 PROJECTS" shows the Projects view; "CLOSE" returns home. Placeholders as CSS gradients. Respect prefers-reduced-motion (disable the sliced transition).

## Verify
Section order §2–§11; verbatim copy; menu numbering skips 06; no loader, no video, no external resources.
