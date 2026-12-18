# Harbor Craft 26 — Design Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained, white, typography-led agency sites with a geometric sans, large plain grey image panels and quiet motion.

## Goal
Build a 1:1 replica of the Harbor Craft 26 homepage, a fictional strategic design agency (harborcraft26.example), as one self-contained `index.html`. English copy verbatim. Page title "Harbor Craft 26 – Home".

## Rules
- Copy text verbatim, including lowercase headings ("the power of design", "go for impact", "work", "latest stories").
- "work" and "latest stories" are section labels, not headings. Exactly one H1: "the power of design".
- The hero image and most project tiles were plain grey or black rectangles during observation; build them as grey CSS panels with titles only. Do not invent imagery.
- No prices, no testimonials, no video, no iframe, no cookie banner, no loader.
- Colours (measured): ink #141414, greys #777777 / #a8a8a8 / #e5e5e5 / #f5f5f5, white #ffffff. No border radius anywhere.
- Font: a geometric sans (generic stack). H1 2.5em mobile / 4.6em at 768px and up, H2 2em.

---

# Replica Specification

## §1 Identity
Harbor Craft 26 — strategic design agency. White page, near-black text, sticky header, large plain grey hero panel.

## §2 Header
Logo "Harbor Craft 26", "menu", nav "Work", "About", "Stories", "Contact". Sticky.

## §3 Hero
H1 "the power of design" followed by a large plain grey rectangle (never rendered on the source).

## §4 Intro
H2 "go for impact"; H4 "Your ambitions get realised through integrated design. Together we will unite stakeholders to accelerate your ambitions."; link "how we work".

## §5 Work
Label "work" + 8 tiles (H3 + tagline), two columns from 768px:
- Northgate Airport — "From noise to calm"
- Q+ Museum, Port Lumen — "Blend in, stand out"
- Aurel Symphony Orchestra — "An identity that moves with the music"
- Lowland Design Week — "Past, present and future of Lowland design"
- Kestrel Broadcasting — "Changing the face of Lowland television"
- Bloomfield Gardens — "Celebrating spring"
- Depot Varenhuis — "Brand unity online, offline and on-site"
- Vanta Sport — "Swing, Smash and Run into motion"
Link "go to work".

## §6 Latest stories
Label "latest stories" + 3 stories (H3 + tagline): "On bilingual design" — "a tale of two (or more) languages"; "Port Lumen Design Institute X Harbor Craft 26" — "The world's first global design week on Lowland Design Week 2026"; "Celebrating one century of Vireo Radio" — "100 years of discovering new perspectives". Link "go to stories".

## §7 Contact and footer
H2 "Let's connect", H2 "Get in touch", "+00 20 555 0126", "hello@harborcraft26.example". Footer: the same phone and email, links "Vacancies", "Subscribe to our newsletter", "Privacy & Cookies", "linkedin", "instagram". No street address.

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fade (.fade/.faded) | .15s | ease | verified (CSS) |
| 2 | Loading state | .3s | ease | verified (CSS) |
| 3 | Page enter / leave | .7s | ease / ease-in | verified (CSS) |
| 4 | Arrow bounce | 1s infinite | ease-in-out | verified (CSS) |
| 5 | Pulse / h-bounce | 1s infinite | cubic-bezier(.4,0,.6,1) | verified (CSS) |
| 6 | Opacity transitions | .15s / .25s / .3s | ease | verified (CSS) |
| 7 | Transform transitions | .2s / .25s | not recorded | verified (CSS) |
| 8 | Background-color / color | .2s | not recorded | verified (CSS) |

## Responsive
One column under 768px; two-column grid from 768px. H1 scales 2.5em to 4.6em.

## What Does Not Exist
No pricing, no testimonials, no video, no cookie banner, no loader, no street address in the homepage footer, no rounded corners.

## Build
One `index.html`, inline CSS/JS, grey CSS panels for imagery, generic font stacks, `prefers-reduced-motion` respected.

## Verify
One H1; 8 work tiles; 3 stories; no external URLs; no video or image tags.
