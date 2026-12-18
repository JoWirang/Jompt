# Arjun Mehta Digital — Creative Director Executive Profile (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds typographic executive profiles: enormous condensed capitals on black, one lime accent, numbered sections and no photography at all.

## Goal
Rebuild the one-page profile of Arjun Mehta, a fictional senior creative director in the fictional city of Port Haven (arjunmehtadigital.example), as one `index.html` with a plain server 404 view (`#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`). Title "Arjun Mehta Digital — Senior Creative Director, Digital & AI Innovation Leader".

## Rules
- Copy text verbatim; keep every number.
- No images of any kind, no prices, loader, video, carousel, counters, popups or typing effects.
- "MENU" and the call-to-action buttons have unknown destinations; do not build menu content or forms.
- The "WHAT I LEAD" list and the "LEADERSHIP SCOPE" detail were not recorded; show the headings only.
- Use a generic heavy condensed stack for display and a plain sans for body.

---

# Replica Specification

## §1 Colours
Black #000000, off-white #F0F0EB, lime #E8FF47, dim text at 40%, faint grid #1A1A1A.

## §2 Header and hero
Monogram "am" (link "Arjun Mehta Digital") left, "MENU" right. "Arjun Mehta Digital — EXECUTIVE PROFILE"; headline "SENIOR CREATIVE DIRECTOR." (clamp 68–148px, line-height .88); "Port Haven — 2026"; stats "25+ YEARS EXPERIENCE", "39 GLOBAL SITES LED", "90+ TEAMS TRAINED IN AI", "40 MARKETS LAUNCHED"; "SCROLL".

## §3 The short version
"THE SHORT VERSION": "BUILD BRANDS." / "SHAPE SYSTEMS." / "LEAD WHAT’S NEXT." — a senior creative leader at the meeting point of brand, digital experience and new technology who has trained 90+ global teams in AI.

## §4 Marquee
"SENIOR CREATIVE DIRECTION", "DIGITAL INNOVATION", "AI WORKFLOWS", "BRAND SYSTEMS", "DESIGN SYSTEMS", "GLOBAL PLATFORMS", "CREATIVE OPERATIONS", "ENTERPRISE SCALE", "LUMA COSMETICS", "AI INNOVATION".

## §5 Sections
- "01" "EXECUTIVE CAPABILITY": "CREATIVE LEADERSHIP FOR MODERN BRAND SYSTEMS", "WHAT I LEAD".
- "02" "LUMA COSMETICS · AUG 2025 – PRESENT": "GLOBAL DIRECTOR DIGITAL & AI INNOVATION" (leads digital and AI innovation across the brand, including AI retouching, generative image tools and AI agents). "PREVIOUS ROLE · NOV 2020 – AUG 2025": "GLOBAL DIRECTOR DIGITAL INNOVATION" (redesigned 39 sites across 40 markets, built Halden Beauty's first Figma design system used by 8+ brands, created the first AR virtual try-on for lipstick). Results "+20BPS CONVERSION", "+20BPS conversion rate increase", "+17% engagement lift within two months", "FIRST AR TRY-ON", "39 SITES", "40 MARKETS", "8+ BRANDS".
- "LEADERSHIP THESIS": "VISION NEEDS SYSTEMS. SYSTEMS NEED TASTE."
- "CAREER ARC": "A CAREER BUILT AT THE INTERSECTION OF BRAND, DIGITAL & CHANGE". "Now" "2025 → PRESENT" "GLOBAL DIRECTOR DIGITAL & AI INNOVATION — LUMA COSMETICS"; "2020" "2020 → 2025" "GLOBAL DIRECTOR DIGITAL INNOVATION — LUMA COSMETICS"; "2018" "2018 → 2020" "DIRECTOR GLOBAL DIGITAL DESIGN — LUMA COSMETICS"; "2011" "2011 → 2018" "CO-FOUNDER & CREATIVE DIRECTOR — WE MAKE OBJECTS"; "Earlier" "FOUNDATION YEARS" "ART DIRECTION, BRAND IDENTITY, DIGITAL FOUNDATIONS".
- "AREAS OF DEPTH": "EXECUTIVE STRENGTHS": "01 CREATIVE DIRECTION", "02 DIGITAL TRANSFORMATION", "03 AI INNOVATION", "04 DESIGN SYSTEMS", "05 BRAND INFRASTRUCTURE", "06 TEAM ENABLEMENT".
- "LEADERSHIP SCOPE": "BUILT FOR GLOBAL BRANDS AND COMPLEX TEAMS".
- "SELECTED BRAND EXPERIENCE": "THE ROSTER": "Bellori", "Maison Verel", "Chastain", "Wonderline", "Dreamforge", "Auctionly", "Luma Cosmetics", "Corvid Systems", "Lanternfilm", "Mont Aubrac", "Orrery", "Pierrefond", "Kloster Group", "Edelweiss Knife Co", "and more."
- "SPEAKING": "ELLISON BUSINESS SCHOOL" (spoke to MBA students about AI).
- "PARTNERSHIP": "BRIGHTWELL® PARTNER".
- "LET’S CONNECT": "LEAD THE NEXT CHAPTER." with "START A CONVERSATION →" and "VIEW PORTFOLIO →".
- Footer: "© 2026 Arjun Mehta Digital. ALL RIGHTS RESERVED.", "X", "INSTAGRAM", "LINKEDIN", "BEHANCE", "BACK TO TOP ↑".

## §6 404
Plain white server page: "Object not found!", "Error 404", text saying the requested URL was not found on this server, links "webmaster" and "arjunmehtadigital.example", the word "Apache".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Hero text rises and brightens | load | H1 900ms delay 350ms; sub/stats 800ms delays 500/650/820ms | verified |
| 2 | Lime cursor dot and ring follow the mouse | pointer | lerp .11 per frame; size 250ms | verified |
| 3 | Marquee | time | 32s linear | verified |
| 4 | Scroll reveal | scroll | 850ms ease | verified |

## Responsive
Breakpoints 768px and 1024px; stats go 2×2 and timeline stacks.

## What Does Not Exist
Photos, money figures, cookie banner, loader, video, carousel, menu content.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no custom cursor, no marquee movement, no reveals.

## Verify
- No image or SVG illustration appears anywhere.
- The five-step timeline and six strengths are complete.
