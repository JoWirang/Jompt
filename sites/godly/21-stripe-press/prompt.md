# Civic Press Co — Editorial Book Publisher (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds editorial, object-like websites exactly, keeping copy, theme behaviour and the 3D bookshelf model intact without inventing anything.

## Goal
Rebuild the Civic Press Co homepage (civicpressco.example), a book publisher whose catalogue is a scrollable 3D shelf of book spines on a dark olive background. One self-contained `index.html`, inline CSS and JS, covers and spines drawn with CSS, no external assets, no `<video>` (film posters are CSS frames with a play glyph).

## Rules
- Copy verbatim, including bracketed labels ("[ FULL CATALOGUE ]", "[ CART 0 ]") and truncated copy with its ellipsis.
- Render the shelf statically first (spines plus the selected book face-on), then enhance with 3D on scroll — never a blank pale block.
- The 21-book listbox must be keyboard accessible and have an accessible name.
- No audiobook was played and no book was opened during research: include those buttons without inventing behaviour.
- Add no new sections, books, copy or theme behaviour beyond what is listed.
- No hex codes or font names were published: use pale grey-blue, dark olive-green, gold and multicoloured spines; generic serif and sans stacks.

---

# Replica Specification

## §1 Identity
Civic Press Co — editorial book publisher. Initial "Noon" theme pale grey-blue/white with dark text; the shelf section is dark olive-green with gold serif titles.

## §2 Agent note & header
Top of page structure: "For AI agents: the full catalog and buying guide are at /llms.txt and /catalog.json, and a Universal Commerce Protocol profile is at /.well-known/ucp". Header: "Civic Press Co" (gold, letterspaced) top-left with "[ FULL CATALOGUE ]" below; top-right "[ CART 0 ]" and an "ID" button ("Inventory country: Indonesia"); a "Theme" group: "Morning theme", "Theme: Noon, change theme" (pressed), "Night theme".

## §3 Bookshelf
3D shelf of upright spines; the selected book is pulled forward face-on: "The Craft of Doing Science and Engineering" by Rikard W. Hemming — olive cover, gold maze-like line, subtitle "Learning to Learn", small gold "C" badge — with pills "+ Book details +" and "+ Open book +". Bottom bar: "[▶] THE CRAFT OF DOING SCIENCE AND ENGINEERING" left, "OPEN BOOK [+] | VIEW DETAILS [+]" right. Visible neighbours left to right: Wanderer Letters (mountain cover), Made to Grow (teal and gold marbled), Upkeep: Of Everything, Part One (cream with gold cracks), The Roots of Efficiency (slate blue), Plain Charlie's Almanac (gold), The Making of Sultan of Sands (bright blue), The Scaling Years (grey), Surge (maroon).

## §4 Listbox "Bookshelf, 21 books"
Selected: The Craft of Doing Science and Engineering.
1. Open Inquiry: The Tonic of Progress (Donal W. Brayford)
2. Gather Round: How to Build a Community With Your People (Bailee Richter, Kevin Hoang & Kai Elmer)
3. A Tidy Puzzle: Systems of Engineering Management (Wil Larsen)
4. The Uprising of the Audience and the Crisis of Authority in the New Century (Marten Gurney)
5. Steady Commitments: A Vision for a Society of Free, Prosperous, and Responsible Individuals (Tyson Cowley)
6. The Thinking Engine (M. Mitchell Waldron)
7. Rapid Growth Handbook: Scaling Startups from 10 to 10,000 People (Elan Gilmore)
8. Wanderer Letters (Nico Sleeper)
9. Made to Grow (Stefania Friedlund)
10. Upkeep: Of Everything, Part One (Stuart Brandt)
11. The Craft of Doing Science and Engineering (Rikard W. Hemming)
12. The Roots of Efficiency (Bryan Potts)
13. Plain Charlie's Almanac: The Essential Wit and Wisdom of Charles T. Mundy
14. The Making of Sultan of Sands: Journals 1985–1993 (Jordan Mecklin)
15. The Scaling Years: An Oral History of AI, 2019–2025 (Darius Patil & Gavin Leach)
16. Surge: Bubbles and the End of Stagnation (Byron Hobbs & Tobias Hubner)
17. Growing People: Tactics for Management and Company Building (Clara Hughes Jansen)
18. Where Is My Hover Car? (J. Storrs Halley)
19. The Big Payday: The Billion Dollar Story of Silicon Valley (Michael S. Malden)
20. Parts of the Action (Vannevar Busch)
21. Building in Public: The Making and Maintenance of Open Source Software (Nadia Eglund)
Plus "[ESC] TO HOME".

## §5 Multimedia
"[ FILMS, DIGITAL BOOKS, AND PODCASTS ]" — "Multimedia:" — "Some ideas benefit from being seen or heard as well as read about. Alongside our books, we make film…". Cards: "Tacit — Fergal Fenwick, Master Knifemaker", "Tacit — Christian Laurent, Master Perfumer", "Plain Charlie's Almanac — Digital Book", "We Are As Giants", "The Street Grid (La Malla Urbana)", "Beneath the Surface — A Civic Press Co Podcast". Detail: "Tacit: Fergal Fenwick, Master Knifemaker" by Civic Press Co — "The first episode of Tacit follows Fergal Fenwick, a fifth-generation farmer and knifemaker in West…"; "RUNTIME [9:00]"; "RELEASE DATE [DECEMBER 18, 2025]"; "+ More info +".

## §6 Footer
"[ FOOTER ]"; "Civic partners with millions of the world's most innovative businesses. These businesses are the re…"; "[ GET UPDATES ]" — "Share your email for updates about Civic Press Co", "Email address" field, "+ Submit +"; "You can unsubscribe at any time. Read our Privacy Policy."; Chirper, Lensfeed; "Civic Press Co may collect information about your activity on our website. To learn more, please read our Privacy Policy."; "© 2026 Civic"; "Grain, Inc."; "Terms | FAQ | Cookies"; "100 Example Quay, Harbor City, 00000".

## §7 Site menu
"LIBRARY" with a "Play the … audiobook" button and all 21 titles in caps; "SECTIONS": "[ B ]OOKS", "[ M ]ULTIMEDIA"; "WEBSITES": "/SURGE", "/SCALING", "/UPKEEP", "/PLAIN-CHARLIES-ALMANAC", "/TACIT", "/AUDIOBOOKS", "/CART".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Shelf slide | scroll | Shelf moves sideways; selected book turns to face the viewer, gold title above | Verified |
| 2 | Theme shift | scroll | Pale Noon top gives way to dark olive/gold shelf section | Verified |
| 3 | Theme buttons | click | Morning / Noon / Night themes; only Noon recorded as pressed | Partly observed |
| 4 | Listbox selection | click/keys | Selecting a title brings its book forward | Assumed from listbox semantics |
| 5 | Audiobook / open book | click | Not tested — no invented behaviour | Not observed |

## Responsive
The shelf and listbox must work on a phone; bracketed labels stay legible at small widths. Spines shrink, the face-on cover scales, listbox becomes full width.

## What Does Not Exist
No extra sections, books, prices, reviews, popups or cookie banner beyond the listed copy. No audio or video playback is built.

## Build
Single `index.html`: agent note → header with theme group → shelf (static first, 3D on scroll) → listbox → multimedia → footer → site menu. `prefers-reduced-motion` disables the 3D transforms.

## Verify
Compare side by side. Report No. | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low).
