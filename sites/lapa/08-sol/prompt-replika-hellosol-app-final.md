# ClearLedger 98 — AI productivity SaaS landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the ClearLedger 98 landing page (clearledger98.example) so it matches the source 1:1 in layout, copy, colours and interactions, without adding or "improving" anything.

## Goal
SaaS landing page for an AI assistant that finds and starts your work, connected to mail, calendar, files, notes and chat. Waitlist/access model. Categories: AI, Productivity, SaaS, Software. Colours: white/multiple. Hex values are visual estimates.

## Rules
- Copy text verbatim. Do not invent the subhead, step bodies, FAQ answers 2–12 or demo-card contents.
- Render the hero as static HTML first; the aurora is a CSS enhancement only.
- Every control (forms, accordions, toggle, carousel, FAQ, 9-dot menu) is keyboard-operable and labelled.
- Add nothing: no preloader, no cookie banner, no dark mode, no pricing table.

---

# Replica Specification

## §1 Identity
ClearLedger 98 — clearledger98.example. Long home page plus Demos (/demos), ClearLedger 98 for Mail (/mail), Announcement, Privacy, Terms, Trust Center (/security). Log in goes to a separate app. English only, light theme.

## §2 Palette and type
White #FFFFFF; text #000000–#111111; grey email field #F2F2F2; orange-gradient "Get access" #FF7A00→#FF9E00; pastel aurora blobs pink #FFD6E8, yellow #FFF3B0, blue #CDE4FF, purple #E3D4FF; white product card with soft shadow; secondary grey #6B6B6B. Display: a slab serif (headline, medium–bold). Body: a rounded geometric sans. Large pill radii.

## §3 Header
Left: ClearLedger 98 sun logo. Right: "Log in" pill + 9-dot grid menu button (accessible name "Menu") with Product, Pricing, Security.

## §4 Hero
Announcement pill "New — We just raised $4M from Northgate Capital, Meridian Ventures and others". Black slab-serif headline "Your work, found & started." Subhead with an inline mail icon. Grey pill email field "What's your work email?" + orange pill "Get access" (label + success state). Aurora blobs behind a white product card listing: "Product launch" / "Atlas 2.0 press release — Doc is ready" / "Live demo presentation — ClearLedger 98 is working" / "Partner sync" / "Keynote lineup" / "PR & comms" / "Legal".

## §5 How it works
Three steps: "ClearLedger 98 scans your inbox to surface what you said you'd do", "ClearLedger 98 plans the work", "ClearLedger 98 starts the work — with your approval". In the live page this is a pinned scrollytelling block: headings "Connect mail, calendar, and files.", "Whatever it takes, ClearLedger 98 works it out.", "ClearLedger 98 does it. You approve it." — the active heading is black, others grey; the right panel switches between "Good Morning, Morgan", a "Demo presentation loop" card and a draft email with "Send". Clicking a heading jumps to its step.

## §6 Loop toggle
People / Topic / Company. "Currently looping: 10 people, 1 topic, 1 company". "Show topics" swaps the list instantly (e.g. "Canvas", "Tracker", "Canvas Server").

## §7 Demos, security, CTA, FAQ, footer
"See ClearLedger 98 at work": 4 cards "Meeting Minutes" / "Onboarding Plan" / "PR Plan" / "Project Plan". Security badges "SOC 2 Type 1" and "AppSec Tier 2". Second CTA "Find your work again" + "Get access". FAQ with 12 questions; first "What does ClearLedger 98 do with my data?" open on load. Footer: giant "ClearLedger 98" wordmark; "ClearLedger 98 by ClearLedger 98 Foundry Inc. — 2026"; links How it works, ClearLedger 98 for Mail, Demos, Security, Announcement, Privacy, Terms.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Load | load | blank then full hero ≤ 5 s, no preloader | Verified |
| 2 | Scrollytelling | scroll | pinned; active step and right panel change | Verified |
| 3 | Step click | click | jumps to the step instantly | Verified |
| 4 | Show topics | click | list swaps instantly | Verified |
| 5 | Get access hover | hover | no visible change | Verified |
| 6 | Aurora | idle | no visible motion within 5 s (slow drift allowed, off under reduced motion) | Verified |
| 7 | FAQ | click | open/close; first open on load | Verified |
| 8 | Demo carousel | click | 4 cards, prev/next | Per brief |

## Responsive
On mobile the product card stacks below the headline, the scrollytelling unpins into a vertical list, and the demo carousel scrolls by swipe.

## What Does Not Exist
No pricing table (waitlist), no map, 3D or social embeds, no dark mode, no preloader.

## Build
One HTML file, inline CSS/JS, aurora as blurred CSS radial gradients, mail icon as inline SVG.

## Verify
- All verbatim strings above appear; first FAQ open; forms show a success state; reduced motion stops the aurora and unpins the steps.
