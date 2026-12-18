# Static Bloom — Creative Studio Reel Homepage (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds bold, type-driven studio sites where vertical scroll drives a diagonal project reel.

## Goal
Build a 1:1 replica of Static Bloom, a fictional creative studio (brand, content, web, film). The homepage is a reel of five black project panels with giant pale titles, moved sideways and diagonally by vertical scroll, with a huge bottom bar "Static & GRIT". A second view, INFO, is an off-white text page with services, clients, personas and the founder.

## Rules
- Copy text verbatim, including the quirks: "ceative", "brands voice" (no apostrophe), "Why Us ?" (space before the question mark), "Terms of Services".
- Write capital text literally in capitals; do not use `text-transform`.
- Truncated paragraphs stop exactly at the cut point and end with an ellipsis marker; do not complete them.
- No homepage footer. Only the INFO page has a footer.
- Videos are replaced by static labelled placeholders; no `<video>`, no external images, no audio, no forms, no login.
- The duplicated wordmark is a static offset text layer, not an animation.
- Respect `prefers-reduced-motion`: replace the diagonal scrub with a plain vertical stack.

---

# Replica Specification

## §1 Identity
- Name: **Static Bloom**. Loader: a plain off-white screen with a small black "Static Bloom" centred, shown briefly before the homepage.
- Views: homepage reel and INFO (hash `#/info`).

## §2 Structure
1. Loader 2. Homepage reel (top nav "WORK", "INFO", "CONTACT US"; five panels; giant bottom bar) 3. INFO page (heading, who we are, services, why us, clients, agencies, personas, founder, footer).

## §3 Colour
Words only: page ground pale off-white; project panels black; panel titles pale mint (BLOOMS, LIVING CRAFT, STRIDEX, OAKFRAME), pale lilac (GRIDLEAF LONDON), pale pink as an accent; text black on light, small grey for nav, white on black panels. Suggested CSS: ground `#F5F4F2`, black `#000`, mint `#C8F0DC`, lilac `#D9CCF5`, pink `#F6CFE0`, grey `#C8C8C8`.

## §4 Typography
Generic sans-serif stack. Project titles and bottom bar: very large, very heavy, uppercase, tight tracking. Nav and labels: small uppercase. Body: small regular lowercase.

## §5 Navigation
Top, left to right: "WORK", "INFO", "CONTACT US" in small grey capitals; a centre label reflects the open view.

## §6 Homepage reel
Scroll order, each a black panel with a very large pale title, small labels, a link and an image placeholder:
1. **BLOOMS** (mint) — labels "FULL-SERVICE", "SOCIAL CONTENT", "FILM, BRAND, SOCIAL MEDIA, & PR"; links "View full project", "CLICK TO VIEW FULLSCREEN"; image: grey flower shapes on black; video placeholder labelled.
2. **GRIDLEAF LONDON** (lilac) — "FILM, SOCIAL MEDIA & PR", "BRAND FILM", "FASHION FILM"; "View full project"; image: a person in a dark puffer jacket against a teal wall.
3. **LIVING CRAFT** (mint) — "BRAND FILM", "FILM"; "View full project"; image: a person with raised arms against a bright blue sky.
4. **STRIDEX** (mint) — "SOCIAL CONTENT", "SOCIAL MEDIA"; "View full project"; image: a person in sunglasses in a pink-lit interior.
5. **OAKFRAME** (mint) — "BRAND FILM", "FILM"; "View full project"; image: a woman in a white dress on a pale ground.
After panel 5 the titles overlap and transition; no footer.

## §7 Bottom bar
Left to right: "Static", "&", "GRIT" in giant heavy black capitals; "Static" and "GRIT" are duplicated as static offset layers.

## §8 Interactions
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Loader | load | Fades / cuts to homepage | ~1 s stand-in |
| 2 | Reel | vertical scroll | Panels move sideways and diagonally; titles overlap during hand-over | scroll-linked |
| 3 | Buttons / links | hover | `opacity .2s, color .2s, background-color .2s` | .2s |
No hover change on titles was confirmed.

## §9 INFO page (off-white, black text)
- Heading "THOUGHTFUL, INTENTIONAL, & SCALABLE".
- "Who we are" — "Static Bloom is a creative studio built for those who crave work that is thoughtful, intentional, and" [cut].
- "What we do". "Brand & Identity" — "Brand systems" / "Logo + visual identity" / "Design language development". "Content & Marketing" — "Advertising campaigns" / "Social-first content" / "Editorial + branded storytelling" / "Short-form and long-form filmmaking". "Web & Digital" — "Website design & development" / "UX/UI systems" / "Web infrastructure for internal teams". "Film & Documentary" — "Short documentaries" / "Documentary series" / "Brand focused films".
- "Why Us ?" — "We build systems, not one-offs, creating culturally attuned work through a reliable partnership. Eve" [cut].
- "Select Clients" — "Gridleaf", "Parcel Business", "Atlasync", "Bend Film Festival", "SPORTSCAST", "FairwayJoy", "lumenwear", "Metaline", "Microsys", "OakFrame", "Mill Valley Film Festival", "Pumara", "OpenLoom", "Samsong", "Sports Illuminated".
- "Select Agencies & Studios" — "Accent Song Production Studios", "Butler, Shine, Stern, and Partners", "CYLNDR Studios", "BLOOMS", "Godfrey Dadich Partners", "McKinley Advertising", "Makers Production", "Never Not Productions", "Publica Groupe", "United Talent Agency".
- "Who we work with". "The Creative Leader" — "For the leaders shaping the creative future. You want work that elevates your brand, energizes your" [cut] with bullets "Bring in a network of high-caliber creators", "Build systems your internal team can actually use", "Deliver work that wins new business and keeps clients excited", "Create standout visuals that don't look like everyone else". "The Vision Builder" — "For people responsible for how their company shows up in the world, but who don't speak creative. Yo" [cut] with bullets "Build a clean, consistent brand foundation", "Look professional to investors, customers, and leadership", "Create content that feels elevated—no guesswork", "Give your internal team tools they can use without stress". "The Story Champion" — "For those hunting for original voices. You want a point of view, not just pretty visuals." with bullets "Bring diverse voices and stories into your slate", "Deliver emotionally resonant films with cultural depth", "Build narratives that feel signature, thoughtful, and elevated".
- "We create work distinctly for your brands voice". "BEYOND THE MAJORITY".
- "Meet the founder," / "Maren Ostle." — "She is a ceative leader whose work blends design, documentary, and editorial storytelling into a dis" [cut]. Link text "breaking rules on purpose" then ", an instinct that evolved into a signature style rooted in originality." and "Her award-winning background in cinematography, design, and art direction gives her an unusual level" [cut]. Photo placeholder: a house front, green hedge, two people partly framed.
- Footer: "LI", "IG", "W.", "© 2026 Static Bloom. All rights reserved.", "WORK", "INFO", "CONTACT US", "Privacy Policy,", "Terms of Services".

## Responsive
Only one desktop size was observed. Below 768px the reel becomes a vertical stack.

## What Does Not Exist
No homepage footer, no working video, no audio, no forms, no login, no reveal animations on INFO.

## Build
One self-contained `index.html`, inline CSS / JS, generic font stacks, CSS placeholders.

## Verify
- Quirks are preserved and cut paragraphs stop at the cut.
- The reel moves with scroll; INFO has the footer, homepage does not.
