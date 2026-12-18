# VoxelForge Collective — Creative Social Video Agency Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, high-energy agency landing pages with giant headlines, count-up stats and pill buttons.

## Goal
Build a 1:1 replica of the VoxelForge Collective homepage, a fictional social-video studio that helps brands go viral, as one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>` or `<audio>`). Copy text verbatim from the specification below and do not add sections.

## Rules
- Colours: near-black `#060405` headings, white page, cream `#F7F4E9` and off-white `#FCFBF6` panels, grey `#616161` body text, bright yellow `#FFD43B` pill buttons and word highlight, one large blue sphere `#2F6BFF` partly cropped at the bottom right of the hero, pastel pills on the black follower band.
- Type: an extra-bold condensed display stack for headings (about 4rem, tight tracking), a geometric sans stack for body and stats (stats titles 2.5rem / 600, labels 1rem / 600). Generic font stacks only.
- Photos, phone-shaped collage frames and video thumbnails are CSS gradient placeholders; brand logos are empty rounded boxes with no text.
- No loader, no cookie banner, no pop-up. Hover effects were not observed; keep them minimal.
- Respect `prefers-reduced-motion` (show final stat values immediately).

---

# Replica Specification

## §1 Identity
Brand "VoxelForge Collective", logo "VOXELFORGE." in the header. A creative agency / company profile in English. The homepage is rebuilt; a second "feature" page is described in §8 for reference only.

## §2 Header
Logo "VOXELFORGE." at the left; navigation links were unreadable on the homepage and are not quoted. Sticky on scroll.

## §3 Hero
Left: H1 "Make your brand go viral🔥" with "go viral" on a yellow highlight, yellow pill button "Let's collaborate". Below, four count-up stats (3s, ease-out-expo, from 0): "68 Million+ Followers", "20 Billion+ Views", "50+ Clients Globally", "$20Million+ revenue for clients". Right: a collage of photo tiles and phone-shaped frames, with a large blue sphere partly cropped at the bottom right.

## §4 Services
Heading "Our Services". Two large pale square cards with soft shadows: "Get featured in our socials." with "LEARN MORE →", and "We explode your socials." with "LEARN MORE →".

## §5 Why Us (testimonials)
Heading "Why Us?". Cards: "73M views on a single video?"; "The best ROI I have ever seen in all my years." — "Jordan Vale", "Founder & CEO, Northwind Social"; "The Minister has spoken..." — "Amira Solenne", "Minister of Culture, Republic of Eastmere". A partly cropped third card at the left edge: "...is an incredible ... shining a light on this ... neglected tropical diseases." Previous / next controls, no visible auto-play.

## §6 Latest Videos
Heading "Watch our latest videos". A horizontal row of tall thumbnails (gap 24px, progress-bar pagination in yellow) titled "These Clothes", "Country Closest", "The Most Beautiful Building", "This Candy Saves".

## §7 Brands
"Join some of" / "the best brands in the world" / "Elevate your brand", above a grid of empty rounded logo boxes.

## §8 Footer
Large rounded black panel with white text: "Let's go viral together", "Come chat with us", links "Home", "Services", "Explode Your Socials", "© 2025 VoxelForge Collective All Right Reserved." (Feature page, not rebuilt: "GET FEATURED ON VOXELFORGE.", "We Have 68 Million Followers", "In English", pills "7.5 Million", "12.4 Million", "4.3 Million", "2.4 Million", "55k", "And in 12 other languages".)

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing |
|---|---|---|---|---|
| 1 | Hero stat count-up | Load / into view | 0 → 68 / 20 / 50 / 20 | 3s, ease-out-expo (verified) |
| 2 | Hero headline and collage | — | Static | — |
| 3 | Testimonial carousel | Prev / next click | Slides horizontally | 300ms (candidate) |
| 4 | Video row | Drag / next | Slides horizontally, yellow progress bar | 300ms default (candidate) |
| 5 | Service card hover | Hover | Subtle overlay | not measured |
| 6 | Sticky header | Scroll | Header stays at top | — |

## Responsive
Breakpoints 991 / 767 / 479px: hero stacks (collage below text), heading drops to 2.8rem then 2.4rem, stats titles 1.875rem, service cards stack.

## What Does Not Exist
No loader, no cookie banner, no pop-up, no newsletter form, no readable header nav links, no brand logo text.

## Build
One `index.html`; JS runs the count-up with IntersectionObserver and the prev / next buttons of the two rows.

## Verify
- Stats settle on exactly "68 Million+", "20 Billion+", "50+", "$20Million+".
- Two service cards, three testimonial cards, four video titles, empty brand boxes.
- No `<video>`, no external requests; reduced motion shows final values.
