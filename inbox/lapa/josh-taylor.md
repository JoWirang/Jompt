---
title: Corin Ashdale — Design Leadership Portfolio
sourceUrl: https://www.joshuataylordesign.com/
siteType: Portfolio
author: agot
tags: portfolio, design-leadership, minimal, editorial, case-studies
---

# Corin Ashdale — Design Leadership Portfolio

## Role

You are a front-end developer rebuilding a single-page personal portfolio for a senior product-design leader. Build a quiet, editorial, text-first page on a warm off-white canvas: a centred portrait and one very large light-weight tagline, a row of four experience cards, a dense mosaic of work snapshots, and a long-form about section ending in a contact line. The page has no top navigation bar, no menu, no loader, and almost no colour. Its character comes from typography, generous white space, hairline rules, and restraint. Every name, company, and sentence in this specification is fictional placeholder copy written for the replica; keep the structure, proportions, and motion exactly as specified and do not substitute real brands or real people.

## Goal

Produce a self-contained page that matches the measured layout and motion: a 1200px maximum container with 16px side padding, a 262 by 315px centred portrait, a 72px light display tagline at desktop width, four equal experience cards on a pale surface, a 12-column snapshot mosaic with 15px gaps, and a three-column about grid whose text spans the last two columns at 24px. Motion is deliberately minimal: the only homepage transition that fires in rendered capture is a 200ms colour fade on underlined links inside the about text. Deeper views that ship in the same stylesheet — case-study pages, an ask-a-question pane, an archive grid, and a year timeline — carry their own measured transitions, and those are specified in the motion table as stylesheet-measured states so the replica can include them as secondary views without inventing values.

## Rules

- Fictional copy only. The person is Corin Ashdale. The four employers are fictional: Northloop, Fernbank, Kitewire, and Papertrail. Never use a real company, product, award body, or person name anywhere in the build.
- Media are labelled placeholder boxes only. The captured homepage rendered 17 images and 2 videos; every one becomes a labelled placeholder box with a short caption describing the slot, for example "Portrait placeholder — studio headshot" or "Snapshot placeholder — phone interface study". Video slots become placeholder boxes labelled as video, never embedded players. The bundle also references additional video files for secondary views; those are placeholders too.
- No currency symbols or currency codes anywhere. If a scale figure is needed, write it in words, for example "products used by more than one hundred million people".
- The contact address uses the reserved example domain and is never the last token of a sentence: write "Write to corin@ashdale.example for new work" so punctuation never touches the address.
- No real phone numbers, postal addresses, or social handles. Social links are two small icon placeholders labelled "Social link placeholder".
- Honesty caveat: this specification was derived without a live visual browser session. Structure and copy shape come from fetched HTML, CSS, and JavaScript bundles plus rendered DOM capture; motion values come from rendered animation capture where stated and from stylesheet measurement elsewhere. Mobile behaviour is partly derived from media queries and partly from a rendered 390 by 844px pass. Anything not triggered on the homepage is labelled as stylesheet-measured rather than observed.
- Do not add a cookie banner, newsletter form, chat widget, dark mode, or scroll-jacking. None exists in the source.
- Keep the build dependency-light: plain CSS transitions cover every measured motion. No animation library is required; the source bundle contains no duration, easing-array, stagger, or spring literals in its JavaScript, and its only scroll-related mechanism is an intersection observer for reveal states in secondary views.

# Replica Specification

## §1 Palette and type

Measured custom properties from the stylesheet root, reproduced exactly:

- Canvas: #ecebe6 — warm off-white page background, also the ask-pane background.
- Ink: #000000 — primary text, written in the source as the short hex #000.
- Ink muted: #666666 — experience titles, years, and link hover colour, written in the source as #666.
- Surface: #fafafa — experience card background.
- Hairline rule: 1px solid #000000 for strong underlines.
- Soft rule: 1px solid rgba(0, 0, 0, 0.2) for pill borders.
- Shadow tints: #0000001f and #00000029 appear as translucent black shadow colours in secondary views.

There is no accent colour. Links are ink-coloured with a 1px ink underline border; on hover both text and border fade to #666666. Cards are #fafafa on the #ecebe6 canvas with a 12px radius and no visible border. Snapshot media also uses a 12px radius.

Type system, measured:

- Display face: a neo-grotesque display sans with tight forms, falling back to Helvetica Neue, then Arial, then sans-serif. Used for the name, tagline, section titles, and timeline years. In the replica use a freely available grotesque with light and extra-bold weights; do not download or name a commercial font file.
- Body face: a matching neo-grotesque text sans with the same fallbacks, used for experience copy, about text, and interface labels.
- Letter spacing: 0.5px tracking applied across display and body text.
- Name: 20px, weight 800, centred.
- Tagline: 72px at desktop, weight 300, line-height normal, maximum width 1012px, centred. At intermediate widths it steps to 64px; at mobile widths it is 24px with a 370px maximum width.
- Section titles: 48px, weight 300; 32px on mobile.
- About text: 24px, weight 400, line-height 130 percent.
- Experience description: 16.8px, line-height 130 percent.
- Experience title and years: 15px, line-height 130 percent, muted ink, no wrapping.
- Meta and interface labels in secondary views: 15px. Chat and composer text: 16px. Body text token: 19px. Subhead token: 22px in one definition and 28px in another; use 22px for subheads and note the discrepancy rather than averaging.
- Display scale tokens for secondary views: chapter titles clamp(40px, 6vw, 80px), quotes clamp(28px, 4.5vw, 56px), statistics clamp(96px, 16vw, 240px), hero display clamp(52px, 9.5vw, 128px).
- Layout tokens: container 1200px, container padding 16px, media radius 12px, section spacing clamp(64px, 8vw, 104px), block spacing clamp(32px, 4vw, 48px), tight spacing 24px.

## §2 Page shell

The application root fills at least the viewport height, with no margin or padding, antialiased text, and the system sans stack as a base before the display and body faces take over. Inside it, one centred container: maximum width 1200px, automatic side margins, 16px horizontal padding, position relative. There is no header, navigation, or footer chrome on the homepage; the page is a single column of sections inside that container, and the rendered desktop scroll height is roughly 8100px at a 1920 by 1000px viewport, most of it the snapshot mosaic. Background is the canvas colour #ecebe6 throughout; the body itself carries no contrasting panel.

## §3 Hero

The hero is centred text with 60px top padding and 40px bottom padding on desktop, reducing to 30px top and 20px bottom on mobile.

Order inside the hero:

1. Portrait placeholder: a centred box, width 100 percent up to a 262px maximum, height 315px, aspect ratio 980 by 1180, overflow hidden, square corners (radius 0), 20px bottom margin. The image inside fills the box with object-fit contain, centred. A pseudo-element overlay sits on the wrapper; in the replica keep it as a transparent overlay layer with no visible tint, since no colour was measured for it. Label the box "Portrait placeholder — studio headshot, contained fit".
2. Name: "Corin Ashdale" as the single top-level heading, 20px, weight 800, centred, 0.5px tracking, 20px bottom margin on desktop and 10px on mobile.
3. Tagline: one sentence at 72px, weight 300, centred, maximum width 1012px: "I design products, brands and teams that solve outsized problems." Keep it to two or three lines at desktop width. No entrance animation fires for the hero in rendered capture; the portrait, name, and tagline are simply present on load. Do not add a fade-in, typewriter, or parallax effect.

## §4 Experience cards

Below the hero, a grid of four equal columns with 16px gaps, 40px top margin and 60px bottom margin. Each card is a vertical flex column with 12px gaps, 20px padding, #fafafa background, 12px radius, and hidden overflow. Card contents, top to bottom:

- A logo placeholder box, left-aligned, sized by the logo wrapper rules in the stylesheet; some wrappers constrain height more than others, so give each placeholder a consistent 28px height and a label such as "Logo placeholder — Northloop".
- A title row: role title left, years right, both 15px muted ink, no wrapping, the years right-aligned and shrink-resistant.
- A description paragraph at 16.8px, line-height 130 percent, ink colour.

The four fictional cards, in order:

1. Role "Head of Design", years "Now", employer Northloop. Description: "Building how creative teams work with multi-modal, multi-model tools for the next era of making."
2. Role "Vice President and Head of Design", years "2020–2023", employer Fernbank. Description: "Built the design function from zero, shipped a phone, and set the standards that made the network known for design quality."
3. Role "Senior Director", years "2016–2019", employer Kitewire. Description: "Helped the team grow from five to forty and launched products that guided the company long after departure."
4. Role "Design Director", years "2011–2015", employer Papertrail. Description: "Joined as designer number three and grew the team to thirty while launching a suite loved by a vast audience."

Cards have no hover transition, no shadow lift, and no click behaviour on the homepage. Rendered hover capture over the cards produced no animation events. On mobile the grid collapses so cards stack full width with 16px vertical and 20px horizontal padding, and logo placeholders shrink to a uniform smaller height.

## §5 Snapshots mosaic

A section titled "Snapshots" with a 48px weight-300 heading and 30px bottom margin. The grid is 12 columns with 15px gaps. Items are position relative, overflow hidden, 12px radius. Three span classes exist:

- Full width: spans all 12 columns, aspect ratio 1800 by 1200.
- Two column: spans 6 columns.
- Three column: spans 4 columns.

Images fill their item with object-fit cover, centred. Video items fill the same way; a contained variant centres the video with letterboxing on the canvas colour instead of cropping. The captured homepage rendered 17 images and 2 videos in total across hero and mosaic; build the mosaic with fifteen placeholder boxes mixing the three spans in an irregular editorial rhythm — for example one full-width, two half-width, three third-width, one full-width contained video, and so on — with two of the boxes labelled as video placeholders. Captions are not shown on the homepage; labels live inside the placeholder boxes only for the replica build. Items have no hover zoom and no reveal animation on the homepage; hovering them in rendered capture produced no events. On mobile the grid becomes 2 columns with 8px gaps, full-width items still span the row, and radius stays 12px.

## §6 About and contact

The about section is a three-column grid with 16px gaps and 40px bottom margin. The heading "About" sits in column one at 48px weight 300; the content spans columns two to the end. Body paragraphs are 24px, line-height 130 percent, 12px bottom margin, with inline links underlined by a 1px ink bottom border and no text decoration.

Write four fictional paragraphs in the same shape as the source: a career summary with scale written in words, a team-building paragraph naming the fictional employers, a philosophy paragraph about finding the core idea in ambiguous environments, and a closing invitation line "Let us build something remarkable together." One or two inline links may appear inside the paragraphs; their hover behaviour is the single rendered homepage transition and is specified in the motion table.

Below the paragraphs, a contact row: the email address as an underlined link, written so the example address is never sentence-final, followed by two small social icon placeholders in a row with the social-link style — inline-block, inherited colour, no underline, no transition. The icons are simple geometric placeholder marks labelled for screen readers as social link placeholders. There is no footer beyond this row: no copyright line, no back-to-top control, no secondary navigation.

## §7 Secondary views in the same stylesheet

The bundle ships additional routes whose styles are measured but which were not triggered from the homepage capture. Include them as optional secondary views only if the build scope allows; otherwise record them as existing states. Their measured structure:

- Case-study view: a container with a top bar (wordmark left, back link right with hover), a hero with eyebrow label, a large display title whose words are wrapped in spans, a lede paragraph, and a meta row of label and value pairs. Media blocks use the 12px radius with captions beneath; media rows come in two-up, three-up, and phone-screen variants. Chapters have clamp(40px, 6vw, 80px) titles and lead paragraphs. Principles are a numbered list with hairline separators, index, title, and text. Quotes use clamp(28px, 4.5vw, 56px) blockquotes with citations. Statistics use clamp(96px, 16vw, 240px) values with small labels. A question-and-answer list, a highlights grid, work-link cards with thumbnails, and a footer with a kicker line and a large link complete the view.
- Ask view and ask pane: a question-and-answer interface with suggestion pills (999px radius, soft-rule border, 10px by 18px padding), a message thread, user messages, answers with paragraphs and lists, inline images, a status line with an error variant, and a composer form that highlights on focus-within. As a pane beside a case study it is resizable, width clamp(360px, 30vw, 480px), with a drag handle, trigger and expand buttons, and close buttons for desktop and mobile. On mobile the pane becomes a fixed full-screen sheet that slides up.
- Archive view: a hero, a grid of project cards with cover images, and meta rows of name, year, and tagline. Cover images zoom slightly on card hover.
- Timeline view: a two-part layout with a sticky year rail on the left and an entry stream on the right. Year buttons come in four distance tiers — the active year large and extra-bold at full opacity, neighbours progressively smaller and more transparent — and entries carry year, eyebrow, title, text, links, and media.
- About-chapter and list views, a generated-content outro with a copy pill button, and a password gate view with a centred title, input, submit button, and error line also exist in the stylesheet. The gate is a static form in the replica; never wire it to any real credential check.

All copy in these views is fictional in the replica. Do not reproduce real project names, client names, or quoted praise from any source.

## §8A Motion Table

Sources are labelled per row. Rendered capture means the animation was recorded starting in a real browser engine during load, scroll, and hover interaction. Stylesheet-measured means the value was read from transition declarations and the state was not triggered on the homepage. JavaScript literals: none exist — the bundle contains no duration, easing-array, stagger, or spring values, so no row is sourced from script. The only script-side motion mechanism is an intersection observer toggling a visible class for reveal states. There are no keyframe animations anywhere in the stylesheet; every motion is a transition. Durations measured across the stylesheet: 150ms, 200ms, 250ms, 300ms, 450ms, 600ms, and 700ms, plus a 0ms visibility flip. Easings: the keyword ease dominates, with one cubic-bezier(0.22, 1, 0.36, 1) and one linear. Reduced-motion blocks set transition to none for the reveal, archive cover, timeline year, ask pane, and related states; the replica must honour prefers-reduced-motion by removing those transitions entirely, matching the source.

| # | Trigger | Element and property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---------|----------------------|-----------|------------------------------|--------|------------------|------------------------------|-------------------------|--------|
| 1 | Pointer hover on an inline link in about text | Link colour and border-bottom colour | #000000 → #666666 for both text and underline border | 200ms, delay 0ms, no stagger | ease | None; fires wherever the link sits | Plain CSS transition; no library needed | Not separately listed in a reduced-motion block; replica removes it under reduced motion as a safe equivalent | Rendered capture: 25 transition events recorded across five hovered links, five properties each (colour plus four border sides), all 200ms ease |
| 2 | Pointer leaves the same link | Link colour and border-bottom colour | #666666 → #000000 | 200ms, delay 0ms | ease | None | Plain CSS transition | Same as row 1 | Stylesheet-measured return path of row 1 |
| 3 | Case-study block enters the viewport | Reveal block opacity and transform | Opacity 0 and translateY(28px) → opacity 1 and no transform, via a visible class toggled by an intersection observer | 700ms for both properties, delay 0ms, no stagger recorded | ease | One-shot on entry; threshold not recorded, use a modest threshold and unobserve after firing | Intersection observer plus CSS transition; free alternative is the same native pair, no library | Transition none and final state shown immediately; the reduced-motion block forces opacity 1, no transform | Stylesheet-measured; not present on the homepage |
| 4 | Pointer hover on an archive card | Cover image transform | Scale 1 → scale 1.03 | 600ms, delay 0ms | ease | None | Plain CSS transition on the image inside an overflow-hidden cover | Transition none and transform none on hover | Stylesheet-measured |
| 5 | Active year changes in the timeline rail | Year button font-size and opacity across four distance tiers | Tier sizes clamp(32px, 5vh, 52px) at opacity 1, clamp(17px, 2.6vh, 24px) at 0.55, clamp(13px, 1.9vh, 16px) at 0.35, clamp(11px, 1.5vh, 13px) at 0.22 | 450ms for both properties, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) for font-size; ease for opacity | Driven by scroll position in the entry stream; exact mapping not recorded | Plain CSS transition; free alternative identical | Transition none | Stylesheet-measured |
| 6 | Ask pane opens on mobile | Pane panel transform and visibility | TranslateY(100 percent) and hidden → no transform and visible | Transform 300ms; visibility flips with 0ms duration and 0ms delay when opening | ease for transform; linear for visibility | Fixed full-screen sheet; page scroll locked by layout, not by script animation | Plain CSS transition | Transition none; panel appears instantly | Stylesheet-measured |
| 7 | Ask pane closes on mobile | Pane panel transform and visibility | No transform and visible → translateY(100 percent) and hidden | Transform 300ms; visibility 0ms with 300ms delay so the slide-out completes before hiding | ease; linear for visibility | Fixed sheet | Plain CSS transition | Transition none | Stylesheet-measured |
| 8 | Ask pane is resized beside a case study | Pane column width | Width clamp(360px, 30vw, 480px) adjusting to the dragged width; while actively resizing the transition is disabled, and in the collapsed state width is automatic with no transition | 250ms when settling, delay 0ms | ease | None | Plain CSS transition on width | No reduced-motion entry recorded; replica disables under reduced motion | Stylesheet-measured |
| 9 | Pointer hover on a suggestion pill in the ask view | Pill border colour | Soft rule rgba(0, 0, 0, 0.2) → solid ink #000000 | 150ms, delay 0ms | ease | None | Plain CSS transition | No reduced-motion entry recorded; replica disables under reduced motion | Stylesheet-measured |
| 10 | Pointer hover on the copy pill in the generated-content outro | Pill border colour | Soft rule rgba(0, 0, 0, 0.2) → solid ink #000000 | 150ms, delay 0ms | ease | None | Plain CSS transition | No reduced-motion entry recorded; replica disables under reduced motion | Stylesheet-measured |

Explicit non-motion, verified in rendered capture: page load produces zero animation events; scrolling the full homepage produces zero animation events; hovering experience cards, snapshot items, and social links produces zero animation events. Do not add entrance fades, scroll reveals, parallax, marquee, cursor effects, or hover zooms to the homepage. The stillness is the design.

## Responsive

Breakpoints measured in the stylesheet: max-width 768px (five blocks), max-width 1024px (two blocks), max-width 720px (one block), min-width 769px with max-width 1199px, min-width 769px with max-width 900px, and min-width 1025px. Reduced-motion blocks appear six times across the secondary views.

At 390 by 844px rendered capture: no horizontal overflow, name stays 20px, tagline drops to 24px with a 370px maximum width, and total scroll height is roughly 4380px. Hero padding tightens to 30px top and 20px bottom; the portrait keeps its 262 by 315px box centred. Experience cards stack full width. The snapshot grid becomes two columns with 8px gaps; full-width items still span both columns and two-column items span the full row. The about grid collapses to one column: heading at 32px with 20px bottom margin, text full width below it. Section titles drop to 32px. In secondary views at small widths: the ask pane becomes the fixed sliding sheet described in rows 6 and 7, case-study media rows stack, the highlights grid collapses, the timeline rail becomes a horizontal scrolling strip of years above the entry stream with tier sizes fixed at 36px, 20px, 15px, and 13px, and the archive grid and work-link grid collapse to fewer columns. Tablet widths between 769px and 1199px step the tagline to 64px before the mobile drop.

## What does not exist

- No navigation bar, menu, hamburger, or logo lockup on the homepage.
- No loader, intro overlay, splash screen, or page-transition curtain.
- No keyframe animations, spinners, skeletons, or progress bars anywhere in the stylesheet.
- No JavaScript animation library, no spring physics, no stagger sequences, no scroll-jacking, no smooth-scroll hijacking.
- No cookie banner, consent wall, newsletter signup, or chat widget.
- No dark mode or theme toggle.
- No accent colour, gradient text, drop shadows on homepage cards, or bordered cards.
- No footer navigation, copyright line, or back-to-top button.
- No working contact form on the homepage; contact is a single email link plus two social icon links.
- No real photography, logos, or video files in the replica; all media are labelled placeholders, including the two homepage video slots.

## Build

Build as a single self-contained page with semantic landmarks: one top-level heading for the name, second-level headings for Snapshots and About, a list or article elements for the four experience cards, and figure elements for snapshot placeholders. Define the palette and type tokens as custom properties with the exact measured values, then compose sections in order: hero, experience grid, snapshots mosaic, about with contact row. Implement row 1 of the motion table with a plain CSS transition on about-text links. If secondary views are in scope, add them as separate routes or clearly separated sections reusing the same tokens, implementing motion rows 3 to 10 exactly as tabled, with the intersection observer toggling the visible class for reveal blocks. Honour prefers-reduced-motion by removing the transitions named in the table. Keep every placeholder box labelled with its slot description and give icon links accessible names. Use no external fonts, images, scripts, or trackers; the replica must work fully offline.

## Verify

Check the finished build against these points before calling it done:

1. Container maximum width 1200px, side padding 16px, canvas #ecebe6, cards #fafafa with 12px radius.
2. Portrait placeholder 262 by 315px, square corners, centred; name 20px weight 800; tagline 72px weight 300 at desktop and 24px at 390px width with no horizontal overflow.
3. Four experience cards in one row on desktop, stacked on mobile, with 15px muted role and year text and 16.8px descriptions.
4. Snapshot mosaic on a 12-column grid with 15px gaps and full, half, and third spans; two columns with 8px gaps on mobile; two boxes labelled as video placeholders.
5. About heading in column one, 24px text spanning columns two to the end; contact address on the example domain and never sentence-final.
6. Hovering an about-text link fades colour and underline from #000000 to #666666 over 200ms with ease, and back on leave. No other homepage element animates on load, scroll, or hover.
7. If secondary views are built: reveal blocks rise 28px and fade over 700ms ease once; archive covers scale to 1.03 over 600ms ease; timeline years resize over 450ms with cubic-bezier(0.22, 1, 0.36, 1); the mobile ask pane slides over 300ms ease with the delayed visibility flip on close; pills fade their border over 150ms ease.
8. With reduced motion emulated, reveal, archive, timeline, and ask-pane transitions are removed and content is fully visible without interaction.
9. Search the build output for real company or person names, currency symbols or codes, real email domains, and external asset addresses; all counts must be zero.
