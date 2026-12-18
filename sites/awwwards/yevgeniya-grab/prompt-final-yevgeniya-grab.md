# Stackline Press — Psychoanalytic Psychotherapist (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds soft, editorial wellbeing sites: cream backgrounds, large serif type, letter-scramble headings, flower photography and scroll-driven sticky cards.

## Goal
Build a 1:1 replica of the Stackline Press home page (fictional, https://stacklinepress.example, served at /en): the site of a UK psychoanalytic psychotherapist offering online therapy. One `index.html`, home page only. English copy verbatim.

## Rules
- Palette: cream #F7F2E9 (token #faf5ee), soft pink #F3D9DE, mauve #8A6B7A (token #936e6c), pale taupe #C9BFAF (footer), dark serif text #3A2E33 (token #142022), burgundy #7A2E4A (WELLNESS flower).
- Type: large serif headings (hero, sections, name), light body, small uppercase sans section labels, huge faint serif numerals on cards. Generic font stacks.
- The source has a loader: cream screen, five rows of scrambled capitals with "Stackline Press" on the middle row, small "Loading website" bottom left, then a faint ring.
- Header is fixed and frosted (backdrop blur 14px). No cookie dialog, no forms, no prices, no `<video>`, no external resources. Flowers and portraits are labelled CSS placeholders.
- The intro heading tail never resolved: show "PSYCHOANALYTIC PSYCHOTHERAPY OFFERS A PATH TO DEEPER SELF-" followed by scrambled pale-pink letters; do not write the last word.

---

# Replica Specification

## §1 Identity
Stackline Press, psychoanalytic psychotherapist, online practice, UK. English. Desktop 1919×998.

## §2 Loader
As described in Rules; letters scramble, dissolve to a faint ring, then the hero appears.

## §3 Header
Left "Stackline Press" (dark serif capitals). Right "Psychotherapy", "About", "Contact"; far right "EN — UK" with "EN" underlined. No call-to-action button.

## §4 Hero
Cream with faint wavy marble outlines; a large soft-pink tulip bud whose stem runs down the page. Centred serif headline: "Sometimes what we need isn't a solution. It's the courage to truly know ourselves." No subheadline, no button. The tulip grows on first scroll.

## §5 Intro
Two floating dandelion seed heads. Heading (scrambled tail, see Rules). Summary: therapy explores the emotions, relationships and patterns that shape life — for anxiety, loss, depression, major life transitions, self-awareness and growth.

## §6 WHAT BRINGS YOU HERE
Sticky section; five cards advance horizontally with vertical scroll; circular progress indicator bottom right. Each card: flower photo left, huge faint number, heading and quote:
1. "YOU STRUGGLE WITH ANXIETY AND/OR DEPRESSION" — "Pain is inevitable. Suffering is optional." — Marta L. Lindqvist
2. "YOU FIND IT HARD TO ACCEPT YOURSELF" — "The curious paradox is that when I accept myself just as I am, then I can change." — Carl Rowan
3. "YOU ARE NAVIGATING DIFFICULT LIFE CHANGES" — "When we are no longer able to change a situation, we are challenged to change ourselves." — Viktor Franzen
4. "YOU SEEK TO HEAL PAINFUL EXPERIENCES" — "Owning our story and loving ourselves through that process is the bravest thing we'll ever do." — Brenna Browne
5. "YOU LONG FOR DEEPER RELATIONSHIPS" — "It is a joy to be hidden, but disaster not to be found." — Donald Whitcombe

## §7 YOU WANT
Wish No. 1 "BETTER SELF-UNDERSTANDING" with text about finding the deeper roots of feelings, behaviours and patterns and uncovering what is hidden beneath the surface. Titles only: 2 "Find relief from anxiety and depression", 3 "Quiet the harsh inner critic", 4 "Heal from a toxic or abusive relationship", 5 "Build deeper, more fulfilling connections", 6 "Heal your trauma". Each wish has a huge pale initial; on scroll a full-screen burgundy peony blooms with the white serif word "WELLNESS".

## §8 ABOUT ME
Long arrow line; portrait placeholder (short light-brown hair, smiling, olive round table outdoors, white shirt, dark knitted shawl). "Stackline Press". "CERTIFIED SPECIALIST:" National Council for Psychotherapy; Eastern Association of Psychotherapists; Continental Federation of Psychoanalytic Psychotherapies. "YEARS OF EXPERIENCE:" 17 years in mental health, 17 years of continuous psychotherapy training, 7 years in online therapy. Round mauve button "More details".

## §9 WHAT TO EXPECT
Accordion: "WORKING WITH ME" open by default (working in the psychoanalytic tradition, psychotherapy as a space for genuine exploration, an introductory meeting — text truncated as seen); "MY APPROACH", "MY ROLE", "THE PATH TO AWARENESS" closed (content not observed).

## §10 Footer
Pale taupe. Large "Stackline Press"; links "Psychotherapy", "About", "Contact"; "email: hello@stacklinepress.example"; bottom row "© 2026 All Rights Reserved.", "Privacy Policy", "Created by - N.VA". No address, phone or social icons.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader letters | Scramble, dissolve to faint ring | Verified | not recorded; stand-in 2 s |
| 2 | Load / scroll | Headings | Letter scramble then resolve | Verified | not recorded; stand-in 0.9 s |
| 3 | Scroll | Hero tulip | Scales up on first scroll | Verified | scroll-linked |
| 4 | Vertical scroll | WHAT BRINGS YOU HERE cards + ring indicator | Horizontal advance | Verified | scroll-linked |
| 5 | Scroll | Peony → "WELLNESS" | Blooms full screen | Verified | scroll-linked |
| 6 | Scroll | Content under header | Blurs under frosted header | Verified | — |
| 7 | Click | Accordion | Opens | Not verified | grid-template-rows 1 s cubic-bezier(.65,0,.35,1), opacity .6 s |

## Responsive
Only desktop observed; under 900px cards stack vertically.

## What Does Not Exist
No cookie banner, pop-up, chat, form, price or video.

## Build
Single self-contained `index.html`, inline CSS/JS, sticky scroll scenes, scramble effect, accordion; `prefers-reduced-motion` removes loader and scramble.

## Verify
Copy verbatim; no external requests; loader ends; cards advance with scroll; accordion toggles.
