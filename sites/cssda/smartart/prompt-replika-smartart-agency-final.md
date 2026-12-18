# Note & Type North — AI Cinematic Film & Web Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a cinematic creative-studio site as a faithful, self-contained static replica.

## Goal
Recreate the Note & Type North homepage and its Journal view: black start gate with "START", fixed header with hamburger overlay menu, full-screen gold-toned hero, film grid, services accordion, beige "IN PERSON" section, journal teaser, awards row, CTA and footer.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts, audio or requests; no `<video>` (hero and film frames are drawn with CSS).
- Copy verbatim. No prices. No cookie banner, popup or age gate (the start gate belongs to the site and is built).
- The browser-check screen seen on first load is an observation event and is not built.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Note & Type North — https://notetypenorth.example. Title "Note & Type North — AI Cinematic Film, Web Design & Digital Strategy"; Journal title "Journal | Note & Type North".
- Type: creative studio (AI cinematic film, web design, visual content, digital strategy).
- Palette (described): black and gold for the video world; cream/beige for "In person" and Journal; white on black, black on beige; blue for the "ART" part of the logo on light backgrounds.
- Type: large plain uppercase sans headlines; small tracked sans labels (generic stacks).

## §2 Start gate
- Full-screen black: "Note & Type North" in white with a gold "T", thin gold lines above and below, faint "START" button. Click fades into the hero (opacity/transform .8s cubic-bezier(0.65, 0, 0.15, 1)). Appears on every load.

## §3 Header
- Top left "Note & Type North"; top right hamburger "Open menu" (two lines); bottom left "SOUND ON" (pressed, blue dot); bottom right round music-note button.
- Menu overlay slides in from the right over one third of the screen (.7s): "HOME" (active, gold dash), "MADE VISIBLE", "SERVICES", "Note & Type North — IN PERSON", "JOURNAL", "CONTACT", "EN" (pressed) / "SR", "hello@notetypenorth.example", "Instagram Facebook LinkedIn". Behind it: gold logo and "THE FUTURE IS DESIGNED.".

## §4 Hero
- Full-screen gold-toned frame: a man in a dark suit touches a glowing screen showing "Note & Type North" / "ONE BRAND. EVERY TOUCHPOINT." with branches "WEBSITE" / "SOCIAL/VIDEO" / "REAL WORLD" and three panels (website mockup "SMART BRANDS. STRONGER FUTURES.", phone, night facade).
- After reload: "REALITY WAS ONLY THE FIRST DRAFT" in large grey capitals with vertical "SCROLL" bottom right.

## §5 The screen
- Heading "THE SCREEN IS NOT THE END OF IT" (present but not clearly seen).

## §6 FILM — WEB — VISUAL
- Six cards: "Red For Her Fire, Black For Her Mystery" (red theatre curtain), "Recognize" (blue tooth-like shapes on black), "Watch How Nature Plays" (misty green forest), "Note & Type North — Brand Film" (glass building at dusk), "Riverstone" (dark textured surface), "Website Presentation" (beige concrete wall with black circle).

## §7 Services accordion (each row labelled "TAP")
- "01 AI CINEMATIC FILM" (open by default) — "AI-made film that feels human. We combine real direction with AI tools to create cinematic visuals, brand films and motion content that look like they were shot on a real set." — "FILM COMMERCIALS MOTION GRAPHICS".
- "02 WEB DESIGN & EXPERIENCES" — "Websites designed to look exceptional and work even better. From concept to launch, we create digital experiences that are fast, clear and built to convert." — "WEBSITES E-COMMERCE LANDING PAGES".
- "03 VISUAL CONTENT" — "Photography, 3D and graphic content that keeps your brand consistent everywhere. From product shots to full visual systems that work across every channel." — "PHOTOGRAPHY 3D GRAPHICS".
- "04 DIGITAL STRATEGY" — "Strategy that connects film, web and content into one clear plan. We define what to say, where to say it and how to make it measurable." — "BRANDING SEO SOCIAL MEDIA".

## §8 Note & Type North IN PERSON (beige)
- "PEOPLE CREATE WHAT NO TOOL CAN COPY." / "This studio is built by people, not by tools."
- "GORAN HALVIK" — "FOUNDER & CREATIVE DIRECTOR" — "MORE ABOUT Goran Halvik"; "SANDRA HALVIK" — "CREATIVE PRODUCER" — "MORE ABOUT Sandra Halvik".

## §9 Journal teaser
- "THOUGHTS, NOT NOISE"; three article titles (see §13); "VIEW ALL JOURNAL".

## §10 Awards
- "DESIGN WINNER Site of the Day 03 SEP 2026", "ORBITRON Winner SEPTEMBER 2026", "DESIGN AWARDS Special Kudos 26 AUG 2026".

## §11 CTA
- "MAKE THE NEXT FRAME" / "START A PROJECT →"; "hello@notetypenorth.example", "+000 65 0000 555".

## §12 Footer
- "Note & Type North", "© 2026 Note & Type North" / "notetypenorth.example", the three award links, "VIEW FOUNDER & CREATIVE DIRECTOR — GORAN HALVIK".

## §13 Journal view (same file)
- Beige; giant "JOURNAL"; "Ideas, observations and practical thinking on film, web, visual communication and digital strategy."
- Horizontal row: "AI cinematic storytelling, beyond the gimmick" — "FILM — JUNE 2, 2026"; "What makes a website feel premium" — "WEB — APRIL 18, 2026"; "Why visual consistency is a business tool" — "STRATEGY — FEBRUARY 27, 2026". Images start as black placeholders.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Browser-check spinner | Load | Verified | not recorded (not built) |
| 2 | Start gate fades to hero | Click "START" | Verified | 800ms cubic-bezier(0.65, 0, 0.15, 1) |
| 3 | Hero video plays | After START | Verified | not recorded |
| 4 | Services accordion | Click row | Verified | not recorded |
| 5 | Menu overlay slides in from right | Click hamburger | Verified | 700ms cubic-bezier(0.65, 0, 0.15, 1) |
| 6 | Audio after START | Click "START" | Verified | not recorded (not built) |
| 7 | Journal images: black placeholder → shown | Load | Verified | not recorded |
| 8 | Three page videos "Unable to play media." | Load | Not verified | not recorded |
| 9 | "THE SCREEN IS NOT THE END OF IT" | Scroll | Not verified | not recorded |
| 10 | Journal horizontal scroll | Scroll | Not verified | not recorded |

## Responsive
- Desktop observed. Menu panel becomes full width under 800px; film grid two columns.

## What Does Not Exist
- No cookie banner, popup, age gate, forms or prices. No audio file.

## Build
- Single `index.html`; start gate, menu, accordion and Journal view all in JS.

## Verify
- Copy verbatim; START reveals the site; menu slides in; accordion toggles; Journal view opens from the menu; no network requests.
