---
title: Elio Marenne — Emotion-First Designer
sourceUrl: https://www.michaelbernard.fr
siteType: Portfolio
author: tole
tags: portfolio, editorial, selected-work, oversized-type, awards
---
# Elio Marenne — Emotion-First Designer

## Role
You are a front-end builder recreating a single long, editorial freelance-designer homepage as a faithful structural replica with entirely fictional branding and copy. Build one self-contained page: a slim top bar with a wordmark and three plain text links, a full-height hero built from four enormous stacked words, a short first-person introduction, a selected-work list of six large project rows with media placeholders, an explore-more invitation, a passion statement with an about paragraph, a year-by-year awards ledger, and a closing footer whose main event is a huge "Let's talk." invitation. The page is pale, quiet, and typographic; the project imagery placeholders carry the colour, not decoration, gradients, or cards.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion character of the reference homepage while replacing every person, client, place, award body, and sentence with the invented equivalents supplied below. The visitor should understand, in order: this fictional designer leads with emotion, works independently for brands that want sincere and distinctive experiences, has six recent projects worth opening, believes passion is the through-line of the work, has been recognised repeatedly over several years, and can be contacted through one obvious invitation. It is a portfolio gateway, not a shop: no prices, cart, checkout, booking calendar, or account form anywhere on the page.

## Rules
- Use only the fictional person, client names, and copy supplied in this specification. Do not copy any real designer, client, award, platform, city, or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://elio-marenne.example/work`. Contact-style addresses use the same invented domain, for example `hello@elio-marenne.example`.
- All photography and film is a labelled placeholder box: a flat rectangle in a muted tone with a small caption inside it naming what would live there, such as `[Placeholder: looping case film — harbour bakery identity in motion]`. Looping-video placeholders may use a slow pan of their own label only if labelled as an approximation in a code comment.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, preloader, spinner, or toast notification, even as decoration.
- Corners are essentially square; media sits edge to edge inside its frame with no drop shadows and no rounded marketing panels.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact.
- Respect `prefers-reduced-motion`: show hero words, project rows, and ledger entries statically in their final positions and do not autoplay any placeholder motion.
- Keep the page in English throughout, including button labels, captions, and footer text.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Page background, pale warm grey: `#f6f6f3`
- Primary text, wordmark, and rules, soft near-black: `#2d2d2d`
- Inverted display tone for oversized words over media: `#c9c9c6`
- White for text on dark media and light panel faces: `#fff`
- Deep black for video stages and the darkest placeholder tones: `#000`
- Hairline borders and quiet dividers: `#ddd`
- Secondary near-black for captions and resting labels: `#222`

Colour otherwise comes from the project imagery placeholders. Give each placeholder a different muted flat tone described in words (clay, slate, sand, moss, ink, plum) using only the palette above at reduced opacity, rather than introducing new hues. Hover states shift secondary text toward primary text; no additional colour is introduced anywhere, including focus rings, which reuse the primary text tone.

Type uses three voices described by character, never by proprietary name. First, a neutral grotesque sans with tight, even letterforms for navigation, body copy, captions, and project metadata. Second, a monospaced companion for small labels, years, and index-like details, giving the ledger its tabular feel. Third, an editorial display face with old-style proportions for the largest statements, where individual words may switch between the grotesque and the editorial voice for contrast. Display sizes are fluid and clamp-driven: the hero words scale from roughly two-and-a-third times body size on small screens to well over ten times body size on wide screens, filling most of the viewport width with very tight line height. Section headings sit far below hero scale but still read as statements. Body copy is left-aligned, generously leaded, and capped at a comfortable measure, with pretty text wrapping. Small labels are plain and sentence case or lightly tracked, never shouting. Use generic system font stacks rather than loading any named commercial font.

## §2 Top bar and navigation
A slim fixed-feeling top bar spans the full width with generous side margins matching the page grid. On the left sits the fictional wordmark "Elio Marenne" set as a compact typographic logo in the primary text tone. On the right, three plain text links read "Home", "Work", and "About", evenly spaced, in the grotesque voice at small size. There is no button, no search field, and no social icon row in the bar. A visually hidden "Skip to main content" link is the first focusable element. On narrow screens the links remain visible in a single row beside a shortened wordmark, or collapse behind a simple two-line menu control whose panel opens with the measured menu timing in the Motion Table; either way, no extra destinations appear. The bar background matches the page background so it reads as part of the sheet, separated from content only by space.

## §3 Hero statement
The hero fills at least one full viewport height. Its centrepiece is four enormous stacked words, one per line, alternating alignment so the block feels composed rather than centred by default: "Creative", "Emotion", "First", "Designer". Mix the editorial display voice and the grotesque voice across the four lines, and let one line carry an italic or lighter weight for contrast. The words use the inverted display tone with a difference blend over any media passing behind them, so they stay legible as the page scrolls. Beneath or beside the word stack, offset toward the right columns of the grid, sits the introduction paragraph: "Independent designer based in the fictional harbour city of Port Serein, passionate about creating tailor-made experiences. I take an emotion-centred approach to designing sincere, authentic projects." A small downward diagonal arrow glyph sits near the paragraph as a scroll cue. Nothing else competes in the hero: no portrait photograph, no client logos, no statistics row, and no call-to-action button.

## §4 Selected works
A section heading reads "Selected Works" with the same small diagonal arrow glyph used as a recurring motif. Below it, six project rows stack vertically with generous vertical spacing. Each row contains: a large media placeholder (alternating still-image and looping-film placeholders, roughly sixteen-by-nine or taller portrait crops alternating for rhythm), the project title in a large grotesque size, a short discipline line in secondary text, and a repeated text link with arrow glyphs. Five rows use the link label "See case study"; rows whose case is not ready use "Case coming soon" and are not links. The six fictional projects, in order, are: "Atelier Brume" (Branding, Design, Site Development), "Northline Data" (Design, Site Development), "The Cartographers" (Web Design, case coming soon), "Hearth & Fern" (Design, Site Development), "The Harbour Tigers" (Branding, Sportswear Design, Social Assets), and "The River Otters" (Branding, Textile, Sport Design, Social Media, case coming soon). Discipline lines use middot or comma separators and stay on one quiet line. Hovering a row slightly scales or pans the placeholder label and darkens the title and link; the exact hover timing is in the Motion Table. Rows are separated by space and hairlines only, never by card backgrounds.

## §5 Explore more projects
After the sixth project, a wide invitation block reads "Explore more projects" as a large heading, followed by one sentence: "Discover more projects around visual identity, digital experiences, and creative development." A repeated text link labelled "View more projects" with arrow glyphs sits beneath, styled identically to the case-study links so the page keeps one link language. The block is left-aligned to the grid, surrounded by the largest vertical whitespace on the page so far, and contains no thumbnail strip or marquee.

## §6 Passion statement and about
A second statement section opens with three oversized lines, lower-case and punctuated like a slogan: "emotion first", "passion always." — set across two or three lines with the same display voices as the hero but at a smaller scale, preceded by the diagonal arrow motif. Below, a heading reads "Passion & emotion" and a paragraph follows: "Meeting passionate people has always fed my curiosity. Today, as a designer, I draw on the diversity and energy of my clients to create visual experiences that reflect their personality and their passion." A text link labelled "More about me" with arrow glyphs closes the section. The layout mirrors the hero introduction: statement full width, paragraph offset to the right columns, link beneath the paragraph. No portrait, timeline, client list, or services grid appears here.

## §7 Awards and recognitions ledger
A heading reads "Awards & Recognitions". Below it, a ledger of entries grouped by year, each entry a row with three columns: a short year label in the monospaced voice (for example "25'"), the project or body of work, and the recognition described in plain words. Use these fictional entries: 25' — "Portfolio, second edition" — "Featured in a design gallery roundup"; 25' — "Atelier Brume" — "Site of the Day and Developer Award from an invented awards body"; 25' — "Atelier Brume" — "Site of the Day from an invented showcase"; 25' — "Atelier Brume" — "Special Kudos, Best Interface, Best Experience, and Innovation from an invented design awards programme"; 25' — "Hearth & Fern" — "Special Kudos, Best Interface, Best Experience, and Innovation"; 25' — "Hearth & Fern" — "Featured in a motion showcase"; 20' & 19' — "Studio Meridian (fictional)" — "Digital Agency and Agency of the Year, regional creative awards"; 18' & 17' — "Harbour Agency (fictional)" — "Digital Agency and Agency of the Year, regional creative awards"; 16' — "Portfolio, first edition" — "Honourable Mention from an invented awards body". Rows are separated by hairlines in the border tone, text is small, and nothing in the ledger is a link or carries a badge image.

## §8 Footer and contact invitation
The footer opens with a row of four large text links, each repeating its label with arrow glyphs in the page's link language: "Email", "Portfolio Network", "Photo Feed", and "Professional Profile", pointing at invented `.example` addresses. Beneath them, the closing invitation "Let's talk." is set at display scale, close to hero size, left-aligned. A final quiet line reads "Elio Marenne © {year} — Based in Port Serein", with the year filled dynamically. There is no newsletter form, no address block, no sitemap columns, and no back-to-top button. The footer background matches the page background; the invitation's scale does all the work.

## §8A Motion Table
Evidence note: timings below are measured CDP animation events from a rendered capture at desktop 1440×900 and mobile 390×844 (scroll, hover, and menu-button passes; loader transitions excluded). Anything not observed in that capture is marked "not recorded" rather than estimated.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Top-bar link hover (desktop) | Link colour shifts | 200ms | ease | CDP measured |
| Top-bar link hover (desktop) | Link outline width transitions | 200ms | ease | CDP measured |
| Project overlay during scroll/hover pass (desktop) | Overlay visibility toggles | 300ms | ease | CDP measured |
| Case-study link arrow hover (mobile) | Paired right arrows slide horizontally (transform) | 250ms | ease | CDP measured |
| Diagonal arrow link hover (mobile) | Paired diagonal arrows slide along the diagonal (transform) | 250ms | ease | CDP measured |
| Mobile menu button tap | Two menu lines rotate and shift into a close mark (transform) | 200ms | ease | CDP measured |
| Mobile menu open | Menu backdrop fades in (opacity) | 400ms | ease | CDP measured |
| Mobile menu open | Menu panel reveal animation, forwards fill | 400ms | ease-in-out (per keyframe) | CDP measured |
| Menu panel close | Panel hides | not recorded | not recorded | Not observed in capture |
| Hero word entrance order | Stagger between stacked words | not recorded | not recorded | Not observed in capture |
| Smooth scrolling behaviour | Eased page scroll | not recorded | not recorded | Not observed in capture |
| Looping case films | Continuous playback | not recorded | not recorded | Not observed in capture |
| Awards ledger entrance | Row reveal on scroll | not recorded | not recorded | Not observed in capture |

Do not add a loading spinner, progress bar, or entrance gate; none is part of this specification. Scroll-triggered reveals, where used, move elements a short distance upward while fading in, once, and never replay on scroll back.

## Responsive
Breakpoints measured in the source sit near 991px, 767px, and 479px. Above the widest breakpoint, the twelve-column feel holds: hero words span most of the width, the introduction paragraph occupies the right columns, and project media alternates crop and offset. Between the wide and medium breakpoints, the introduction moves to a centred narrower column, hero padding grows, and project rows become single-column with media above title. Below the medium breakpoint, hero words stack left-aligned at fluid display size, the top bar keeps wordmark and links on one row, discipline lines wrap under titles, and the awards ledger columns compress so the year label stays narrow while project and recognition stack. Below the smallest breakpoint, side margins shrink, the footer invitation wraps to two lines, and the four footer links stack vertically. Touch devices get no hover-only information: every label visible on hover is also visible at rest. These behaviours are described from measured breakpoint rules; exact pixel behaviour at intermediate widths is not verified, so keep the transitions graceful rather than pixel-chasing.

## What does not exist
No shop, prices, cart, or checkout. No booking calendar, contact form, or newsletter signup. No client logo wall, testimonial carousel, statistics counters, or services pricing table. No blog index, search field, language switcher, or dark-mode toggle. No cookie banner, consent dialog, chat widget, preloader, or popup of any kind. No portrait photograph of the designer and no team grid. If a component is not named in this specification, do not invent it.

## Build
Build one self-contained page with semantic landmarks: header for the top bar, main containing hero, selected works, explore, passion, and awards sections in that order, and footer for the contact invitation. Use a fluid type scale with clamp-based display sizes, a consistent side margin, and hairline dividers. Media placeholders are labelled boxes with captions, sized by aspect ratio so layout never shifts. Links use invented `.example` addresses only. Keep JavaScript minimal: menu toggle, dynamic footer year, and once-only scroll reveals with the Motion Table timings. Honour `prefers-reduced-motion` by disabling reveals and placeholder motion. Ensure visible focus states, sufficient contrast for secondary text, and a working skip link.

## Verify
Check the page at a wide desktop width and a narrow phone width: hero words fill the width without horizontal scrolling, the introduction sits offset on desktop and centred on smaller screens, six project rows appear in the given order with correct link labels, the explore and passion sections follow, the awards ledger shows every fictional entry with hairline separators, and the footer ends with the large invitation and dynamic year. Confirm no real names, places, or award bodies appear anywhere, every link uses an invented `.example` address, only the seven permitted hex values are used, no banner or popup exists, motion matches the Motion Table where durations are given, and reduced-motion mode shows everything statically in final position.
