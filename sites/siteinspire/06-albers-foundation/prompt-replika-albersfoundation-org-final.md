# Oakhaven Studio One — Artist Foundation & Archive (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds quiet museum and archive sites exactly as observed.

## Goal
Build a 1:1 replica of the Oakhaven Studio One homepage, a fictional foundation devoted to the artists Jonas and Annika Oakhaven, with an archive, exhibitions and a small bookstore. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim; truncated fragments stay truncated with "…".
- A white gallery wall where the art provides the colour (above all a square yellow, plus greens, greys, textile tones and one red meander), the serif provides the voice and everything else gets out of the way. Artworks drawn with CSS.
- Fine serif for wordmark, hero line and headings; small plain sans for labels and body. Round header buttons. Generic font stacks only.
- Add nothing. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Oakhaven Studio One" (oakhavenstudioone.example). Type: artist foundation / archive / museum site, large multi-page site behind a "Menu" overlay (The Oakhavens, Art, Learn, Resources, Foundation, Oakhaven Studio One by Design, Narratives).

## §2 Header
Left: serif wordmark "Oakhaven Studio One". Right: round search button and round "Menu" button; both open overlays.

## §3 Hero
"We exist to open eyes." with "→ Learn more", above a horizontal gallery of four works: Jonas Oakhaven, Study for Tribute to the Square: Lone Light, 1962 (yellow squares); Annika Oakhaven, Red Wander I, 1969; Annika Oakhaven, Wallhanging, 1925; Jonas Oakhaven, Structural Cluster F-32 Perion, 1954.

## §4 Art
"View works of art by Jonas & Annika Oakhaven" with categories Textiles, Architecture, Design, Drawings, Leaf Studies, Glass, Jewelry, Photographs, Wallhangings, Weavings, Paintings.

## §5 The Oakhavens
Annika Oakhaven — "widely considered to be the foremost textile designer of the 20th century…" — "Learn more". Jonas Oakhaven — "one of the foremost art teachers of the…" — "Learn more".

## §6 News
Carousel (Previous / Next slide) of stories: "The Inaugural Nathaniel Fenwick Ward Prize Winners" (Aug 2026); "New book: 'Annika Oakhaven: A Life'" (Apr 2026); "Announcing The Nathaniel Fenwick Ward Prize" (Apr 2026); "Dellaro – Weaving Annika Oakhaven" (Apr 2025); "Lorvane x Annika Oakhaven presented at Northmere Fashion Week" (Mar 2025); "Search Sketch celebrates Annika Oakhaven" (Nov 2024). Link "View all stories".

## §7 Newsletter and Exhibitions
"Sign up for our newsletter for updates on events, exhibitions and more" — email field and "Submit". Exhibitions: "Jonas Oakhaven: Meditations", Villa Pianto, Varenna Alta, Westmark, 9 Apr 2026–10 Jan 2027; "Migrating Modernism: The Architecture of Harald Seddon", Chanwick Museum, The University of Southmere, 18 Jul 2026–31 Jan 2027; "(Almost) Every Year: Sixty Years of Printmaking at Gemma Print Works", Port Calden, 10 Sep 2026–8 Jan 2027. Link "View all".

## §8 Bookstore
"There are numerous books by and about Jonas and Annika Oakhaven." Carousel of six: Annika Oakhaven: A Life; Annika Oakhaven: Constructing Textiles; Search Versus Re-Search; On Weaving; Poems and Drawings; You can go anywhere: Oakhaven Studio One at 50.

## §9 Who we are / by Design / Learning / Mission
"From our main campus in Bellbrook, Eastmere to the sites where we operate in Sahelia, we serve as a…" — "Learn more". "Our licensed collaborators include some of the world's most innovative brands." (Dellaro, Mosaica tiles, Lorvane, Avenue Atelier, The Odd Shop, Museum of Modern Form, Platform, Hermelin scarves, Corwin Farrow Cloth). "We adhere to the Oakhavens' belief that artistic creation should be a matter of search rather than re-search." Workshops and Residencies (Bellbrook; Carrick Moor, Westisle; Loom, Sinara, Sahelia). Mission: Authentication, Archives, Bookstore, each "Learn more".

## §10 Footer
Email field and "Submit", "Follow/" (Fb, Ig, Tw), links The Oakhavens, Works of Art, Foundation, Contact, Bookstore, Rights, "© 2026 The Jonas and Annika Oakhaven Foundation. All rights reserved."

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Hero gallery | scroll/drag | Works scroll horizontally |
| 2 | Carousels | click | Previous / Next move news, books and collaborators |
| 3 | Menu / search | click | Full-screen overlay opens from the round buttons |
| 4 | Load | load | Works fade in after captions |
Durations were not measured.

## Responsive
Desktop observed. Under 800px galleries stay horizontal, text sections stack in one column.

## What Does Not Exist
No top nav bar, cookie banner, popup, preloader, dark mode or language switcher.

## Build
Single `index.html`, inline CSS/JS; artworks as CSS squares, meanders and weaves.

## Verify
- Copy verbatim, fragments kept truncated. Overlays and carousels work. No external requests; reduced motion respected.
