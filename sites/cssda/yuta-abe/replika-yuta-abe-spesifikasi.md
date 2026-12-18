# Replica Specification — Studio Vesper Works

- URL: https://studiovesperworks.example
- Site type: personal portfolio of a creative developer / interactive designer (heavy WebGL site, black background)
- Observed: 26 Nov 2026 (terminal check 27 Nov 2026). Hex values are visual estimates unless noted.

## Site map
Home `/`; `/about/` (redirect from /about); `/projects/`; `/projects/marvale/`; `/playground/`; `/pricing`, `/blog`, `/contact`, `/careers` return 404. Project pages 02–06 were not opened. No sign-in.

## Palette
Black #000000 / #080808 (page), white / #f0ede8 (text), blue #30b8ff (cat nose, pixel character), red #dc2626 (road barriers), grey #9ca3af / #585551 (secondary text). Other tokens: #efebe4, #006aaa, #191513.

## Typography
Condensed grotesque (titles), geometric display sans (messages), monospace (clock, labels).

## Home page
1. Header: "PROJECTS", "ABOUT" | logo "Home" (white cat head) | "PLAYGROUND", "Contact" (button).
2. Hero: full-screen WebGL — giant halftone/wireframe cat head with blue nose, then a 3D road with red-white barriers and light lines. H1 is screen-reader only.
3. Bottom left: "10:13 PM TOKYO" and "..." (clock ticked 10:01 → 10:13 PM during the session).
4. Bottom right rotating messages: "IF IT CAN WAIT / LET IT WAIT", "BRAIN IS OFFLINE / BE BACK LATER", "I'M SLEEPY / BC OF THE GAME".
5. Toggle "SHIFT + CLICK TO TOGGLE LIGHTS OUT" ("Toggle signal", "LIGHTSOUT" / "SHIFT").
6. Bottom bar: clock, toggle, "X", "Instagram". No footer.

## Other pages
- /about/: H1 "Studio Vesper Works", empty <main>, WebGL scene moves on scroll.
- /projects/: looping list "01 MARVALE", "02 GLACIERA ICE CREAM FACTORY TOUR", "03 RONIN PIZZA", "04 MIND-CYCLE", "05 AIKO COLLECTION PARIS", "06 FLASKWORK LABS".
- /projects/marvale/: "2022", "FRONTEND DEVELOPMENT", "ROLE" / "Frontend development", "AWARDS" / "WDX - WDX OF THE DAY", "NOTE" / "English + Japanese", "LAUNCH WEBSITE ↗", "NEXT PROJECT".
- /playground/: "ELAPSED" timer (00:10 → 00:31), "SWITCHES" counter (000 → 120).
- 404: "404", "/ ERROR 404", "Page Not Found", "お探しのページは見つかりませんでした。", "← BACK TO HOME".

## Loader
Black screen, "MEOW MEOW", zooming pixel cat, counter at the right edge ("043", "064"); gone after ~6–10 s; exit clip-path 0.3s cubic-bezier(.7,0,.84,0).

## Measured motion (inline CSS)
Intro counter exit 0.3s cubic-bezier(.7,0,.84,0); clock colon blink 1s step-start infinite; next-project title 1.1s cubic-bezier(.16,1,.3,1); hero visual (LIGHTS OUT) opacity 0.6s cubic-bezier(.16,1,.3,1); projects scroller bar 1.6s ease-in-out infinite; scroller label 0.6s ease-out; launch arrow hover 0.7s linear; general transitions 0.2–0.7s. Breakpoints max-width 980px, min-width 1441px; one prefers-reduced-motion rule.

## Not present
Footer, copyright, video, cookie banner, pop-up, modal, form, carousel, marquee, prices.

## Unverified
"LAUNCH WEBSITE ↗" destination; project pages 02–06; About copy; "X" / "Instagram" targets; mobile layout.
