# Vectora — Creative Studio Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, typographic, scroll-driven agency sites.

## Goal
Build a 1:1 replica of the Vectora homepage plus its Work view (https://vectora.example), a fictional independent creative studio in France working on branding, web design, no-code development, motion and SEO. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`); the Work page is a second view in the same file, opened from the menu.

## Rules
- Copy text verbatim, including the recorded contradictions (Paris, Lyon & Barcelona vs the four clock cities; "ARCHIVES (10)" listing 20 rows; "Let's worktogether" without a space).
- Colours: pale warm grey background `#e9e6e1`, black `#000` display type and text, white `#fff`; the full-screen menu is giant white on black. A yellow `#ffe100` accent exists in the CSS but is barely used.
- Type: extra-condensed heavy display face for giant uppercase headings, a mono / typewriter face for small spaced uppercase labels and clocks, plain sans body. Generic stacks only.
- Imagery is CSS/SVG placeholder art. No prices, no login, no forms.
- A black cookie box sits bottom-left in the source; build it and let "ACCEPT COOKIES →" dismiss it.
- Durations were not recorded; use natural values. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Vectora". Tab title "Vectora, Design & Development Studio | Vectora". Desktop observed only.

## §2 Top bar and clock strip
Bar: "Vectora" (left, spaced capitals), "DARK MODE", "MENU", "LET'S TALK!". Below it a running strip: "WE CRAFT BOLD DESIGN & CLEAN CODE." then live clocks ticking each second: "PARIS, FRANCE 09:57:15", "LOS ANGELES, CA 00:57:15", "BARCELONA, SPAIN 09:57:15", "HONG KONG, CHINA 16:57:15", then "PARIS, FRANCE" again.

## §3 Hero
Giant black display words on pale grey: "WE THINK" / "CRAFT AND" / "DESIGN" — they slide up on load and "DESIGN" runs below the first viewport.

## §4 Intro and impact
"Vectora - We are an independent creative agency based in France. We are creative designers, developers, and project managers who use modern design tools, no-code platforms and the latest marketing technologies to deliver tailored, scalable and effective solutions for our clients worldwide." Then "WE MAKE IMPACT!" and "Our expertise ranges from branding, web design and no-code development to motion design and SEO."

## §5 Services
"Web design", "Branding", "Identity", "Motion", "UX/UI", "No-code development", "Content creation", "Search Engine Optimisation"; "Our services" / "View all our services".

## §6 Clients and team
"We work for": "Start-ups", "Scale-ups", "Agencies", "Larger companies", "Small businesses". "We are not a big agency. Just a talented team of designers, developers, and project managers who love what they do. And we've got a lot of skin in the game." "Meet the team".

## §7 Work and contact
"Our work" / "We helped these brands stand out with branding, web design, and no-code development." / "Our projects": "Lagunel", "Breezo", "HelloOtto", "Solenne". "Our partners love us". "We love your projects!" / "Let’s work together" / "SAY HELLO".

## §8 Footer
"We are a creative studio based in Paris, Lyon & Barcelona." / "Big project? Crazy thought? Or just feel like chatting?" / "Let's talk!" / "hello@vectora.example" / "Copyright 2026" / "Vectora" / "Switch to english" / "SITE EN FRANÇAIS". Cookie box: "We care about your data, and we'd use cookies only to improve your experience. By using this website, you accept our Cookies Policy." with "ACCEPT COOKIES →".

## §9 Full-screen menu
Opens by itself after scrolling down (and from "MENU"). Left: "HOME / WORK / SERVICES / STUDIO / PLANS / APPROACH / NEWS". Right: the four clocks, "hello@vectora.example", the studio line, "Big project? Crazy thought? Or just feel like chatting?", "Let's talk!". Bottom: giant "Vectora". Clicking "WORK" closes the menu with a skewed wipe and shows the Work view.

## §10 Work view
Tab "Portfolio & Success Stories | Vectora". Hero "OUR GAME" with "BARCELONA, SPAIN 10:06:48" bottom right. Three large visuals: "Syndica visual with the tagline "the 21st-century property manager"", "Kismet visuals with "meet your work match"", "Argenta tagline "supercharge business loan" on a billboard", plus "Atrium magazine held by a man". "RECENT PROJECTS (10)": Lagunel, Breezo, HelloOtto, Solenne, Inkpanel, Argenta, Syndica, Corvel Energy, Kismet, Atrium. "ARCHIVES (10)" with 20 rows: "LEDGERLY, SCALE-UP. 2023." (×2), "MEDORA, SCALE-UP. 2022." (×2), "LEAPWISE, AGENCY CREATIVE. 2023.", "LEAPWISE, SCALE-UP. 2023.", "DOSELY, STARTUP. 2023.", "DOSELY, AGENCY CREATIVE. 2023.", "TROPHIA, AGENCY CREATIVE. 2023.", "BRKWLL, ARCHITECTURE FIRM. 2023.", "CARBON MIND, SCALE-UP. 2023.", "CARBONMIND, AGENCY CREATIVE. 2023.", "UNISON/REVIVAL, AGENCY CREATIVE. 2023.", "ASCENDO, SPORT. 2025.", "POLARIS, AGENCY. 2023.", "POLARIS, AGENCY CREATIVE. 2023.", "LEDGERLY, SCALE-UP. 2023.", "SELLPATH, SERVICES. 2024.", "HARVEST STUDIO, AGENCY. 2022.", "MEDORA, SCALE-UP. 2022.". Footer "Let's worktogether", "Work with us if average isn’t your thing. Drop it, we'll build it!", "SAY HELLO", links "Home / Work / Services / Studio / Plans / Approach / News / YouTube / LinkedIn / Instagram / Legal", "Copyright 2026".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero words slide up | Load | verified |
| 2 | Four clocks tick every second | Load | verified |
| 3 | Menu overlay opens by itself | Scroll down | verified |
| 4 | Menu closes with a skewed wipe | Click "WORK" | verified |
| 5 | Work view loads | After menu close | verified |
| 6 | Dark mode, Let's talk, cookie accept, language switch | Click | not observed |

## Responsive
Desktop only observed. Source breakpoints 991 / 767 / 479 px; stack sections and shrink display type below 767px.

## What Does Not Exist
No prices, login, forms, cart. Services / Studio / Plans / Approach / News pages and single project pages were not opened. Team members were not seen.

## Build
Single file, two views (home, work) toggled by JS; live clocks via `Intl.DateTimeFormat` time zones; menu overlay; cookie box.

## Verify
Clocks tick; scrolling down opens the menu once; WORK opens the Work view with 10 recent projects and 20 archive rows; the cookie box closes.
