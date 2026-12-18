# Ridgeline Press — Observation Notes Page for an Interactive Lens History Exhibit (1:1 Replica Prompt)

## Role
You are a careful front-end developer who builds an honest notes page when the source site could not be observed, instead of inventing content.

## Goal
Build the Ridgeline Press notes page (fictional, https://ridgelinepress.example). The source is listed as an interactive exhibit on the history of lenses and glasses, but it never loaded in a browser. One `index.html` that states only the verified facts and is marked for full replacement once a live observation succeeds.

## Rules
- Do NOT build a hero, sections, footer or subpages from search snippets or list descriptions.
- Neutral dark scheme and system fonts (the real palette and type were not observed). Generic font stacks only.
- No forms, no overlays, no `<video>`, no external resources, no loader.
- Mark the page clearly: "Must be replaced entirely once a live observation succeeds."

---

# Replica Specification

## §1 Identity
Ridgeline Press. Listed type: interactive exhibit on the history of lenses/glasses (list description, not verified page content). Observation attempt: 27 Nov 2026, 05:59–06:12 (+03).

## §2 Site map
Homepage, /pricing, /about, /blog, /contact, /careers: all failed (DNS not resolved / connection reset, two environments, HTTPS and HTTP). Not a bot check and not a 404.

## §3 Verified facts (verbatim content of the notes page)
1. The domain exists: a search result "ridgelinepress.example - Ridgeline Press" with the truncated snippet "A long read about the history of glasses: from polished reading stones to experimental spectacles. How a si…" — a snippet, not proof of page content.
2. Phase-2 list entry: "Ridgeline Press | https://ridgelinepress.example | Awwwards | Interactive exhibit on the history of lenses/glasses".
3. The site could not be loaded at all: "This site can't be reached" / name not resolved, then "The connection was reset." after a reload; retries and a retry after 60 seconds failed the same way.
4. A terminal download later returned HTTP 200 and the raw HTML contained the words "Reading stone", "glasses are the fifth most important invention", "Spectacle" and "Archive"; no visual observation exists.

## §4 Annotation
"Must be replaced entirely once a live observation succeeds."

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Preloader | Source has a 2700 ms preloader delay | Not verified | not rebuilt |
| 2 | Load | Hero | No content loaded | Does not exist | — |
| 3 | Scroll | Sections | No content loaded | Does not exist | — |
| 4 | Hover | Any | No content loaded | Does not exist | — |
| 5 | Load | Cookie dialog | No content loaded | Does not exist | — |

## Responsive
Single centred column; readable from 360px up.

## What Does Not Exist
No hero, sections, footer, subpages, forms, overlays, video or animation in this build.

## Build
One self-contained `index.html`, inline CSS, no JS needed, `prefers-reduced-motion` respected.

## Verify
Only the facts above appear; the replacement annotation is visible; no external requests.
