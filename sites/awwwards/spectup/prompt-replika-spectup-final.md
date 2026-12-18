# Harbor Craft Systems — Private Capital Advisory (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, numbered, typographic advisory sites with a dotted grid texture and a single lime accent.

## Goal
Build a 1:1 replica of the Harbor Craft Systems home page (fictional, https://harborcraftsystems.example): a private capital / M&A advisory firm. One `index.html`, the home page only, eleven numbered sections "/ 01" to "/ 11" plus header and footer. English copy verbatim.

## Rules
- Copy text verbatim, including capitals ("MENU", "COMPANIES AND FUNDS WE REPRESENT", "CAPITAL ACCESS").
- Palette (visual estimates): near-black page #0D0D0D, white #FFFFFF for headlines and pill buttons, calm grey #8A8A8A for secondary text, bright lime #D8F500 accent (logo mark, dots, highlights, thin top progress line).
- Type: large sans-serif, generic stack; hero H1 heavy (about weight 620), tight letter spacing (-.05em), line height .9.
- The source shows a cookie panel bottom right ("Cookies", "Reject", "Accept"); build it as a small static panel that closes on either button.
- No `<video>`: the hero is a dark mountain photo placeholder; "Play the film" is a button only. No external resources, no real form submission.

---

# Replica Specification

## §1 Identity
Harbor Craft Systems, private capital advisory (capital raising, M&A, secondaries). Language: English. Desktop home page observed.

## §2 Header
Logo "Harbor Craft Systems" with lime mark, "Lindau" with a live clock (HH:MM), "MENU" button, white pill "Request Call". Vertical tab on the right edge: "W. Honors" / "Honors". A thin lime scroll-progress line at the very top.

## §3 Hero
Dark mountain photo placeholder. H1 "Private capital advisory: Access to private capital." Label "COMPANIES AND FUNDS WE REPRESENT" and a horizontal strip of company/deal cards: "Creatorbase", "Panfold Meals", "Simplora", "Onebeat", "KLAYVO", "GORDA", "BREATHLY".

## §4 / 01 Track record
"Harbor Craft Systems's track record", "Raised, placed and advised", "since 2022", counters "$760M+" and "150+". Client quote by "Dale Morrow", "CEO", "Laneway Care", "previously Partner at Hartfield & Co". Button "Play the film".

## §5 / 02 Process
"How we get capital raises, M&A deals and secondaries across the finish line" — "Corin Valemont· Managing Partner".

## §6 / 03 Services
"Private capital advisory: capital raising and M&A" with expandable options: "raising for a company", "raising a fund", "acquiring a company", "selling a company", "buying or selling private shares".

## §7 / 04 Relationships
"The relationships behind our capital raising services", "Our capital introduction services". Circle buttons "60+ Inner circle", "440+ Active network", "2,500+ Met for transactions", "30+ Partner ecosystems". Hint "SELECT A CIRCLE TO OPEN IT".

## §8 / 05 Audience
"The audience our capital advisory reaches". Podcast tile "DealMakers (& Fakers), the Harbor Craft Systems podcast with Corin Valemont", links "Audio App" and "Video App", audience figures "2,000,000+", "20,000+", "8,000+" shown as a group (label mapping unverified).

## §9 / 06 Comparison
"Private capital advisory compared to a traditional advisor", column "TRADITIONAL ADVISOR", row "Owns primary investor data". Study card "How LPs pick emerging managers", "18 pages", "LPs only", "2026", "90%", button "Get the study".

## §10 / 07 Transactions
"Selected capital raising and M&A transactions", "150+ transactions since 2022." Cards: "Creatorbase" "$40M", "Panfold Meals", "Commons Brands acquired Crunlo", "Dual-track · Healthtech".

## §11 / 08 Sectors
"Where we work": "01 Software", "02 Financial services", "03 Healthcare", "04 Energy", "05 Industrials", "06 Consumer and food", "07 Business services", "08 Logistics", "09 Real estate".

## §12 / 09 Leadership
"Leadership", links "Meet the whole team", "Careers at Harbor Craft Systems". "Corin Valemont" — "MANAGING PARTNER"; "Tobias Renhart" — "PARTNER & HEAD OF IR". Former-employer logos: "Bank 9", "Motorwerk Startup Yard", "Delmont Audit", "Barrowgate Bank", "Apex Field Partners", "Eurobourse".

## §13 / 10 Reviews
"What clients say about our capital advisory". Quote by "Lin Harcourt", "CEO", "Arteo Labs", "74" investor meetings. Buttons "Previous review" / "Next review". Rating "4.9 / 5 Top Capital Market Consulting Company 2026 19 Grip reviews".

## §14 / 11 CTA
"Discuss your transaction", button "Request Call", "30-minute call on fit", "Corin Valemont · Managing Partner", options "Business owner" / "Strategic buyer".

## §15 Footer
Newsletter "THE RAISE OR DIE LETTER", field "Email", button "Subscribe". Columns: "01 Capital Raising" (Private Placement Agent, Startup Fundraising Consultant, Debt Advisory, Fund Formation, Capital Introduction, Pitch Deck); "02 M&A Advisory" (M&A Advisory, Buy-Side M&A, Sell-Side M&A, Deal Origination); "03 Secondaries" (Secondary Advisory); "04 Firm" (About Harbor Craft Systems, Careers, Resource Hub). Giant text "CAPITAL ACCESS". "ASK AI ABOUT Harbor Craft Systems" with "Assistant A", "Assistant B", "Assistant C". "Legal Notice", "Privacy Policy", "© 2026 Harbor Craft Systems.", "Broker Registry", "Investor Fund", "Broker Registry Check". Social "LinkedIn", "Video App", "X".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Sections and giant "Watch" film text | Rise into view | Verified | 1200 ms cubic-bezier(.16,1,.3,1), hero delay 380 ms |
| 2 | Scroll | Small film thumbnail bottom right | Follows scroll (fixed) | Verified | scroll-linked |
| 3 | Load | Company/deal card strip | Horizontal loop | Not verified | 68 s linear infinite |
| 4 | Click | "MENU" | Menu opens | Not verified | 820 ms open / 400 ms close |
| 5 | Hover | Links and buttons | Colour change | Not verified | 320 ms cubic-bezier(.16,1,.3,1) |
| 6 | Scroll | Top progress line | Grows with scroll | Terminal only | scroll-linked |

## Responsive
Only desktop was observed. Collapse grids to one column under 820px.

## What Does Not Exist
No prices or plans (/pricing redirects to contact), no loader, no autoplay video, no pop-up or modal besides the cookie panel, no /about or /blog page.

## Build
Single self-contained `index.html`, inline CSS/JS, CSS placeholders for photos, live clock, IntersectionObserver reveals, `prefers-reduced-motion` disables motion.

## Verify
All copy appears verbatim; no external requests; reveals and strip stop under reduced motion.
