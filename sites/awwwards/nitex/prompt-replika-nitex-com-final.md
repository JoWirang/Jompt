# Bramble & Oak Systems — Fashion Supply Chain Platform (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, type-led B2B sites with a black canvas, huge neon-lime display type and numbered bracketed section labels.

## Goal
Build a 1:1 replica of the Bramble & Oak Systems site (bramble-oak-systems, observed 29 Nov 2026 on desktop: homepage loaded twice, scrolled fully, hover tested twice, second page opened, final reload): a home page plus a second view "INSIDE Bramble & Oak Systems", in one `index.html`. English copy, verbatim.

## Rules
- Copy text verbatim from the observation. Cut-off display words stay cut off ("ROM VISI", "TO GLOB", "IMPAC"); cut-off sentences stay cut off.
- One self-contained `index.html`: inline CSS and JS only; no external resources; generic font stacks. No `<video>` or `<audio>` tag: the video still is a labelled panel with a non-working play control.
- Hero photos are labelled placeholder panels. The brand logo strip uses fictional names set as text.
- No cookie or privacy panel was seen; build none. Do not build the unexplained automatic jump to a "/get-started" page.
- The hero was not rendered in the first capture of each load (black, then full lime, then photos): build only the final state.
- Respect `prefers-reduced-motion`. Desktop only was checked.

---

# Replica Specification

## §1 Identity
Bramble & Oak Systems: a fashion supply-chain platform, "real-time fashion with exclusive, ready-to-buy designs for brands". English.

## §2 Structure
Header -> hero -> [01] OUR STORY -> [02] WHAT WE DO -> [03] WHAT WE BELIEVE IN Bramble & Oak Systems -> [04] HOW WE HELP -> [05] YOUR NEEDS -> footer. Header (fixed/sticky): logo "Bramble & Oak Systems" left; "MEET Bramble & Oak Systems" and "GET STARTED" right.

## §3 Colour (described only; no hex was published for the layout)
Mostly black background with huge bright lime-yellow-green display letters, white body text, pale grey panels, and a bright lime panel for story text. Measured tokens: black #000000, white #FFFFFF, neon yellow #D7FF00, dark grey #818181, light grey #E6E6E6; translucent variants of neon yellow and white.

## §4 Typography
Very large, heavy, tightly set headlines; small plain uppercase section labels with numbers in square brackets. Three families were measured (a neo-grotesque display sans, a wide grotesque, a monospace); use generic stacks.

## §5 Layout
One-row header; full-screen hero with photos and a big headline; numbered sections [01]-[05] in order; a logo strip in WHAT WE DO; a lime box in HOW WE HELP; three need columns in YOUR NEEDS; a dark footer with links and a bottom bar "GET STARTED [100%]" (the percentage follows the scroll position). A 12-column grid with a 12px gap (20px on wide screens).

## §6 Content
- **Hero:** photos, "We power real-time fashion with exclusive, ready-to-buy designs—helping brands move faster, stay on trend, and grow without compromise.", "INSIDE Bramble & Oak Systems".
- **[01] OUR STORY:** cut-off giant letters "ROM VISI" / "TO GLOB" / "IMPAC"; "Founded with a bold mission to reinvent the fashion supply chain, Bramble & Oak Systems has rapidly transformed into a multi-continent powerhouse."; "Today, our cross-functional teams work seamlessly from Dhaka to London, Barcelona and New York, backed by a network of certified factories in Bangladesh. Through proprietary tech, we deliver creative excellence, speed and transparency—redefining how brands design, sample and ship seasonal collections."; link "INSIDE Bramble & Oak Systems".
- **[02] WHAT WE DO:** "THE NEW STANDARD IN FASHION SUPPLY"; "As the design-driven engine for today's agile brands," (cut off at the bottom of the capture); a video still with a play control; "REAL LIFE B2B SHOPPING"; "ON DEMAND MANUFACTURING"; logo strip (scrolling marquee, 10s linear infinite): "TIDEWELL CO", "MANGROVE", "zalora-net", "nextdoor-wear", "simmonds", "INDOTEX", "sallow group", "RIVER ISLET", "LAURENT".
- **[03] WHAT WE BELIEVE IN Bramble & Oak Systems:** "FASHION MOVES FAST, SO SHOULD YOU"; "MAKING BRANDS SUCCEED".
- **[04] HOW WE HELP:** "LAUNCH FASTER. OPERATE LEANER. SELL SMARTER."; "1 CHANGE FIXED COST TO VARIABLE" — "Skip the fixed salaries. Just pick from Bramble & Oak Systems's ready styles and pay only when you order."; "2 FOCUS ON YOUR BRAND" — "Free your team to focus on creative works while we handle the backend supply chain."; "3 SCALE WITH EFFICIENCY" (only partly visible); lime box: "See how leading brands launch faster with flexible MOQs, full-service support and a seamless end-to-end process—from trend forecasting to final delivery."; "MAKING BRANDS SUCCEED".
- **[05] YOUR NEEDS:** heading partly cut off as "TOGETHER"; "FOR TALENT" — "Join a purpose-driven startup where human quality, creativity, and cutting-edge tech meet. Help us build global design labs, lead AI innovation and transform how fashion is made." — "JOIN US"; "FOR BRANDS" — "Launch collections faster with flexible MOQs, end-to-end design & production support, and a streamlined workflow—from trend forecasting to final delivery." — "SEE HOW"; "FOR PARTNERS" — "Collaborate with us to deliver excellence—every step of the way. From design precision to timely production, we work side by side with our vetted partners to raise the bar on quality, transparency, and scale." — "PARTNER WITH US".
- **Footer:** "JOIN US", "MEET Bramble & Oak Systems", "CONTACT", "BLOG", "LOGIN", "© 2025 Bramble & Oak Systems INC. ALL RIGHTS RESERVED.", "PRIVACY POLICY", "TERMS & CONDITIONS", bottom bar "GET STARTED [100%]".

## §7 Second view — "INSIDE Bramble & Oak Systems"
"INSIDE Bramble & Oak Systems"; "WHO WE ARE [01]" with stats "170 EXPERT TEAM", "7 OFFICES", "80 BRANDS PARTNERED", "130 FACTORIES VETTED"; "From concept to delivery, Bramble & Oak Systems powers global fashion with an end-to-end engine built for speed, quality, and reliability. Our in-house designers, tech specialists and supply-chain experts collaborate seamlessly across Dhaka, London, Barcelona, and New York—bringing thousands of trend-driven collections to market each year."; "At the heart of our operation are our people and processes: every factory partner in Bangladesh meets rigorous standards, and our proprietary workflow platform keeps you in control at every step. Together, we're redefining what it means to design, sample, and ship seasonal collections—on time, on budget, every time."; "KEY MILESTONES [02]" with "FOUNDED WITH A MISSION" — "We started Bramble & Oak Systems to bring greater visibility and efficiency to fashion production, launching the first ever platform to track progress in real time." and the dates "JULY 2019", "APRIL 2020", "OCTOBER 2021", "AUGUST 2022"; "OUR LOCATIONS [03]" with filters "ALL", "DHAKA", "BARCELONA", "LONDON", "NEW YORK", "ISTANBUL", "SINGAPORE".

## §8 Motion
Fixed header; the bottom "GET STARTED" bar shows a percentage that follows scroll; hero reveals from a black/lime loading state to photos and headline; the video still shows no frame change. Title reveal (original): 0.6s per line clip-path with a 0.2s stagger per line (lines 1-5 at 0, 0.2, 0.4, 0.6, 0.8s), mask 1.2s, easings cubic-bezier(.22,1,.36,1) and cubic-bezier(.83,0,.17,1). Marquee 10s linear infinite.

## §8A Motion Table
| # | Trigger | Element | Animation | Status | Timing |
|---|---|---|---|---|---|
| 1 | Load | Hero photos and headline | Black with header only, then photos and headline; on reload full lime first | Unverified | not recorded |
| 2 | Hover on "MEET Bramble & Oak Systems" | Hero photos and headline | Become visible after the hover capture | Unverified | not recorded |
| 3 | Scroll | Bottom "GET STARTED" bar | Percentage follows scroll position ("[100%]" in the footer) | Unverified | not recorded |
| 4 | Scroll into view | Video still in WHAT WE DO | No frame change between captures | Unverified | not recorded |
| 5 | Scroll | Header | Stays at the top (fixed/sticky) | Unverified | not recorded |
Verified: 0. Unverified: 5.

## §9 Responsive
Desktop only; other widths not verified. Stack columns on narrow screens.

## What Does Not Exist
A cookie or privacy panel; an automatic jump to another page; a playing video; the completion of cut-off words.

## Build
One `index.html` with two views (home and "Inside"), inline CSS and JS, scroll-driven percentage bar, marquee logo strip, labelled photo placeholders.

## Verify
- Cut-off letters read "ROM VISI", "TO GLOB", "IMPAC".
- Stats read 170, 7, 80 and 130; milestone dates read JULY 2019, APRIL 2020, OCTOBER 2021, AUGUST 2022.
- The bottom bar reads "GET STARTED [100%]" at the page end.
