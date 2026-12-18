# Beacon Labs Craft — Executive Coach Personal Site (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Beacon Labs Craft site (https://beaconlabscraft.example), a one-page personal site for an executive coach and organizational consultant, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim, including the "( Label )" bracket style.
2. "About" and the other menu links are anchors on the same page; there are no separate pages.
3. Reviews show name and role only; no quote text was captured, do not invent any.
4. No cookie banner, no privacy link.
5. Replace the portrait (woman in a red dress) with a labelled CSS placeholder.
6. Generic font stacks: a geometric sans for the big name, a humanist sans for text.
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Beacon Labs Craft. Type: personal site — executive coach & organizational consultant. Language: English.

## §2 Palette and Typography
- Background #f6f6f6 (pale grey-green), text and filled button dark olive #343b30, warm accents #ff8562 / #fa876b, link accent #2015FF.
- H1 name 100px desktop (80 @960, 60 @640, 56 @320); text 14–18px. Container max 1200px.

## §3 Header (fixed)
- "Beacon Labs Craft", dark-filled button "Book Free Chemistry Session", three-line menu button.
- Menu (closed by default): "About", "For Individuals", "For Organizations", "How it Works", "Reviews", "Contacts", "Close".

## §4 Hero
- "Executive Coach &" / "Organizational Consultant"; very large H1 "Beacon Labs Craft"; portrait placeholder (670×683 desktop); "As a relational coach I invite you and your team on a journey of self-awareness in a safe, receptive and supportive space".

## §5 Accreditation
- "( Accreditation )": "INSTRAD" "The Business School for the World"; "HALDEN ASHGROVE EXECUTIVE EDUCATION"; "ECMA Global" "Individual Accreditation" "EQA PRACTITIONER".

## §6 About (anchor)
- "( My approach )" / "( About )"; "My name is Beacon Labs Craft and I have always had a deep interest in people, their thoughts, feelings and motivation behind actions"; "Coaching is a unique individual journey that allows the mind to slow down, reflect and make the next steps with greater awareness and confidence"; "I use a psychodynamic approach that allows me to see beyond what meets the eye and recognise the underlying causes of behaviour."
- "( Education )": "Executive Coach, Halden Ashgrove" / "Executive Master in Change Management, INSTRAD" / "MSc in Economics".

## §7 I Work With
- "( I Work With )" "Individuals": ( 01 ) "Executives who feel pressure of being a role model when they themselves might feel tired and lost"; ( 02 ) "Who feel constantly exhausted and run on borrowed energy resources"; ( 03 ) "Professionals at their career crossroad"; ( 04 ) "Parents who struggle to find balance between working and family duties"; ( 05 ) "Individuals going through any transition (relocation, career change, getting a baby, returning back to work)".

## §8 Reviews (horizontal drag-scroll row)
- "What Clients & Colleagues Say" "( Reviews )": "Gita Rowan" — "Senior Marketing Manager INSTRAD"; "Pieter Wellam" — "Vice President Jansen & Jorge"; "Corinne Renner" — "Director at Renner & Associates"; "Katerina Sarto Rybova" — "Businesswoman, VP AS Montclair & equestrian".

## §9 Contact / footer
- "( Get in Touch )"; "You can schedule your free chemistry session" "here" "or simply leave me a message using the form below"; field "Briefly describe your request – I'm here to listen and think together with You"; "Submit"; "hello@beaconlabscraft.example"; "+41 (00) 000-0000"; links About / For Individuals / For Organizations / How it Works / Reviews / Contacts; "© 2025 Beacon Labs Craft. All rights reserved."; "Website by westroad-studio.example".

## §8A Motion Table
| # | Trigger | Element | Status | Build |
|---|---|---|---|---|
| 1 | Load | Portrait reveal: thin strip → full | Verified | Clip reveal, 1s stand-in |
| 2 | Scroll | About heading line-mask (scrub) | Not verified | Scroll-linked mask |
| 3 | Hover | Booking button | Not verified | No change |
| 4 | Hover | Menu button | Not verified | No change |
| 5 | Scroll | Fixed header | Not verified | Fixed |
| 6 | Drag | Reviews row | Not verified | Horizontal scroll, no auto motion |

## Responsive
- Breakpoints 480/640/980/1200px. Only desktop observed.

## What Does Not Exist
- No cookie banner, review quotes, separate pages or video.

## Build
- One self-contained index.html, inline CSS/JS, CSS placeholders, reduced-motion support.

## Verify
- Menu opens/closes and anchors scroll; portrait reveals on load; reviews row scrolls sideways; no external requests.
