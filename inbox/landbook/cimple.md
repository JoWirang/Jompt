---
title: Northgate Exchange — Procurement, Made Clear
sourceUrl: https://cimple.uk/
siteType: Tech & SaaS
author: agot
tags: procurement platform, public sector, search tabs, violet accent, two-audience layout
---

# Northgate Exchange — Procurement, Made Clear

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional procurement platform. The platform connects organisations that buy goods and services with suppliers that want to win that work, across public and private sectors. You care about plain language, a calm violet-and-ink visual system, small exact hover timings, and honest labelling of which motion values were recorded in a rendered browser session and which were read from served code.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a slim top bar with two audience links and a profile entry, a large friendly hero headline with a supporting sentence and a call to action, a plain-language explainer section, a two-card audience split for buyers and suppliers, a search panel with four category tabs and a keyword field, two feature-list columns (one per audience), a statistics band, a row of customer logo placeholders, a short closing statement with sign-up action, and a footer with a newsletter field. All copy, names, organisations, figures, and links in your build are invented for the fictional brand in the title above. Every illustration and logo is a labelled placeholder box, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, organisation name, person name, product name, slogan, statistic, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every illustration, decorative circle, customer logo, and badge. A placeholder states what belongs there, for example a buyers illustration placeholder, and keeps the aspect ratio, corner radius, and border treatment specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@northgate.example for a guided tour of the platform. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded, scrolled, and hovered the page; rows labelled CSS-measured or JS-measured were read from served code and were not triggered in that session, so implement them faithfully without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, inline CSS, and JavaScript chunks plus rendered capture sessions that loaded the page, scrolled it in steps, hovered its links and buttons, and recorded the animations the browser actually started. There was no freehand live browsing session. The capture recorded only small colour transitions on buttons, tabs, and the top bar; no entrance choreography, parallax, or scroll reveal was recorded, so do not add any. A large third-party component stylesheet was also served with the page; it belongs to an embedded data-grid library, not to this homepage design, and must not be rebuilt.
- Reduced motion is a first-class requirement. The reference ships no reduced-motion branch in its homepage CSS, so the fallbacks in section 8A and the global rule in the Responsive section are requirements of this build, not descriptions of the reference.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. The search field and newsletter field are visual and locally interactive only; submitting them must not send anything anywhere.

## §1 Palette and type

The palette is a soft product-marketing system: near-black blue ink on white and pale grey, one friendly violet that carries every primary action and accent, and a small set of pastel support colours used for decorative circles, illustration fills, and category tints. Use these exact values:

- Ink: #151E29, body text, headlines, and the dark closing band background.
- Violet: #8A7DEA, primary buttons, active tab underline, links accents, decorative circles, and focus highlights.
- Deep violet: #7667E4, pressed and secondary violet fills.
- Pale violet wash: #E1DFFA, tinted section backgrounds and soft illustration fields.
- White: #FFFFFF, page background, cards, and text on violet or ink.
- Pale grey: #F8F8FA, quiet section background and the resting fill of one button variant.
- Hairline grey: #EBECF0, card borders and dividers.
- Mid grey: #C0C3C8, input borders and muted outlines.
- Slate text: #5B6169, secondary copy and footer text.
- Coral: #F87E7E, decorative accent circles and small highlights.
- Butter yellow: #EFCA70, decorative accent and badge fills.
- Apricot: #F2A464, decorative accent fills.
- Plum: #6A4F79, deep illustration tone.
- Teal blue: #3B82A2, illustration and category tint.
- Sky blue: #588CF5, illustration tint and soft focus glow, also used at partial strength as #588CF540.
- Mint: #9FDBD0 and leaf green #AAD675, small positive accents.
- Brick: #BB5039, sparing warm illustration tone.

Typography is a single humanist grotesque used at every level; a free alternative with the same stance is Public Sans or Inter. The reference face is loaded in several weights and falls back to the system sans stack. Headline display text is 56px on desktop as recorded rendered, weight 600 to 700, line height near 1.1, letter spacing slightly tight, dropping to 40px on a 390px phone as recorded in the rendered mobile pass. Section titles run 26px to 32px (1.625rem to 2rem). Card titles are 20px (1.25rem), the most common size in the served CSS. Body copy is 16px to 20px at line height near 1.5. Small labels and tab text are 14px (0.875rem). Eyebrow labels above section titles are small, uppercase, letter-spaced, and violet or slate. Buttons use 15px to 16px medium-weight text with sentence case, not uppercase.

Spacing is generous and product-like. Content caps near 1116px to 1400px depending on section, with 32px side padding on desktop and 20px on phones. Major sections use 80px to 128px of vertical padding. Corners are gently rounded: cards and panels near 4px to 8px, inputs 2px, decorative circles fully round at 50 percent. Shadows are soft and rare: a 0 2px 4px shadow at four percent black on raised cards, and a slightly deeper 0 4px 4px at twenty-five percent on floating elements. Hairline one-pixel borders in #EBECF0 or #C0C3C8 do most of the structural work.

# Replica Specification

## §2 Top bar

A slim white top bar sits at the top of the page, full width, with a hairline bottom border. From the left: an invented wordmark placeholder, then two audience links in the pattern of For Buyers and For Suppliers, then a profile entry on the right in the pattern of My Profile with a small avatar circle placeholder. Link text is 14px to 16px ink, and hovering a top-bar entry fades its background colour over 100ms ease-in-out, the exact transition recorded rendered on the user button. On narrow screens the links collapse behind a hamburger control: three 24px-wide, 2px-tall white-on-violet or ink lines with 5px vertical margins, whose lines transition all properties over 200ms ease-in-out, and whose container transitions its top offset over 500ms ease-in-out as it settles. The hamburger appears at the 52em breakpoint (about 832px) and below. The mobile menu state itself is described from markup and CSS, labelled CSS-measured in section 8A, because it was not operated in the rendered session. Keep the bar static or sticky at the top; no hide-on-scroll behaviour was recorded, so do not invent one.

## §3 Hero

The hero is a white or pale-violet-washed section with 128px of top padding. A two-column layout places copy on the left and an illustration placeholder on the right. The headline is an invented sentence in the pattern of changing how organisations work together, set at 56px desktop and 40px on phones, ink coloured, wrapping across three lines. Beneath it, a supporting sentence near 20px explains in invented words that the platform transforms how companies and public bodies exchange goods and services. A violet primary button in the pattern of Get started sits below, white text on #8A7DEA with a matching one-pixel border, padding near 15px by 34px. Decorative pastel circles in coral, butter, mint, and violet float at the edges of the illustration area as labelled placeholders. The illustration placeholder shows, in invented terms, buyers and suppliers meeting around a shared table or dashboard; keep it near a four-by-three ratio with 8px corners. No entrance animation was recorded for the hero; it renders in its final state immediately.

## §4 Explainer and audience split

A white section opens with a small uppercase eyebrow in the pattern of What is this platform, followed by a 26px to 32px statement paragraph, capped near 800px, explaining in invented words that the platform connects buyers and suppliers and creates trusted, transparent opportunities across public and private sectors. Below, a second eyebrow asks who it is for, and two large cards sit side by side with a gap near 32px. Each card has a hairline border, 8px corners, 32px padding, a small illustration placeholder at the top, a 20px card title in the pattern of For Buyers and For Suppliers, two or three sentences of invented copy, and a secondary button in the pattern of Find out more: white fill, ink text, #EBECF0 border, whose border colour transitions over 100ms ease-in-out on hover, exactly as recorded rendered. The buyers card explains creating competitions and finding trustworthy suppliers; the suppliers card explains being matched to opportunities with a supportive ally alongside. On phones the cards stack full width.

## §5 Search panel with category tabs

A pale section, #F8F8FA or pale violet wash, holds the search invitation: a 32px headline in the pattern of start searching now, one supporting sentence naming the searchable things in invented words, and a white search card with hairline border and soft shadow. Inside the card, a keyword input with a magnifier glyph placeholder and the placeholder word Search sits above a row of four category tabs. Invent the tab labels in the pattern of Opportunities, Frameworks, Dynamic Markets, and Organisations. The active tab carries a 4px violet underline bar positioned half a rem below the label; switching tabs animates the bar width between 0 percent and 100 percent over 300ms with cubic-bezier(0.2, 1, 0.2, 1), while the tab label colour transitions over 100ms ease-in-out — the colour half of this pair was recorded rendered six times during hover and tab interaction, and the underline half is CSS-measured from the served rules. A search button in violet sits beside or below the input. Beneath the card, one honest sentence notes that visitors sign in or create a free account to view full results, with Sign up and Sign in actions. The search itself is decorative in this build: typing filters nothing, and submitting shows a local note that results live behind the fictional account wall. Input height is 32px in the compact reference style, but the hero search field may scale taller near 56px for prominence; keep its border #C0C3C8, radius 2px to 4px, and left padding that clears the magnifier glyph.

## §6 Audience feature columns

Two feature columns follow, one per audience, each headed by a 20px to 26px title in the pattern of For Buyers and For Suppliers and a list of four short capability statements with small check or circle markers. Invent the buyer statements in the pattern of creating and publishing tenders and mini-competitions, finding trustworthy suppliers for every opportunity, receiving and evaluating bid submissions, and tracking social value with a built-in assessment. Invent the supplier statements in the pattern of being matched to public and private opportunities by data, storing organisation details to speed up applications, engaging buyers directly on the platform, and showcasing relevant work on a public profile. Each column ends with two actions: a violet primary button in the pattern of Book a demo or Sign up for free, and a secondary link-button in the pattern of View pricing plans. Button background and border transitions are the 100ms ease-in-out values recorded rendered; buttons also transition their padding over 300ms cubic-bezier(0.2, 1, 0.2, 1) in the served CSS, a CSS-measured detail that supports a subtle grow-on-hover treatment — implement it as a small padding increase on hover so the recorded transition has something to animate. Columns sit side by side on desktop inside a 1116px container and stack on phones.

## §7 Statistics and customer logos

A statistics band presents three invented figures in large violet or ink numerals with a sentence of explanation under each: a saved-amount figure written as a plain numeral in millions with no currency symbol or code, a count of organisations that trust the platform, and a count of suppliers helped to win work. In the served markup these numerals render as zero placeholders that script fills in; no count-up was recorded in the capture sessions, so present the invented figures statically and do not invent a count-up animation. Below, a centred line in the pattern of just some of the companies that trust us introduces a row of seven invented customer logo placeholders, evenly spaced, muted to a single slate tone, each near 120px wide, wrapping to two rows on tablet and a two-column grid on phones. A small compliance badge placeholder, in the pattern of a data-protection compliant mark, may sit beside the closing copy. No marquee or carousel motion was recorded for the logos; keep them still.

## §8 Closing statement and footer

The closing band is ink #151E29 or deep violet, with a centred 32px to 40px statement in the pattern of making things beautifully simple, a short invitation line, and a white or violet sign-up button. The footer returns to white or pale grey with hairline top border: the wordmark placeholder, link groups in the pattern of News, Privacy Policy, Terms, and Pricing, social placeholders under a Follow us label, and a newsletter block inviting updates with an email input (placeholder in the pattern of Your email) and a subscribe button. A bottom row carries the invented copyright line with the current year, plus About, Help Centre, and Contact Us links, all pointing at the reserved example domain written mid-sentence. Footer text is 14px slate; links transition colour over 100ms ease-in-out on hover.

## §8A Motion Table

Every row names trigger, element and property, from-to values, duration and delay in milliseconds, easing, scroll behaviour, library plus a free alternative, reduced-motion fallback, and a source label. Rendered means recorded in the capture sessions; CSS-measured and JS-measured mean read from served code and not triggered rendered.

| # | Trigger | Element / property | From to | Duration / delay | Easing | Scroll | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|---------|------------------|--------|--------|----------------------------|----------------|--------|
| 1 | Hover on top-bar user button | Button background colour | Resting fill to hover fill | 100ms, delay 0 | ease-in-out | None | CSS transition; free alternative is the same transition without a framework | Instant colour swap | Rendered |
| 2 | Hover or select a search category tab | Tab label colour | Slate resting colour to ink or violet active colour | 100ms, delay 0 | ease-in-out | None | CSS transition; free alternative is the same transition | Instant colour swap | Rendered |
| 3 | Hover on secondary card button | Button border colour, all four sides | #EBECF0 border to violet-tinted border | 100ms, delay 0 | ease-in-out | None | CSS transition; free alternative is the same transition | Instant border swap | Rendered |
| 4 | Hover on primary violet button | Button background colour | #8A7DEA fill to deepened violet fill | 100ms, delay 0 | ease-in-out | None | CSS transition; free alternative is the same transition | Instant fill swap | Rendered |
| 5 | Tab switch in search panel | Active tab underline bar width | 0 percent width to 100 percent width, 4px tall, #8A7DEA | 300ms, delay 0 | cubic-bezier(0.2, 1, 0.2, 1) | None | CSS transition on the bar pseudo-element; free alternative is a transform scaleX with the same timing | Bar appears at full width instantly | CSS-measured |
| 6 | Hover on any pill button | Button padding | Resting padding to slightly larger padding | 300ms, delay 0 | cubic-bezier(0.2, 1, 0.2, 1) | None | CSS transition; free alternative is the same transition | No padding change | CSS-measured |
| 7 | Tap hamburger at or below 52em | Hamburger lines, all properties | Three stacked 2px lines to open-state arrangement | 200ms, delay 0 | ease-in-out | None | CSS transition with a class toggle; free alternative is the same toggle without a library | Lines swap instantly | CSS-measured |
| 8 | Mobile menu opens | Hamburger container top offset | Resting offset to settled offset, vertically centred by translateY minus 50 percent | 500ms, delay 0 | ease-in-out | None | CSS transition; free alternative is the same transition | Container appears in place | CSS-measured |
| 9 | Page navigation in progress | Loading spinner rotation | 0 degrees to 360 degrees, repeating | 400ms, delay 0, infinite | linear | None | CSS keyframes; free alternative is the same keyframes | Spinner replaced by a static progress note | CSS-measured |
| 10 | Component state change in script | Spring-driven element position | Current position to target position with overshoot settle | Spring, stiffness 500 to 600, damping 20 to 30, rest speed 10 | Spring physics | None | Motion-style spring in the served chunks; free alternative is a CSS transition with cubic-bezier(0.2, 1, 0.2, 1) over 300ms | Element jumps to target | JS-measured |
| 11 | Scripted fade or slide in chunks | Element opacity or transform | Hidden or offset to resting state | 300ms, delay 0 | cubic-bezier(0.25, 0.1, 0.35, 1) | None | Motion-style tween literal; free alternative is the same curve in a CSS transition | Instant state change | JS-measured |
| 12 | Scripted panel movement in chunks | Panel transform | Offset to resting position | 800ms, delay 0 | cubic-bezier(0.4, 0, 0.1, 1) | None | Motion-style tween literal; free alternative is the same curve in a CSS transition | Instant placement | JS-measured |

Rows 10 to 12 are honest unmapped literals: the served chunks contain spring and tween values, but the capture sessions did not record them firing on this homepage, and their exact target elements could not be confirmed from minified code. Implement rows 1 to 9 as the visible motion system; treat rows 10 to 12 as the timing vocabulary to use if a state change needs scripted movement, not as licence to add entrance choreography.

## Responsive

Breakpoints follow the measured set: 1350px and 1215px for wide refinements, 1120px and 1000px where two-column layouts tighten, 928px and 52em (about 832px) where the top bar collapses to the hamburger, 800px and 774px where cards and feature columns stack, 40em (about 640px) and 600px for phone layout, and 480px for small-phone type tightening. At 52em and below, audience links hide behind the hamburger. At 800px and below, hero columns stack with the illustration below the copy, audience cards and feature columns go full width, and the search tabs wrap or scroll horizontally without clipping the active underline. Display type steps 56px to 40px, section titles step toward 26px, and section padding steps 128px to 80px to 48px. The rendered mobile pass at 390 by 844 recorded the display headline at 40px, no horizontal overflow with scroll width equal to viewport width, and a page near 4936px tall on desktop, so preserve that compact, sectioned rhythm rather than stretching it. Global reduced-motion rule: under a reduced-motion preference, disable the tab underline slide, button padding growth, hamburger line morph, and spinner rotation; keep only instant colour swaps, and show every section in its final state with no scroll-linked movement of any kind.

## What does not exist

There is no video anywhere on this homepage, no carousel or slider, no testimonial section, no pricing table, no map, no chat widget in the visible design, and no dark-mode toggle. There is no parallax, no scroll reveal, and no entrance choreography in the recorded evidence; the page renders still and only answers hover and tab interaction with small colour and underline transitions. Do not invent any of these. A cookie consent banner and analytics scripts exist in the served code; they are not part of the page design and must not be rebuilt. The embedded data-grid library stylesheet served with the page belongs to the signed-in product, not this homepage, and must not be recreated. Search results, accounts, and bidding live behind sign-in in the reference; in this build they are a labelled account-wall note and buttons pointing at the reserved example domain, written mid-sentence, with no working search index.

## Build

Build one self-contained HTML document with inline or bundled styles and scripts. Structure it as top bar, hero, explainer, audience cards, search panel, feature columns, statistics, logo row, closing band, and footer, in that order. Implement the search tabs as real buttons with an animated 4px underline, keyboard arrow-key movement between tabs, and a visible focus ring in violet. Implement the hamburger menu below 52em as a class toggle with the measured line and container transitions. Use placeholder boxes with text labels for every illustration, decorative circle, logo, avatar, and badge, keeping ratios: hero illustration near four by three, card illustrations near sixteen by nine, logos near three by one. Keep every link and address on the reserved example domain and never sentence-final. Keep amounts as plain numerals with no currency symbol or code. The newsletter and search forms validate locally and show an inline confirmation note; they never transmit data.

## Verify

Check the top bar: audience links, profile entry, 100ms ease-in-out background hover, and the hamburger appearing at 52em with 200ms line transitions. Check the hero headline at 56px desktop and 40px on a 390px phone with no horizontal overflow. Switch the four search tabs and confirm the label colour changes over 100ms while the 4px violet underline grows over 300ms with cubic-bezier(0.2, 1, 0.2, 1). Hover every button variant and confirm 100ms colour or border transitions and the subtle 300ms padding growth. Confirm the statistics are static invented numerals with no currency symbol or code, the seven logo placeholders are still, and no entrance, parallax, or reveal motion plays on load or scroll. Enable reduced motion and confirm underline, padding, hamburger, and spinner motion all become instant. Confirm no real brand, organisation, or person name appears anywhere, every link uses the reserved example domain mid-sentence, and every media area is a labelled placeholder.
