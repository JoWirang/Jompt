# Studio Vesper Systems — Personal Portfolio Timeline (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, image-led personal portfolios driven by scroll: a fixed header, a white page and one horizontal timeline of work.

## Goal
Build a 1:1 replica of the Studio Vesper Systems site (https://studiovespersystems.example), the fictional portfolio of an interface designer: a single page whose vertical scroll moves a horizontal timeline of projects from 2026 back to 2004, ending in a short bio. One `index.html`. English copy verbatim.

## Rules
- There is no H1 anywhere. The largest text is the header name "Studio Vesper Systems" with the year under it.
- Copy text verbatim, including the role/company/year lines and the level-4 heading "0" shown on every text project (its meaning is not stated; do not interpret it).
- Add nothing: no prices, stats, testimonials, cookie dialog, loader, pop-up, copyright footer or extra pages. /pricing, /about, /blog, /contact and /careers all redirect to the homepage.
- Every photo or device image becomes a labelled CSS/SVG panel; no `<img>`, `<video>` or `<audio>`.
- Colours: white background, black text, coloured imagery (visual estimates). Font: a light grotesque sans (name withheld) — use a generic sans stack.
- Numbers inside images are image text, not stats: "Correct 94%", "Incorrect 6%", "80% of your images are predicted correctly, 20% incorrectly." (both kept, not reconciled), "All Images 80%", "Fern 74%", "Grass 86%", "Manzanita 74%", "Toyon 86%", thermostat "72".

---

# Replica Specification

## §1 Identity
Studio Vesper Systems — personal portfolio of an entrepreneur and interface designer. Tab title "Studio Vesper Systems". English. One page, horizontal timeline of work 2004–2026.

## §2 Header (fixed)
Left: "Studio Vesper Systems" with the current timeline year under it ("2026" at the top). Right: "About", "Social", "Photos". The header stays visible during scroll.

## §3 Opening image — Coastal Plants (2026)
Image only, no text heading. Laptop screen shows "Coastal Plants", "All Images", "Label", "Train", "Play", "Correct 94%", "Incorrect 6%", "80% of your images are predicted correctly, 20% incorrectly." and the class list "All Images 80%", "Fern 74%", "Grass 86%", "Manzanita 74%", "Toyon 86%". Two phones on the right partly show "Quest for a Superbee" and a "Facenet" feed.

## §4 Timeline projects (newest first)
Each has a heading, a role line and the level-4 heading "0", plus collaborator names where recorded:
- "Lumo" — "Founder Acquired by Vantor Systems 2020" — Kellan Shore, Bram Barlow, Jory Cain, Aldo Mendes, Marten Beil, Zane Stigby, Remy Gilford, Studio Vesper Systems.
- "Instant Stories" — "Interface Design Facenet 2015" — Marlo Zane, Corin Cole, Milo Rennick, Bennet Lang, Sharon Studio Vesper Systems, Studio Vesper Systems.
- "Paper" — "Interface Design Facenet 2015" — Marlo Zane, Corin Cole, Milo Rennick, Brin Walford, Jody Flint, Bennet Lang, Sharon Studio Vesper Systems, Studio Vesper Systems.
- "Hearth" — "Interface Design Acquired by Globix 2014" — Tavi Fendel, Dario Sloane, Fenn Boulter, Theo Crabb, Studio Vesper Systems. Thermostat image reads "72".
- "Pop Fold Press" — "Founder Acquired by Facenet 2011" — Alder Grey, Carey Melton, Dunn Brock, Kimo Tessar, Aston Sarno, Brett Vale, Studio Vesper Systems. Book image titled "Our Solar System".
- "oPad Photos", "oPad Maps" — "Interface Design Orchard 2010".
- "oPhone Maps", "oPhone Photos", "oPhone Camera", "oPhone Controls", "oPhone Battery" — "Interface Design Orchard 2007".
- "Time Vault" — "Interface Design Orchard 2006".
- "Photo Nook" — "Interface Design Orchard 2005".
- "Savory Shelf" — "Founder Savory Monster 2004" — Will Shapley, Tam Orwick, Dree Hamlet, Scot Mayer, Jeb Roone, Studio Vesper Systems.
Orchard projects list varying combinations of Stav Jonas, Scott Fairwall, Gray Christen, Bas Orling, Iman Chaudry, Stef Lemaire, Marcel Van Oost, Fredo Anzar, Rick Dellow and Studio Vesper Systems (exact combinations not recorded).

## §5 Closing bio
"Studio Vesper Systems is an entrepreneur and interface designer based in Larchvale, Northmere. Their work can be seen at KindFrom. Outside of design, Studio Vesper Systems is a passionate photographer, gardener, husband and dad." Links: "KindFrom", "Email", "Social", "Photos". A small unnamed button sits at the very end.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Blank → pale → solid load | load / reload | white, then very pale layout, then full black text and colour | verified (JS opacity) |
| 2 | Timeline slides sideways | scroll | vertical scroll translates the timeline left | verified (JS translate3d) |
| 3 | Header year jumps | scroll | 2026 → 2011 → 2010 → 2007 → 2006 → 2005 → 2004 | verified |
| 4 | Links, project entries, end button | click | destinations not verified | not verified |
| 5 | Loader, cookie dialog, hero video | — | — | do not exist |

No CSS transitions exist on the source; all motion is script-driven. Respect prefers-reduced-motion (skip the fade, keep a plain horizontal scroll).

## Responsive
Only desktop (1919 × 998) observed. The source has one breakpoint at max-width 600px; under it, stack the timeline vertically.

## What Does Not Exist
H1, pricing, stats, testimonials, separate About/Blog/Contact/Careers pages, copyright footer, cookie dialog, loader, pop-up, video.

## Build
One self-contained `index.html`, inline CSS and JS: fixed header, tall scroll container with a sticky horizontal track moved by translate3d, year label updated from the visible project, a one-time pale-to-solid fade. Generic sans stack, CSS/SVG image panels.

## Verify
- No H1; header shows the year jumps in the listed order.
- Every text project shows its role line and "0".
- In-image numbers appear only inside image panels.
- Nothing from "What Does Not Exist" appears.
