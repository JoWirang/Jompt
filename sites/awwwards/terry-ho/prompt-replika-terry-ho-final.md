# Sable & Co Craft — Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, white, type-led designer portfolios with a fixed sidebar.

## Goal
Build a 1:1 replica of the Sable & Co Craft portfolio (https://sablecocraft.example), the fictional portfolio of visual designer Theo Lam, based in the Bay Area. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`) holding the homepage work list plus the About, Arvona and Bayview Art Academy views.

## Rules
- Copy text verbatim, including the misspelling "Acadmey" in the Experience list — never correct it.
- Colours (visual estimates): white `#ffffff`, text `#111111`, secondary grey `#666666`, placeholder grey `#f5f5f5`.
- Type: one clean sans-serif (generic stack), left-aligned; large project titles.
- No footer at all, no cookie banner, no pop-up, no form, no loader, no carousel, no scroll reveal. Images appear as they lazy-load; nothing else moves.
- Gallery images that depict a video player are still images with a note; never build a working player.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Sable & Co Craft", portfolio of Theo Lam. No prices anywhere.

## §2 Fixed left sidebar (every view)
H1 "Theo Lam"; nav "My work", "About me", "Email" (mailto:hello@sablecocraft.example), "LinkedIn" (profile link, not opened). The sidebar stays fixed while the right column scrolls.

## §3 Homepage — work list (no hero)
Five entries, each with title, category, one-line description, "View work →" and a large image to the right:
1. "Arvona" — "Visual design, branding, digital & print" — "Defined the visual guidelines for Arvona, spanning across multiple channels and two rebrands." Image: ads reading "Get faster IT support with Arvona" and "Automate IT tasks with Arvona".
2. "Bayview Art Academy" — "Visual design, branding, digital & print" — "Led the design of digital nurture campaigns, promotional event material, and university collateral."
3. "Crop Cut Mag" — "Social media design" — "Developed flexible social media templates and content strategies that boosted engagement and viewers".
4. "Harborline University" — "Visual design, branding, digital & print" — "Designed promotional materials and event branding as a Junior Designer…"
5. "Work & Play" — "Visual design, branding, digital & print" — "A mix of study-focused work and things done for my own leisure. One part work & one part play makes…"
Nothing below "Work & Play".

## §4 About
"Hi! Thanks for making it all the way here." / "I'm Theo Lam and I'm an island-born designer currently based in the Bay Area, and I'm currently the Visual Designer at Arvona." Portrait photo.
"Experience": "Arvona, Senior Visual Designer & Marketing Video Editor", "2022 - present"; "Bayview Art Acadmey, Graphic → Lead Visual Designer", "2019 - 2022"; "Crop Cut Mag, Social Media Intern", "2018".
"Recognition": "Eudaimonia: The 19th Linden Art + Architecture Annual"; "Recipient of the Marisol Vega Award, awarded for artwork dedicated to social justice."
"Education": "Harborline University", "BA, Design, graduated with honors, magna cum laude"; "Foundations of User Experience (UX) Design Certificate", "Issued by an online learning platform on February 2025", "Credential ID 7QX2LM4K9PZA".

## §5 Arvona project
Title "Arvona", "Role", "Results" ("boosted click-through rates from 0.02% to 3%"; rated "highly by leading analysts"). Gallery: "Rebrand #2" "2025 - present", "Rebrand #1" "2023 - 2025", "Original" "2017 - 2023"; one still shows a video player (a "Reputation" clip with a presenter and a play button) — still image only. Link "Next →".

## §6 Bayview Art Academy project
Title "Bayview Art Academy", "Role", "Results": the first cross-channel Pride campaign in 2019, "leading to doubling engagement across Instagram and Facebook"; visual identity for the "Creative Mind" podcast; the first virtual Spring Show, "in response to stay-at-home restrictions brought on by the COVID-19 pandemic". Links "← Previous" and "Next →".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Images lazy-load into view | Scroll | verified |
| 2 | Sidebar stays fixed | Scroll | verified |
| 3 | "View work →" opens the project | Click | verified |
| 4 | "Next →" / "← Previous" pagination | Click | verified |
| 5 | Hover states | Hover | not tested |
| 6 | Loader, video playback, carousel, scroll reveal | — | do not exist |

## Responsive
Desktop observed only. Under 800px the sidebar becomes a top bar and images stack under each entry.

## What Does Not Exist
No footer, cookie banner, pop-up, modal, form, loader, carousel, playable video or prices. Pages for Crop Cut Mag, Harborline University and Work & Play were not opened — their "View work →" links stay inert.

## Build
Single `index.html` with four views switched by hash (`#`, `#about`, `#arvona`, `#bayview`); images as CSS/SVG placeholders.

## Verify
Sidebar fixed; five entries in order; About spells "Acadmey"; project pages paginate; no footer anywhere.
