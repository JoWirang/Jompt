---
title: "Voltfield — Clean Energy Innovation Platform"
sourceUrl: https://www.breakthroughenergy.org/
siteType: Business & Services
author: tole
tags: clean-energy, scroll-story, acid-yellow, pinned-sections, nonprofit
---

# Voltfield — Clean Energy Innovation Platform

## Role

You are a front-end developer rebuilding a single-page clean-energy innovation platform homepage as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, colour restraint, and scroll-driven motion behaviour described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, video, statistic, or portfolio data from the reference; every organisation, person, company count, image, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one long, cinematic, scroll-choreographed homepage for a fictional global clean-energy innovation platform called "Voltfield". The page is not a conventional stacked document: it is a sequence of full-viewport pinned chapters that cross-fade, mask, scale, and slide over one another as the visitor scrolls, held together by a fixed inversion-blend navigation bar and a full-screen acid-yellow menu. It opens on a full-bleed energy-landscape film with an enormous three-line statement in cream, a small "Scroll for more" cue at the bottom edge, and the wordmark and menu button floating above in difference blend so they invert over every chapter. Scrolling dissolves the hero into a cream chapter where a circular swirl mark and a short platform statement appear, then into an acid-yellow chapter of rotating single-word promises, then a bordered "graph box" chapter stating that electricity demand will roughly double within a generation, with two large figures. A near-black chapter follows: a founder quotation with acid-highlighted phrases beside a 16:9 video panel with a play control. Next, an image-stack chapter cycles five sector counts (manufacturing, electricity, agriculture, transportation, buildings) over stacked photographs with a pill-shaped sector button anchored at the bottom centre. Then a three-chapter approach sequence — Discover, Develop, Deploy — each a large statement with a serif eyebrow and a muted paragraph. The scroll story ends, the page becomes a normal document again for a newsletter signup block, and a near-black footer is revealed from underneath as a sticky underlay, its primary navigation set as four tall bordered columns. The interface palette is warm cream, warm near-black, beige and warm grey, with one acid yellow-green used as a full chapter ground, a menu ground, a highlight colour, and a button fill. Corners are barely rounded. Nothing is decorated beyond the swirl mark, hairline borders, and the imagery itself.

## Rules

- Fictional content only. The platform is "Voltfield", the founder is an invented person, and every statistic, company count, sector figure, quotation, address, and email address is invented. Every outbound link uses an `.example` host (for example `https://voltfield.example/portfolio/`). Never reproduce a real organisation, founder, investor, company, publication, or place name.
- No cookie, consent, privacy, or tracking banner of any kind, and no cookie-settings control, even though such controls are common on platform sites. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, form services, video hosts, or third-party scripts. Use system font stacks chosen to match the character described in §1, inline SVG for the wordmark, swirl mark, arrows, and play control, and CSS-generated or locally drawn placeholder artwork for every photograph and for the hero film poster. The hero "film" may be a locally generated animated placeholder (slow pan/zoom over drawn landscape shapes); it must not stream from anywhere. The newsletter form is a front-end shell: validate locally, show the success/error/pending states described below, and send nothing.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: when it is set, unpin every chapter into a normal stacked document in reading order, show each chapter in its final state, disable the menu background drift and the hero film movement, and keep the footer as a normal block after the signup section.
- The page must work with JavaScript disabled in a degraded but readable form: chapters stacked in order, all statements, figures, sector counts, and approach chapters visible, menu links reachable in the footer, and the signup form present. JavaScript enhances; it must not gate content. In particular, no chapter may sit at `visibility: hidden` waiting for a script that never runs — gate the pinned treatment behind a class the script itself adds.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` (the hero statement), descriptive `alt` text on placeholder artwork, a labelled menu button with `aria-expanded`, a focus-trapped menu and video dialog, and visible keyboard focus states are required.
- Hover-only reveals are gated behind a fine-pointer media query (`hover: hover` and `pointer: fine`). On touch devices nothing essential is hover-gated; sector counts and footer link labels are simply present.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference stylesheet is warm monochrome plus one acid yellow-green, with the acid also used at many alpha steps for gradients and scrims. Use only these measured values for chrome, text, panels, and borders; placeholder artwork may contain its own colours because it is imagery, not interface colour. Alpha variants of the acid, ink, and cream (for gradients, scrims, and hairlines) are derived from these tokens with opacity or `color-mix`, so no extra hex enters the build.

| Token | Value | Measured role |
|---|---|---|
| Cream | `#fafbf8` | Page and chapter ground; text on ink and on hero imagery; button fill on acid |
| Acid | `#dfff5c` | The single accent: full chapter ground, menu ground, highlight phrases in the quotation, sector-button fill, gradient washes |
| Ink | `#12110e` | Warm near-black: primary text, dark chapter and footer ground, borders at full strength |
| Beige | `#ddd9d4` | Quiet panel and divider fills, secondary grounds |
| Warm grey | `#c3bdb8` | Muted fills, disabled and placeholder tones |
| Grey | `#808080` | Secondary body text on cream, footer secondary text |
| White | `#fff` | Pure white reserved for text/icons sitting directly on imagery where cream would grey out |

No other accent, brand hue, or validation colour exists in the chrome. The only gradients allowed are alpha ramps of the acid token (the menu wash, §3) and a bottom scrim over imagery so cream captions stay legible. Hairline borders are ink at roughly 30% opacity on light grounds and cream at roughly 30% opacity on the ink footer. Focus is a 2px ink outline offset by 2px on light grounds, cream on dark grounds.

### Type

Two voices only. The workhorse is a humanist grotesque sans — open apertures, even stroke, slightly warm terminals — in regular (400) and medium (500) only; there is no bold anywhere. Headlines are medium, tight-tracked (about −0.01em to −0.03em as size grows), and set with pre-line breaks so the author, not the browser, decides where lines end. The second voice is an elegant, high-contrast serif used exclusively for small uppercase eyebrows and side titles: 1.2rem, letter-spacing about 0.12em, line-height 1. Use a system humanist sans stack for the first voice and a system serif stack for the second; do not load webfonts.

The root font size is 62.5%, so 1rem equals 10px, and nearly every size is fluid: it interpolates linearly between a small-viewport value and a large-viewport cap as width grows from 37.5rem to about 144rem. Implement each step as a `min(calc(...), cap)` expression or an equivalent `clamp()` so the rhythm, not just the endpoints, matches. Measured steps (small → cap, in rem):

| Step | Size | Used for |
|---|---|---|
| Eyebrow | 1.2 fixed | Serif uppercase eyebrows and side titles |
| Small | 1.2 → 1.4 | Captions, scroll cue, video titles, button labels in portrait |
| Body | 1.4 → 1.6 | Paragraphs, form text, sector button labels |
| Lead | 1.6 → 2.4 | Founder quotation, signup title |
| Statement | 1.8 → 3.2 | Approach chapter statements |
| Chapter title | 2.2 → 4.8 | Swirl-chapter statement, footer nav in portrait |
| Footer nav | 2.8 → 6.0 | Footer primary navigation columns |
| Hero | 5.4 → 12.0 | Hero three-line statement (about 14.23vw on small screens) |
| Display | 8.0 → 24.0 | The rotating single-word promises and oversized figures |

Line-height tightens with size: body about 1.16–1.2, statements about 1.05–1.15, display words at or below 1. Body copy is balanced (`text-wrap: balance`) in the approach chapters and left-aligned everywhere; only the hero statement and chapter titles centre as blocks while their lines stay left or right aligned internally — the hero's last line is right-aligned against the others.

### Grid, spacing, radii

A single centred grid column governs the document chapters: a `--grid-width` measure with side margins, a 12-column inner grid with a consistent column gap, used by the quotation, approach, signup, and footer. Pinned chapters are 100svh tall (use `svh`, not `vh`, so mobile browser chrome does not crop them). Radii are minimal and measured: 0.6rem for the menu panel and large cards, 0.3rem for small cards, 0.15rem for the video panel, 6px for the sector button, 50% for pagination dots and the play control. Borders are 1px hairlines. The hero's masked layer is clipped with a 20px inset. Buttons are text-first with a small circular icon disc; the sector button is a 30rem × 4.3rem bar (3rem tall in portrait) centred at the bottom margin.

## §2 Fixed navigation and full-screen menu

A fixed bar floats above every chapter: wordmark (inline SVG, "Voltfield" with the swirl mark) at the left, an empty centre, and at the right a square menu button about 3.2–4rem across. The whole bar uses `mix-blend-mode: difference` (or an equivalent inversion treatment) so the cream artwork inverts against cream, acid, ink, and imagery alike without per-chapter colour swaps; its centre and right groups fade with an opacity transition (see §8A). The button's accessible name is "Toggle menu"; its icon is two short strokes that morph into a close cross in the open state (exact morph timing not recorded — do not invent one beyond the measured fades).

The menu is a fixed full-viewport layer. Behind it, a translucent ink scrim (ink at roughly 15% opacity) carries three stacked acid gradient washes — left-to-right, right-to-left, left-to-right alpha ramps of the acid token — drifting continuously (measured keyframes in §8A) at about 64% opacity. The menu panel itself is inset by about 0.7–1rem on all sides, acid ground, 0.6rem radius, transform-origin at the centre-right, so it grows out of the menu button's edge. Inside, a scrollable column (overscroll contained) holds large medium-weight navigation links in ink — invent five: "Our Work", "Sectors", "Approach", "Insights", "About" — each pointing at an `.example` destination, followed by smaller secondary links ("Careers", "Contact", "Press") and a short line of contact text. A circular close button sits at the panel's left edge centre on wide screens and moves to the top-right corner on small screens. Opening and closing animate the panel's scale/clip from its right-centre origin; the precise open/close durations were not isolated in measurement and are listed as not recorded in §8A — implement them with the measured general-purpose fades rather than inventing new numbers. Escape closes the menu, focus is trapped while it is open, and body scroll locks. A slim custom scrollbar thumb rides the right viewport edge, scaling in while scrolling and out when idle (measured in §8A); keep the native scrollbar hidden only where this replacement is present and keyboard scrolling unaffected.

## §3 Hero chapter

The first pinned chapter is a full-viewport film: a drawn placeholder landscape (turbines, solar field, transmission lines, dawn sky) filling the screen with `object-fit: cover` behaviour, slowly panning. Over it, a masked duplicate layer clipped to a 20px inset carries the statement in cream, so the text appears to sit inside a slightly inset frame of the same image. The statement is the page `h1`, three pre-broken lines in the hero step (5.4 → 12rem, medium, tight tracking), left-aligned as a block pushed down by roughly a quarter of the viewport height, with the final line right-aligned: invent copy in that shape, for example "Helping inventors / build the next / age of energy". At the bottom edge, centred on the grid measure, a small cream cue reads "Scroll for more" with a small arrow icon rotated 135 degrees. The chapter is visible on load; as scrolling begins it is covered/masked by the next chapter rather than scrolling away (see §8A for what was and was not measured about that handover).

## §4 Swirl statement and promise words

The second chapter is cream. Centred, a circular swirl mark about `min(29vw, 16.1svh)` across, drawn as concentric broken arcs in acid on cream (and, in its inverted state, cream on acid). Beneath or over it, a chapter-title statement (2.2 → 4.8rem) in ink, pre-broken over four lines, inventing copy in the shape of "Voltfield is a global / platform to speed clean-energy / invention and build the / industries of tomorrow." The chapter then inverts: the ground cross-fades to acid, the mark and text invert to cream/ink accordingly, and a serif eyebrow appears ("The opportunity ahead") above a sequence of single display-size words (8 → 24rem) shown one at a time — invent four in the same spirit, for example "Affordable", "Reliable", "Clean", "Energy" — each replacing the last as scroll progresses, with small pagination dots (50% radius) tracking position. The exact per-word scroll mapping is a scrubbed sequence; no per-word duration exists to record, and §8A says so.

## §5 Demand graph chapter

The third chapter returns to cream, sliding up over the acid chapter. A serif uppercase side title sits at the bottom of the grid measure. Centre stage is a bordered "graph box" about `min(58.4svh, 58.9vw)` wide and 59.67svh tall, hairline ink border, 1.5px radius, with small corner ticks offset outside each corner and a vertical centre hairline. Inside, a statement in the statement step (invent: "The world's appetite / for electricity will / roughly double by 2050.") and a second, smaller statement ("Invention is how we meet that need without giving up prosperity or the planet."). Two oversized figures anchor the box — invent them, for example "48k TWh / in 2050" against "26k TWh / in 2024" — the larger figure visually towering over the smaller, with a simple drawn bar or area shape behind them in beige and acid. Figures count or scale in as the chapter settles; the count-up duration was not isolated and is not recorded in §8A.

## §6 Founder quotation and video chapter

The fourth chapter is ink-ground with cream text. Within the grid measure, a quotation in the lead step (1.6 → 2.4rem), medium weight, with key phrases highlighted in acid (emphasis is colour only, never italic). Invent the quotation and attribute it to the invented founder with a role line beneath, for example a two-sentence statement about meeting hard problems with invention, signed with a fictional name and "Founder, Voltfield". Below or beside it, a video block: two small title lines (the second in acid, regular weight) at the left spanning three grid columns, and a 16:9 panel spanning nine columns, 0.15rem radius, overflow clipped, showing a drawn placeholder still (aerial solar field) with a centred circular play control whose accessible name is "Open video modal". Activating it opens a dialog with a larger placeholder player area and a close control; no real media loads. Dialog open/close timing is not recorded in §8A.

## §7 Sector image-stack chapter

The fifth chapter is an image stack: full-viewport placeholder photographs (factory, grid, farmland, transit, buildings) stacked and cross-faded/slid as scroll progresses, each associated with a sector count. Over the stack, large count-and-label pairs — invent the numbers, keeping the shape: a big numeral, a sector name, and the word "Companies", for five sectors (Manufacturing, Electricity, Agriculture, Transportation, Buildings), ending with a "Full Portfolio" state. A short paragraph sits with the stack: invent copy in the shape of "We work across every source of emissions, turning five sectors of the economy into a landscape of opportunity." Anchored at the bottom centre, the sector button: a 30rem × 4.3rem bar (3rem tall in portrait), 6px radius, acid fill with an ink label, the label itself a small rolling word-stack (each word clipped to a 1.2em-high overflow-hidden line so labels roll vertically when the sector changes). The button links to an `.example` portfolio destination. Pagination dots track the active sector. Label-roll and stack-crossfade timings beyond the measured general fades are not recorded.

## §8 Approach chapters, signup, and footer

The approach sequence is three cream chapters, each 100svh within the grid measure, with a drawn animated diagram placeholder (concentric arcs / node web) behind the text. Each chapter: a serif uppercase eyebrow ("Discover", "Develop", "Deploy"), a statement in the statement step (1.8 → 3.2rem, medium, ink at roughly 88% opacity), and a muted grey paragraph beneath with balanced wrapping. Invent the three statements and paragraphs in the same shape: surveying for white space and building companies from the ground up; partnering with inventors to turn prototypes into businesses; and insisting clean technology must be affordable and reliable to scale. Chapters replace one another as scroll progresses; the diagram redraws between states. Per-chapter scrub timing is not recorded.

After the pinned sequence, the page returns to normal flow. The signup block has a hairline top border, generous top padding (2 → 3.1rem), and a 12-column row: left column (spanning about six to seven columns) carries a lead-size title over two lines (invent: "No noise. / Just breakthroughs.") and a body paragraph explaining the newsletter and consent in plain fictional terms; right column (from column seven or eight to the edge) carries the form — full-name field, email field, a hidden honeypot-style field that must never be visible or focusable, and a submit button with a circular icon disc. Fields are underline-style with small labels ("Your Full Name", "Your Email"). Three status states exist and must all be built: pending ("Submission in progress — please stay on this page until it's complete."), success ("Thanks for signing up — an email has been sent to your inbox."), and error ("Something went wrong — please try again later."), each announced via a live region. Validation colour is ink/acid only; no red chrome.

The footer is a sticky underlay: ink ground, `position: sticky; bottom: 0`, sitting behind the signup block so it is revealed as the signup scrolls away. Its primary navigation is four tall columns (about 37.7rem tall on wide screens) separated by cream hairlines at 30% opacity, each column a link with its label bottom-aligned in the footer-nav step (2.8 → 6rem, medium, cream), inventing labels such as "Work", "Sectors", "Insights", "About", each to an `.example` destination, with a hover state that swaps or fills the column (hover fill timing follows the measured general fades). Below, a secondary row: small links (privacy, terms, careers — all `.example`), a fictional postal address, and a copyright line with the fictional platform name and year. Footer secondary text is grey on ink.

## §8A Motion Table

Evidence order: live CDP capture first, then measured stylesheet values, then measured script literals, then live observation. Rows are labelled by source. "Not recorded" means the behaviour exists but no duration was isolated in measurement — do not invent one.

| C1 | Navigation wordmark group opacity fades as chapters pass beneath it | Scroll | 500ms | linear | CDP live capture (desktop and mobile) |
| C2 | Navigation menu-button group opacity fade | Scroll / state change | 500ms | linear | CDP live capture (mobile) |
| C3 | Custom scrollbar thumb scales in/out at the viewport edge | Scroll start/stop | 200ms | ease | CDP live capture (desktop and mobile) |
| C4 | Pagination dot fill scales to mark the active promise word / sector | Chapter progress | 300ms | ease | CDP live capture (desktop) |
| C5 | Menu and content-modal acid gradient washes drift sideways, looping | Menu/modal present (continuous) | 5000ms, infinite | linear | CDP live capture (desktop and mobile) |

| # | Behaviour | Trigger | Duration / delay | Easing | Source |
|---|---|---|---|---|---|
| M1 | Menu background acid washes drift sideways, translating from 0 to −200% and looping | Menu open (continuous) | 5000ms, infinite | linear | CSS keyframes (measured) |
| M2 | Link and label colour changes | Hover / focus | 200ms | ease | CSS transition (measured) |
| M3 | Opacity and transform fades for chapter furniture, dots, and controls | Scroll / state change | 300ms | ease | CSS transition (measured) |
| M4 | Scale-and-opacity pop for small controls | State change | 200–300ms | ease (default) | CSS transition (measured) |
| M5 | Navigation centre/right groups fade | Chapter change | 500ms | linear | CSS transition (measured) |
| M6 | Border-colour and background-colour shifts on interactive elements | Hover / focus | 200–300ms | ease / ease-out | CSS transition (measured) |
| M7 | Slow opacity cross-fade for large chapter grounds | Scroll | 800ms | ease | CSS transition (measured) |
| M8 | Expanding panel max-height (accordion-style rows) | Click | 180ms | cubic-bezier(0.78, 0, 0.19, 1) | CSS transition (measured) |
| M9 | Expanding panel max-height, secondary variant | Click | 220ms | ease | CSS transition (measured) |
| M10 | Scroll-chapter sequences (hero mask, promise words, graph settle, image stack, approach chapters) are scrubbed to scroll position by a scroll-driven animation engine with smooth (inertia) scrolling; the script's measured tween vocabulary is durations of 250ms, 350ms, 450ms, 500ms, 600ms, 750ms, 950ms, 1000ms, 1400ms, 1500ms and 1700ms, delays of 0ms and 100ms, staggers of 30ms, 50ms and 100ms, and easings dominated by sine-out, sine-in-out, power2-in-out, circ-out and power3-out | Scroll | scrubbed; per-chapter mapping not recorded | sine / power2 / circ family (measured literals) | JS literals (measured) |
| M11 | Menu panel open/close from right-centre origin | Click | not recorded | not recorded | Live structure; timing not isolated |
| M12 | Video dialog open/close | Click | not recorded | not recorded | Live structure; timing not isolated |
| M13 | Figure count-up in the graph chapter | Scroll into chapter | not recorded | not recorded | Live structure; timing not isolated |
| M14 | Sector label word-roll in the bottom button | Sector change | not recorded | not recorded | Live structure; timing not isolated |
| M15 | Hero film slow pan/zoom | Continuous | not recorded | not recorded | Live structure; timing not isolated |

General character: nothing bounces. Fades are short (200–300ms) and ease-based; chapter grounds cross-fade more slowly (500–800ms); the only continuous loop is the menu wash at 5000ms linear; scroll sequences are scrubbed, not timed, so they reverse exactly with scroll direction. There is no page-load intro animation to replicate beyond chapters settling into their first state.

## Responsive

Measured breakpoints are width thresholds at 48em, 64em, 90em, and 120em, with portrait/landscape variants keyed to aspect ratio as well as width. Below 48em: the hero statement sizes by viewport width (about 14.23vw) and the swirl statement by about 6.1vw; the sector button drops to 3rem tall and sits 3rem from the bottom; the menu close button moves to the top-right; footer columns stack with hairline top borders instead of side borders and the footer nav uses the chapter-title step (2.2 → 4.8rem); the signup row collapses to a single column with the form under the title; the video titles move above the 16:9 panel, which spans the full grid width. Between 48em and 64em the signup left column spans four columns and the form starts at column eight; at 64em and above the left column spans three (six to seven with the form present) and the form starts at column seven. Pinned chapters remain 100svh at every size; the graph box and image-stack box keep their `min(58.4svh, 58.9vw)` width and 59.67svh height so they never overflow either axis. Touch targets stay at least 3rem. Nothing essential is hover-gated at any width.

## What does not exist

- No cookie, consent, privacy, or tracking banner, and no cookie-settings control.
- No top navigation link row — only the wordmark and the menu button; all navigation lives in the menu and footer.
- No search, no language switcher, no account or login control, no cart.
- No card grid, news list, or article index on the homepage; the sector stack is the only portfolio surface.
- No testimonials carousel beyond the single founder quotation, no logo wall, no partner strip.
- No bold type, no italic emphasis (acid colour does that work), no drop shadows in the chrome, no pill buttons except pagination dots and the circular play/close controls.
- No red or green validation chrome; form states are ink, cream, and acid only.
- No autoplaying audio, and the hero film is muted and decorative with a text alternative.

## Build

One HTML file, embedded CSS and JS, no external requests of any kind. Structure: fixed header (wordmark, menu button), menu dialog, main containing the pinned chapter sequence (hero, swirl/promise, graph, quotation/video, sector stack, approach ×3) followed by the signup section, then the sticky footer. Implement pinning with a scroll-driven approach (sticky chapters inside a tall scroll track, progress computed in a rAF loop with inertia smoothing to match the measured smooth-scroll character); each chapter's internal states (ground colour, word, figure, sector, approach chapter) are functions of scroll progress so reverse scrolling reverses them exactly. Gate all pinned/hidden initial states behind a `js` class added by the script. Placeholder artwork is inline SVG or CSS gradients in the palette tokens plus imagery colours; the hero film is an animated SVG/CSS landscape with a slow pan. The form validates locally and cycles pending → success/error states without network activity. All links point at `.example` hosts; all names, figures, and copy are the fictional ones specified above.

## Verify

- At 1440×900 and 390×844, the hero fills the viewport, the statement's third line is right-aligned, the scroll cue sits at the bottom edge, and the wordmark/menu button invert legibly over cream, acid, ink, and imagery chapters.
- Scrolling forward and backward through every chapter reverses each state exactly; promise words, graph figures, sector counts, and approach chapters change with scroll position, not with time.
- The menu opens from the right-centre origin over drifting acid washes (5000ms linear loop), traps focus, closes on Escape, and locks body scroll.
- Hover/focus colour changes complete in 200ms, control fades in 300ms, navigation fades in 500ms linear, chapter-ground cross-fades in 800ms — and no other timed durations exist in the stylesheet.
- The video dialog opens from the play control, traps focus, and loads no external media.
- The signup form shows pending, success, and error states with live-region announcements and sends nothing.
- With JavaScript disabled, all chapters stack in reading order with every statement, figure, count, and form visible; with `prefers-reduced-motion`, the same stacked layout appears and no loop or pan runs.
- No network requests leave the page; every link host ends in `.example`; no real organisation, person, or statistic appears anywhere.
