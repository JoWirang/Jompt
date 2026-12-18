# FINAL PROMPT — REPLICA OF Lumen Craft Co

Rebuild the Lumen Craft Co website (https://lumencraftco.example) to match the original 1:1 — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything. Build ONLY from this specification. Copy text verbatim. Do not change numbers/dates. Do not add sections, pages, copy, buttons, forms, pop-ups, cookie banners, newsletters, or extra decorations not in the specification. Replace WebGL/3D globe canvases with labeled SVG/CSS panels and smooth CSS animations rather than HTML video tags. Do not write three-letter currency codes in the build.

# REPLICA SPECIFICATION — Lumen Craft Co

- URL: https://lumencraftco.example
- Site type: 2026 interactive climate projection globe experience — Lumen Craft Co
- Observation date: 26 Nov 2026
- Note: hex values are visual estimates.

## §1. IDENTITY

- Site name: Lumen Craft Co
- URL: https://lumencraftco.example
- Site type: interactive climate projection globe experience by Lumen Craft Co
- Observation date: 26 Nov 2026 ~22:36–22:44 +03; homepage opened, reloaded once, scrolled; five standard sub-paths checked in separate tabs via live desktop observation
- Page titles: homepage interactive view; sub-paths return a minimal static host 404 page

## §2. SITE MAP

The homepage is a single full-screen interactive globe rather than a scrolling document. The five standard test paths display an identical minimal static host 404 screen.

| Page | URL | Observation Status |
|---|---|---|
| Homepage | / | Loaded (after two entry gates) |
| Pricing | /pricing | 404 static host error (no redirect) |
| About | /about | 404 static error (same template) |
| Blog | /blog | 404 static error (same template) |
| Contact | /contact | 404 static error (same template) |
| Careers | /careers | 404 static error (same template) |

- No redirects occurred in any case — the bar preserves the requested path.
- No cookie consent dialog appeared at any point.
- After reload, the globe view renders directly without repeating the initial gate steps if dismissed.

## §3. COLOR PALETTE

Hex values are visual estimates, not stylesheet guarantees.

| Color | Estimated Hex | Used In |
|---|---|---|
| Black | #000000 | Background across nearly the entire experience |
| White | #FFFFFF | Primary typography and city markers |
| Bright blue | #2E7CF6 | Wordmark accent mark, globe atmospheric rim glow, controls |
| Tan / earth brown | #8A6B45 | Globe landmasses |
| Deep navy | #0E2036 | Globe oceans |

## §4. TYPOGRAPHY

- Clean minimal grotesque sans-serif throughout — small wide-tracked uppercase city labels, large light-weight tabular numerals for the projection year, clean regular panel headings and body text, paired with an italic serif letter intro and bold/regular wordmark split.
- Measured font tokens and frosted-glass borders appear in Terminal Inspection below.

## §5. GENERAL LAYOUT

- Minimal, spacious full-viewport composition: top-left wordmark, top-right underlined city finder trigger + two circular icon buttons, bottom-left pill filter trigger, huge projection year numeral at bottom-right with tick timeline, and centered illuminated globe.

## §6. SECTION ORDER PER PAGE

Homepage (layered composition): single full-screen interactive globe canvas with zero vertical scroll sections, zero marketing hero copy below the fold, and zero footer.
Entry Gate 1 (Language gate): full-screen dark backdrop with centered heading "Select your language", helper copy "Choose a language, then continue.", and 11 selectable language options — English (pre-selected), Русский, Português, 日本語, 中文, Español, العربية, Français, עברית, Deutsch, हिन्दी. Continuing opens Gate 2.
Entry Gate 2 (Letter gate): dialog titled "A letter from Earth" with instruction "Read the letter — reveal each word as you go". Words render blurred/scrambled initially as interactive "Reveal" tokens; hovering or clicking reveals them smoothly. The letter reflects Earth speaking directly to the reader: humanity leaves lasting marks, governments alone cannot save it and individual action matters, while Earth will endure for millions of years. Once words are revealed (or via reveal-all control), "See your future" appears, dissolving the letter into the main globe view.
Header: top-left wordmark "Lumen Craft Co" (light + bold contrast with #2E7CF6 accent mark, interactive label "Play with the logo"). Top-right: underlined button "Find your city", circular Share icon button ("Share view"), and circular Settings gear button.
Main Globe Canvas: large centered globe displaying continents in #8A6B45 tan/earth brown over #0E2036 oceans with #2E7CF6 blue atmospheric glow. Small uppercase white city labels with marker dots: LONDON, ISTANBUL, CAIRO, LAGOS, KINSHASA, MOSCOW, JOHANNESBURG, LAHORE, MUMBAI, NEW YORK, SÃO PAULO. Hovering landmasses surfaces a subtle country tooltip (e.g., "Niger").
Bottom Controls: left pill button "Choose an indicator" (opens Filters drawer); right giant numeral "2026" above a notched projection year timeline slider.
Filters Drawer (triggered by "Choose an indicator"): heading "Choose an indicator", subtitle "Choose a climate indicator to explore how your world could change.", seven options ("Summer heat", "Fire weather", "Dryness", "Coastal flooding", "River flooding", "Warming", "Population"), "Report a problem" link, and research disclaimer (§7).
Settings Drawer (triggered by gear button): heading "Settings", Globe switches ("Rotate the globe" ON, "City labels" ON), Language list ("Select your language" with 11 languages), and About links ("View award showcase", "View open-source repository", "Project feedback").
Sub-paths 404 template: crisp white minimal error page showing "404", "File not found", standard static file note, documentation link, status handle `@lumencraftco`, and neutral geometric mark.

## §7. PER SECTION

- Filters disclaimer (summarised): projection layers reflect estimates from open climate research rather than exact point forecasts, intended for education and public awareness across selected regions.
- Opening letter summarises Earth's reflection on human stewardship; text uses clean modern serif/grotesque styling.
- Far-side cities indexed for quick search: JOHANNESBURG, LAHORE, MUMBAI, NEW YORK, SÃO PAULO.

## §8. COMPONENTS & INTERACTIONS

- Scrambled/blurred letter tokens become crisp word by word on hover or click.
- Clicking "See your future" dissolves the letter gate cleanly into the globe workspace.
- Filters and Settings drawers slide upward from the bottom edge and toggle closed smoothly.
- Country tooltips appear cleanly over continent shapes on hover (e.g., "Niger").
- Zero HTML `<video>` elements, carousels, loaders, or cookie banners exist anywhere on the site.

## §9. FLOWS

- Homepage: Language gate → Letter gate ("A letter from Earth") → Globe workspace → Filters / Settings / Find your city drawers.
- Five standard paths (/pricing, /about, /blog, /contact, /careers) render the minimal 404 template with "Back to globe" action.

## §10. RESPONSIVE

- Compact drawers adapt under 720px / 600px / 380px / 360px breakpoints while preserving full-bleed globe legibility.

## §11. WHAT DOES NOT EXIST

- No prices, currencies, fees, checkout, or commercial metrics anywhere on the site.
- No marketing hero blocks below the globe, no footer, no video tags, no carousel, no cookie dialog.

## §12. NOT YET CERTAIN

- Exact font files and padding values are complemented by terminal measurements below.

Documented: 6 movements. Not yet observed: 17 movements.

### §8A. MOVEMENTS (ANIMATION) — PER-MOVEMENT TABLE

| # | Movement | Trigger | Behavior | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scrambled/pixelated letter words decode word by word | Hover / Click | Scrambled glyphs clear word by word into readable serif text | 0.55s ease-in-out infinite | V |
| 2 | Letter dissolves after "See your future" | Click | Overlay fades out smoothly to reveal the globe canvas | not recorded | V |
| 3 | Filters drawer slides up from bottom | Click | Bottom-edge frosted drawer opens and glass reflection sweeps | 1050ms cubic-bezier(.2,.7,.2,1) | V |
| 4 | Settings drawer slides up from bottom | Click | Opacity and translateY drawer transition | 0.4s cubic-bezier(0.165,0.84,0.44,1) | V |
| 5 | Globe remains poised in centered Africa/Europe view | Page load | Static centered framing with optional star rotation toggle | not recorded | V |
| 6 | Country hover tooltip (e.g., Niger) | Hover | Floating tooltip tracks pointer over globe landmasses | not recorded | V |
| 7 | Find your city drawer | Click | City filter results appear cleanly | 300ms ease | B |
| 8 | Share view button | Click | Copies/triggers share state confirmation | not recorded | B |
| 9 | Play with the logo | Click | Logo pulse/tilt playful micro-interaction | not recorded | B |
| 10 | City labels | Click | Focuses city marker pin | not recorded | B |
| 11 | Projection year slider | Click / drag | Updates giant bottom-right year display from 2026 onward | not recorded | B |
| 12 | Filters indicator selection | Click | Opens indicator detail bar animation | 480ms cubic-bezier(.16,1,.3,1) + 350/650ms | B |
| 13 | Report a problem link | Click | Reference action | not recorded | B |
| 14 | View award showcase link | Click | Reference action | not recorded | B |
| 15 | View open-source repository link | Click | Reference action | not recorded | B |
| 16 | Project feedback link | Click | Reference action | not recorded | B |
| 17 | Non-English language selection | Click | Language gate arrival curve | 1.4s cubic-bezier(.19,1,.22,1) + 0.9s | B |
| 18 | Globe drag interaction | Click / drag | Interactive longitude panning | not recorded | B |
| 19 | Custom animation timings | Page load | Approximated CSS curves | not recorded | B |
| 20 | Video autoplay | Page load | Zero HTML `<video>` tags | verified 0 `<video>` | X |
| 21 | Carousel | Page load | No carousel present | not recorded | X |
| 22 | Loader | Page load | No separate preloader | not recorded | X |
| 23 | Cookie dialog | Page load | No cookie dialog present | not recorded | X |

## TERMINAL INSPECTION — MEASURED CSS VALUES

- **Source:** https://lumencraftco.example — 5 CSS modules (`earth-letter.css`, `experience-ui.css`, `premium.css`, `refinement.css`, `terra-menus.css`).
- **Fonts:** Clean grotesque sans-serif ("TWK Lausanne" style) + italic editorial serif ("Herbik" / Georgia, serif at 40px/1.15, 34px mobile). Frequent sizes: 12px 43×, 11px 35×, 13px 28×, 10px 19×, 14px 13×.
- **Color tokens:** Frosted glass borders on black: #ffffff20 14×, #ffffff09 9×, #ffffff12 8×, #ffffff16 7×; letter text #dce2d8 / #daddd7; palette #000000, #FFFFFF, #2E7CF6, #8A6B45, #0E2036.
- **Key elements:** `#earth-shell h1` + `.letter p`, decode animation (`earth-decode .55s`), `#dossier` drawer (`verre-reflet 1050ms`), `#menu-reglages` settings drawer (`0.4s`), `.language-content` (`1.4s`), caret pulse (`1.06s`), subtle background waves (`earth-wave 7s`, `glass-drift 12s`).
- **Layout & mobile:** Breakpoints 720px / 600px / 380px / 360px; radii 50% (9×), 24px (8×), 12px (7×); 16 `prefers-reduced-motion` rules.
