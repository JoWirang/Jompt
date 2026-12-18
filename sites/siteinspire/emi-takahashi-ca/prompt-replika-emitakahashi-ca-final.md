# Loom Works One — Artist Portfolio (1:1 Replica Prompt)

## Role
Rebuild Loom Works One, the portfolio of a visual artist and graphic designer, as a faithful, self-contained single page. This is a reference reconstruction of what was observed, not a redesign.

## Goal
Produce one page with a two-column layout: a wide, empty white left column and a narrower information column on the right holding the introduction, Latest Trails, Select Clients, Collaborators, Education, nine project blocks, Group Exhibitions/Shows, Talks & Workshops and the footer. A header toggle swaps the label between `Thumbnail View ⊕` and `List View` on the same URL.

## Rules
- Use only this prompt and the companion specification; do not browse or copy source assets.
- Keep every recorded string verbatim, including sentences that were cut off at the bottom edge of a screenshot (end them where the record ends).
- Japanese characters rendered as unreadable black glyph clusters; mark those spots with small black blocks and never invent Japanese text.
- The left column stays empty white: project media never rendered during observation.
- No video, audio, image files, external fonts, scripts or network requests. Generic serif stack only. Inline CSS and JS only.
- No preloader, cookie banner or modal: none was observed.
- Support keyboard use, narrow widths and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Loom Works One — visual artist & graphic designer. URL: `https://loomworksone.example`.
- Palette (described, no measured hex): white page, small black text, hairline pale-grey dividers between sections.
- Typography (described): small plain serif body; larger serif project titles; `Information` in italic; some headings in a smaller plain style.

## §2 Header
`Loom Works One` followed by a garbled glyph cluster; `Thumbnail View ⊕`; `Information` (italic); `hello@loomworksone.example`; `instagram`; `are.na`. Link destinations were not observed.

## §3 Introduction
`Loom Works One` + garbled glyphs, `is a visual artist & graphic designer based in Tiohtià:ke/Mooniyang/Montréal. Her practice seamlessly blends glyph design, typography,` + glyphs, `and image-making` + glyphs, `to build visual worlds` + glyphs, `rooted in craft, material exploration, and collaboration.`

## §4 Latest Trails
- `··· Kozo processing and washi papermaking in Ino, Japan`
- `··· Material animations & titles design for upcoming feature documentary film by Sabine Petrov, with Rio Hart`
- `··· Art direction for upcoming experimental short film by Rio Hart`
- `··· Visual identity for reroot institute, with Mina Kwan`

## §5 Select Clients, Collaborators, Education
- Select Clients: `Northlight Pictures, Ridgeline, Mara Velde, SOLENNE, Aiko Moriya, Signal/Room, Lena Marsh, reroot institute, Cloudhaven, Tobin McAllister`
- Collaborators: `Rio Hart, Elise Corby & Mayu Delgado, Mina Kwan, Rosa Wilkes`
- Education: `2020, Harbourview College of Art, BDes Graphic Design (Honours)`; `2018, Northern Academy of Design, Visual Communication`

## §6 Project blocks
Each block: `TITLE` / title / year / `CATEGORIES` / `···` category lines / `DESCRIPTION` / text / credits.
1. Cloudhaven "Above the Clouds" — 2026 — Album Artwork; Vinyl & CD Packaging Design; Poster Design; Merch Design. `For Cloudhaven's cloud jazz album, "Above the Clouds", we imagined a cloud physicist discovering an unbelievable, unidentified cloud and writing up a report on it.` `To produce this cloud, we experimented with different special effects techniques like cloud tanks, and with` (cut).
2. Northlight Pictures Logo Animation — 2026 — Logo Animation. `Collaboration with Rio Hart` / `Hand Lettering by Tomo Hasu`; `NORTH LIGHT`; `At a local marsh, we observed that when tiny duckweed plants are moved around, they naturally drift` (cut); `Created with Rio Hart` / `Creative Director: Leon Hale`.
3. Mara Velde "Oda" — 2026 — Vinyl & CD Packaging Design; Merch Design. `In-process garments symbolically carry the emotional themes of the album and represent a tangible co` (cut); `The design draws from vintage pattern-making, sewing graphics, and tissue pattern paper. A custom ty` (cut).
4. Tunnel Mound Comeback — 2025 — Art & Installation; Papermaking; Exhibition Design; Booklet Design; Poster Design. `Tunnel Mound Comeback showcases work that stems from "invasive" plant species. Each artist addresses` (cut); `Elise Corby, Mayu Delgado, and Loom Works One create work surrounding the plant known as dog-stra` (cut); `***`; `DSV's rhizomatic growth allows it to spread and return each year, forming a dense underground networ` (cut); `***`; `Exhibited at the level gallery in Tkaronto/Toronto, Canada, July 25 - August 17, 2025`; `Artists: Elise Corby, Mayu Delgado, Loom Works One, Bina Sharif`; `Curated by: Emery` + glyphs; `Text by: Chloe Gardner Chu`; `Documentation by: Eve Moorland, Elise Corby, Mayu Delgado, Loom Works One`.
5. Plain Person — 2025 — Logo Design; Merch Design. `Slime mold logo and graphics for LA creative studio Plain Person.` `Sterilized oats were arranged in the shape of the 'plain person' icon on a 15×15cm agar plate, then` (cut); `Combing through the scans, I looked for letterforms hidden in the growth.`
6. SOLENNE: Fabrics of the Future — 2024 — Glyph Design; Logo Design. `Set of custom glyphs for SOLENNE supporting their sustainability initiatives and earth-friendly material innovations. The forms were` (cut); `Margaux Levant's SOLENNE butterfly symbol. I was also inspired to experiment on my own with printing on biomaterial—` (cut); `Art Direction by Tori Holloway`; `CD/AD, production, narrative + sound: Pitchline Studios`; `3D design + animation: Bérangère Golde`.
7. Ridgeline Japan: VIEW FINDERS — 2025 — Logo Design; Graphic Design. `Logo and graphic design support in collaboration with Studio Fen (Rei Masuda) for Ridgeline Japan's VIEW FINDERS, an in-store exhibition series celebrating artists inspired by` (cut); `Kyo Kanda, printed on sheer fabric. Each photo was positioned so that visitors faced the direction of the mou` (cut); `Concept & Creative Direction by Arcline Symphony, Bram Holder, Jamie Kenji Hart`; `Photography by Kyo Kanda`; `Production by Kei Ibara, Bore, Hakumon`; `Installation Photography by Kota Yamane`.
8. Organa: Ksha-sha — 2024 — Animation; Title Design. `Ksha-sha, an animation embedded into a 180-page brick of paper made from 'dog-strangling vine'.` `This animation is made with 'dog-strangling vine', a plant species classified as invasive in Canada.` `Each new frame is layered on top of the last, creating a single artifact with the animation hidden t` (cut); `Rio's newsletter.`; `Co-directed with Rio Hart`; `In collaboration with Mayu Delgado and Elise Corby`; `Score by Iris Boxley`.
9. KACHI-BUWA — 2024 — Exhibition Design; Poster Design; Digital Collage; Illustration. `Exhibition design for KACHI-BUWA, an exhibition curated by a noted artist's granddaughter, featuring work by Japanese women artists.` (partly cut); `Curated by: Rin Hayase`; `Art Director: Loom Works One`.

## §7 Group Exhibitions/Shows
- `2025, Tunnel Mound Comeback, the level Gallery, Toronto ON, curated by Emery Ripley-Dunn, in collaboration with Elise Corby, Mayu Delgado, and Bina Sharif`
- `2024, KAZÉ/` + glyphs, `Blue Lemur Gallery, Nancy, France, curated by Morgane Fortin, in collaboration with Mina Kwan and Aiko Moriya`
- `2022, Where Grape Leaves Grow, Book Launch & Reading, Nylon Rooms (100% LINEN Shop + Gallery), Toronto, ON, with Ana Dalisay and Mina Kwan`
- `2022, here-there listening room, Quickstep Gallery, Toronto, CA, with Mina Kwan and Mila Lu`

## §8 Talks & Workshops and footer
- `2023, Harbourview College of Art, Design Research Methods`
- `2023, Coastal School of Design, Typography Elective`
- `2021, Variable Axes & Superglyph, Collisions Workshop, studio plain`
- `2021, Alpine University of the Arts (AUA), Visual Communication, Outer Studio`
- `2020, Harbourview College of Art, Graphic Design Workshop` (cut)
- Footer: `© 2026 Loom Works One. All Rights Reserved.`

## §8A Motion Table
| No. | Motion / element | Trigger | Status | Duration / easing |
| --- | --- | --- | --- | --- |
| 1 | Project media appears in left column | Load | Not observed | not recorded |
| 2 | Colour/underline change on `Thumbnail View` | Hover | Not observed (no visible change) | not recorded |
| 3 | Colour/underline change on email link | Hover | Not observed (no visible change) | not recorded |
| 4 | Header label swaps `Thumbnail View ⊕` ↔ `List View` | Click | Instant swap | none |
| 5 | Lists scroll with the page | Scroll | Native scroll | none |
| 6 | Information panel shown open | Load | Open by default, no animation | none |

## Responsive
Only desktop was observed. On narrow screens stack the columns (information column full width, left column reduced) without inventing new content.

## What Does Not Exist
No cookie or privacy banner, no modal, no preloader percentage or spinner, no rendered project media, no readable Japanese text. Press & Features, Awards & Grants and Last Updated were not reached — do not write them.

## Build
One `index.html`, inline CSS and JS, generic serif stack, white page, hairline dividers, black glyph-block markers, a button that toggles the header label.

## Verify
All strings above appear in order; toggle works by click and keyboard; no network requests; layout holds at 360px; reduced motion disables any transitions.
