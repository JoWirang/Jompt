# Vectora House — Cultural Intelligence Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold editorial studio sites: huge condensed uppercase display type, white pages with dark-green sections, a mustard pill and vivid portrait photography.

## Goal
Build a 1:1 replica of the Vectora House homepage, a fictional cultural intelligence studio. One `index.html`, one long page. "About" from the menu is an on-page anchor to the founder section (07), not a separate view. English copy verbatim.

## Rules
- Copy text verbatim, including the "/" line breaks, the "™" marks, the em dash without a space in "technology— spanning", and the "For Brands" panel that repeats the Selected Works intro.
- Live header clock: "/ Port Avalon, USA – HH:MM", 24-hour, time zone America/New_York, updated with `setInterval(…, 1000)`. This is the only verified animation.
- Do NOT build the "LOADING…" preloader, the mailing-list modal or any cookie strip.
- Practices carousel is static: only "ARCHIVES" and "EDITIONS" (centre) have titles; nine dots and left/right arrows; no autoplay; do not invent the other seven card titles.
- "FOR YOU" shows only the two readable panels side by side (For Brands, For Creatives); do not invent the other two.
- Colours (measured): teal green #156b5b, tan/cream #f2e5ca, dark green #1d3b2a, mustard pill #e8a628, black #000/#111, white #fff. Fonts: a heavy condensed uppercase display face (weight 800/900) and a tight sans for body — use generic stacks. H1 about 16vw. Container max 1200px, page padding 4vw. Menu pill radius 999px.

---

# Replica Specification

## §1 Identity
Vectora House — "A cultural intelligence studio. Where imagination, play, and storytelling shape what comes next." Footer email hello@vectorahouse.example.

## §2 Header (sticky) + right tab
Left "Vectora House"; right "/ Port Avalon, USA – 06:19" (live clock) and black pill "menu". Hovering the pill shows a grey circle with a hamburger icon inside it. Clicking opens a list (instant, no transition): "The Nine Practices", "Selected Works", "About", "Work With Us", "Back to Top". Persistent black tab fixed on the right edge: "W." with "Honors" written vertically below.

## §3 Hero
Giant "THE FUTURE / IN BLACK" with a colour portrait in the middle (woman in a black turtleneck against a green starry sky). "Where imagination, play, and storytelling / shape what comes next." "SCROLL" at the bottom edge.

## §4 Cultural positioning (02)
"A cultural intelligence studio." / "CULTURAL POSITIONING … 02" / "A cultural intelligence studio. / Where imagination, play, and / storytelling shape what comes / next." / "We create artworks exhibited at international exhibitions. We build immersive experiences and installations. We guide brands through the intersection of culture and technology. We produce media across different mediums. We facilitate workshops and retreats for corporations and communities. We gather people around intimate dinners, salons, and curated gatherings."

## §5 What we shift
Giant image-filled letters "WHAT WE SHIFT" (cropped at the edges). Lines: "Play from "nice to have" to essential." / "For brands, from reflecting culture to shaping it." / "For institutions, from singular narratives to expansive new visual languages." / "Imagination isn't reacting to the future. It's building it." / "For creatives, from self-doubt to creative sovereignty."

## §6 Nine practices
"Nine interconnected practices." / "Shaping culture through systems, stories, and shared experiences." Cards "ARCHIVES / Case studies, documentation, research" and centre "EDITIONS / Publications, research, cultural intelligence"; nine dots, arrows.

## §7 Play as practice (04)
"■ PLAY IS ESSENTIAL … 04" / "PLAY AS / PRACTICE" / "Experience The Play Play, our monthly / virtual workshops where play becomes / practice." Mustard pill accent on dark green.

## §8 Selected works (05)
"05 / SELECTED WORKS" / "The work speaks." / "A selection of projects across art, culture, and technology— spanning exhibitions, collaborations, and experimental work." Cards: "AI-driven storyboarding" — "Lumière Atelier / Kasumi Beauty"; "Tech Couture Highlights – Vectora House™" — "Tech Couture"; "The Play Play"; "Vectora House Orbit Devices"; "Meridian Square Digital Exhibition — Featured work by Art Innovation Gallery"; "Curated dinner series exploring culture, technology, and what comes next" — "The Future Table".

## §9 Partnerships + Recognition
"Partnerships:" / "Collaboration / in motion." / "Canvaso Express Ambassador — 2024-Present" / "Synthwave Labs Artist — 2024-Present" / "Frameline Creative Partner — 2024-Present". "Recognition" / "RECOGNIZED / FOR IMPACT." / "Acknowledged by globally respected institutions, platforms, and creative organizations for innovation in storytelling, design, and AI-driven experiences." / "NORTHFIELD TECH / REALITY HACK / 2026 / Recognized for crafting immersive AI-powered creative experiences that merge storytelling, technology, and cultural design." / "MoSA / MUSEUM OF SYNTHETIC ART / 2025" / "MAISON CULTURE FUND / VISUAL CULTURE CONTRIBUTOR / VOL.1".

## §10 For you (06)
"06 / FOR YOU" / "For Brands / A selection of projects across art, culture, and technology— spanning exhibitions, collaborations, and experimental work. / Begin a partnership →" / "For Creatives / Play as serious practice. We work with individual creatives and cultural practitioners ready to reconnect with imagination, innovation, and creative sovereignty. / Explore workshops →".

## §11 Founder (07, target of "About")
"■ NIA OKORO … 07" / "Nia Okoro / Founder & Creative / Director" / "Nia Okoro founded / Vectora House™ / to ensure Black creatives don't just participate in the future—they build it." / "With / twenty years / in luxury fashion and beauty, she brings deep cultural fluency to her work at the intersection of AI, art, and storytelling." / "Her work resists singular narratives. / She creates images of Black futures / that make space for softness, fantasy, joy, and emotional range—expanding what representation looks like." / "At the center of her practice is Play as Practice™: the belief that play is not frivolous, but essential. Her work has been exhibited internationally, and she has partnered with Canvaso, Synthwave Labs, and Frameline to explore the creative possibilities of AI."

## §12 Connect (08) + Footer
"■ CONNECT … 08" / "LET'S SHAPE / WHAT COMES / NEXT" / "We partner with brands, cultural institutions, and visionary creatives shaping what comes next." / "Begin a partnership →" / "Commission a work →" / "Book a workshop →" / "Join a workshop →". Footer: "Vectora House" / "hello@vectorahouse.example" / "© 2026 Vectora House | All Rights Reserved" / "Site Credits".

## §8A Motion Table
| No. | Trigger | Element | Status | Duration |
|---|---|---|---|---|
| 1 | time | header clock | VERIFIED | 1000 ms tick (minute changes every 60 s) |
| 2 | load | "LOADING…" preloader | NOT VERIFIED — not built | not recorded |
| 3 | load | hero colour vs greyscale | NOT VERIFIED — show colour image | not recorded |
| 4 | scroll | "WHAT WE SHIFT" pin + "FOR YOU" horizontal panels | NOT VERIFIED — static | scroll-driven |
| 5 | none | practices carousel | NOT VERIFIED — static, no autoplay | not recorded |
| 6 | click | menu open | NOT VERIFIED — instant swap | not recorded |

## Responsive
Only desktop observed. Below 767px stack to one column, H1 about 20vw.

## What Does Not Exist
No cookie strip, no preloader, no mailing-list modal in the build, no separate About page, no autoplay, no invented practice titles or extra For You panels.

## Build
Single `index.html`, inline CSS/JS, generic font stacks, imagery as CSS gradients, no external resources, `prefers-reduced-motion` respected.

## Verify
Clock ticks; menu opens instantly and "About" scrolls to §11; all copy verbatim; no external URLs.
