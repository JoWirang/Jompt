# Bramble Labs House Foundation — Philanthropic Storytelling Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm, editorial foundation websites exactly as observed: photo-led hero carousel, story cards and a quiet grey footer.

## Goal
Build a 1:1 replica of the Bramble Labs House Foundation homepage, a fictional family-led philanthropic foundation that tells stories about education, the environment and its home region. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Colours (visual estimates): white `#FFFFFF` background, light grey `#F2F2F2` content areas, dark navy `#16233F` quote band, dark grey `#333333` footer, dark blue `#1F3A6E` survey button, orange `#F28C28` logo marks, green `#3A9E4D` "Environment" tag, blue `#2E6BFF` "Home Region" tag.
- Type: clean sans throughout; large bold dark-grey headings, smaller grey body, small spaced uppercase labels and buttons ("LEARN MORE", "JOIN US", "SIGN UP", "STAY CONNECTED"). Generic font stacks only.
- Replace photos with soft gradient panels that suggest the described scene.
- Hero is a manual carousel (Previous / Next). The markup configures 4000ms autoplay but it never advanced during observation: do not autoplay.
- No cookie dialog, no loader, no scroll animations. Hover transitions 300ms. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Bramble Labs House Foundation", bramblelabshouse.example. Wide centred content column, full-width hero photography, story card grid, three equal photo tiles above the footer.

## §2 Header
White, sticky. Left: wordmark "Bramble Labs House FOUNDATION" with small orange, green and blue bars beneath. Nav: "About Us", "Stories", "Our Work", "Learning", "Grants", "Careers", search icon (opens a "Search..." field with a "Search" button). Right: dark blue button "Bramble Labs House SURVEY 2026" and round grey social icons (Linkline, Photogram, Facespace, Chirp, Viewtube).

## §3 Hero Carousel (5 slides, each with "LEARN MORE")
1. "Opportunity Grows When People Can Shape Their Path" — new Pollmark / foundation research on personal agency (photo: graduating students; shown throughout the visit).
2. "Human Nature" — a new storytelling series about people and communities working with nature-based solutions.
3. "Do Teachers Feel Like They Matter? A New Report Connects Low Morale to Severe Educator Burnout" — "Pollmark survey finds only 1 in 3 K-12 educators feels a strong sense of mattering at school".
4. "Preparing for Tomorrow: How Small Cities in the Northridge Valley Are Planning for Growth" — communities keeping their places, connections and small-town character.
5. "How Opportunity Takes Root" — new Pollmark research on economic opportunity, education, nature and strong communities.

## §4 Recent Stories
Centred heading "Recent Stories" with rules on both sides. One large card plus smaller cards:
"Building Trust Means Listening More than Talking" — Environment — "Maren Doyle on November 10, 2026"; "When Neighbors Help Shape the Future of Public Spaces" — Home Region — "Alma Ortega on October 13, 2026"; "Cedar Springs Utilities Takes a Cue from Beavers to Protect Against Future Wildfires" — Environment — "Kira Stanton on September 28, 2026"; "An Old Mining Town Writes its Next Chapter By Restoring the River That Runs Through It" — Environment — "Joel Ramos on September 21, 2026"; "The Power of Working With Nature" — Environment — "Maren Doyle on September 21, 2026".

## §5 Stay Connected
"STAY CONNECTED" with required field "EMAIL ADDRESS" and button "SIGN UP" (front-end only).

## §6 Quote Band
Dark navy: "It is not what you gather in life, it's what you scatter in life that tells the kind of life you have lived." — "The founder's favorite saying".

## §7 Photo Tiles
Three large tiles: "Our Mission, Vision & Values" (LEARN MORE); "Our History" (LEARN MORE, black-and-white photo of the founding couple); "Careers" (JOIN US, classroom photo). Hover: 400ms zoom, 600ms opacity.

## §8 Footer
Dark grey. White "B" logo with small orange, green and blue squares; "Bramble Labs House". Links: About Us, Stories, Our Work, Learning, Grants, Careers, Newsroom, FAQs, Contact Us. "P.O. Box 0000, Fairhaven, ST 00000 | Social Media". Bottom row "© 2026 Bramble Labs House Foundation | Privacy Policy | Terms of Use" with social icons at the right.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Hero carousel | Previous / Next click | JS slide | Verified (manual) |
| 2 | Hero autoplay | load | 4000ms in markup | Not observed — do not build |
| 3 | Button / link hover | hover | 300ms | From CSS |
| 4 | Tile hover | hover | 400ms ease-in + 600ms opacity | From CSS |
| 5 | Scroll animation, loader, autoplay video | — | — | Do not exist |

## Responsive
Only desktop 1919×998 observed. Source breakpoints 568/768/1024/1200/1440px; stack cards and tiles to one column on small screens.

## What Does Not Exist
No prices, donations, grant amounts, cookie dialog, autoplay video, loader or scroll animations.

## Build
Single `index.html`: Header → Hero → Recent Stories → Stay Connected → Quote → Tiles → Footer. Links to "#".

## Verify
Compare section by section; list differences as No. | Section | Source | Replica | Fix | Priority.
