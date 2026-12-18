# Forma Studio Systems — Creative Animation Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds playful, bold-type studio portfolios: white pages, huge all-caps grotesque headlines, floating 3D sticker objects and a bright orange 404.

## Goal
Build a 1:1 replica of the Forma Studio Systems site (https://formastudiosystems.example), a fictional feel-good animation and design studio. One `index.html` with hash views for Home, Work (`#/work`), Info (`#/info`), Contact (`#/contact`) and the site 404 (`#/404`). English copy verbatim.

## Rules
- Copy text verbatim, including all-caps headings and punctuation. Do not fix typos.
- Do not add sections, pages, badges, forms, marquees or decoration not listed here.
- Keep the multi-view architecture; nav and footer link between the views.
- The showreel is a labelled dialog panel, never a video player.
- Imagery is drawn with CSS gradients and inline SVG (3D-looking cubes, dice and blocks).
- Respect `prefers-reduced-motion`. If a detail is uncertain, choose the closest observed version and do not invent.

---

# Replica Specification

## §1 Identity
- Name: Forma Studio Systems — "A FEEL GOOD CREATIVE COMPANY". Animation/design studio, English site, no prices anywhere.
- Palette (visual estimates): background white / off-white #FFFFFF / #FAF7F2, ink #111111, 404 orange #FF5C1A; token accents yellow #F7DD47, orange-red #E74A27, blue #190BB6.
- Type: bold grotesque sans (stand-in "Grotesk Sans"; use a generic sans stack), all caps for H1/H2; regular sans body. Left aligned.
- Layout: full bleed with side padding, one-row header (logo left; WORK, INFO, CONTACT right), lightly rounded cards.

## §2 Home — Top strip and header
- Strip above the header: "Forma Studio Systems is a creative company:" + link "learn more".
- Header: logo "Forma Studio Systems"; links WORK, INFO, CONTACT.

## §3 Home — Hero
- H1 "A FEEL GOOD CREATIVE COMPANY"; button "PLAY SHOWREEL" (accessible name "Play full video", opens a dialog).
- Large featured image card for the case study "Glazewell Pumpkin Spice" (colourful drink-and-donut scene).

## §4 Home — Intro
- H2 "FOUNDED BY ARTISTS WITH A HEALTHY RESISTANCE TO BORING."
- Paragraph "Forma Studio Systems is a creative company built on a shared love of design, art, and culture — and a belief…" (rest was cut off), link "DIG DEEPER".

## §5 Home — Work preview
- H2 "SAMENESS IS EASY. DIFFERENCE IS OPPORTUNITY.", H3 "WORK", link "SEE MORE WORK".
- 9 cards (title, year, one-liner): Glazewell Pumpkin Spice (2026, "Glazewell's long-lost Pumpkin Spice"); CORNERSTOP (2026, "Enter the colorful world of snacks"); Elephant Valley (2026, "Anamorphic billboard for Harborline Zoo"); Clogwell 2025 (2024/2025, "Campaign Films & Lifestyle Photography"); KITO (2026, "Football before kickoff"); Airlune (2025, "Motion Identity and Print Assets"); Vantra Elite 3 (2025, "Vantra Campaign Launch"); Fizzleaf (2025, "Illustration and Animation"); Granite Choir (2025, "Dark Matter Concert Visuals").

## §6 Home — About, services, counts, CTA
- H2 "THAT'S Forma Studio Systems."; H3 "For the last decade, we've partnered with brands, storytellers, and creative teams to craft visually stunning work that grabs attention and sticks with you. Rooted in Harborview, Pinecrest, and Metro City. Built to collaborate anywhere."
- H2 "SERVICES": Creative Direction, Production, Live Experiences, Animation, Design, Visual Effects, Editorial & Finishing, AI & Emerging Tech; second "DIG DEEPER".
- H2 "WORK THAT GRABS YOU BY THE EYEBALLS.": Design — Total projects in service: 25; Animation — 37; Visual Effects — 24; Live Experiences — 6.
- CTA "Some ideas need a little room to get weird. We have room." + button "hello@formastudiosystems.example" ("Click to copy").

## §7 Footer (all views)
- "hello@formastudiosystems.example", giant "Forma Studio Systems" wordmark with a floating blue sticker cube, links WORK, INFO, CONTACT, INSTAGRAM, LINKEDIN, COOKIES, BY NORTHWIND, "© 2026 Forma Studio Systems AND Forma Studio Systems LLC".

## §8 Work, Info, Contact, 404
- Work: H1 "Lots and lots of projects", controls "FILTER BY — CATEGORY" and "CLIENT", 29 case-study rows each with a "View" link (titles include KITO, The Feed, CORNERSTOP, Cocoa Row, Arrowline GP, Vantra Elite 3, Glazewell, Fizzleaf, Brushly Ultra Lite, Shellfree, Elephant Valley, Granite Choir, Airlune, Ironweave, Clogwell 2025, Rainbits, Mortal Bloom, Foundry Brewing, Sonora, Rallye Desert, Swish 12, IW Infinite, Sparkle Oral Care, EVERYDAY IPA, Ember Spiked, Cola Byte, Glidespeed, BRIGHTSTAGE MEDIA AWARDS).
- Info: H1 "A BUNCH OF COOL CREATIVE PEOPLE"; "A FEEL-GOOD COMPANY FOR CREATIVE THINGS."; "We make stuff that grabs you by the eyeballs. Beautiful work with an actual pulse."; the 8 services; "Big ideas with good instincts. The thinking that shapes everything that follows."; "TALENTED PEOPLE WHO LIKE MAKING THINGS TOGETHER."; "FOUNDED 2016"; CULTURE ("Culture is not just a slogan here.", "Low-drama. High-standards.", "THE PEOPLE IN THE ROOM ARE THE PEOPLE IN THE WORK."); 11 people: Arlo Venn and Jonah Bright (Co-Founder & Creative Director), Cass Rowan (Partner & Head of Production), Kit Ember (Senior Producer), Eli Marsh (Head of VFX), Caio Lund (Lead CG / Technical Artist), Gwen Pell (Producer), Vito Moray (Illustrator / Motion Designer), Jules Kane (Technical Director), Ana Mirel (Lead VFX Generalist), Dale Finch (Sales Representation); "WE'RE BUILT TO PLUG IN WHEREVER IT COUNTS."; CLIENTS (logo wall).
- Contact: H1 "LET'S TALK"; "We'd love to work together. Let's make something great."; "Email us 📥 hello@formastudiosystems.example"; "Text us 📲 +1 555-010-7173"; "WHERE WE CALL HOME — Harborview, Pinecrest, Metro City"; "SOCIALS — Instagram, LinkedIn"; "JOIN THE CREW" with roles "3D Generalist" and "Intern". No form.
- 404: orange background, floating translucent cube, H1 "404 error", link "BACK TO HOME".
- Cookie note bottom right on every view: "We use cookies." + "Accept" / "Decline".
- Screensaver: after idle time a full-screen sticker collage ("Forma Studio Systems", "CHILL", palm tree, beach ball) with "Screensaver is active — move your mouse or press a key to dismiss"; Escape, mouse move or any key dismisses it.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing |
|---|---|---|---|---|
| 1 | Content reveal (translate to 0) | Load / scroll | Hero .5s delay .75s; cards .75s + reveal delay | cubic-bezier(.26,1,.48,1) |
| 2 | Floating 3D objects (404 cube, Info blocks, Contact die, footer cube) | Load | Slow float/rotate | not recorded |
| 3 | Noise overlay | Always | Grain flicker | 1s steps(2,end) infinite |
| 4 | Hover on links, buttons, cards | Hover | Colour/background/transform | .5s cubic-bezier(.26,1,.48,1); opacity .1–.2s |
| 5 | Screensaver show / dismiss | Idle / key or mouse | Full-screen overlay | not recorded |
| 6 | Showreel dialog | Click PLAY SHOWREEL | Dialog opens | not recorded |

## Responsive
- Only desktop (1919×998) was observed; breakpoints in the CSS are 768 / 1280 / 1600px. Stack cards to one column under 768px.

## What Does Not Exist
- No prices, pricing page, blog, careers page, About page (/info replaces it), forms, newsletter, login, live chat, loader, auto carousel, animated counters, rotating words or custom cursor.

## Build
- Single self-contained `index.html`, inline CSS and JS, generic font stacks, no external resources, no `<video>`.

## Verify
- All views reachable from header and footer; copy matches this spec; 404 is orange; screensaver dismisses on Escape; reduced motion disables floating and reveals.
