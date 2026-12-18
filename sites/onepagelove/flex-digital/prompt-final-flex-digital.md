# Cinder Works 78 — Studio Portfolio Note Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds honest, fact-only placeholder pages when a source site could not be observed, without inventing any content.

## Goal
Build a note page for Cinder Works 78 (cinderworks78.example), a fictional studio portfolio site. The source never loaded in either observation environment, so the page records only the verified facts of that failed observation. One `index.html`; the six observed routes (home, pricing, about, blog, contact, careers) all show the same note.

## Rules
- Invent nothing: no hero, headings, copy, products, prices, testimonials, contact details, video or iframe from the studio itself.
- No H1 on the page; the browser error heading "This site can't be reached" belonged to the browser, not the site, and is not built as a heading.
- Copy below is verbatim; keep it as written.
- Plain note style: white page, near-black text, light grey panel, 8px radius, generic sans-serif font stack.
- No loader, cookie banner or blocking panel (none was observed).
- No standalone currency tokens.

---

# Replica Specification

## §1 Identity
Name "Cinder Works 78"; site type: studio portfolio (agency/studio landing page); tab title during observation: "cinderworks78.example". Observation date: 29 Nov 2026. Both environments failed: Env 1 ERR_TIMED_OUT, Env 2 ERR_CONNECTION_CLOSED, including a reload and fresh-tab retries. The terminal fetch returned HTTP 000 with 0 bytes, so no CSS values were measured.

## §2 Header
Logo text "Cinder Works 78" at left; nav links "Home", "Pricing", "About", "Blog", "Contact", "Careers". Each link shows the same note (hash routes).

## §3 Note panel
1. Panel title: "Site note — Cinder Works 78 could not be observed".
2. Explanation: "This is a verified-facts note page. The live site did not load in either observation environment, so no site content is reproduced here."
3. List "What was observed": "Env 1: ERR_TIMED_OUT on all six URLs"; "Env 2: ERR_CONNECTION_CLOSED on all six URLs, including fresh-tab retries"; "URL attempted: cinderworks78.example"; "Tab title: cinderworks78.example"; "Browser address: chrome-error://chromewebdata/"; "No redirect"; "No blocking panel"; "Scrolling not possible".
4. List "What is not here": "No headings, copy, products, prices, testimonials, contact details, video or iframe from the site."
5. Closing note: "This page needs a full replacement build once the site can be observed live."

## §4 Footer
"Cinder Works 78 — note page only (batch 209). Site unreachable in both environments, 29 Nov 2026."

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Homepage never loaded (Env 1 timeout, Env 2 connection closed, after reload) | never loaded | not applicable | Verified |
| 2 | /pricing, /about, /blog, /contact, /careers never loaded | never loaded | not applicable | Verified |
| 3 | No site loader, blocking panel, video or iframe observed | not recorded | not recorded | Verified |

The build adds only a gentle fade of the panel on route change (placeholder), disabled under `prefers-reduced-motion`.

## Responsive
Not observed. Keep a single centred column (max about 720px) that stacks the nav below the logo under 600px.

## What Does Not Exist
Hero, product sections, pricing tables, testimonials, contact form, footer links, social icons, images, video, iframe, loader, cookie banner.

## Build
Single self-contained `index.html`: inline CSS and JS, no external requests, no images, generic font stacks, hash routing for the six nav items.

## Verify
- No H1; panel title and lists match §3 verbatim.
- All six nav routes show the same note.
- No external URLs, no `<video>`/`<audio>`/`<iframe>`.
