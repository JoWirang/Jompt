# Asterwind Aviation — Private Charter Website Replica Prompt

## Role
Rebuild the observed private-charter aviation homepage as a self-contained, single-page English preview. Preserve its spacious dark and pale-green editorial system, fleet details, sustainability emphasis, and weather ticker.

## Goal
Represent the page's first-load hero honestly (black media area, no playable video), while showing the captured post-Home hero state as a static cloud-sky visual. Include the six section headlines, two dated news cards, four priorities, fleet, booking CTA, weather ticker, cookie notice, and dark footer. Include five local 404 views for the observed unavailable subpages.

## Rules
- Use this prompt and `spesifikasi-kimi-aviation.md` only. Do not browse or copy source code, imagery, media, logos or personal identities.
- Fictional stand-in operator: `Asterwind Aviation`. Replace the named athlete, operator, aircraft manufacturers/models/registrations, original maker and vendors, email and domain. No real-world contact details.
- Preserve captured numerical aircraft specifications and 60%/4-year environmental target only as source-observation claims in the fictionalized preview; do not imply independently verified or current operational facts. No prices.
- One standalone `index.html`, inline CSS/JS and CSS-created abstract visual placeholders. No external requests, images, font imports, video/audio tags, iframe or embedded media. The three observed failed videos are represented by a static dark hero fallback, not simulated video.
- Cookie banner is an informational local preview, not a real cookie tool; actions dismiss locally only. Do not set cookies or collect data.
- Local hash routing only. Quote/booking controls do not transmit. `404` subpages remain local and return home.
- Keep language toggle decorative/inert. Respect keyboard use and reduced motion; pause the weather ticker for reduced-motion preferences.

---

# Replica Specification

## §1 Identity and visual system
Fictional operator `Asterwind Aviation`; private charter and lower-impact flight program. Deep charcoal/near-black `#121718`, pale green `#BED0C6`, light mint `#DCEFE4`, forest `#22372B`, small blue accent `#5897FB`, and light neutral grey `#C7C7C7`. Generic sans-serif hierarchy only; avoid named font files. Use restrained rounded corners. Do not reproduce actual wordmarks or icons.

## §2 Header and first-load hero
Fixed dark header with `Asterwind Aviation`, `MENU`, decorative `EN` / `NL` language labels, and `BOOK NOW`. The source's Dutch button is translated. Hero initially black with a small circular `CLICKS AWAY · LIFELONG MEMORIES` style typographic ring around a down arrow in the lower right. No headline or image appears in the initial media state; keep the black fallback visible. Below it, a separate static post-Home hero panel can show a CSS cloud-sky horizon with large `Asterwind Aviation` headline. Do not auto-switch or imply actual media playback.

## §3 Sustainability and responsible travel
Section heading `Be part of the solution` with fictional operator description. Text: `Asterwind Green works toward a 60% reduction in CO₂ emissions over four years, with sustainable aviation fuel as a central part of the plan. Explore the program and its policy notes.` Button `Explore Asterwind Green` and inert `Download program brochure`.

Heading `Contribute to making future air travel more responsible for everyone`. Body: `A personal, flexible and attentive charter experience—with a considered approach to the aircraft, crew and journey.`

## §4 News, priorities and experience
`Stay in the loop`, two captured news cards with fictional identities and exact dates:
- `Asterwind Aviation flies a speed skater to the winter cup final` — `21.01.26` (the person and event are fictionalized).
- `Asterwind Aviation operates Climate Activator-certified flights` — `12.12.24` (fictional initiative name).

`Our priorities`: four labels `Comfort`, `Safety`, `Efficiency`, `Responsibility`. Safety and Efficiency visuals were blank pale-green squares in the observation; represent as intentionally empty pale-green tiles, not invented pictograms.

`We work tirelessly to make your trip an unforgettable experience`. Supporting copy: `From the aircraft and experienced crew to thoughtful details on board, each charter is shaped around the people travelling.` Use abstract CSS sky/aircraft silhouette; no broken image icon.

## §5 Fleet and sustainable operations
`Our fleet`, `Sustainable Asterwind Aviation`. Captured aircraft card data is preserved but manufacturer, model, registration and operator identity fictionalized. Present two fictional fleet entries:
- `AW-LAU` — `Northstar 2000L` — `10 SEATS` — `2021` — `7,000 KM` — `840 KM/H` — `14,000 M`.
- `Gulfstream G650` is a real model, so replace with fictional `Asterwind G-650`; registration `AW-KJK`.
For the first aircraft, label figures `Seats`, `Year`, `Range`, `Cruise`, `Ceiling`. Do not add specs for the second aircraft. Include `Asterwind Green` paragraph: `The program focuses on operational efficiency and sustainable aviation fuel, with a stated goal of reducing CO₂ emissions by 60% in four years.` Do not call it certified.

## §6 Booking and weather ticker
Heading `Book your experience`. Booking button `Book a charter` remains local and non-submitting. Weather ticker items from the observed initial state: `New York 8°C`, `Dubai 30°C`, `Amsterdam 2°C`, `St Tropez 2°C`, `São Paulo 19°C`, `London 8°C`, `Cape Town 20°C`, `Sydney 22°C`. Values are a captured illustrative snapshot, not live weather. If animating ticker order, label `Captured weather snapshot` and pause under `prefers-reduced-motion`; no external weather API.

## §7 Cookie notice and footer
Fixed pale-green cookie notice at lower left with heading `THIS WEBSITE USES COOKIES` and concise explanation: `Cookies can personalize content and ads, support social features and measure traffic. Information may be shared with service partners.` Buttons `DENY`, `ACCEPT`; both dismiss this preview notice locally only and do not store consent or make requests.

Dark footer with fictional `hello@asterwind.example`, repeated once only if matching original repetition is needed; `© 2026 Asterwind Aviation`; `Aviation site credits`; `COOKIES`. Five inert document labels: `AW-LAU factsheet`, `AW-FJK factsheet`, `AW-KJK factsheet`, `Asterwind Green brochure`, `Climate policy`. No external links, real agency identity, phone or street address.

## §8 Not-found local views
Hash-routed `Pricing`, `About`, `News`, `Contact`, and `Careers` views all show `404`, `Page not found`, a brief line `The page you requested is unavailable in this preview.`, `BACK TO HOME`, the same header/footer and cookie notice. Add a visible heading and sufficient contrast in this reconstruction rather than preserving source's black-on-black inaccessible text. No pricing, page-specific details or fabricated content.

## §9 Motion, responsive behavior and unknowns
| Element | Trigger | Recorded behavior | Preview |
|---|---|---|---|
| Initial hero | Load/reload | Black area, three failed video placeholders, text ring | Static black fallback; no media tag or pretend playback |
| Post-Home hero | Home navigation | Cloud/sky photo and large operator heading | Static CSS cloud sky in separate section |
| Weather ticker | Time/scroll | Items move and reorder; interval unmeasured | Slow CSS ticker using captured data only; pause on reduced motion |
| Header | Scroll | Fixed; observed 125px to 80px with 0.6s ease-out | Compact fixed header; reduced-motion aware |
| Cookie notice | Scroll | Remains visible | Fixed local banner until dismissed |
| Other media | Load | No reliable image/video in certain tiles | Empty mint tiles or abstract CSS scene |

Responsive layout is a sensible fallback; source mobile specifics were measured only by terminal breakpoints. Do not invent mobile-only sections. No signup, testimonials, prices, functioning document downloads, social links, or live content APIs.

## What Does Not Exist
No playable video, external image, actual aircraft-maker marks, real registrations, verified current weather, real person/event, testimonials, prices, phone/address, cookie storage, functional booking form, or external subpage content. The five observed subpages were 404s.

## Build
One self-contained `index.html`, inline CSS and JS, no external requests or media tags. Local anchors and hash routes only. CSS-created sky, cloud, aircraft and fleet silhouettes; no third-party assets. Local cookie dismissal does not persist.

## Verify
Check the black first-load media state and distinct static sky hero, 2 news cards, 4 priorities, 2 fictional fleet entries with captured figures, 8 weather values, local cookie behavior, 5 404 views, reduced-motion ticker pause, no real names/model marks/contact, and no external resources or media elements.
