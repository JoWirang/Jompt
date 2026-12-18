# Elena Vance Craft — Design & Brand Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer rebuilding the Elena Vance Craft studio portfolio exactly 1:1 as observed on 26 Nov 2026 (desktop 1919×998).

## Goal
One self-contained index.html with views for Home, Work, the Weekend case study, About and Contact (News and Feed as honest placeholders). All copy verbatim; nothing added or "improved".

## Rules
- Copy text verbatim; keep the footer year anomaly (Home "© Elena Vance Craft 2025", other pages "2026").
- No conventional top header: navigation is a translucent grey pill fixed bottom-centre on every view.
- No loader, hero button, cookie banner, pop-up, modal or form of any kind; Contact has email links only.
- No prices. The only money figures are the valuation "$1.15bn" / "$1.15 billion". Never write a currency code.
- Videos (24 on Home, 11 on Work) become labelled still panels; no `<video>`, no external assets, generic sans stack.
- News and Feed pages were not opened: show placeholders saying their content was not verified.

---

# Replica Specification

## §1 Identity
- Elena Vance Craft — https://elenavancecraft.example. Strategic brand, experience and technology studio. English. Browser title mentions "Sydney & Melbourne".

## §2 Look
- Clean white background, black sans text, neutral greys; colour comes from project imagery (bright yellow Weekend tile, black PINPOINT tile). Centred hero heading; body and captions left-aligned.

## §3 Navigation pill
- Bottom-centre translucent grey pill: "S.P.", "Work", "About", "News", "Feed", "Contact"; current page in a darker grey pill.

## §4 Home — Hero and intro
- "Elena Vance Craft" / "A strategic brand, experience, and technology studio" (no button); large white area with a strip of project images.
- "Elena Vance Craft is a strategic brand, experience and technology studio. We design intelligent, aesthetic systems for the world's leading brands and products." — "Read more".

## §5 Home — Feed
- Captioned image/video feed, e.g. "MonoStack, 2024 — Signage", "RevLoop, 2024 — Conference", "Plannera, 2024 — Website", "Plannera, 2024 — Type specimen", "Airweave with Monogram, 2024 — Logo", "Ro Bar, 2022 — Packaging", "Pinpoint, 2025 — UI detail", "Weekend with Monogram, 2026 — Interaction / Website / Website detail / Brand / Photography", "ARI with Monogram, 2023 — The Hub signage / Logo / Packaging", "Insight Academy with Monogram, 2025 — Website / Brand", "KLM Group, 2021 — Printed material", "Words for Design, 2022 — Wordmark", "Mezzo, 2021 — Wordmark". — "Explore the feed".

## §6 Home — Services and sectors
- "We're a specialist team creating end-to-end experiences, online and offline" — "Read more".
- Services: "Brand identity", "Brand strategy", "Content design", "Creative consulting", "Design systems", "Development", "Experience design", "Motion design", "and more…".
- Sectors: "AI and technology", "Arts and culture", "Design and architecture", "eCommerce and retail", "Entertainment", "Financial services", "Fashion and luxury", "Healthcare", "Hospitality and leisure".

## §7 Home — Latest work and news
- "Latest work": "Weekend — Strategy, Brand, Digital, Technology", "MonoStack — Strategy, Brand, Digital", "Pinpoint — Strategy, Brand, Digital, Technology".
- "News and updates": "the Design Awards awards Elena Vance Craft a Wood Award for our work with Pinpoint."; "Weekend Robotics valuation covered by Market Wire" / "Weekend Robotics valued at $1.15bn"; "Weekend Robotics launch covered by Circuit".
- "Tell us about your project." — "Get in contact".

## §8 Footer
- "© Elena Vance Craft 2025" (Home) / "2026" (other pages); "Studio — Office 3, Level 2, 100 Example Lane, Melbourne VIC 3000"; "Photogram", "Chirper", "Workline"; "Mail — hello@elenavancecraft.example".

## §9 Work view
- "A selection of recent projects." Yellow Weekend tile and black "PINPOINT" tile; list: Weekend, Pinpoint, Allied Resources Inc., MonoStack, Plannera 2.0, Airweave, RevLoop, Insight Academy, Plannera, RE Westvale, RevLoop (Brand), Words for Design, KLM Group, Plannera (Digital), Mezzo, Civic First Aid, Alan Crane Colour.

## §10 Case study — Weekend
- "Weekend" / "Launching a category-defining home robot" / "Project information": Client "Weekend"; Year "2026"; Website "weekend-robotics.example"; Sector "Technology"; Disciplines "Strategy, Brand, Experience, Technology"; "Life, made lighter"; "Playful Precision"; robot "Mimo"; "Skill Capture Glove"; "Series B, led by Northgate Capital at a valuation of over $1.15bn"; "Over 10,000 job applications"; "↧ Download project images".

## §11 About view
- "We design intelligent, aesthetic systems for the world's leading brands and products. With an approach grounded in insight, built on dialogue and delivered with meticulous detail, we create experiences that operate seamlessly online and offline."
- "Our approach is casual and conversational"; "We have an end-to-end service for high standards and speed" — ① Strategy (Brand architecture, Brand positioning, Brand strategy, Digital strategy, Design principles, Insight development, Naming and nomenclature, Tone of voice), ② Brand, ③ Experience, ④ Technology (lists not recorded).
- "Our interdisciplinary senior team are hands-on, from day one to launch": Dane Flint (Creative Director, Partner), Adrian Vale (Creative Director, Partner), Sami Turnbull (Design Director, Developer), Deni Lowe (Senior Designer, Developer).

## §12 Contact view
- "How to get in touch." Contact details (email, address); New business (Dane Flint, +61 400 000 101; Adrian Vale, +61 400 000 102); Socials; "Other enquiries — …"; "Want to work with us? … please send portfolios to; hello@elenavancecraft.example"; "We're not currently operating an internship program." No form.

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Bottom pill nav | Stays fixed | VERIFIED | — |
| 2 | Navigation | Pill nav | Active page darker pill | VERIFIED | — |
| 3 | Load | Feed thumbnails | Progressive fade/rise in | VERIFIED | 500ms cubic-bezier(.165,.84,.44,1) |
| 4 | Load | Video thumbnails | Still panels (media unplayable) | VERIFIED | 400ms ease-out transform + 300ms opacity |
| 5 | Scroll | Home feed | Items shift as the page scrolls | VERIFIED | 500ms cubic-bezier(.165,.84,.44,1) |
| 6 | Hover | All | — | NOT OBSERVED | — |
| 7 | Auto | Carousel / slider | — | NOT OBSERVED | — |
| 8 | Load | Loader, top header, cookie banner, forms | — | DOES NOT EXIST | — |

## Responsive
- Only desktop observed; build stacks grids to one column below 760px and keeps the bottom pill.

## What Does Not Exist
- Loader, top header, hero button, cookie banner, pop-up, modal, any form, prices, video controls, Sydney address in the footer.

## Build
- Single index.html with inline CSS/JS, hash-free view switching from the pill, labelled CSS panels for imagery, progressive thumbnail fade-in, motion off under prefers-reduced-motion.

## Verify
- Every quoted string present; footer year anomaly kept; no external requests; no `<video>`; no form fields.
