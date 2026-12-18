# Loom Works North — Architectural visualisation studio portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet, black-and-white studio portfolios with a full-bleed CGI hero, a filterable image gallery, listing pages and a detailed enquiry form.

## Goal
Build a 1:1 static replica of the Loom Works North homepage (loomworksnorth.example) plus About, Gallery, Case Studies, Interactive, Press, Contact and the site 404 (/pricing, /blog, /careers) as one `index.html` with hash views.

## Rules
- English copy only, verbatim from the report. Unrecorded items (196 gallery captions, 26 press titles, long About and testimonial paragraphs) become note panels, never invented text.
- Photos are labelled CSS blocks. Both /interactive films and the gallery cinemagraphs are labelled panels — no `<video>` or `<iframe>`.
- A cookie banner sits bottom centre on every view; its buttons only close it in the build. The form only shows a static confirmation.
- Fonts: generic sans stacks (measured halyard-display, weight 300 for H1). No currency codes; only the two money figures below appear.

---

# Replica Specification

## §1 Identity
- Loom Works North — architectural visualisation studio, UK (Bournemouth) and Dubai: "CGI renderings, animation and film for buildings before they exist". Services: Imagery, Animation, Cinemagraphs, 360° tour, Sales platform, Digital twin, and the interactive platform "Tomorrowspace".
- Colours (screenshot estimates): white #FFFFFF page, #111111 text, #555555 secondary, #999999 meta, #EEEEEE lines and image blocks, #000000 hero. Measured tokens: --bg #141312, --fg #ece8e2, --ink #1b1916, --stone #c9b79c, --muted #9a958d, --surface #1c1b19, --field #dfd9cf. No accent colour.
- H1 clamp(34px,5.6vw,76px), weight 300, line-height 1.04. Eyebrows, filters and buttons in capitals. Square corners (radius 2px), pill toggles 999px. No shadows. Breakpoints 600/700/760/900px.

## §2 Header (all views)
Logo "Loom Works North." top left; nav top right "About", "Gallery", "Case Studies", "Interactive", "Press", "Contact". Sticky; the current page is underlined. No CTA, search, account or language picker.

## §3 Homepage
1. Full-screen dark CGI interior hero: H1 "The Art of the Unbuilt.", subtext "Artists in approach. Partners in delivery.", links "CONTACT US" and "SCROLL" (pulsing arrow), caption "Melbourne Arts Precinct, MAPCo: the new public realm at the heart of the precinct".
2. Gallery: title "Gallery"; intro "From private houses to presidential libraries, for more than a decade our ethos has remained unchanged: to capture the emotion and atmosphere at the heart of architecture."; filters "ALL 200", "EXTERIORS 60", "INTERIORS 98", "DETAILS 42", "LANDSCAPE 16"; grid of 200 tiles. Recorded captions: "Boerum Place, Brooklyn — Avdoo + Partners and Brent Buck Architects", "11 Hoyt, Brooklyn", "Villa J, Palm Jumeirah", "Melbourne Arts Precinct".
3. Footer. Nothing else sits between the gallery and the footer.

## §4 About
Title "About Loom Works North | Architectural Visualisation Studio, UK and Dubai". Eyebrow "ABOUT Loom Works North", H1 "The Art of the Unbuilt.", intro (summarised; quote: "Loom Works North is an architectural visualisation studio led by artists, creative thinkers and technologists. We create CGI renderings, animation and film for buildings before they exist…"). "WHO WE ARE": studios in Bournemouth, UK, and Dubai; "more than 400 projects and over $30bn worth of projects"; "recognised by more than 40 publications and awards". "HOW WE WORK": "01 Listen", "02 Interpret", "03 Visualise", "04 Refine". "RECOGNITION": "Architizer A+ Awards, 3D Awards, CGarchitect Architectural 3D Awards, Dezeen Awards, Design Awards, FRAME Awards, Prix Versailles, RIBA Awards, World Architecture Festival". Link "CONTACT US". No team names.

## §5 Gallery
Same title, intro, filters and grid as the homepage gallery.

## §6 Case Studies (11)
"4–5 Gansevoort Street, New York"; "A Private Beachfront Villa, Palm Jumeirah"; "Melbourne Arts Precinct MAPCo"; "Our Studio"; "Boerum Place, Brooklyn"; "Villa J, Palm Jumeirah"; "The Peak, Palm Jumeirah"; "11 Hoyt, Brooklyn"; "The New York Life Building"; "One St Peter's Square"; "Regent's Park Crescent". Detail pages were not opened.

## §7 Interactive
"Villa J, a walkthrough" (caption "VILLA J, PALM JUMEIRAH"; autoplay film with no visible controls: garage/car, curved floor/wall, glass doors). "Powder Haven in Tomorrowspace: from the mountain masterplan into the lodge" (snowy mountain masterplan, no play button). Both are labelled panels.

## §8 Press
Title "Press | Loom Works North". 29 dated articles, Oct 2026–Jan 2023. Recorded: "Oct 2026 — CGI in the age of AI: Loom Works North on craft, technology and the human touch"; "Sep 2026 — Inside the rise of architectural visualisation"; "Aug 2026 — Darling Harbour precinct redesign revealed"; Aug 2026 headline "A ‘wow’ $4.85m condo in this exclusive Manhattan area" (about 11 Hoyt).

## §9 Contact
Title "Contact Loom Works North | Start a Conversation". H1 "Start a conversation". Intro "We have studios in the UK and Dubai, equipped to handle projects of any scale. Tell us about your project, or ask for a demonstration, and we’ll get back to you." "Prefer email? hello@loomworksnorth.example". Testimonial from "Marlin Torres, Creative Director, Pandiscio Green" (text not recorded). Details: "New projects — hello@loomworksnorth.example"; "Loom Works North UK — Burlington House, Old Christchurch Road, Bournemouth BH1 2HZ — +44 (0)1202 295161"; "Loom Works North Dubai — Dubai, UAE — By appointment only — hello@loomworksnorth.example"; "Careers — hello@loomworksnorth.example".
Form: "NAME"; "EMAIL"; "COMPANY"; "PROJECT LOCATION" (placeholder "City, country"); "WHAT YOU NEED — Choose any" pills "Imagery", "Animation", "Cinemagraphs", "360° tour", "Sales platform", "Digital twin", "Not sure yet"; "MESSAGE" (placeholder "The project, timings, and anything else that would help"); "DRAWINGS OR BRIEF — Optional" ("Add files or drop them here — PDF, images, Word, PowerPoint or ZIP · up to 5 files, 8 MB in total"); "OR SHARE A LINK TO LARGER FILES" (placeholder "Dropbox, WeTransfer, Google Drive…"); note "We’ll only use your details to reply to your enquiry. See our privacy policy."; button "SEND ENQUIRY →"; hidden field "LEAVE THIS EMPTY".

## §10 Site 404 (/pricing, /blog, /careers)
Title "Page not found | Loom Works North". H1 "This page isn't here." Text "Use the menu or the button below to continue exploring, or head back home." Button "BACK TO HOMEPAGE". The URL stays as requested.

## §11 Footer (all views)
"Loom Works North UK" / "+44 (0)1202 295161"; "Loom Works North Dubai" / "By appointment only"; "hello@loomworksnorth.example" (twice); "Instagram"; "LinkedIn"; "© 2026 Loom Works North Limited · Registered in England and Wales, company number 09149273"; "Privacy & cookies"; "Cookie settings". White footer, no postal address.

## §12 Cookie banner (all views)
Bottom centre: "We’d like to use Google Analytics cookies to understand how the site is used. They’re only set if you accept. Privacy & cookies" (last phrase a link). Buttons "REJECT", "ACCEPT".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Sticky header on scroll | not recorded | not recorded | Verified |
| 2 | Gallery tiles fade in on scroll (.tile-film) | 800ms | opacity | Verified |
| 3 | Lazy images on /press and /interactive | not recorded | not recorded | Verified |
| 4 | Villa J walkthrough film | not recorded | not recorded | Verified (panel) |
| 5 | "SCROLL" arrow pulse (cue-bob) | 2.4s infinite | cubic-bezier(.45,0,.55,1) | Measured |
| 6 | Hero slide crossfade / zoom 1.06→1 | 2.2s / 9s | linear (zoom) | Measured |
| 7 | General transitions | 200–600ms; transform 800ms–1.4s | cubic-bezier(.2,.7,.2,1) | Measured |
| 8 | Filters, cookie buttons, form pills, Powder Haven film | not clicked | not recorded | Not verified |
| 9 | Marquee, auto carousel, counters, hover motion, preloader | none | — | Not present |

## Responsive
Observed on desktop 1919×998 only. The build stand-in: gallery 4 → 2 → 1 columns, nav wraps below 760px.

## What Does Not Exist
Pricing, blog, careers pages (all 404), job listings, team names, postal address in the footer, search, sign-in, newsletter, pop-ups other than the cookie banner, service prices, video elements in the build.

## Build
One `index.html`, inline CSS/JS, hash views (#about, #gallery, #case-studies, #interactive, #press, #contact, #pricing, #blog, #careers; any other hash shows the 404). No external resources. Filters work as a build convenience; detail links go to the 404 view. Respect `prefers-reduced-motion`.

## Verify
Copy verbatim; current nav item underlined; cookie banner on every view; 404 for /pricing, /blog, /careers; no `<video>`; no external URL.
