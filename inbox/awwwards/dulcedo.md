---
title: Asterlane — Talent, Cast Like a Campaign
sourceUrl: https://dulcedo.com/
siteType: Agency & Studio
author: agot
tags: talent-agency, editorial-grid, casting-tool, split-line-reveal, dark-hero
---

# Asterlane — Talent, Cast Like a Campaign

## Role

You are a senior front-end engineer and motion designer rebuilding a talent-management agency homepage as a single self-contained page. Work from measured values only: durations, delays, staggers, easing curves, colours, and sizes here were captured from a rendered page or measured in its stylesheets and scripts. Rows labelled untriggered are declared in code but were not observed running; build them as written without inventing extra behaviour.

## Goal

Build the complete homepage for Asterlane, a fictional culture-first talent management agency representing models, influencers, athletes, gamers, and entertainers. The page has one job: make a brand marketer feel the roster is already a campaign waiting to be cast. It opens on a dark hero with an oversized serif statement revealed line by line, a category index whose rows swap a floating portrait panel as you hover, a featured-profiles grid where each card carries social reach figures and an add-to-cast action, a three-step casting explainer, a contact prompt, and a latest-articles list, all above a large footer with office addresses and a newsletter field. A persistent cast counter in the header turns browsing into shopping: every profile can be added to a personal cast, and the counter, the casting steps, and the contact prompt keep returning the visitor to that one conversion. Motion is editorial and restrained: split-line text rises, cards lift a few pixels with a fast fade, images unclip, and nothing bounces except where a curve is specified.

## Rules

- One page, fictional brand Asterlane everywhere; every person, profile, article, office, city, and reach figure is invented for this build.
- Write every monetary amount in words if one is ever needed; never use currency symbols or three-letter currency codes. Social reach figures are counts, written as invented numbers with a K or M suffix, never as money.
- Media are labelled placeholders: portrait panels are gradient blocks with geometric silhouettes and a visible placeholder label, never photographs of people. Where the reference loops a muted clip in the hero and footer, substitute an animated gradient panel with a placeholder label; there are two such clips.
- No telephone numbers anywhere; office blocks carry invented street addresses in invented cities and a fictional contact address ending in .example, never sentence-final.
- Exact values win over taste. The two signature curves and the duration ladder below are the design; do not round them into framework defaults.
- Animation sources are labelled CDP rendered, CSS-measured, or JS-literal in that trust order. Where a stylesheet variable resolves differently per scope, the rendered value in the table is the one to build.
- Respect prefers-reduced-motion: the stylesheet zeroes the whole duration ladder under reduced motion, and the build must do the same, landing every reveal in its final state instantly.
- No horizontal scrolling from 320 pixels upward; the mobile pass measured a 390-pixel viewport with zero overflow.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome. Grounds alternate between near-black #1a1a1a for the hero and footer, pure black #0a0a0a for text and dark panels, and warm off-white #f4f4f4 for the main content ground, with white #ffffff cards. Hairlines are #e0e0e0 on light and #393939 on dark, with a mid stroke #cccccc for form fields. The single accent is a muted gold #c5ae79, darkened to #7c735c for text on light grounds, used for eyebrow labels, active states, reach figures, and hover underlines. Nothing else is coloured; category panels and portrait placeholders derive their variety from grey gradients between #0a0a0a, #393939, and #bababa with one gold wash.

Type pairs a neutral grotesque sans, Helvetica-class with system fallback, for interface and body text, with an elegant high-contrast serif for display lines and profile names. The hero statement is serif, roughly 72 pixels on desktop with line-height near 1.05, set in mixed case with key words italicised. Section titles pair a small sans eyebrow with a large serif word, for example a 14-pixel uppercase eyebrow above a 64-pixel serif noun. Profile names are serif at 40 pixels across two lines. Body copy is 16 to 18 pixels sans at 1.5 line-height. Labels, reach figures, and meta lines are 12 to 13-pixel uppercase sans with wide tracking. Buttons are rectangular with 2-pixel radius, uppercase 13-pixel text, black ground with off-white text, inverting on hover; text links carry a gold underline that clips in from the left.

The motion system is a variable ladder. Durations: fastest 100 milliseconds, faster 150 milliseconds, fast 200 milliseconds, base 400 milliseconds in the scopes that rendered (declared variants of 300, 450, 550, and 750 milliseconds exist in other scopes), slow 600 milliseconds, slower 800 milliseconds, slowest 1000 milliseconds. Curves: the primary ease cubic-bezier(0.5, 0, 0, 1) paired with the 550-millisecond card reveal in rendered scopes, a smooth ease cubic-bezier(0.38, 0.005, 0.215, 1) paired with 400-millisecond structural transitions, an in-out cubic-bezier(0.4, 0, 0.2, 1), and a power-out cubic-bezier(0.215, 0.61, 0.355, 1) for step transitions. Under reduced motion every duration variable is forced to zero.

## §2 Header, menus, and search

A fixed header carries the Asterlane wordmark left, primary items Models, Talents, and Agency, a Search action, and right-side items Home, Contact, My Cast with a live count in parentheses, and a three-letter language selector with invented locale labels. The header itself transitions color and transform over 400 milliseconds cubic-bezier(0.38, 0.005, 0.215, 1) when it switches between dark-hero and light-content states, CDP rendered. Each primary item opens a full-screen menu panel: Models splits into two invented cities, each with Men and Women columns listing Mainboard, Development, Direct, Social, Commercial, and Curves boards; Talents lists Influencers, Athletes, Gamers, and Entertainers with their subcategories, from fashion, food, and beauty to racing games, live streaming, and podcast hosts; Agency lists Manifesto, History, What We Do, About, Team, Careers, and News. Every menu carries a spotlight card, a portrait placeholder with an invented name and role line, and Back and Close controls. The search action opens a full-screen panel with a large input and the prompt "Start typing to find models, influencers, athletes, gamers, and entertainers". Menu and search panels enter with clip-path and opacity over the base 400-millisecond smooth curve; dialog close runs a 200-millisecond linear keyframe, CDP rendered, and dialog open is declared at the base duration with the same easing, untriggered in capture.

## §3 Dark hero

The hero ground is #1a1a1a. A small line reads "We are" above the wordmark set huge in serif, then the statement across five masked lines: "We elevate voices / that shape culture: / building influence, / impact, and lasting / legacy." Each line is split into an inner span that rises transform 550 milliseconds cubic-bezier(0.5, 0, 0, 1) with delays of 0, 50, 100, 150, and 200 milliseconds down the statement, CDP rendered. A portrait panel right of the statement unclips clip-path 400 milliseconds cubic-bezier(0.38, 0.005, 0.215, 1), and the intro block beneath rises transform and opacity 400 milliseconds on the same curve. The intro paragraph calls Asterlane a culture-first talent management agency elevating talent through brand partnerships, creative growth, and global influence, followed by three text links: Manifesto, History, Our Vision. A card overlapping the hero bottom edge rises transform 550 milliseconds with opacity 150 milliseconds, both cubic-bezier(0.5, 0, 0, 1), carrying the models statement and two city selectors. Hero images fade opacity 100 milliseconds on load, split between the two signature curves depending on scope, seventeen rendered on cubic-bezier(0.5, 0, 0, 1) and seven on cubic-bezier(0.38, 0.005, 0.215, 1).

## §4 Category index

Below the hero, five category rows, Models, Influencers, Athletes, Gamers, Entertainers, form an index list on off-white. Each row label is a split line whose inner span rises transform 550 milliseconds cubic-bezier(0.5, 0, 0, 1) on scroll entry, delays stepping 0, 50, 100, 150, and 200 milliseconds across the five rows, CDP rendered. Hovering a row swaps a floating portrait panel at the list's right: the outgoing panel runs a hide-image keyframe 300 milliseconds linear and the incoming runs the matching show-image keyframe at the base duration with fill forwards, CSS-measured, with the hide half CDP rendered five times during scroll. Each row expands with plus and minus toggles to reveal one sentence and, for Models, two city selectors; the agency sentence under the list states the full-service offer and names five invented office cities. Separators between rows scale in transform 400 milliseconds cubic-bezier(0.38, 0.005, 0.215, 1), and title line ornaments fade opacity 100 milliseconds.

## §5 Featured profiles

A section title pairs the eyebrow "Featured" with the serif word "Profiles". Eight profile cards follow in an offset editorial grid, alternating column starts so the rhythm staggers down the page, interrupted twice by statement lines in serif. Each card holds a portrait placeholder panel, a View profile link, the invented name across two serif lines, a Social reach block with a total figure and per-platform figures for invented platform labels, and an Add to my cast button that toggles to Added to my cast and increments the header counter. Cards reveal on scroll entry with transform 550 milliseconds and opacity 150 milliseconds, both cubic-bezier(0.5, 0, 0, 1), delays stepping 0, 25, 50, and 100 milliseconds across each row group, CDP rendered. Portrait images inside fade opacity 100 milliseconds when loaded. Adding to cast animates the button label swap and the header count; removing reverses it. Statement lines between card groups rise as split lines, transform 550 milliseconds cubic-bezier(0.5, 0, 0, 1), in serif at 40 pixels.

## §6 Casting steps and contact

A dark band headed "CAST YOUR PROFILES" explains the casting tool in one paragraph with a Go to My Cast button, then three numbered steps, One, Two, Three, each a tile with an uppercase heading, Choose your profiles, Send a request, Cast the talent, and two sentences. Tiles reveal transform 550 milliseconds with opacity 150 milliseconds cubic-bezier(0.5, 0, 0, 1) on scroll entry, CDP rendered. The multi-step form behind the cast flow slides between steps with four declared keyframes, next-out, next-in, previous-out, and previous-in, each 600 milliseconds cubic-bezier(0.215, 0.61, 0.355, 1) fill forwards, CSS-measured and untriggered in capture because the form was not opened. Leaving the form mid-flow opens a confirmation dialog, "You are exiting the form", warning that data will be lost, with Go back and I understand actions. Below the steps, a contact block headed "Get in touch" invites the visitor to answer a few quick questions, with a Contact us button.

## §7 Latest articles

A section title pairs the eyebrow "Latest" with the serif word "Articles". Four article rows follow, each with a portrait or campaign placeholder panel, an invented headline, category tags in uppercase meta type, and a Read link; a More articles button closes the list. Rows reveal transform 550 milliseconds with opacity 150 milliseconds cubic-bezier(0.5, 0, 0, 1) on scroll entry, the first row in each group at delay 0, CDP rendered. Headlines are invented and generic: a promotions announcement, a spoken-word poet profile, a first mixer recap in an invented city, and a costume-party takeover recap, tagged from Announcements and Milestones, Models, Press and Awards, Campaigns and Partnerships, and Behind the Scenes. Hovering a row lifts its panel slightly and clips in the gold underline under the headline over the base duration.

## §8 Footer

The footer ground is #1a1a1a with a looping gradient placeholder panel behind the wordmark. Four link columns cover Home and talent categories, article categories, agency pages, and actions: Contact an Agent, Apply as a Model, Apply as Talent, General Inquiries, Legal, Privacy Policy. A newsletter block invites sign-up with an email field and Subscribe button. Three office blocks list invented cities with invented street addresses and the fictional contact address hello@asterlane.example written mid-sentence so the address is never sentence-final. A copyright line carries an invented year, two social links are named in text, and the language selector repeats. Footer text blocks reveal transform and opacity 400 milliseconds cubic-bezier(0.38, 0.005, 0.215, 1) with delays of 0, 30, 60, 90, and 200 milliseconds across blocks, and footer column titles reveal transform and clip-path 600 milliseconds on the same curve with delays of 0, 30, 60, and 90 milliseconds, all CDP rendered. A horizontal rule scales transform 400 milliseconds on scroll entry.

## §8A Motion Table

Library note for every row: the reference combines CSS transitions driven by an in-view class, a split-line script, and small script modules for cast actions and a shape animation; script literals include tween durations of 300, 700, and 900 milliseconds and a 1500-millisecond shape tween. The free alternative for every row is plain CSS transitions with IntersectionObserver plus the Web Animations API where a keyframe is named. Reduced-motion fallback for every row: the duration ladder collapses to zero, reveals land in final state, loops stop.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|
| 1 | Load and scroll entry | Split-line inner spans, transform translateY | below mask to resting line | 550ms, delays 0, 50, 100, 150, 200ms across lines | cubic-bezier(0.5, 0, 0, 1) | once per line group | CDP rendered |
| 2 | Scroll entry | Profile cards, transform and opacity | lowered transparent to resting opaque | transform 550ms, opacity 150ms, delays 0, 25, 50, 100ms per row group | cubic-bezier(0.5, 0, 0, 1) | once | CDP rendered |
| 3 | Scroll entry | Casting step tiles, transform and opacity | lowered transparent to resting | transform 550ms, opacity 150ms | cubic-bezier(0.5, 0, 0, 1) | once | CDP rendered |
| 4 | Scroll entry | Article rows, transform and opacity | lowered transparent to resting | transform 550ms, opacity 150ms | cubic-bezier(0.5, 0, 0, 1) | once | CDP rendered |
| 5 | Scroll entry | Category row labels, transform | below mask to resting | 550ms, delays 0–200ms in 50ms steps | cubic-bezier(0.5, 0, 0, 1) | once | CDP rendered |
| 6 | Load | Hero portrait panel, clip-path | clipped to full frame | 400ms | cubic-bezier(0.38, 0.005, 0.215, 1) | none | CDP rendered |
| 7 | Load | Hero intro block, transform and opacity | lowered transparent to resting | 400ms both | cubic-bezier(0.38, 0.005, 0.215, 1) | none | CDP rendered |
| 8 | Load | Hero overlap card, transform and opacity | lowered transparent to resting | transform 550ms, opacity 150ms | cubic-bezier(0.5, 0, 0, 1) | none | CDP rendered |
| 9 | Image load | Portrait images, opacity | 0 to 1 | 100ms | cubic-bezier(0.5, 0, 0, 1) in most scopes; cubic-bezier(0.38, 0.005, 0.215, 1) in others | none | CDP rendered |
| 10 | Scroll | Header, color and transform | dark-hero state to light state | 400ms both | cubic-bezier(0.38, 0.005, 0.215, 1) | toggles at hero boundary | CDP rendered |
| 11 | Scroll entry | Row separators and rules, transform scaleX | 0 to 1 | 400ms | cubic-bezier(0.38, 0.005, 0.215, 1) | once | CDP rendered |
| 12 | Scroll entry | Title line ornaments, opacity | 0 to 1 | 100ms | cubic-bezier(0.5, 0, 0, 1) | once | CDP rendered |
| 13 | Hover or scroll | Category floating panel, hide-image keyframe | shown to hidden | 300ms | linear rendered; declared at base duration with primary ease | follows hovered row | CDP rendered |
| 14 | Hover | Category floating panel, show-image keyframe | hidden to shown, fill forwards | base duration, 400ms in rendered scope | cubic-bezier(0.5, 0, 0, 1) | follows hovered row | CSS-measured |
| 15 | Scroll entry | Footer text blocks, transform and opacity | lowered transparent to resting | 400ms, delays 0, 30, 60, 90, 200ms | cubic-bezier(0.38, 0.005, 0.215, 1) | once | CDP rendered |
| 16 | Scroll entry | Footer column titles, transform and clip-path | clipped lowered to resting | 600ms, delays 0, 30, 60, 90ms | cubic-bezier(0.38, 0.005, 0.215, 1) | once | CDP rendered |
| 17 | Click | Dialog close, keyframe | open to closed | 200ms | linear rendered; declared fast duration with primary ease | none | CDP rendered |
| 18 | Untriggered | Dialog open, keyframe | closed to open, fill forwards | base duration 400ms | cubic-bezier(0.38, 0.005, 0.215, 1) | none; form not opened in capture | CSS-measured, untriggered |
| 19 | Untriggered | Form step transitions, four keyframes | step out and next step in, both directions | 600ms each, fill forwards | cubic-bezier(0.215, 0.61, 0.355, 1) | none; form not opened in capture | CSS-measured, untriggered |
| 20 | Hover | Links and buttons, color and background-color | resting to gold or inverted | 100ms fastest scope; 200ms fast scope | cubic-bezier(0.5, 0, 0, 1) | none | CSS-measured |
| 21 | Hover | Underline clip, clip-path | clipped to full underline | 400ms base; 600ms slow scope | cubic-bezier(0.38, 0.005, 0.215, 1) | none | CSS-measured |
| 22 | State change | Panels and menus, opacity and visibility | hidden to shown | 400ms, visibility delayed to end | cubic-bezier(0.38, 0.005, 0.215, 1) | locks scroll when open | CSS-measured |
| 23 | Untriggered | Background-size drift on panels | resting size to enlarged | 1000ms slowest | cubic-bezier(0.5, 0, 0, 1) | declared twice, not observed | CSS-measured, untriggered |
| 24 | Script tween | Shape animation module | resting shape to morphed shape | 1500ms | not stated | hero-adjacent, not isolated rendered | JS-literal |
| 25 | Script tween | Menu and panel tweens | closed to open | 300ms, 700ms, 900ms literals | not stated | none | JS-literal |
| 26 | Consent banner | Cookie banner, opacity, transform, visibility | hidden to shown | 250ms | ease | none; excluded from genuine count | CDP rendered, artefact |

The stylesheet declares 263 transition declarations and 15 animation declarations, with keyframes for spin, the four form steps, two loader shapes, dialog open and close, and show and hide image. One reduced-motion block zeroes the duration ladder; reproduce exactly that mechanism with custom properties so a single media query stills the whole page.

## Responsive

At 390 pixels wide the page measures about 14,700 pixels tall with no horizontal overflow; the hero statement drops to roughly 34 pixels, profile cards stack one per row with the offset rhythm removed, category rows keep their labels with the floating panel disabled, casting tiles stack, article rows stack panel above headline, and footer columns collapse to two then one. Below 1024 pixels the header condenses to wordmark, cast counter, and a menu button opening the full-screen panel; profile grid goes two columns; the hero portrait panel moves under the statement. Below 640 pixels section titles shrink, reach figures wrap, and the newsletter field stacks above its button. Split-line delays, card staggers, and footer delays keep desktop values at every width; hover-only panel swapping is replaced by tap-to-expand on touch.

## What does not exist

There is no roster index page, no profile detail page, no booking calendar, no rate card, and no client login in this build; the cast flow is represented by the counter, the add and remove toggles, the three steps, and the exit-confirmation dialog only. There is no testimonial carousel, no logo wall, no statistics band beyond per-profile reach figures, no map, and no chat widget. Do not add real social platform logos; platform names are text labels. The consent banner is a third-party artefact specified only as row 26; build a simple equivalent or omit it without blocking content. Search is a panel with an input and prompt only; no results behaviour is specified beyond filtering invented names if you choose to wire it.

## Build

Build one static page with semantic sections in the order above. Drive reveals with IntersectionObserver adding an in-view class; transitions read duration and easing from custom properties so the ladder and the reduced-motion zeroing stay in one place. Split statement and label lines into masked inner spans in markup, delays supplied through inline custom properties. Implement the category floating panel as one absolutely positioned frame whose placeholder content swaps per row, running hide-image then show-image. Implement cast state in a small script: add and remove toggles update button labels and the header count, persist nothing. Menus, search, and dialogs are full-screen panels toggled with the row 22 opacity and visibility pattern, focus trapped while open, Escape closes. Every portrait and clip substitute is a labelled placeholder panel. Keep the build dependency-free; a tween engine is permitted for the shape module but the free alternative in the table note is the default.

## Verify

Load the page and confirm the five statement lines rise at 550 milliseconds with 50-millisecond delay steps and the hero panel unclips in 400 milliseconds. Scroll the profiles and confirm cards use transform 550 milliseconds, opacity 150 milliseconds, delays stepping 0, 25, 50, 100 milliseconds. Hover each category row and confirm the floating panel hides in 300 milliseconds and the next shows at base duration. Add two profiles to cast and confirm the header count reads two and both buttons read Added to my cast; remove one and confirm it decrements. Scroll to the footer and confirm text blocks delay by 30-millisecond steps and column titles clip in over 600 milliseconds. Resize to 390 pixels and confirm no horizontal scrollbar and stacked cards. Enable reduced motion and confirm the duration ladder collapses and every reveal lands instantly. Search the finished page for real person names, real cities, telephone numbers, currency symbols, and currency codes; there must be none, and every portrait must be a labelled placeholder.
