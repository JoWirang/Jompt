# Specification — Kestrel Works Systems

Site: https://kestrelworkssystems.example. Visual observation 29 Nov 2026; terminal inspection 29 Nov 2026 (OK).

## §1 Summary
- The bare domain failed DNS; everything was observed on the www host (loaded directly, not a redirect). Title "Kestrel Works Systems - A company building a better society through the evolution of the surface".
- No cookie banner, modal, pop-up, sign-in wall or bot check on any of the six pages.
- Fixed header; fixed dark-grey "Contact" button at the bottom right; fixed small circle indicator at the bottom left; vertical "Scroll down" text at the top left edge.
- H1 "Cover the world with unique ideas." visible after pressing Home (intro animation unfinished on first load).
- Our Service: three cards "Fine Chemicals Business", "Coatings Business", "Distillation Business". Products: six categories "For Mobility", "For Film", "For Information Devices", "For Metal", "For Exterior Building Materials", "For Interior Building Materials". No prices anywhere.
- Footer: "Kestrel Works Systems Head Office", "18 Example Hill, Harbourton 000-0000", "Map", "Privacy Policy", "EDI", "©︎ 2022 Kestrel Works Systems Co., Ltd.", "JP" / "EN". No phone or email.
- /pricing, /blog, /contact, /careers: site 404 page with H1 "Page not found". /about redirects to /about/ with H1 "About Us".

## §2 Homepage
Fixed header (red wordmark, "Language JP / EN", "Menu"); hero gradient with H1 and subtitle; striped sphere with H2 "Paint goes beyond paint"; listing-only H2 "Paint supports society and people in every place."; "View Full Movie"; Future Action; About Us; Our Service; Development; Design; Products; News (2026.11.25, 2026.11.14, 2026.11.14); IR News (2026.11.14, 2026.10.30); Contact Us; three bottom cards; footer.

## §3 Sub-pages
- 404 pages: large white "404" graphic with a red magnifier, H1 "Page not found", short note that the page may be temporarily unavailable, moved or deleted, link "Back to TOP".
- /about: H1 "About Us", label "● Company information", breadcrumb "Top — Company information", side nav "Top Message", "Company Overview", "Executives", "Locations", "Our History". The president's message was listing-only.

## §4 Media and Motion
- Source has 7 videos in raw HTML (5 muted texture clips, 2 hero films autoplay loop muted) and 1 hidden analytics iframe; none are built — labelled panels instead.
- Observed: the striped sphere shifts with scroll; a large red panel slides in around Products. Large empty fields at several scroll positions.

## §5 Colour and Type
Tokens: grey #C8C8CF, #848789, pink #D68F96, #FCAC98, logo red #B80315, blue-grey #434D5D. Fonts: system Japanese sans and serif stacks (generic in the build).

## §6 Motion Values
arrow-icon-move 1s infinite; arrow-icon-move-large 1.6s infinite; loop-circle 1s infinite linear; recruit slideshow 70s linear infinite; transitions color .3s ease-out (most common), all .3s ease, transform .3s ease-out, opacity .4s, clip-path .7s / 1s. The source has no reduced-motion rules; the build adds them. Header height 18rem (12rem from 829px).

## §7 Notes
- No testimonials, no prices.
- The "View Full Movie" button was not clicked.
- Empty areas may be scroll animation or lazy loading; not distinguishable without dev tools.
