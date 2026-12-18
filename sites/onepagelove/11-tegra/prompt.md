# Clearway 18 — Interior Construction Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds bold, high-contrast one-page service sites with huge all-caps type and a single bright accent colour.

## Goal
Build a 1:1 replica of the Clearway 18 landing page (fictional, https://clearway18.example): an interior construction, joinery and fit-out company working in NYC and London. One `index.html`, one page. English copy verbatim.

## Rules
- Copy text verbatim. Do not add sections, services, projects or copy.
- Colour and type in words only: white page, black text and black buttons, one bright primary red for the active service, the manifesto block, labels and the "Let's build" button. Very large, heavy, tight, all-caps sans-serif headline; small uppercase labels; plain sans body. Generic font stacks only.
- Interior photographs are labelled CSS placeholders (never empty cards). No `<video>`, no external resources.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Clearway 18, interior construction company (NYC · London, since 2017). One-page landing / service site from the OnePageLove gallery. No hex codes published.

## §2 Header (sticky)
"Clearway 18" wordmark left; links "Why Clearway 18", "Services", "Projects", "Contact"; black "Let's build" button right.

## §3 Hero
Huge headline "Clearway 18" over "A stronger interior starts here"; a large dark interior photograph with a worker on a ladder. Label row: "NYC · LONDON", "Since 2017", "1 team · 10 trades", "Licensed & Insured", "Clearway 18". Text: "We provide construction, joinery and fit-out services for interior projects in NYC and London."

## §4 Manifesto (solid bright-red block, white text)
Label "WHY Clearway 18", headline "What sets us apart", five statements:
"01 / In-house expertise. We keep everything in-house — design, engineering, and execution — for unmatched quality and control."
"02 / One team. One contract. We manage all trades under one roof, so you deal with one point of responsibility."
"03 / Transparent process. You always know where your project stands — costs, timelines, and next steps."
"04 / Quality you can feel. We hold ourselves to a standard where every detail is finished, tested, and inspected."
"05 / Support after handover. Our job isn't done at delivery — we stay available long after move-in."

## §5 Services
Label "SERVICES", headline "Crafted down to the last detail.", numbered list 01 Framing, 02 Drywall, 03 Carpentry, 04 Painting, 05 Window Installation, 06 Tiling, 07 Doors, 08 Flooring, 09 Stairs, 10 Millwork, beside a large photograph that changes with the active service (one name in red at a time; changes on click/hover/focus and on scroll).

## §6 Projects
Label "PROJECTS", headline "Projects", a horizontally scrolling strip of project cards with photograph placeholders.

## §7 Contact (black block)
"Let's talk about your project." / "Get a tailored quote in 48 hours. We'll discuss scope, timeline and budget." Details: +1 (347) 555-0111, hello@clearway18.example, 12 Example Street, New York, NY 10000, red "Chat on WhatsApp". Form: "Name", "Email", "Project type" (Full renovation, Partial renovation, New build, Commercial fit-out, Other), "Budget", "Message", red "Send Request" with a clear success state.

## §8 Footer (white)
"Clearway 18 — A stronger interior starts here.", columns "Services" (all ten), "Company" (Why Clearway 18, Projects, Contact), "Contact" (phone, email, address), "© 2026 Clearway 18 Construction. All rights reserved.", "Instagram", "LinkedIn".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Manifesto and project strip reveal | Scroll | Fade/slide in | Verified |
| 2 | Active service + photo swap | Scroll, click, hover | Red name and photo change | Verified |
| 3 | Project strip | Drag / scroll | Horizontal scroll | Verified |
| 4 | Other animations | — | None | Does not exist |

## Responsive
Huge headline scales down; services photo sits beside or below the list, never overlapping; project strip scrolls; contact form stacks.

## What Does Not Exist
No extra sections, services, projects, prices or pop-ups.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks, CSS placeholders.

## Verify
All copy verbatim; active service changes on click and scroll; form shows a success state without sending anything.
