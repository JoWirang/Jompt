# Aurelia Lab House — Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds a playful digital design studio portfolio whose home page is permanently covered by a pale wordmark loader.

## Goal
Build a 1:1 replica of the fictional studio Aurelia Lab House (aurelialabhouse.example). One `index.html` with the home view and five empty sub-views (`#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`). Tab title "aurelialabhouse.example". English copy verbatim.

## Rules
- The home page was only ever seen covered by the loader: a huge, very pale script wordmark "Aurelia Lab House" over a pale grey page, with the header pill near the vertical centre. Build that loader state, then render the page-text content below it with an honest note that it was never seen visually.
- Keep numbers exactly: "Views" "366" then "372" (live counter, never a fixed stat), "Online" "1", "More 45", "01". Do not explain "01" or "More 45".
- No pricing, footer, cookie dialog or pop-up exists. No fonts are named; use generic stacks (a script-like cursive for the wordmark, a grotesk sans for the rest).
- All project imagery is replaced by labelled CSS panels. No `<video>`, no external resources.

---

# Replica Specification

## §1 Identity
Aurelia Lab House, a design studio "focused on playing with all things digital". Language English. Desktop 1919 × 998 observed only.

## §2 Header pill
White pill "aurelialabhouse.example", brown toggle "1", lime-green "Menu". On the home page the pill sits near the vertical centre; on sub-pages it sits at the top. Menu was not clicked (no verified behaviour).

## §3 Home (page-text order)
1. H1 "aurelialabhouse.example"; H2 "A design studio that is focused on playing with all things digital."; button "More info"; link "hello@aurelialabhouse.example" ("Email"); link "Social".
2. Featured project: "Page dot 1"–"Page dot 8", buttons "1"–"8", "More 45", "PLAY", "Shop" (cart icon), "Views" "366"→"372", "Online" "1", "Coming soon", heading "PV Model".
3. Work list, 52 linked headings in order: PV Model, 50-50, Ridgeline e-collection, Daisy Chain, Studio Verel, KR Dario Vex, Morning (01), QM Hello, Ovra, Capsule, KR Julian Forde (01), Time is Running Out, Impossible Objects, Anyways, One House, Strider Scorpion, Kin Goods, .Arc, THRSS, Strider IWD, 52 Fenner, Sports Banger, Kidd Black Friday 21, CTRL-R, FAFA Projects, Murrow Foundation, WCA MA+BA, Fracture Magazine, OSKALAND, Good Measure, Communitea, Aurelia Lab House Rocks, Kidd Airline Day, Tallo, SVC Real:Time, Kidd Black Friday 20, Tomas Wren, Trivane ZX, Tilo Vance, Pagge.Land, Centrepeace, Kristof Mellan, Nextframe.example, Pressyard, Buttress Studio, Conall Brennan, Hervisions, Grounded, Timesheets, Virtual Gap Year, SonaFwip, Agenda 2020.
4. End: "Back to top", three unnamed buttons, panel "3d Aurelia Lab House logo in loading state".

## §4 Sub-views (/pricing, /about, /blog, /contact, /careers)
Each shows H1 "Nothing here!" plus a second H1 "aurelialabhouse.example". Grey text with the pale wordmark behind it on pricing/about/blog; black text without the wordmark on contact/careers. Page text: "Views" "undefined" first, "372" later, "Online" "1", "Coming soon". No other content.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Wordmark loader never clears | load | pale wordmark pulses, stays forever | pulse .2s cubic-bezier(.4,0,.6,1) infinite; opacity 500ms delay 1s | verified |
| 2 | Views counter 366 → 372 | load | live counter | untimed | verified |
| 3 | Menu pill | click | not clicked | transition-colors 500ms | unverified |
| 4 | More info hover | hover | pulse | .2s infinite | unverified |
| 5 | Featured dots / 1–8 / More 45 | click | not clicked | frame transition 500ms | unverified |
| 6 | Project links, email, Back to top | click | not clicked | — | unverified |

## Responsive
Only desktop observed; stack to one column under 768px (breakpoints 640/768/1024/1536).

## What Does Not Exist
Footer, cookie dialog, pop-ups, pricing, sub-page content, addresses, phone numbers.

## Build
One `index.html`, inline CSS and JS, hash routing for the five empty views, Views counter ticking 366 → 372, reduced-motion support.

## Verify
- Loader wordmark visible on home at all times; 52 project names in order; sub-views read "Nothing here!".
