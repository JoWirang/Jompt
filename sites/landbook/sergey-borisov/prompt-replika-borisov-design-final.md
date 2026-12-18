# Sora Takahashi Works — Personal Portfolio, Art Director / Brand Designer (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a single-page personal portfolio exactly as specified below.

## Goal
Produce a 1:1 replica of the Sora Takahashi Works homepage (sticky header, full-width project mosaic, footer) plus its About view, as one self-contained index.html.

## Rules
1. All copy is VERBATIM as written in this specification, including typos, odd spelling and missing spaces. Do not fix typos. Do not complete truncated text.
2. Never invent hex colour codes or font names. Colours are described in words; fonts use generic families (sans-serif / serif / monospace).
3. All animation durations are "not recorded" unless this spec measures one.
4. Do not use CSS text-transform for capitals — write uppercase letters literally.
5. No audio or video tags in the build.
6. Cookie/consent banners, pop-ups and overlay chrome are never replicated.
7. Contradictions in the spec are kept as-is on both sides, not reconciled.
8. Text that exists only in page data (see What Does Not Exist) is NOT shown as visible text.
9. Build: one self-contained index.html, inline CSS/JS, no external assets, no real images (labelled placeholders).

---

# Replica Specification

## §1 Identity
- Site name: Sora Takahashi Works
- Domain: soratakahashiworks.example
- Browser title: "Sora Takahashi Works — Art Director / Lead Brand Designer"
- Site type: personal portfolio — art director / brand designer with over 18 years of experience; the homepage is a mosaic grid of project images with no visible captions.
- Pages observed: homepage + second page About.
- Palette (words only): white background, black text; the mosaic holds colourful project images (green, pink, orange, blue, black, photographic portraits, posters, packaging).
- Typography: plain bold sans-serif; the logo/name in bold condensed black. No font names recorded.

## §2 Header (sticky)
- Desktop, one full-width column. Sticky header at the top: name on the left, links "Index", "About", "Contact".
- Links, left to right: "Sora Takahashi Works" (home, bold), "Index", "About", "Contact".
- "About" is underlined on its own page; "Contact" shows an underline on hover.
- On scroll, a soft blurred smudge appears behind the centre/right header links (static effect).

## §3 Project Mosaic (homepage)
- Dense full-width mosaic of colourful project images (green, pink, orange, blue, black, photographic portraits, posters, packaging).
- NO captions are visible on the tiles.
- Tile hovered during observation: the olive-green "PP" tile, top left — hovering twice showed no visible change (no zoom, overlay or label).

## §4 Footer (homepage)
- "© 2026" (bottom left)
- "Turning meaning into brands – and brands into visual experiences. Human-led, whatever the tools." (bottom centre/right)
- Links: "Folioboard", "Shotbook", "Pixgram", "Workline".

## §5 Second Page — About
- Title: "About Sora Takahashi Works — Art Director / Lead Brand Designer".
- Heading (truncated as displayed): "Art Director / Lead Brand Designer connecting strategy, concept, identity and art direction — while ".
- Key copy, verbatim:
  - "Since 2007, I've worked across branding, artdirection and visual communication forstartups and established companies."
  - "I'm usually most useful when I can connect thethinking, direction and making rather than treating them as separate stages."
  - "I'm hands-on when the work needs craft— especially typography, layout, identity systems, image-making, 3D and motion."
  - "My experience spans tech, SaaS, fintech, realestate and premium travel / hospitality. I'mdrawn to brands with a clear point of view."
  - "I use AI for research, experimentation and production where it genuinely helps. It can accelerate the process, but it can't replace taste, judgment, or responsibility for the result."
- "Working principles": "Ask the right questions.", "Start with meaning.", "Think in systems.", "Craft the details.", "Be honest.", "Stay useful.", "Take the work seriously, not yourself.", "Stay open to feedback.", "Make it coherent.", "Keep it human."
- "Fields": "Art direction and creative direction.", "Brand strategy and positioning.", "Brand identity and visual systems.", "Campaign concepts and brand communication.", "Narrative and presentation design.", "Typography and layout.", "Creative direction across 3D, motion, andimage-making.", "Packaging, editorial and print production."
- "Background": "Kindcrew", "Art Director / Senior Brand Designer", "2022–2026", "Phenomena Studio", "Branding Agency", "Art Director / Senior Brand Designer", "2018–2022", "MakerFolk", "Art Director / Senior Brand Designer", "2017–2018", "Beacon Agency", "Art Director / Senior Brand Designer", "2012–2016", "Independent practice", "Art Director / LeadBrandDesigner", "2007 — Present".
- "Selected clients and collaborators": "Kindcrew", "Ultraclick", "MakerFolk", "Pairing Co", "Hopvael" [sic], "Voltaro", "Medora", "Tunely", "NorthBank", "Signalcom", "Primus Bank".
- "Recognition": "2× Best of Folioboard", "8× Folioboard Featured Projects", "MaxiPicks", "SiteMuse", "Web of Webs", "ilovemakers", "WX Awards", "Quiet Gallery", "Orbitron Awards", "Footer Files".
- About footer: "© 2026", "Turning meaning into brands – and brands into visual experiences. Human-led, whatever the tools."
- Reload keeps the previous scroll position (near the footer) rather than returning to the top.

## §6 Flow
- Visitor lands on the mosaic homepage → scrolls through the project grid → footer.
- Clicking "About" opens the About view (second view in the same file).
- No other interactions observed.

## §8A Motion Table
Documented: 0 (verified) — Not yet observed: 6

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Grid tiles revealed on scroll | Scroll / homepage mosaic | NOT OBSERVED | not recorded |
| 2 | Header blur/smudge behind nav links | Scroll / sticky header | NOT OBSERVED | not recorded |
| 3 | Nav link underline | Hover / "About", "Contact" | NOT OBSERVED | not recorded |
| 4 | Project tile hover (zoom/overlay/label) | Hover ×2 / olive-green "PP" tile | NOT OBSERVED | not recorded |
| 5 | Load/intro animation | Load and reload / homepage | NOT OBSERVED | not recorded |
| 6 | Auto-play / loop / marquee | Load, reload, scroll / homepage | NOT OBSERVED | not recorded |

Notes: row 1 tiles appear when scrolled into view, no measurable fade; row 2 is a static effect; row 3 is a state change without motion; row 4 showed no change; rows 5–6 nothing observed. Terminal inspection measured only a link colour transition of .4s cubic-bezier(.44,0,.56,1) — a colour change, not the underline. Breakpoints measured at 810px, 809px and 1280px.

## Responsive
- Only desktop was observed. Tablet/mobile: not recorded. Use a sensible single-column fallback below 810px.

## What Does Not Exist
- No visible captions on homepage tiles; no search, cart, login gate, age gate or cookie banner; no autoplay video, carousel, marquee or looping animation; no intro/load animation.
- Page-data-only text (never shown as visible text): "I'm Sora Takahashi Works, an art director and brand designer with over 18 years of experience. I work at the intersection of strategy, concept and craft, helping companies find their meaning and express it visually.", "My work spans tech, SaaS, fintech and consumer brands. I believe that meaningfully strong brands are built at the intersection of thinking and making.", "Currently leading brand design at Kindcrew.", "Selected Work 2007 — 2026", "Index (56)", "All 2007 — 2026", and the project names (Practical Play, The Power of Play, Paradigm, 26° of Change, Play and Be Played, Orbitpay, Savecore, Tinplate, NorthBank, Primus Bank, Hopvale, New Year Rebranding 2026, Happy New Year, and Keep It Fun!).
- The contents of the "Index" and "Contact" pages were not observed.

## Build
- One self-contained index.html: inline CSS and JS, generic font stacks, CSS-only coloured placeholder tiles, two views (Home, About) toggled by the nav, sticky header with a blur smudge on scroll, prefers-reduced-motion respected.

## Verify
- Header sticky with exact link labels; mosaic tiles carry no visible captions; footer copy verbatim; About copy verbatim including typos; no external requests.
