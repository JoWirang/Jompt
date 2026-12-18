# Ledgerly Two — Print Reading Digest SaaS (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial product landing pages: white page, large serif headlines, sans body, dark brown pill buttons and soft warm-grey cards.

## Goal
Build a 1:1 replica of the Ledgerly Two homepage (fictional, https://ledgerlytwo.example): a service that saves the articles you read online and typesets them into a printed digest. One `index.html` with the homepage plus "On paper" and "How it works" views that reuse the header and footer (their bodies were not recorded: show only a title). English copy verbatim.

## Rules
- Copy text verbatim. Lines cut in the source end with "…" and are never completed.
- Colour and type in words only: white page, dark brown/black text, dark brown pill buttons with white text, warm light-grey FAQ cards. Do not use orange as an accent (listed by the gallery but not seen live). Headlines: serif, regular/medium; body and nav: sans-serif. Generic font stacks, invented hex values.
- No pricing table. "$9 for a 50-page emailed PDF" is unverified and must not appear.
- Logos and images (envelope, desk, extension, signature, portrait) are labelled CSS placeholders. No `<video>`, no external resources, no cookie banner, no login.

---

# Replica Specification

## §1 Identity
Ledgerly Two, SaaS that prints your saved reading. English only, light theme. Desktop observed.

## §2 Header
Logo "Ledgerly Two" left; "On paper", "How it works", "About", "FAQs" centre; dark pill "Add to Browser" right.

## §3 Hero (centred)
"For the reading you've been meaning to do." — "Ledgerly Two turns your open tabs into a beautifully typeset digest — ready to enjoy at leisure". Pill "Build your first Ledgerly Two". Note "First one's on us — no sign-up, 3 minutes." Image "A Ledgerly Two issue tucked into its envelope".

## §4 Trusted by
"Trusted by learners at" — NIT, Pinboard Co, Bayview University, University of Northgate, SouthMark Equity Partners, Attic Orbital.

## §5 Discovery
"The web is built for discovery, not deep reading." — "The web serves you the next thing, never helps you finish the last." — "Right-click any page to add it to your queue, we make it a print ready."

## §6 Intention
"Ledgerly Two brings back reading with intention" — "Ledgerly Two takes the pages you've saved and typesets them into one uniform issue. The same articles…" Terms: "Made to mark up" — "Wide margins and real paper, so you can underline, highlight, and take notes."; "Curated by you" — "Every page is something you chose, not an algorithm."; "Reads like a book" — "Every source, from a newsletter to a PDF, reset into one clean, consistent design." Button "Add to Browser". Carousel image "A Ledgerly Two issue open on a desk, marked up by hand" with "Go to slide 1 / 2 / 3".

## §7 Testimonial
""The single most useful addition to my daily workflow."" — "Laurel Franco, AI Safety @ Pinboard Co". "Trusted by engineers, researchers, and self-learners". Button "Add to Browser".

## §8 How it reads
"Designed to be read, then re-read" — "Add articles as you browse. We typeset it into one issue and email it to you as a PDF, ready to read…" Steps: 1 "Add anything using the Ledgerly Two extension"; 2 "Queue" — "One click saves articles to your Queue, even posts from your paid subscriptions"; 3 "Ship whenever you're ready"; 4 "Read" — "Every article is typeset and formatted into your own Ledgerly Two, offline ready."

## §9 Founder story
"The Next Evolution of the Reading List": "Hi, my name is Pranav." / "I built Ledgerly Two to escape the frustrating cycle I was trapped in. I'd find incredible, deeply ins…" / "I never actually read them." / "I tried everything: read-it-later apps, bookmark managers, even vertical-tab browsers." / "Nothing worked." / "The moment I opened an article, a notification would pop up or my eyes would glaze over from the gla…" / "Then last summer, I had to get an old collection of articles physically printed, since they only exi…" / "it was the first long-form text I read from start to finish in months." / "I realized that while the internet is brilliantly designed for search and discovery, it is fundament…" / "moving the reading itself from digital to physical was the solution to my reading problem." / "Our goal is to be the most meaningful addition to your knowledge workflow. Ledgerly Two has brought bac…" / "Thank you for reading with us." Signature and portrait placeholders; "Pranav Sethi, Founder, Ledgerly Two"; button "Build your first Ledgerly Two".

## §10 FAQs (accordion)
"FAQs" — "Everything you might want to know before your first issue. Can't find the answer you're looking for? Contact us". 1 "What is Ledgerly Two?" (open) — "Ledgerly Two is a premium print digest of the articles you save online. Save as you browse — read whenever you're ready, on paper." Collapsed ("+"), answers not recorded: "How is it different than printing articles?", "Which browsers does it work on?", "How much does it cost?", "When am I charged?", "What can I save?", "What does it actually look like?", "How many articles can I include?".

## §11 Footer
Logo "Ledgerly Two"; "Contact", "Support", "Privacy Policy", "Terms of Use"; "© 2026. Eastern Cell Labs Inc. All Rights Reserved."

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Click | Carousel dots | Change slide (slides 2–3 content unknown) | Not verified | use 0.4 s fade |
| 2 | Click | FAQ items | Collapsed items stayed collapsed when tested | Not verified | — |
| 3 | Hover | Pills | Not recorded | Not verified | — |

## Responsive
Desktop only observed. Under 768px the nav collapses to logo plus "Add to Browser" and steps stack.

## What Does Not Exist
Pricing table, video, maps, search, cart, language switcher, dark mode, cookie banner, About page body.

## Build
One `index.html`, inline CSS/JS. Hash views #on-paper and #how-it-works. Carousel dots switch placeholder slides; FAQ uses `<details>` with the first open. `prefers-reduced-motion` removes fades.

## Verify
- All copy verbatim; cut lines end with "…"; no price shown.
- Views switch and return; first FAQ open, others collapsed.
- No `<video>`, no external requests.
