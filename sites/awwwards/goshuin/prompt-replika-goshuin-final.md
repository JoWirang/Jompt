# ChronoBox Lab — Paginated Digital Book for a Temple-Stamp Journal App (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial, book-like sites: fixed-height pages inside a frame, paper-and-ink palettes, charts and phone mock-ups.

## Goal
Build a 1:1 replica of the ChronoBox Lab site, the marketing site of a fictional iOS journal app for collecting temple and shrine seals. The site is not a scrolling page but a **14-page digital book** shown inside a framed viewport, with a persistent header, a pagination bar and a "Pause motion" button on every page.

## Rules
- A single book view; pages change instantly (no transition) with "← Previous" / "Next →" or the "Go to page" selector. "Next →" is disabled on page 14. Pages do not scroll.
- No loader, no autoplay video, no carousel, no cookie dialog, no prices (money amounts shown are content data about temple fees, not app prices).
- Long paragraphs in the original were summarised; keep them short and in this spirit.
- "Pause motion" stops the cover pattern animation (add class `paused`).
- Real temples are replaced by fictional ones; all images are labelled CSS panels or phone mock-ups; no external images.
- Respect `prefers-reduced-motion`: no animation.

---

# Replica Specification

## §1 Identity
- Name: **ChronoBox Lab** (a stamp-book app; "御朱印帳" is shown as the Japanese subtitle).
- Platform: iOS app, site is a 14-page book. Desktop viewport 1919×998 observed.

## §2 Site Map
Single view `#book`; pages anchored as `#page-N`. Contents menu entries: "The App", "History & Culture", "The Data", "Your First ChronoBox Lab", "Support".

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--paper` | `#F9F7F2` | Book page |
| `--page2` | `#FAF7EE` | Alternate page |
| `--ink` | `#2D3435` | Text |
| `--accent` | `#914D40` | Seals, links |
| `--accent-deep` | `#793E34` | Hover |
| `--navy` | `#2C414B` | Wave strip on cover |
| `--forest` | `#2F493E` | Page 14 full-bleed |
| `--muted` | `#626761` | Secondary text |
| `--gold` | `#C9A227` | Thin frame around the book |

## §4 Typography
System stacks only. Sans: `-apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif`. Serif: `Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif`. Page headings serif, `clamp(48px, 5.15vw, 75px)` desktop and `clamp(43px, 11vw, 65px)` mobile; labels and body small sans in muted colour.

## §5 General Layout
Single centred column; the book fills the viewport inside a thin gold frame. Persistent header: left torii-gate mark + "ChronoBox Lab" and "御朱印帳"; right "Contents" and a language switch "日本語 / EN" (EN underlined). Bottom bar: "← Previous", centre "Page N / 14 · [page title]" with a "Go to page" selector listing all pages, "Next →". "Pause motion" button bottom right. Radius 8px on cards, 50% on dots. Most pages are two columns (text / image).

## §6 Pages
1. **ChronoBox Lab, A ChronoBox Lab** (cover) — subheading "ChronoBox Lab"; a short paragraph: the ChronoBox is the seal received when visiting a shrine or temple, and the app turns that paper tradition into a searchable, shareable digital collection; vertical strip "御朱印帳"; button "Start your journey ↓"; navy wave-pattern strip animated with a 3s ease-in-out infinite ink-tide.
2. **Explore ChronoBox Lab** — "From first visit to your hundredth temple". Columns "Visiting a temple" and "What's inside"; two photo panels labelled "ChronoBox Lab in a goshuin-cho" and "A ChronoBox Lab book full of memories"; bullets, e.g. "A ChronoBox Lab is a seal from a temple or shrine, given to a visitor".
3. **Your Travel Journal** — "Keep ChronoBox Lab visits in one place". Phone mock-up with tabs "My Stamps / Map": "Hoshiyama Jingu — 1 visit", "Asagiri-ji — 3 visits", "Kitamori Tenmangu — 2 visits", "Kandawa Myojin — 1 visit", "Inariyama Taisha — 1 visit"; bottom tabs "Home / Map / Stamps / My Page". Right: "Search your collection".
4. **Scan & Save** — "Capture a ChronoBox Lab in seconds". Large phone mock-up "Scan ChronoBox Lab" with "Choose from Photos" and "Scan now"; small red-stamped page photo; paragraph on on-device recognition; small print "ChronoBox Lab recognition is performed on-device." and "Photos are stored locally".
5. **Why ChronoBox Lab** — "Paper books fade. Memories don't." Columns "Your collection, always with you" and "Made for the journey".
6. **Create Your Own ChronoBox Lab** — "Design a ChronoBox Lab with your name." Two phone mock-ups (editor with "Name" and "Add text"; finished design "Akihabara / 2026.11.24"), small red seal; button "Start creating →".
7. **Visiting with Care** — "ChronoBox Lab etiquette". Right column: "A visit, not a purchase — A ChronoBox Lab is a sacred record, not a product."; "Be respectful — Bow, be quiet, and take your time."; "Ask first — Some temples pause ChronoBox Lab during busy times."; "Care for your book — Keep your goshuin-cho clean and safe." Left: small portrait with caption "At a shrine, remember to take off your hat."
8. **Temples, Shrines & ChronoBox Lab** — "A tradition of faith, art and ChronoBox Lab". Timeline: "Heian Period (794–1185)" — "The first ChronoBox Lab appear as proof of a pilgrimage."; "Edo Period (1603–1868)" — "Pilgrimages become popular, and ChronoBox Lab spread."; "Meiji Period (1868–1912)" — "Shrines and temples are separated, and ChronoBox Lab take their modern form."; "Today" — "ChronoBox Lab are collected by visitors of all ages."
9. **Hoshiyama Jingu** — "Tokyo's most visited shrine"; short paragraph; photo caption "The main gate of Hoshiyama Jingu"; stats "1920 — Founded", "170 acres — Forest area", "3M+ — Visitors a year", "500–2,000 yen — Typical ChronoBox Lab fee".
10. **Japan's Temples & Shrines** — "Where ChronoBox Lab are collected". Cards: "Asagiri-ji, Tokyo — Tokyo's oldest temple, founded in 645."; "Inariyama Taisha, Kyoto — Famous for its 10,000 vermilion torii gates."; "Mizukagami Shrine, Hiroshima — A world-heritage site, floating on the sea at high tide." Stats: "77,000+ — Temples & shrines", "500–1,000 yen — Typical ChronoBox Lab book", "300 yen — Typical ChronoBox Lab fee".
11. **Temple & Shrine Trends** — "ChronoBox Lab and tourism in numbers". Bar chart "Temple visitors in Japan": 2019 31.9M, 2020 4.1M, 2021 0.2M, 2022 3.8M, 2023 25.1M, 2024 36.9M (bars grow in 600ms `cubic-bezier(.2,.65,.25,1)`, a stamp appears 250ms). Right: "2024: a record year — 36.9 million visitors came to Japan in 2024."; "A tradition for everyone — ChronoBox Lab are collected by visitors of all ages."
12. **Sources & Notes** — "Where the numbers come from"; bullets "National Tourism Board (NTB)", "Ministry of Land and Tourism", "Tourism Agency", "World Heritage Centre", "Hoshiyama Jingu official website"; note "Visitor numbers are from NTB."
13. **Help & Support** — "Questions? We're here to help." FAQ: "Can I use ChronoBox Lab offline?" — "Yes, your collection is available offline."; "What if a temple doesn't offer ChronoBox Lab?" — "Not every temple offers ChronoBox Lab. Ask at the shrine office."; "Can I share my collection?" — "Yes, share a ChronoBox Lab or a whole collection."; "How do I contact support?" — "Email us at hello@chronoboxlab.example"; button "Email support".
14. **Start Your Journal** — forest-green full-bleed torii-gate and temple-path panel, heading "Start Your Journal", button "View on the App Store ↗". Footer strip (only here): "ChronoBox Lab", "Your places. Your pages. Your memories.", "Your First ChronoBox Lab", "Support", "Privacy", "Licence", "Contact", "© 2026", "Northfield Studio", "ChronoBox Lab for iPhone ↗". Contents menu can be opened here.

## §8 Components & Interactions
- Page change: instant. Buttons: arrow icon `transform 200ms` with a 3px hover shift; `.button` `background, transform 220ms`; tour arrow `transform 240ms cubic-bezier(.22,.68,.2,1)`; scene images `180ms ease-out`.
- Contents menu: a `<details>` list that closes with "Contents ×".
- Pause motion toggles the cover animation off.

### §8A Interaction table
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Prev / Next / selector | click | Page swaps instantly | none |
| 2 | Contents | click | List opens / closes | none |
| 3 | Cover strip | load | Ink-tide pattern loops | 3s ease-in-out infinite |
| 4 | Chart | page 11 shown | Bars grow, stamp appears | 600ms / 250ms |
| 5 | Pause motion | click | Stops animation | — |

## Responsive
Only desktop was observed. Below 700px: single column, headings per §4, phone mock-ups stacked.

## What Does Not Exist
No scrolling content, no loader, no autoplay video, no cookie dialog, no pricing, no secondary pages in this build.

## Build
One self-contained `index.html`, inline CSS / JS, CSS phone mock-ups, system fonts only.

## Verify
- 14 pages in order with exact titles; Next disabled on 14; footer strip appears only on 14.
- Chart values and timeline copy match §6.
