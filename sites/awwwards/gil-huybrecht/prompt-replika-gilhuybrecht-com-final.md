# Julian Weber — Freelance Designer & Art Director Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal black-and-white designer portfolios with image-row project grids and playful alternate skins.

## Goal
Build a 1:1 replica of the portfolio of Julian Weber, a fictional freelance designer and art director. Black page, white text, a dense information header (availability, services, recognition), a grid of 19 projects (each a numbered row of image tiles), a Profile view, and a "Space Opera" skin that recolours everything yellow on a starfield with a glowing blue light-blade cursor.

## Rules
- Copy text verbatim, keeping the original quirks: "built the live they dream of", "Independent of the year Nominee (4x)", the duplicated Past Issues title with different capitalisation, and "Available September 2026".
- No hero headline or intro paragraph on the homepage: the header is the only intro text.
- Do not build the percentage loader (on the original it takes ~150 s). Do not add a tile hover effect, a marquee, a cookie banner or a newsletter form.
- The "Gallery" toggle produces no visible layout change.
- The skin toggle swaps the whole site's skin (the original does it with a full reload; use a short black fade).
- In the Space Opera skin, the line "Available September 2026" is absent from the header.
- No `<video>`, no external images: tiles are CSS compositions in full colour.
- Respect `prefers-reduced-motion`: no reveals, no poster parallax, normal cursor.

---

# Replica Specification

## §1 Identity
- Name: **Julian Weber**, freelance designer & art director, based in Rotterdam, Netherlands.
- Profile tab title: "Julian Weber — Freelance designer & art director".

## §2 Site Map
- Homepage (header, empty black area, project grid, bottom controls, footer).
- Profile view (intro, Newsletter, Past Issues, Course, footer) via the "Profile" link; the logo returns home.
- Space Opera skin of the homepage via the "Space Opera" button; "Normal" returns.

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--bg` | `#000000` | Whole site |
| `--fg` | `#FFFFFF` | Text (Normal) |
| `--dim` | `#8C8C8C` | Secondary list items |
| `--yellow` | `#FFE81F` | All text in Space Opera skin |
| `--blade` | `#4FB3FF` | Light-blade cursor glow |
Tiles are full-colour images; no other UI colour.

## §4 Typography
One plain, large sans-serif family (stand-in "Inter" / "Helvetica Neue") for everything; headings and body differ only in size; generous spacing. Header text ~15px; project names ~15px; Profile intro ~clamp(24px, 2.6vw, 40px).

## §5 General Layout
- Header: left column "Julian Weber" / "Available September 2026"; next columns "Services" + list, "Recognition" + list; top right "Profile" link and "Email me" button.
- Large empty black area (~40vh) below the header, then the grid.
- Grid: 19 rows; each row = project name + a horizontal row of 6 numbered tiles (1–6), tiles 4:5 or 16:10.
- Fixed bottom-left "Grid" / "Gallery"; fixed bottom-right "Normal" / "Space Opera".
- Footer: "©2026", "Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter" (button), "Course".

## §6 Section Order
Homepage: Header → empty area → project grid → footer. Profile: Header (Profile active) → intro → Newsletter → Past Issues → Course → footer.

## §7 Per-Section Spec
### 7.1 Header
"Julian Weber", "Available September 2026".
"Services" — "Information Architecture", "Web Design & Art Direction", "Interaction design".
"Recognition" — "Site of the Day (15x)", "Gallery Pick of the Day (13x)", "Independent of the year Nominee (4x)", "Site of the Year Nominee (3x)", "Web Honours (3x)", "Digital Laurels (2x)", "Site Showcase feature (6x)".
Right: "Profile", "Email me".

### 7.2 Project grid (19, in order)
1 Studio Nadi, 2 The Lookback, 3 DoMore, 4 Rae®, 5 40 Harbor Row, 6 Reid Marlow®, 7 Vesko™, 8 Ingraham, 9 Costa, 10 Sunny Belle, 11 88 Park Crescent, 12 Better Now®, 13 Maxim®, 14 Energy Park, 15 Flow, 16 Fantasy, 17 Arkhaven, 18 Hush Earplugs, 19 Maxim XX.
Visible tile copy: Studio Nadi — "FORM FOLLOWS FEELING"; tile 2 — "THE PARTICULARS OF EACH PROJECT ARE WHAT COMBINE TO MAKE AN ORIGINAL, MEMORABLE CONCEPT."; tile 3 — "PARTNERS IN CREATION"; tile 4 — "RECENT PROJECTS". The Lookback — "(BN®S) TLB/2026" and "Better Now® THE LOOKBACK (BN®S/2026)".

### 7.3 Profile
"Hello, My name is Julian. I am a freelance designer & art director from Rotterdam, Netherlands. I have been in the industry for 15+ years and have worked with over 200 brands and agencies, designing websites for over 150 sites and collaborating with numerous developers, project managers, strategists, copywriters, and brands."
"I specialize in creating clean, usable interfaces that are both functional and beautiful. I combine strategy and structure with striking visuals and intuitive interactions, guiding visitors toward action."
"I believe that the way a website looks and feels matters as much as its content. A great design should be effortless to use and have a clear purpose, making it easy for visitors to find what they need."
"When I am not at my desk, I love to go on a run, hang out with my family, try a new restaurant, listen to a podcast, or search for that one record that completes my vinyl collection. I live in Rotterdam, Netherlands with my wife and two kids, and my office is just around the corner."
Newsletter: "Every two weeks I share design-related tips and insights, along with the books I'm reading, the podcasts I'm listening to, and the restaurants I'm trying. Join 2,500+ readers." and "A newsletter for designers who want to work with better clients, create better work, and built the live they dream of."
Past Issues: "A Designer’s Brain, a Better Eye, and a 2025 Wrapped." / "How I built my website? The Process, The Decisions, The Challenges" / "How I Built my Website? The Process, The Decisions, The Challenges" / "The Most Used Design Plugins in My Workflow" / "How to present your work with confidence" / "What if your portfolio website was a shop?" / "How to turn visitors into clients" / "How to find a client in 5 steps" / "How to price your design work" / "How to talk about your price with confidence".
Course: "I created a course to help designers land clients, work smarter and live better."
A tilted poster image (Ingraham) whose rotation and offset change with scroll.

### 7.4 Space Opera skin
All text yellow on a black starfield (scattered white dots). First a bare starfield; after one scroll a yellow "Click to enter" appears centred; clicking reveals the same grid in the yellow skin. The cursor is replaced by a diagonal glowing blue light-blade that follows the mouse. No opening crawl.

## §8 Components & Interactions
- Homepage reveal: header and grid fade / slide in on load (.8s ease-out).
- Tiles fade in as they enter the viewport (down and back up).
- Skin toggle with full-screen black fade.
- Light-blade cursor follows the pointer.
- Profile poster: rotation −6° → 4° and translateY with scroll.

### §8A Interaction table
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Header + grid | load | Fade / slide in | .8s |
| 2 | Tiles | scroll in view | Fade in (repeats) | .6s |
| 3 | Skin toggle | click | Black fade, skin swap | .5s |
| 4 | Light-blade | pointer move | Follows cursor | rAF |
| 5 | Profile poster | scroll | Tilt + shift | scroll-linked |
| 6 | Gallery toggle | click | No visible change | — |

## Responsive
Only desktop was observed. Below 768px the header columns stack and each project row scrolls horizontally.

## What Does Not Exist
No hero headline, no loader in this build, no tile hover effect, no newsletter form, no cookie banner, no opening crawl, no video.

## Build
One self-contained `index.html`, inline CSS / JS, CSS-composed full-colour tiles, hash routing for #/profile.

## Verify
- Header copy exact, including quirks; Space Opera skin hides the availability line.
- 19 projects × 6 numbered tiles in order.
- Profile copy exact; poster moves with scroll.
