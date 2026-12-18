# Atelier Nord Studio — Code-Driven Design Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds generative portfolio sites: black canvases, letter-spaced capitals, moving dot and halftone panels and live clocks.

## Goal
Build a 1:1 replica of Atelier Nord Studio, a fictional code-driven design studio between Port Ellery and Valmarin. One `index.html` with the home view and a Contact view ("Atelier Nord Studio — Contact"). English copy verbatim.

## Rules
- Copy cut-off sentences only up to their cut. Keep "Viewprojectdetails", and both "SPECIAL KUDOS AWARD" and "SPECIAL KUDOS AWARDS".
- Keep "Selected Projects View All (5)" although only three projects are listed.
- Write capitals literally; no CSS text-transform.
- The cookie box is static text, not buttons. Do not build the contact form (its labels are unknown).
- Photos and the world map are labelled image placeholders; dots and halftone are code patterns.
- No published fonts; generic stacks. Named colours only. No external requests.

---

# Replica Specification

## §1 Header
"Atelier Nord Studio" left; live clocks "VAL(NM)" (UTC+3) and "PEL(NM)" (UTC+2) centre, shown as "07 21" with a space; "ABOUT", "PROJECTS", "CONTACT" right.

## §2 Hero
Big words made of grey pill and bar shapes that slide and re-form. "Generative Code Explorations" / "Code-Driven Design Studio Between Port Ellery & Valmarin (Read More)" / "ON COMPUTATION AS A WAY OF THINKING".
Body: "Atelier Nord Studio is a code-driven design studio based between Port Ellery and Valmarin, specializing in digital produ…" / "We work at the intersection of design and computation, building websites, digital platforms, and int…" / "Form follows process. Every project is a set of conditions released into motion.Code tracing the edg…"

## §3 Generative collage
Panels that move on their own and shift position with scroll: drifting dots, black-and-white halftone, a distorting red-green pixel map placeholder, and a white card with sliders "Distortion Intensity", "Line Height", "Letter Spacing".

## §4 Projects
"Selected Projects View All (5)"
- "(01) K V T F e s t i v a l" — "KVT Festival uses a modular, motion-first identity built around the contrast between Low Tech and Hi…" — "Viewprojectdetails"
- "(02) S e l a M o r o" — "A poster series for Jazz Cafe Sela Moro, built from the data of the music itself. Each piece is gene…" — "Viewprojectdetails"
- "(03) L u m o W o r l d" — "Lumo World is a digital platform for a Chinese gaming studio working at the intersection of voxel-st…" — "Viewprojectdetails"
Then "MADE WITH CARE AND A LOT OF CODE".

## §5 Awards
"Awards & Achievements" with "Project", "Organization", "Awards", "Year":
KVT FESTIVAL, STYLE DESIGN AWARDS, SPECIAL KUDOS AWARD, 2026 · WHO HOLDS THE PRESS, STYLE DESIGN AWARDS, SPECIAL KUDOS AWARDS, 2025 · WE ARE MERIDIAN, EVGE AWARDS, AWARD / BLOGS & PORTALS, 2024 · LUMO, SITEMEDALS, HONORABLE MENTION, 2024 · LUMO, STYLE DESIGN AWARDS, SPECIAL KUDOS AWARD, 2024 · CLIMATE JOURNALISM, SITEMEDALS, HONORABLE MENTION, 2023 · YVAN GRANDET, SITEMEDALS, SITE OF THE DAY, 2022 · YVAN GRANDET, STYLE DESIGN AWARDS, SITE OF THE DAY, 2022 · YVAN GRANDET, STYLE WINNER, SITE OF THE DAY, 2022 · YVAN GRANDET, EVGE AWARDS, MERIT / PORTFOLIOS & PROMOTIONAL WEBSITES, 2022
Then "GOOD WORK TENDS TO GET NOTICED".

## §6 Footer
"INSTAGRAM", "BEHANCE", "hello@ateliernordstudio.example", "PRIVACY", "STUDIO SOUNDS /" — the block appears twice. Scattered words "Constraints", "Are", "Integral", "To", "Its", "Structure". Bottom-right static box: "This site uses cookies" / "This site uses cookies for essential functionality and analytics. Customize your settings or accept all." / "Accept all" / "Reject all" / "Manage preferences".

## §7 Contact view
Giant spaced title "h e l l o" / "@ateliernordstudio" / ".studio". "VALMARIN", "Elaia, Harbor 45, Valmarin 000 00, Northmere". "PORT ELLERY", "Canalside 420, Port Ellery 0000 AA, Northmere". Email, "INSTAGRAM", "BEHANCE", "PRIVACY", "STUDIO SOUNDS /".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Pill letters slide and re-form | load | verified |
| 2 | Dots drift, halftone, map distortion | auto | verified |
| 3 | Live clocks | time | verified |
| 4 | Collage shifts | scroll | verified |
| 5 | Hover effects, cookie entry, page transitions | — | unverified (not built) |

With `prefers-reduced-motion`: shapes and panels stay still; clocks still update.

## Responsive
Only desktop was observed. Under 760px wrap the header and let the awards table become stacked rows.

## What Does Not Exist
Percent loader, projects (04) and (05), separate About or Projects pages, login.

## Build
One `index.html`, inline CSS and JS, canvas dots, CSS patterns, hash view for Contact.

## Verify
- Clocks tick one hour apart; ten award rows.
- No external requests.
