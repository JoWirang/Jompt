# Kestrel Works Co — Offshore Ship-Owner Corporate Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained maritime corporate sites: full-bleed dark hero, red monospace eyebrows, rounded colour panels and slow fade-ins.

## Goal
Build a 1:1 replica of the Kestrel Works Co homepage (fictional ship-owning company, https://kestrelworksco.example). One `index.html`, English copy verbatim.

## Rules
- Copy verbatim, including capitals and the truncated sentences ending in "…" or an em dash; never complete them.
- Photos and films become labelled colour panels. No `<video>`, no external resources, generic font stacks (bold uppercase sans headings, monospace eyebrows, sans body).
- The source shows a full-screen loader (near-black with a white circular mark, no text): include it, briefly.
- No cookie dialog, no prices, no contact form.
- Approximate palette: charcoal #16181C, navy #0E1B2E, light grey #E9E9E7, off-white #F2F2F0, red-orange #D8402B, taupe #8A7B6B, slate #6E7680.

---

# Replica Specification

## §1 Identity
Kestrel Works Co ASA, a ship-owning company operating a modern offshore fleet. English. Observed on desktop 1919×998.

## §2 Loader
Near-black screen, white circular logo mark centred, fades out after load.

## §3 Header and hero
Full-bleed dark blue-grey photo panel of the vessel "Kestrel Works Co Zephyr" under a dusky sky; white text. Eyebrow "NAVIGATING WITH FLEXIBILITY", heading "CONQUERING CURRENTS", white pill "PLAY FILM" bottom left. Bottom strip of four slide buttons: "01 Kestrel Works Co IN BRIEF" (active, red underline), "02 SUSTAINABILITY", "03 CREW & CULTURE", "04 CAREER". Only slide 01 is built.

## §4 Intro (light grey)
Red mono eyebrow "Kestrel Works Co ASA". Right-aligned paragraph: "Kestrel Works Co is a well-known Norwegian ship-owning company that operates one of the world's most modern and flexible fleet". Grey pill "ABOUT Kestrel Works Co".

## §5 News & Insight
Eyebrow "NEWS & INSIGHT", heading "NAVIGATING WITH INSIGHT", link "VIEW ALL". Three grey cards labelled "INSIGHT" / "CORPORATE": "Navigating with Heritage. 30 Years of Conquering Currents.", "A New Brand for Kestrel Works Co: A Clearer Course for The Future", "Featured in Harbor Business Weekly: From Maritime Heritage to Global Leadership".

## §6 Two panels
Taupe: "SUSTAINABILITY AT Kestrel Works Co" / "NAVIGATING WITH RESPONSIBILITY" / "EXPLORE". Slate: "CREW & CULTURE" / "NAVIGATING WITH UNITY" / "EXPLORE". No body copy.

## §7 Fleet & Chartering
Eyebrow "FLEET & CHARTERING", heading "FLEET FOCUS", copy "Modern, flexible, and built for complexity. We operate one of the world's most advanced and energy-efficient fleets—", link "EXPLORE", then a very tall rounded navy panel with centred copy and a red "EXPLORE" button.

## §8 Stories
Eyebrow "Kestrel Works Co STORIES", heading "WE ARE KESTRELS", "Behind every operation, every innovation, every milestone — there are people with a story. Their skil…", link "DISCOVER", large grey image block.

## §9 Heritage (dark)
Eyebrow "MORE THAN 30 YEARS OF MARITIME EXCELLENCE", heading "NAVIGATING WITH HERITAGE", "Kestrel Works Co operates at the intersection of complex maritime operations, advanced sustainable tec…", "DISCOVER".

## §10 Origin Matters (split: black left, photo right)
Heading `61°40'12" N 05°10'00" E`. "Nordvik is the world's strongest maritime cluster — home to over 200 companies that together hold more than 50% of the global Kestrel Works Co market. Being a pioneer here demands something extraordinary." Button "EXPLORE OUR ROOTS".

## §11 Closing (light grey, centred)
Red eyebrow "A STEADY COURSE". "For long-standing partners and new customers alike, Kestrel Works Co represents a commitment to navigating change, mastering complexity, and delivering excellence at sea." Pill "REACH US".

## §12 Footer (black)
Columns: COMPANY (About Kestrel Works Co, Board and Management, Values & Culture, Heritage, Origin Matters, Community & Social Impact, News & Insight, We are Kestrels – Stories), OPERATIONS (Markets, Services), FLEET & CHARTERING (Fleet, Live Fleet Tracking, Chartering), CAREERS (One Kestrel Works Co, Life Onshore, Life Offshore, Open Positions), SUSTAINABILITY (Navigating With Responsibility, Climate & Energy Transition, Eco-Efficient Operations, Safety & Wellbeing, Shared Value Creation, QHSE, Sustainability Reports). "NEW VACANCIES" with "SUBSCRIBE OFFSHORE" and "SUBSCRIBE ONSHORE". "Kestrel Works Co ASA", "Harbour Road 12", "0000 Nordvik, Norway", "hello@kestrelworksco.example", "+00 00 00 00 00". "CONNECT" (instagram, linkedin, facebook, play), "MANAGE COOKIES", "TERMS & PRIVACY POLICY", "DESIGN & CONCEPT BY MERIDIAN", "2026 © Kestrel Works Co ASA", back-to-top arrow.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader | Shows, then fades out | Verified | not measured; use 1.2 s |
| 2 | Scroll into view | Text and headings | Fade up from faint to full opacity | Verified | 1.2 s cubic-bezier(.22,.7,.2,1) |
| 3 | Load | Hero slides | No auto-advance observed | Not verified | — |
| 4 | Scroll | Header | Visible at top only | Not verified | — |

## Responsive
Desktop only observed; stack grids below 900px without inventing other behaviour.

## What Does Not Exist
Cookie dialog, prices, contact form, body copy in the two colour panels, video playback.

## Build
One `index.html`, inline CSS and JS: loader, IntersectionObserver fade-ups, back-to-top. `prefers-reduced-motion` removes loader delay and fades.

## Verify
All copy and truncations match; no `<video>`, no external requests.
