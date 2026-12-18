# Arjun Mehta West — Design & Branding Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, editorial studio portfolios: near-black pages, very large thin sans display type with a single italic serif accent word, warm skin-tone photography and generous whitespace.

## Goal
Build a 1:1 replica of the Arjun Mehta West site (arjunmehtawest.example), a fictional studio that designs brands and digital products, based in the fictional cities of Valcresta & Portamar. One `index.html` with the home page and the About view (hash route `#/about`). English copy verbatim.

## Rules
- Copy text verbatim, including repetitions: "01 Authenticity" and "02 Soul" carry the exact same sentence; the card "The Ardel Museum / AN IMMERSIVE DIGITAL EXPERIENCE" appears twice. Do not fix or de-duplicate.
- Describe colour in words where the source did; the only measured values are those in §8. Do not invent other hex codes or font names; use generic font stacks.
- Durations are only the measured ones in §8; the hero scroll movement has no recorded duration — drive it by scroll position, not by a fixed duration.
- Partly legible labels ("All projects" / "All", "2025") and texts cut off in the screenshots are copied up to the cut and marked "[truncated]"; do not complete them.
- Photos (hero close-up, project cards) are drawn as CSS gradient blocks in warm brown-orange tones; no real images.
- Do not build the cookie box or any pop-up; its text is listed under What Does Not Exist only.
- All links other than the nav routes and the email copy button are dead (`href="#"`).

---

# Replica Specification

## §1 Identity
- Site name: Arjun Mehta West (wordmark "Arjun Mehta West®").
- Description: a studio that designs brands and digital products; based in Valcresta & Portamar.
- Display language: English. Page title was not quoted verbatim — do not invent one beyond the brand name.
- Source: a design gallery; observed live 28 November 2026, desktop 1919x998, home page loaded twice, full scroll, About opened. No form filled, no login, cookie box not clicked.

## §2 Header & Navigation
- Top bar: "Arjun Mehta West®" on the left; centre links "Works, About, News, Discover"; "Contact" on the right. A small round button with a down chevron sits at the far top-left.
- A second, very large navigation in the footer repeats "Works, About, News, Discover, Contact" (see §6).

## §3 Hero
- Full-screen black hero with a very large white uppercase wordmark "Arjun Mehta West®" and a large thin light-grey / off-white statement: "The studio to go for those who want their brand to make an impact" — with "an impact" in an italic serif.
- Hero photo along the bottom edge: a close-up of skin / face in warm brown-orange tones.
- Bottom left: "A studio dedicated to designing beautiful things."
- Bottom right: "Scroll" and "Made with love in Valcresta & Portamar".

## §4 Selected works
- Heading "Selected works"; filter labels "All" (selected, underlined), "All projects" / "All" and "2025" [labels only partly legible].
- Project cards in two columns, verbatim, in order:
  - "ORSENAL / A NEW ERA OF SOLMERAN LUXURY" / "Brand Identity, Digital Design"
  - "The Ardel Museum / AN IMMERSIVE DIGITAL EXPERIENCE" / "Digital Design, Motion, Development"
  - "Arjun Mehta West.Living / WE DESIGN BESPOKE HOTEL AND VILLA WEBSITES" / "Digital Design, Motion, Development"
  - "Mamora / THE FIRST TREE HOUSE HOTEL IN SOLMERA" / "Brand Identity"
  - "Arjun Mehta West(House) / CREATIVE MEMBERSHIP" / "Creative Membership"
  - "The Ardel Museum / AN IMMERSIVE DIGITAL EXPERIENCE" (second card, same title)
  - "Sorrel Hotels / REDEFINING HOSPITALITY EXPERIENCES" / "Digital Design, Motion, Development"
  - "Celine Morrow / THE ART OF TIMELESS ELEGANCE" / "Brand Identity, Digital Design"

## §5 Our values & Our clients
- "Our values", verbatim:
  - "01 Authenticity — We believe that every brand has a soul waiting to be revealed. We bring that soul to life."
  - "02 Soul — We believe that every brand has a soul waiting to be revealed. We bring that soul to life." [sic — identical sentence]
  - "03 Craft — We value precision and detail in every aspect of our work."
  - "04 Humanity — We are driven by a deep sense of humanity in everything we do."
- "Our clients" — names in a grid: "Sorrel Hotels", "Corvanti", "Mazzora", "Celine Morrow", "The Ardel Museum", "Tastalune", "Kuprex", "Orsenal", "Urbenna Hotels", "Arvel Grands", "VCMA", "Portalis 2031".

## §6 Closing & Footer
- "Let's talk" (very large); "Click to copy"; button "hello@arjunmehtawest.example" (copies the address on click, no extra text shown).
- Black footer: "Follow us"; "LinkedIn," "Instagram," "X (Twitter)"; "Arjun Mehta West©2026"; "Legal", "Cookies"; "Valcresta & Portamar based".
- Promo strip at the bottom: "Arjun Mehta West(House) Creative Membership. Read more" and "Arjun Mehta West.Living Elevate your hoteling. Read more".
- Very large second navigation: "Works, About, News, Discover, Contact".

## §7 About view (`#/about`)
- Black background, same top navigation.
- Headline: "We are a studio that focuses on the creation, support, and consulting for brands and digital products at all stages."
- Below: "We craft beautiful experiences and products for the greatest companies offering a wide range of crea…" [truncated]; "Shaped by this idea, we are committed to offering unique visual experiences and products. This commitment, combined with a team with more than a decade of industry experience, has led us to develop a distinctive approach that elevates how brands express themselves."
- Link: "Our methodology".
- Numbered sections:
  - "1 Methodology" — "A.L.M.A® is a signature framework for shaping brand essence, creating perceived value, and building narrative and design with intentional differentiation in the realm of new luxury." Sub-headings: "Approach — Is where it begins.", "Legacy — Gives meaning a voice.", "Mood — Expresses the soul in form.", "Activation — Is where everything comes alive."
  - "2 Founders" — "Teo Vallin" ("Lusmar-born experience designer, shaping brand narratives for global leading companies. He moved to…" [truncated]) and "Rafael Ondara" ("With roots in an artistic family from northern Solmera, Rafael moves from digital design into editor…" [truncated]), each with "Email" and "LinkedIn".
  - "3 Services" — "Strategy", "Creative Direction", "Photography", "Visual Identity", "Digital Design", "Motion Design", "Copywriting", "Development".
  - "4 Latest clients" — "The Ardel Museum", "Celine Morrow", "Sorrel Hotels", "VCMA", "Corvanti", "Urbenna Hotels", "Orsenal", "Mazzora", "Kuprex", "Arvel Grands", "Portalis 2031", "Tastalune".
  - "5 Our products" — "Arjun Mehta West(House)" ("A creative project membership with an exclusive team dedicated to you, offering unlimited use and full flexibility. Month to month.", "View project") and "Arjun Mehta West.Living" ("We design bespoke hotel and villa websites that elevate identity and drive over 30% more direct bookings, reducing reliance on OTAs.", "View project").
- The same "Let's talk" footer as the home page. No animation was recorded on this view.

## §8 Colour, Type & Measured CSS
- Almost entirely black background with off-white / light-grey text; warm brown-orange photography.
- Type: very large thin sans for the hero statement and "Let's talk"; italic serif for the emphasised words ("an impact"); small uppercase labels for project categories; regular sans for body. Source fonts were a hosted deck sans, a garamond-style serif, a meta-style italic serif and a monospace — use generic stacks (sans-serif, serif, monospace).
- Measured colour tokens: hero background `#000`, text `#e1e1dd`, light cream `#fbf8f2`, hero-cover panel `#0f1010`, `#fff`, `#e1e1d8` / `#ebebeb`, dark green `#114027` (used once).
- Measured durations: reveal (opacity + transform) 600ms / 700ms / 1.2s with `cubic-bezier(0.215, 0.61, 0.355, 1)` (the dominant easing, 50×); transform transitions 300 / 500 / 800ms on the same easing; a hero variant 1.2s `cubic-bezier(0.63, -0.16, 0.26, 0.96)`; slow variants 3.5s (transform + opacity) and 7s (opacity) with `cubic-bezier(0, 1.01, 0.12, 1.01)`; keyframes `tic` 2s linear infinite (`50% {opacity:.3} 100% {opacity:0}`).
- Initial states from CSS: hero background `scale3d(1.1,1.1,1.1)`; hero text spans `translate3d(0,100%,0) rotate(2deg); opacity:0`.
- Layout: 12-column grid on desktop, 6 on mobile; hero `100vh / 100svh`; side padding `1.5vw` desktop / `16px` mobile; H1 `font-size: calc(20px + 3.2vw); line-height: 100%`. Most common radius `4px`; most common font sizes 20 / 18 / 16 / 14px. `prefers-reduced-motion: reduce` is present.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Hero photo and statement move up / out of view as "Selected works" enters | Scroll, hero | Verified | not recorded (scroll-driven) |
| 2 | Hero text spans reveal from `translate3d(0,100%,0) rotate(2deg)`, opacity 0 | Load | From CSS | 600–1200ms, `cubic-bezier(0.215,0.61,0.355,1)` |
| 3 | Any other fade, slide, hover colour change or loader | Whole page | Not observed | not recorded |

## Responsive
Only desktop (1919x998) was observed. Collapse the 12-column grid to one column under 780px, keep side padding 16px, and hide the centre nav links on small screens.

## What Does Not Exist
- Cookie box (not built): a dark box at the bottom right with "We use analytics cookies to understand how the site is used. Nothing is loaded until you choose.", link "Read our cookie policy", buttons "DECLINE" (outlined) and "ACCEPT" (white).
- No loader, no prices, no forms, no login, no audio or video. The "over 30% more direct bookings" line is a performance claim, not a price.

## Build
One `index.html`, inline CSS and JS, hash routing between home and `#/about`, scroll-driven hero movement, email copy button, CSS-gradient photo blocks, generic font stacks.

## Verify
- "01 Authenticity" and "02 Soul" share one sentence; "The Ardel Museum" card appears twice.
- Hero italic serif only on "an impact"; filter labels marked as partly legible.
- `#/about` shows the five numbered sections; no cookie box, no external requests, reduced motion respected.
