# Julian Weber Plus — Architecture Studio (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Julian Weber Plus site (https://julianweberplus.example), an architecture studio homepage with a contact page and a site 404 page, exactly as specified below. Build only from this specification.

## Rules
1. Copy all text verbatim, including casing and punctuation ("Julian Weber Plus of Architect.").
2. Only one heading on the homepage: the H1. Display lines are not headings.
3. No cookie banner, modal or bot check exists. Do not add prices or testimonials.
4. Views: homepage, Contact ("Say hello."), and the 404 page used by /pricing, /about, /blog and /careers.
5. Colours as tokens below; use generic font stacks.
6. Replace photos with labelled CSS placeholders. No video or iframe.
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Julian Weber Plus. Tab titles: "Home | Julian Weber Plus", "Contact | Julian Weber Plus", "404: Page Not Found | Julian Weber Plus".
- Type: architecture studio that puts people and life before architecture-as-usual.

## §2 Palette and Typography
- Green #00664e, yellow #ffe549, orange-red #ff5938, cream #fcf9eb.
- Grotesk sans for UI, italic editorial serif and condensed Garamond-style serif for display. Big name at ~13vw.

## §3 Intro
- Full-screen green layer with curved text rotating; it slides up and disappears by itself after about 4 seconds on first load.

## §4 Navigation (fixed yellow pill)
- Left: "Home", "Projects", "Mission", "Team"; centre: "Julian Weber Plus" in orange; right: "Journal", "Instagram", "Contact"; small sun icons between items.

## §5 Homepage (in order)
1. Huge orange "Julian Weber Plus" on yellow; wide team photo; rotating circular badge "Julian Weber Plus | GREAT PLACES DESIGNED FOR LIFE |".
2. H1 "Julian Weber Plus of Architect." yellow on orange-red, building photo on the right.
3. Display lines: "Space needs life.", "Progress-powered", "GREAT PLACES DESIGNED FOR Life".
4. Numbered parts: "01 Our Mission", "02 Our Team", "03 Our Work".
5. Large flag photo moving slower than scroll (parallax).
6. One scroll-step of empty orange-red area.
7. Footer: "© 2023 Julian Weber Plus Ltd", "C/N: 00000000", "Privacy", "Journal", "Instagram", "Site By Fieldwork Example".

## §6 Contact page
- H1 "Say hello."; "Email hello@julianweberplus.example"; "Call +44 0000 555 010"; "Address 5 Fernhill Works, Copse Court, Eastbrook EX1 0AA"; "Socials Instagram", "LinkedIn"; "Get Directions"; "Want to join our team?"; "Let's Talk!".

## §7 404 page
- "WHOOPS!" above H1 "There’s been a mistake.", large sun watermark, link back home.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Green intro, slides away | ~4s hold | not recorded | Not verified |
| 2 | Fixed yellow nav | position:fixed | — | Verified |
| 3 | Rotating circular badge | spin 9s infinite | linear | Verified |
| 4 | Intro curved text rotation | spin 9s infinite | linear | Verified |
| 5 | Images/text reveal on scroll | not recorded | cubic-bezier(.4,0,.2,1) | Not verified |
| 6 | Flag parallax | not recorded | — | Not verified |
| 7 | Empty orange-red step | — | — | Not verified |
- prefers-reduced-motion: motion only when motion-safe.

## Responsive
- Nav offset top 12px on mobile, 20px on large screens. Other sizes not verified.

## What Does Not Exist
- No cookie banner, modal, prices, testimonials, H2/H3, video or iframe. No contact details in the footer.

## Build
- One self-contained index.html with three views switched by JS, inline CSS/JS, CSS placeholders, generic fonts, reduced-motion support.

## Verify
- Intro hides itself; nav stays fixed; badge spins 9s linear; contact and 404 views reachable from nav; no external requests.
