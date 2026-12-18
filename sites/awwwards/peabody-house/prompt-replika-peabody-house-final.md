# Type & Grid 88 — Digital Brand Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial studio sites with serif headlines, hairline grids and small hand-drawn illustrations.

## Goal
Build a 1:1 replica of the Type & Grid 88 site (fictional, https://typegrid88.example), a digital brand world implementation studio. One `index.html` with the homepage plus three secondary views reached from the nav: Studio, Contact and a "Page not found" view. English copy verbatim.

## Rules
- Copy text verbatim; do not add sections, prices, forms, pop-ups, cookie banners or newsletters beyond those listed.
- Warm off-white page, near-black ink and hairline borders; the eye icons use orange, teal, dark green, blue and maroon. Hex values are visual estimates.
- Headlines: large serif. Body: neutral sans-serif. Small labels: segment-display style mono. Generic font stacks only.
- Illustrations (robot hand over a wavy line, founder portrait) are labelled CSS/SVG placeholders. No `<video>`, no external resources.
- Accordions, the audio player and forms were not opened; build them static (accordions may toggle, but their bodies stay empty of invented copy).
- No loader. A 1.2 s body fade-in on first load is allowed.

---

# Replica Specification

## §1 Identity
Type & Grid 88, "a digital brand world implementation studio". Language: English. Observed on desktop: homepage, /studio/, /contact/ and the 404 page.

## §2 Header
"Type & Grid 88", nav "Expertise", "Works", "Studio", "Contact", plus icon controls "Open player", "Search", "Copy email to clipboard", "More options". Thin bordered top bar.

## §3 Hero
H1 "Type & Grid 88 is a digital brand world implementation studio." Supporting line about turning future-proof brand aspirations into scalable design systems led by human expression. Right side: line illustration of a robot hand above a wide wavy line (placeholder). Below: a row of six eye icons in black/white, orange, teal, dark green, blue and red.

## §4 Perception
"The ordeal of being perceived." with link "You're always playing the game" and a short paragraph about audience perception and sensitivity to AI in 2026.

## §5 Expertise
"What does Type & Grid 88 do?" — "Our areas of expertise". Four items in a bordered grid: "Technical Implementation" ("View our code"), "Visual Identity" ("View our systems"), "Art Direction" ("View our artwork"), "Accessibility" ("View our WCAG compliance").

## §6 Case Study
"Dr. Mara Velden" — full-service brand build, design system and multilingual CMS for a neurosurgeon. Tags "Technical Implementation", "Visual Identity", "Art Direction", "Accessibility". Link "View the work".

## §7 Partners
"Who does Type & Grid 88 partner best with?" — lean to mid-size teams practising AI wisdom. Twelve names with sectors: QuantLeaf (FinTech), Ridgeline Makers Guild (Manufacturing), Glintworks Manufacturing (Manufacturing), Dr. Mara Velden (Healthcare), Corvane Health (Healthcare), Hollow Pine Brands (Manufacturing), Baymouth Transit (Transportation), Velloway Interactive (IT), Brightfold Media (Experiential), ShelfSense (SaaS), Slate Nine Productions (Film), Marlow Fabrication Studios (Fabrication).

## §8 Help
"How can we help you today?" — "Enough about us." Four closed tiles: "I'm an agency manager.", "I'm an Engineering Manager.", "I'm a business owner.", "I'm a freelancer." Links "Let's work together", "shoot us a note", "Looking for something else? Let us know. Get in touch".

## §9 Footer
Large block "2026" "Type & Grid 88", links "Instagram", "TikTok", "LinkedIn", "A11y", and a black panel button "Back to top."

## §10 Secondary views
- Studio: "Tell me about Type & Grid 88." — studio based in Lakeport, Northshire; founder "Theo Brandvold" (portrait placeholder "Theo Brandvold, founder of Type & Grid 88"); section "Who we are"; "Ask us anything." with eight closed questions.
- Contact: "Get in contact with Type & Grid 88." Fields "Name", "Email", "Notes", button "Let us know. Submit form". Email "hello@typegrid88.example", replies "within 24 hours", operates in "Central Standard Time". "Join the Type & Grid 88 mailing list." + "Subscribe".
- 404: "Page not found" — "Ope! Couldn't find that one, sorry." — "Get in touch".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Body | Fade in | Terminal | 1.2 s cubic-bezier(.45,0,.55,1) |
| 2 | Scroll | Sections | Reveal (opacity) | Verified | 0.55 s ease |
| 3 | Click | Help tiles | Expand | Not verified | 0.36 s cubic-bezier(.22,1,.36,1) |
| 4 | Click | Search panel | Open/close | Not verified | 0.15 s ease |
| 5 | Hover | Links | Colour change | Not verified | 0.3 s ease |

## Responsive
Desktop only was observed. Grids collapse to one column under 768px (main breakpoint 48rem).

## What Does Not Exist
No loader, video, autoplay, carousel, pop-up, modal, marquee, counters, typing effect or prices. /pricing, /blog and /careers are 404.

## Build
One self-contained `index.html`, inline CSS and JS, views switched with JS, `prefers-reduced-motion` respected.

## Verify
All copy above present verbatim; no external requests; nav reaches every view and back.
