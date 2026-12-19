---
title: Harbor Pine
sourceUrl: https://lcg.media
siteType: Agency & Studio
author: tole
tags: agency, editorial, red, cases, grain
---

# Harbor Pine

## Role

You are a front-end developer building a site for Harbor Pine, a fictional campaign agency: a pale sage editorial homepage with a film-grain intro, an enormous black headline with a rotating red word, a full-bleed media panel, a selected-work marquee, a horizontal case-card strip, a numbered capabilities list, a bright red creed section, a black contact footer, and one case page. Add nothing that is not specified.

## Goal

One homepage plus one case view that feel like a printed broadsheet under a projector: off-white paper ground, heavy tight black type, one hot red accent, grain jittering over the intro media, split headline lines rising in a long stagger, and case cards that travel sideways as the visitor scrolls. All photography and film are labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional agency, clients, cases, people, and copy written in this prompt.
- Keep the pale ground for the homepage body, reserve the saturated red for the rotating word and the full creed section, and close on black.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, skip the intro, settle every headline line, stop the grain and marquee, and show the case strip as a plain scrollable row.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@harbor-pine.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: campaign film still" or "Placeholder: case portrait".
- The custom cursor pill is decorative only; every control must remain reachable and readable with a standard pointer and keyboard.

# Replica Specification

## §1 Palette and type

Measured colours, used exactly as listed:

- Pale sage paper `#eeede7`: the homepage background.
- Soft stone `#e5e4dc`: raised panels and card grounds.
- Warm putty `#dcdbd1`: hairlines, dividers, and quiet fills.
- Muted olive grey `#68675f`: secondary text, captions, and counters.
- Deep bark `#302f29`: dark panels short of full black.
- Near-black `#121212`: headline type, the intro mark, and the contact footer ground.
- Hot campaign red `#de204e`: the rotating hero word, the creed section ground, and small accents.

White text sits on the red and black sections; black text sits on the pale sections. Photography placeholders use warm documentary colour blocks described in words.

Typography by character only: headlines use a heavy, tight, geometric grotesque at poster scale, fluidly sized from the viewport width, with split lines rising from behind masks. Labels are small uppercase grotesque with wide spacing; body copy is a plain neutral grotesque at a comfortable reading size; counters and case numbers use the label style. Corners are generously rounded on cards and media, with fully round pills for buttons and the cursor label.

## Intro loader

The page opens on a full-screen intro: the pale ground, a very large black Harbor Pine mark centred, and a film-grain layer jittering over the media area in stepped jumps at the measured loop. Split lines of the mark and headline rise with the long measured transform and staggered delays. The total intro wait is not recorded, so the intro must dismiss on its own without trapping the visitor, offer an obvious skip control, and never replay in a way that blocks the hero; with reduced motion it is skipped entirely and the hero appears settled.

## Hero

Below the intro, the hero carries a very large black headline across most of the viewport width: "The Agency That Stands With Working Parents", with the final word set in hot red and rotating through fictional alternatives — Parents, Neighbours, Small Towns, Night Shifts — each change a fade and slide whose interval and duration are not recorded, so the word may change as a plain state change at a calm reading pace or stay fixed on "Parents" if rotation cannot be done accessibly. Headline lines are split into spans that rise with the measured long transform and delays. Under the headline sits a full-bleed media panel labelled "Placeholder: hero campaign film", with a round play control and a progress bar that fills at the measured timing when the visual player state is opened; a close control fades in at the measured timing. A pill control labelled "Let's Talk" anchors to the contact footer, its text rolling on hover at the measured timing. A menu control opens a sliding menu panel at the measured timing with anchors to Work, Capabilities, Creed, and Contact.

## Selected-work marquee

A single-line marquee strip on the pale ground names selected work and cases in large black type separated by red dots: Weekend Dads, North Pier Ferries, Library Card Summer, The Night Bus, Harvest Table, and Clinic on Wheels, each name a fictional client or campaign. The strip scrolls sideways as the page scrolls; its fixed duration is not recorded, so tie it to scroll position or keep it still rather than inventing a loop speed. Names remain readable with animation disabled.

## Case-card strip

A long horizontal strip of six case cards travels sideways and the cards change scale as the page is scrolled, the strip transform using the measured long timing and the cards fading at the measured shorter timing. Each card holds a labelled media placeholder, a fictional case title, a one-line outcome such as "Sign-ups doubled in one school term", and a small category label. The first card is Weekend Dads, a recruitment campaign for volunteer reading mentors, and it opens the case view. Hovering a card fades in its description at the measured timing, shows a small white pill labelled "Drag" that follows the cursor and fades at the measured timing, and may reveal a media preview that fades and scales from 0.4 to 1 at the measured timing. A small cursor cross scales in at the measured timing over media areas. The strip must also work as a keyboard-scrollable row with visible focus on each card.

## Capabilities list

A numbered capabilities section introduced by the label "WHAT WE DO" lists six fictional capabilities in hairline rows with large titles: Campaign strategy, Film and photography, Identity systems, Social and community, Outdoor and transit, and Research and testing. Each row expands as an accordion at the measured height timing with its short delay, revealing two sentences of fictional description and three deliverable labels. Rows are buttons with expanded state announced; the first row starts expanded.

## Creed section

A full-bleed hot red section introduced by the white label "Our Creed" carries one huge white statement: "People do not need louder messages. They need a reason to believe the message was made for them, by neighbours who will still be there after the cameras leave." A short paragraph beneath adds that the agency hires from the places it campaigns in, tests every line with the audience first, and reports failures in the same size type as wins. Image cards in this section open a clip-path hover layer and fade their media in at the measured timing; team-card overlays darken at the measured slower timing over three fictional team portraits with names and roles.

## Contact and footer

The page closes on near-black: a huge white line "Tell us who you are trying to reach.", a contact form with name, email, and message fields that fade in at the measured timing, and a submit button that fades and scales in at the measured slower timing after its long delay; submitting sends nothing and shows a plain thank-you line. Beside the form sit the address hello@harbor-pine.example, three social links to .example addresses, and the fictional studio line "Studio 4, Cannery Row, Velmar" with no street number. A footer row repeats the wordmark, the year, and anchors to Work, Capabilities, and Creed.

## Case view: Weekend Dads

The case view opens with the title "Weekend Dads" at poster scale, a large media placeholder labelled "Placeholder: mentor reading with two children", and a summary paragraph: a fictional library service needed male reading volunteers, so the campaign filmed real Saturday mornings, put fathers' own words on bus shelters, and made sign-up a two-minute form. A credits block lists fictional roles — strategy by June Okafor, film by Felix Brandt, design by Mara Ilves — beside three outcome counters. Two further media placeholders and a quote block follow, then a "Next case" link to a .example address and a back link to the homepage case strip.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. The split-line headline stagger, the grain loop, the cursor pieces, and the menu slide below were observed in rendered form; the scroll-driven case strip and several hover values are measured stylesheet values, because the rendered capture stayed on the intro and player layer and never reached the scrolling sections.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Split headline and intro line spans | Each span transforms up into place, delays staggered from 0 ms to 400 ms on desktop and to 900 ms on mobile | 1200 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Auto | Film grain overlay on intro media | Grain jitter through stepped translate jumps, looping | 4000 ms loop | steps(10) |
| Hover | Cursor circle and bullet | Width and height resize, background colour settles | 400 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Cursor drag pill | Opacity and visibility fade in while following the pointer, stylesheet value | 400 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Cursor cross | Scales in, stylesheet value | 400 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Click | Menu container | Panel slides in | 600 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Auto | Hero rotating red word | Word changes with a fade and slide every few seconds | not recorded | not recorded |
| Auto | Hero media | Slow movement inside the full-bleed panel | not recorded | not recorded |
| Load | Intro loader | Full-screen mark before the hero, several seconds in total | not recorded | not recorded |
| Scroll | Selected-work marquee | Strip travels sideways with page scroll | not recorded | not recorded |
| Scroll | Horizontal case strip | Strip translates sideways, stylesheet value | 1200 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Scroll | Case card | Card translates vertically and opacity settles, stylesheet value | 400 ms opacity | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Case-card description | Description fades in, stylesheet value | 600 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Link and button text | Text rolls upward, delay variable per item, stylesheet value | 800 ms | cubic-bezier(0.77, 0, 0.175, 1) |
| Hover | Rollover text layer | Duplicate text rolls into place, stylesheet value | 600 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Media preview | Preview fades in and scales from 0.4 to 1, stylesheet values | 400 ms opacity, 400 ms transform | cubic-bezier(0.77, 0, 0.175, 1) |
| Auto | Player progress bar | Opacity settles, then fill transforms across, stylesheet values | 400 ms opacity, 1000 ms transform | cubic-bezier(0.215, 0.61, 0.355, 1) opacity, linear transform |
| Click | Player close control | Opacity and background fade in, stylesheet values | 400 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Click | Capabilities accordion content | Max-height expands, 100 ms delay, stylesheet value | 1000 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Creed image-card layer | Clip-path opens and media fades in, stylesheet values | 800 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Team-card overlay | Overlay background darkens, stylesheet value | 1200 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Focus | Contact form field | Field fades in, stylesheet value | 800 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Submit state | Contact form button | Button fades and scales in, 1000 ms delay, stylesheet values | 1200 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll | Text blocks | Blocks slide up as they enter view | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the grain loop, the menu slide, and the split-line stagger with delays reaching 900 ms were observed in rendered form, so those behaviours must exist on small screens, with hover treated as tap or focus. Measured stylesheet breakpoints sit at 767 px, 1023 px, and 1024 px, with landscape and portrait variants. Below 1024 px stack the hero media under the headline, let the case strip become a swipeable row of near-full-width cards, collapse the capabilities rows to full width, and stack the contact form above the studio details. The scrolling sections below the intro were not reached in rendered capture at either size, so exact mobile spacing, card scale behaviour, and marquee behaviour were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No dark theme and no theme switch; red and black are sections, not modes.
- No shop, pricing table, booking flow, or account area.
- No real photography, film, logos, or external media; placeholders only.
- No sound toggle behaviour specified; the player shell is silent and visual.
- No invented timings for the intro total, the rotating word, the hero media drift, or the marquee.
- No additional cases, capabilities, or team members beyond the fictional sets above.

## Build

One homepage plus one case view with semantic landmarks and sections in the stated order. Custom properties for the seven measured colours, fluid viewport-scaled display type, split headline lines masked and transformed, and transform and opacity for all animation. The case strip is scroll-driven state degrading to a scrollable row; accordions and the menu are real buttons with announced state; the rotating word pauses on hover, focus, and reduced motion. Visible focus states throughout, and the custom cursor never replaces the native pointer for keyboard users.

## Verify

Check the finished site against this prompt: pale ground with black poster type and one hot red accent; grain looping in 4000 ms with stepped jumps; headline spans rising in 1200 ms with staggered delays; menu sliding in 600 ms; case strip transforming in 1200 ms with the drag pill fading in 400 ms; red creed section with the fictional statement; black contact footer with the delayed button entrance; case view with credits and next-case link; no external media, no real brand names, and no addresses other than .example; reduced-motion mode skipping the intro with everything settled; and a 390 px wide layout with no horizontal scrolling beyond the intended case row and every section reachable in order.
