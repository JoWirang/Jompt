---
title: Thornwick & Vale Law Archive
sourceUrl: https://junsan.observerdesign.com/
siteType: Business & Services
author: tole
tags: law firm, archive, portfolio, editorial, dossier
---

# Thornwick & Vale Law Archive

## Role

You are a front-end developer building a single-page, archive-inspired law firm website. The whole experience is organised as a physical filing system: eight numbered volumes sit in a master archive box, and opening a volume pulls its folder out and spreads its contents like papers on a desk. Every section of the firm — overview, history, practice areas, team, cases, news, principles and contact — is one of those volumes. Treat the page as a working index, not a marketing brochure: dense, labelled, cross-referenced, and calm.

## Goal

Recreate the layout, visual system, interactions and motion of an eight-volume legal archive site with entirely fictional branding, people and copy. A visitor should be able to scan the volume index, open any volume, read its dossier entries, inspect individual case briefs and counsel profiles in overlay sheets, switch between volumes without losing place, and reach a contact desk at the end. The design must feel like handled paper, stamped folders and ledger tables rather than a generic corporate template.

## Rules

- Use only the fictional brand, names, cases and copy specified here. Do not use real firm names, real people, real addresses or real case details anywhere.
- Contact details use `.example` addresses only, for example `desk@thornwick-vale.example`.
- Media is represented by clearly labelled placeholder boxes (for example "Portrait placeholder — Senior Partner, 3:4"). Never hotlink or invent photographic assets.
- No cookie banner, consent dialog, newsletter pop-up or chat widget of any kind.
- Colours are limited to the measured palette in §1. Do not introduce additional hex colours; derive tints only with opacity of palette colours over paper tones.
- Type is described by character only. Choose freely available equivalents; do not embed proprietary fonts.
- Animation durations and easings come only from the Motion Table in §8A. Anything marked "not recorded" must stay subtle and must not be given an invented millisecond value in code comments or documentation.
- Respect `prefers-reduced-motion`: folder extraction, sheet pull-in and stamp effects collapse to instant state changes.
- Every interactive element is reachable by keyboard, with a visible focus ring, and overlay sheets trap focus and close with Escape.
- Keep the bilingual flavour as a design device only: small secondary labels in a second language may appear beside English headings, using fictional generic words, never copied real copy.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly):

- Ink brown-black `#261F1A` — primary text, dark folder surfaces, header text on paper.
- Folder brown `#52453B` — master archive box, primary buttons, dark volume covers, stamp ink.
- Warm paper `#F4EDE7` — light folder covers, text on dark covers, sheet backgrounds.
- Pale paper `#FAF8F3` — page background and the lightest dossier sheets.
- Ledger grey `#484843` — secondary text, table rules, muted metadata.
- Ochre tab `#DC9662` — the case-archive volume cover and small accent tabs.
- Seal rust `#B06444` — stamp marks, outcome seals and sparing emphasis.

Volume covers alternate between dark ink, folder brown, warm paper, pale paper and the ochre tab so the eight folders read as a row of differently aged files; text on each cover flips between warm paper and ink brown-black for contrast. Borders are hairlines of ink or ledger grey at low opacity. Corner radius is essentially square: 0–4px on folders and sheets, up to 6px only on small controls. Shadows are soft, warm and low, as if paper rests slightly above a desk; never use hard drop shadows or glows.

Type character, three voices:

- Display serif: an elegant, high-contrast old-style serif with refined capitals, used for the firm name, volume titles and large numerals. Generous letter-spacing on small caps labels.
- Text sans: a neutral humanist sans for body copy, summaries and table cells, comfortable at 14–16px with relaxed line-height.
- Mono: a typewriter-flavoured monospace for archive codes, dates, volume numbers, ledger labels and metadata. Uppercase, letter-spaced, small (11–12.5px) for index labels.

Headings mix the serif with mono kickers: a mono line such as "VOL. 03 · PRACTICE AREAS" sits above a large serif title. Numbers are tabular wherever they appear in ledgers.

## §2 Header and primary navigation

A fixed white header spans the top, hairline bottom border, height compact (roughly 56–64px plus safe-area padding). Left: a mono wordmark button combining a small square seal placeholder (initials "TV" in a bordered square) with the firm name in tracked capitals; activating it returns to the master archive box view. Centre or right: four mono navigation items — HOME, VOLUMES, ABOUT, CONTACT — each a text button with a small index number. The active item is marked with an underline rule and darker ink; inactive items sit in ledger grey and darken on hover over 300ms. Far right: a language toggle (EN / secondary) as two small mono buttons, and a solid folder-brown "Contact the Firm" button with warm-paper text. On narrow screens the wordmark shrinks with a fluid clamp size, nav items compress, and the contact button may drop its label to an icon-plus-short-label; touch targets stay at least 36px. The header container's max-width transitions over 300ms with the standard easing when the layout switches between index and reading widths.

## §3 Hero — the master archive box

The first screen presents the firm as a physical archive box. A mono kicker reads "THORNWICK & VALE · EST. 2019" and a large serif headline announces "The Legal Archive" with a volume range "01–08". Below, a wide master box panel in folder brown holds eight folder spines/tabs in a row (stacked in two rows of four on mobile), each tab showing its volume number, short title and series label, coloured per §1, with tab positions staggered horizontally like real folder tabs. Hovering a tab lifts it slightly and deepens its colour over 300ms; the cursor is a pointer and the whole tab is one button. A primary action "OPEN VOL. 01" sits under the box beside a short summary sentence and three quick facts in mono (for example "6 COUNSEL", "8 PRACTICE AREAS", "PEER-REVIEWED FILES"). A scroll hint and a thin index strip ("SCROLL INDEX — CLICK TO LOCATE A VOLUME") anchor the bottom. Background is pale paper with a very faint ledger grid or ruled lines; no hero photograph.

## §4 Volume index and series grouping

Below the hero, the eight volumes are listed as an index grouped into four series of two volumes each: Series I Firm Profile (Vol. 01 Overview, Vol. 02 History), Series II Practice & Counsel (Vol. 03 Practice Areas, Vol. 04 Our Team), Series III Cases & Dispatch (Vol. 05 Case Archive, Vol. 06 News & Insights), Series IV Ethos & Engagement (Vol. 07 Our Principles, Vol. 08 Contact & Enquiries). Each index row is a full-width folder strip: volume numeral in large serif, title, one-line summary, series label in mono, and an "OPEN" affordance with an arrow that nudges diagonally on hover. Rows reveal on scroll with a fade-and-rise (see §8A). Selecting a row triggers the folder extraction sequence in §5 and scrolls the opened volume into view. A compact "window index" variant — a grid of eight small folder cards — appears in the About and Volumes views for quick switching.

## §5 Opening a volume — folder extraction and spread

Opening a volume is the signature interaction. The chosen folder first settles into its slot (a small drop with a slight rotation correction), then extracts upward out of the box, growing very slightly and fading as it clears the slot, while its contents spread into a two-page binder layout beneath: left page carries the volume title, summary, metadata table and contents list; right page carries the entries. On mobile the extraction is shorter and tilts slightly. Closing reverses the feeling: the sheet tucks down and away with a small rotation, and the index returns. Only one volume is open at a time; opening another closes the current one first. The spread arrives with a gentle rise and settle. All timings are in §8A; do not add extra flourishes such as flips or 3D page curls.

## §6 Volume contents — the eight dossiers

Each opened volume contains labelled dossier entries. Entries are rows or cards with mono archive codes, dates and category labels, a serif title, a two-line summary, and an inspect affordance. The eight volumes contain:

- Vol. 01 Firm Overview: executive profile, key metrics ledger (founded date, office size, counsel count, review protocol), archive notes, and a facilities list with placeholder boxes for reception and meeting rooms.
- Vol. 02 Firm History: a chronological register of six eras, each row expandable to a short timeline note; milestone entries for founding, office opening, quality committee and a training partnership, all fictional.
- Vol. 03 Practice Areas: eight practice categories (civil disputes, criminal defence, corporate & commercial, administrative litigation, family law, labour, tort & insurance, work-injury retrials). Selecting a category filters or opens its service modules: three service lines per category, each with three bullet duties and a "handling rigour" note. A category filter row ("All categories" plus the eight) sits above the list.
- Vol. 04 Our Team: three senior partners and three counsel, presented as a roster table (number, name, role, focus) plus profile cards with portrait placeholder boxes. Selecting a person opens a counsel profile sheet (§7) with credentials, representative matters and direct-contact line using a `.example` address.
- Vol. 05 Case Archive: a case ledger table (archive code, matter title, practice category, outcome seal). Selecting a case opens a full case brief sheet with sections "About this case", "01 / Core dispute", "02 / Procedure" and "03 / Final outcome", plus lead counsel and statutory-basis metadata. Outcome seals are small rotated stamps in seal rust.
- Vol. 06 News & Insights: dispatch log entries with dates, category labels (firm news, practice seminar, legal aid, research) and reading-time metadata; selecting one opens it as a sheet with body paragraphs.
- Vol. 07 Our Principles: a core philosophy statement, an ethos register table of articles (integrity, client fidelity, highest standard, clean conflicts, mentorship), an engagement protocol of six steps, and privilege/conflict-check standards.
- Vol. 08 Contact & Enquiries: office contact cards (general enquiries, institutional desk, talent & practice base), a fictional address block, opening note "By prior appointment · Mon–Fri", a copy-reference button for the archive code, and the contact button repeated. No form fields that submit anywhere; if a form is shown, it is decorative with a mailto-style `.example` action.

## §7 Overlay sheets — case briefs and counsel profiles

Inspecting a case, counsel profile or dispatch opens a paper sheet over a dimmed backdrop. The sheet pulls in from the lower right with a slight rotation that overshoots and settles (see §8A), carries a header strip with archive code, category and date, a serif title, metadata grid (archive code, practice area, lead counsel, published date), body sections, and a footer with "Return to volume index" and previous/next entry controls. A rotated stamp seal pops in on case outcomes. Closing tucks the sheet down and away. Sheets are scrollable internally, labelled for assistive technology, and never navigate away from the page.

## §8 Footer

A dark ink footer closes the page: firm name in serif, the eight volume titles as a mono index column, contact summary with `.example` email, and a copyright line with fictional years. A back-to-top control returns to the archive box. Footer links reopen the corresponding volume rather than navigating to separate pages.

## §8A Motion Table

Reconciled from rendered capture first, then measured stylesheet values, then script literals. Durations below are measured; anything else is "not recorded" and must not be assigned an invented value.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Open entry | Overlay sheet | Pulls in from translate(54px, 26px), scale 0.982, rotate 1.4deg, overshoots slightly at 55%, settles at rest | 620ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Close entry | Overlay sheet | Tucks to translate(78px, 16px), scale 0.98, rotate 1.8deg, fading to 0.14 opacity | 240ms | cubic-bezier(0.4, 0, 1, 1) |
| Open volume (desktop) | Folder | Extracts upward from -76px to -230px, scaling 1.012 to 1.04, fading out at the end | 460ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Open volume (mobile) | Folder | Shorter upward extraction with a slight tilt to -1.15deg, scaling to 1.04, fading out | 460ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Volume spread appears | Binder spread | Rises 20px, scales 0.985 to 1, fades in | 420ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Folder returns | Folder slot | Drops from -82px with -0.8deg rotation, small overshoot at 65%, settles level | 680ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Case outcome shown | Stamp seal | Pops from scale 1.35 rotate -14deg to scale 1 rotate -8deg with overshoot | 420ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover / state change | Folder tabs, rows, buttons | Transform transitions (lift, arrow nudge) | 320ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover | Header nav labels | Rolling label: front and back copies of the word roll vertically through a clipped slot | 320ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Touch / open volume (mobile) | Folder stack layers | Paper layers shift and fan with transform transitions | 500–540ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll into view | Index rows, dossier entries | Fade in while rising 40px (translate-y-10) to rest | 500ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover | Cards, links, nav | Colour and opacity transitions | 200–500ms by element (200, 250, 300, 400 and 500ms steps are all used) | cubic-bezier(0.22, 1, 0.36, 1) where specified, otherwise default |
| Layout switch | Header container | Max-width transition between index and reading widths | 300ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load hero entrance | Archive box | not recorded | not recorded | not recorded |
| Language toggle | Whole page copy swap | not recorded | not recorded | not recorded |

Hover lifts are small (a few pixels, arrows nudge about 2px diagonally). Nothing loops, pulses or autoplays. Scroll reveals fire once per element.

## Responsive

Breakpoints follow a standard scale: small phones from 360px, 375px and 390px refinements, then 640px, 768px, 1024px and 1280px. Desktop (1440×900) shows the eight folder tabs in one row, the binder spread in two pages, and ledger tables in full columns. At tablet widths the spread stacks to one page and tables drop their least important metadata column. Mobile (390×844) shows folder tabs in two rows of four, the shorter tilted extraction, roster and ledger tables converted to stacked rows with mono labels, and overlay sheets nearly full-screen with internal scrolling. Header compresses as described in §2. Both desktop and mobile viewports were captured for this specification; intermediate widths follow the breakpoint rules above but were not individually verified.

## What does not exist

- No cookie or consent banner, and no privacy pop-up.
- No online booking, payment, client portal login or document upload.
- No search box, blog pagination or comment system; filtering exists only inside the practice-area and case volumes.
- No photographic imagery, video, map embed or social feed; all media is labelled placeholder boxes.
- No separate pages: volumes, briefs and profiles all open within the single page.
- No looping, ambient or scroll-jacking animation; scrolling is native.

## Build

Build as a single-page application or a single static page with client-side state for: current view (home, volumes, about, contact), open volume, selected practice category, and open sheet (case, counsel or dispatch). Data for the eight volumes, entries, people and cases lives in one structured data object so copy can be swapped without touching layout. Use semantic landmarks (header, nav, main, section per volume, footer), buttons for all folder/tab/row interactions, and dialog semantics for sheets. Implement the keyframe sequences in §8A exactly with the named transforms; use intersection observation for scroll reveals, firing once. Keep the palette to the seven measured colours and the three type voices. Placeholder boxes carry visible labels and aspect ratios (portrait 3:4, room 4:3, seal 1:1).

## Verify

- Open each of the eight volumes from the hero box, the index and the footer; confirm extraction, spread and close behaviours match §5 and §8A timings.
- Open a case brief, a counsel profile and a dispatch sheet; confirm pull-in, stamp pop on outcomes, Escape/backdrop close, and focus return to the invoking row.
- Filter practice areas by each category and reset with "All categories".
- Check keyboard-only operation through header, tabs, rows and sheets with visible focus.
- Check 1440×900 and 390×844 layouts for tab rows, stacked tables, sheet sizing and header compression; check 768px for the single-page spread.
- Enable reduced motion and confirm folder/sheet/stamp effects become instant.
- Search the built output for any real brand names, real people, non-`.example` emails, extra hex colours beyond the seven in §1, and any consent banner markup; all must be absent.
