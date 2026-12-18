# Sable & Co — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds editorial one-scene portfolios: measuring rulers, a turning photo cube and giant orange letters.

## Goal
Replicate the home scene and About page of "Sable & Co", a fictional freelance developer. One `index.html` with two views. English copy verbatim.

## Rules
- The home page is a single pinned scene; no further sections appear on scroll.
- Hover on the nav links changes nothing. No preloader, cookie banner or live clock.
- Footer time is static text.
- Photos are labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Look
Near-black #070304 home, light grey #F1F1F1 About, grey #6D6D6D small type, orange #FF4401 accent.

## §2 Chrome
Faint rulers along the top (100–1900) and left (100–900); a small window-size readout top-left ("1919px × 998px" at capture); "Featured Works, Archive, About" top-centre; top-right an orange square that blinks (0.75 s, stepped) before "Available Q4, 2026".

## §3 Home scene
Middle-left: "Sable & Co / Freelance Developer" and "Issue N°003 / Coll. 2026 / Ref. EDI-032026-R02". Centre: a 3×3 grid of photos as a tilted 3D cube (blurred figure, stone bowl, lime runway dress; braids with a rainbow top, black-and-white smiling portrait, red-haired person; bowl, curly-haired portrait, blurred pink figure). Huge orange "FW" bottom-left. Right column, repeating and clipped at both ends: "Moving Portraits", "Iko Maruyama SS25", "Studies in Motion", "Lena Marsh", "Shaped by Earth", "Echoes in Light".

## §4 About view
"About" turns dark in the nav. Huge orange "95" bottom-left, a grey plus in the middle.
- "BIOGRAPHY": "Sable & Co (b. 1995, France) is a creative developer with a background in design and a self-taught path into development. His work mixes design sensibility with technical skills, focusing on interaction, animation & motion as central parts of the user experience." / "He builds animation-driven interactive experiences shaped by minimalist visual systems, thoughtful motion and a strong editorial mindset. Typography, rhythm & visual hierarchy guide his approach and help create interfaces that feel expressive and precise. He cares a lot about detail, color & composition, aiming for interactions that feel intentional without noise." / "Since 2025 he has been part of the Pixel Prize Jury and the FineDev community."
- "DISTINCTIONS & MENTIONS": "3 × Pixel Prize SOTD & DEV", "1 × Web Cup SOTD", "9 × Stylepad Motion Highlights", "3 × Stylepad Webzibition", "1 × Stylepad Insp. W. R."
- "CONTACT & INQUIRIES": "hello@sableco.example"
- "SOCIALS": "Echo", "Photos", "Strands", "Network", "FineDev", "Moodkeep"
- Bottom row: "Valmont, France", "06:56 (UTC+1)", "2026"

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Project list scrolls up forever (20 s loop stand-in) | idle | verified |
| 2 | Cube turns and grows, "FW" grows | scroll | verified |
| 3 | Cube angle shifts | idle and mouse | verified |
| 4 | Social rows slide up from a clip (0.6 s stand-in) | open About | verified |

With `prefers-reduced-motion`, the list, cube and rows stay still.

## Responsive
Only desktop was checked. Below laptop width the project list is hidden and About scrolls in one column.

## What Does Not Exist
Other home sections, cookie banner, popups, forms.

## Build
One `index.html`; CSS 3D cube; a tall invisible track that drives the scene; hash view `#/about`.

## Verify
- Scrolling changes cube angle and size and the size of "FW".
- No external requests.
