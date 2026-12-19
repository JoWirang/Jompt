---
title: Grainline Capital
sourceUrl: https://chiselindustries.com/
siteType: Finance
author: tole
tags: venture-fund, trades, photo-hero, portfolio-grid, editorial-serif
---

# Grainline Capital

## Role

You are a front-end developer building the website of Grainline Capital, a venture fund for the skilled trades. Build a homepage and a second About view. The homepage opens with a top navigation bar, a full-width photograph of workers on a building site under a dark overlay, an orange eyebrow and a large serif headline in the lower left, and a row of three cards — "Capital", "Technology", and "Operations" — overlapping the bottom of the hero. Below that come an About split section with text on the left and a photograph on the right, a pair of media panels with circular play badges, a fund section, a four-column portfolio grid of eight beige cards, a full-width dark partner banner, a three-column news grid, and a newsletter block above a black footer. The About view carries its own headline, a short belief statement, a list of six people with their roles, and a funders section.
## Goal

The page should feel like a fund that belongs on a building site rather than in a boardroom: warm cream and beige surfaces, a single confident orange used sparingly for eyebrows, buttons, and hover states, near-black ink for text and the dark sections, and large elegant serif headlines set against plain, workmanlike sans-serif body copy. Motion is restrained — the hero settles once on load, then only small hover responses and the mobile menu move. Every photograph and media panel is a labelled placeholder box; no real photography or video is loaded.

## Rules

- Use only the fictional fund name, portfolio names, people, places, figures, and copy written in this prompt. Invent no further portfolio companies, team members, funders, statistics, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the muted tones inside the placeholder photographs are described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The hero entrance runs once on load: the eyebrow and the three-card row rise in, and the hero image settles from a slight enlargement. Nothing loops, and no section reveals on scroll.
- Respect reduced-motion preferences: under reduced motion, the hero appears already settled and every hover change becomes an instant state change.
- "About" leads to the About view; "Portfolio" and "News" are in-page anchors to those sections. "Contact", "Book a Call", and "Subscribe" are static, inert controls because their destinations and behaviour were not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: workers on a building site".
- No banner, popup, badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the lightest page surfaces and light text on the dark sections.
- Pale cream #faf6ef: the main page ground and the lightest card faces.
- Warm beige #efe6d4: the portfolio cards, the three hero cards' quieter areas, and warm section grounds.
- Near-black ink #171717: body text, headlines, the dark partner banner, the newsletter block, and the footer.
- Mid grey #9d9d9d: secondary copy, dates, hairlines, and muted placeholder edges.
- Bright orange #ff5c00: the hero eyebrow, buttons, hover titles, the mobile menu panel, and the media badge hover state.
- Dark burnt orange #b34000: the pressed or deeper companion to the bright orange, used sparingly for small accents on cream.

Colour beyond these values — the muted tones inside the photographs and the deep blue-black cast of the dark banner — is described in words only and mixed at partial opacity. The impression is cream and beige warmed by one strong orange, with near-black ink doing the structural work.

Typography by character only, never by name. Headlines use a large, elegant editorial serif with a refined, slightly bookish voice, set tight and confident. Body copy, navigation, buttons, and cards use a plain, clean sans-serif at a modest size. Eyebrows and small labels use small bold capitals with wide letter-spacing, in the sans-serif or a quiet monospace character, most often in orange or grey. Portfolio card titles use the serif at a smaller size. Cards are plain rectangles with square or barely softened corners.

## Top navigation

A horizontal bar sits at the top of the page over the pale cream ground. At the left is the wordmark "Grainline" as plain text, because the exact logo mark was not recorded. To the right are the four navigation items "About", "Portfolio", "News", and "Contact" in the plain sans-serif, followed by a "Book a Call" button in bright orange with white text at the far right. "About" leads to the About view, and "Portfolio" and "News" scroll to their sections on the homepage; those three are build devices for moving around the page. "Contact" and "Book a Call" render as static, inert controls in the same style, because their destinations were not verified; they open nothing and navigate nowhere.

On hover, a navigation item gains a one-pixel underline that grows in width from nothing to the full width of the word, and the item itself dims slightly; both changes use the measured transition in the motion table, and the underline retracts when the pointer leaves. Nothing else in the bar changes colour, weight, or position on hover. On narrow screens the four items and the button are replaced by a single menu button at the right; choosing it opens a full-width bright orange panel below the bar holding the navigation items, fading in with the measured opacity transition in the motion table.

## Hero

The hero is a full-width photograph of workers on a building site, built as a labelled placeholder box reading "Placeholder: workers on a building site" in muted site tones — dusty blues, browns, and greys described in words — under a dark overlay that deepens toward the lower left so the text stays legible. In the lower left, an eyebrow in small bold orange capitals reads "GRAINLINE CAPITAL", and beneath it the headline in the large editorial serif, in white, reads in full: "Stronger backing for the trades. Raised in the trades." No subheading, button, or scroll cue sits in the hero; the eyebrow and headline are the whole message.

On load, the hero image settles from a slight enlargement to its natural size while the eyebrow rises a short distance into place, fading in as it comes; the three-card row below rises in the same way, starting a beat later. The headline itself does not move. The exact timings, distances, and easing are given in the motion table, and under reduced motion the hero simply appears settled.

## Three cards overlapping the hero

Directly beneath the headline, a row of three cards overlaps the bottom edge of the hero, so the row sits half on the photograph and half on the cream ground below. The three cards are titled "Capital", "Technology", and "Operations", in that order, set in the serif or a firm sans-serif with padding, on a translucent cream ground with a hairline border between neighbours, reading as one divided strip rather than three separate boxes. No body copy for these cards was recorded, so each card carries its title only; invent no supporting sentences, icons, or links for them. The row as a whole rises in on load as described above; after that the cards are static, with no hover change of their own. On narrow screens the three cards stack in a single column.

## About split

Below the cards, a two-column split section presents the fund. The left column carries an eyebrow in small bold capitals reading "THE GRAINLINE DIFFERENCE", a serif heading reading "We're not a conventional venture fund.", and one short line of body copy: "A fund that has worked the jobs it backs." The right column is a photograph built as a labelled placeholder box reading "Placeholder: tradespeople at work", in muted warm tones. The exact column proportions were not pinned down, so as a build decision give the text slightly less than half the width and let the photograph fill the rest, both aligned to the top.

## Media panels

Beneath the About split, two wide media panels sit side by side with a modest gap. Each is a labelled placeholder box — "Placeholder: site film still" on the left and "Placeholder: workshop film still" on the right — in muted photographic tones, and each carries a circular badge centred on the panel: a ring with a small play triangle inside, in pale cream over a translucent dark disc with a slight blur behind it. The panels are present and settled; no film plays, and choosing a panel does nothing, because no playback behaviour was verified. On hover, the panel image enlarges very slightly inside its frame while the circular badge fills with bright orange and its ring turns orange to match, using the two measured transitions in the motion table; both reverse when the pointer leaves. On narrow screens the two panels stack in a single column. Their exact position was not pinned down, so placing them here is a build decision; what is measured is their hover behaviour.

## Fund section

A quiet section on the cream ground carries an eyebrow in small bold capitals reading "OUR FUND I" and one large serif line: "A $18M fund backing the people who build the built world." Nothing else belongs here — no breakdown, no chart, no list of terms. Give the line generous space above and below, aligned to the page margin.

## Portfolio grid

The portfolio section opens with an eyebrow-style heading in small bold capitals reading "THE PORTFOLIO". Below it, eight cards form a grid of four columns and two rows. Each card is a flat warm beige rectangle with modest padding, holding a single serif title in near-black ink at a small-to-medium size. The eight titles, in order, are:

1. "Marlow / Truss"
2. "Ironwood / Arch"
3. "Northbeam / Level"
4. "Stonebridge / Frame"
5. "Claystone / Scaffold"
6. "Harborline / Crane"
7. "Fieldstone / Mason"
8. "Summitline / Tower"

No descriptions, dates, logos, or photographs accompany the names, and the cards are inert — choosing one opens nothing. On hover, a card's beige ground lightens toward the pale cream while its serif title turns bright orange, both changes sharing the measured colour transition in the motion table, and both reversing on hover-out. On narrow screens the grid becomes two columns.

## Partner banner

A full-width dark banner in near-black ink, with a deep blue-black cast described in words, carries a single large serif heading in pale cream: "Partner with Grainline". No further copy and no button for this banner were recorded, so none is invented; the heading stands alone with padding above and below, aligned to the page margin. Inside the dark sections, pale-bordered cards lighten very slightly on hover with the measured colour transition in the motion table; where such a card is used, keep the change that subtle and nothing more. Small orange arrows that accompany links in the dark areas nudge a short distance to the right on hover, again at the measured timing.

## News grid

The news section presents three cards in a row on the cream ground. Each card carries a serif headline and a date in small grey text, and nothing else — no description and no image was recorded for them, so none is added. The three cards, in order, are:

1. "The Skilled-Labour Shortage Is a Software Problem" — "Jun 18, 2026"
2. "Why Workshops Are the Next Technology Frontier" — "Jun 18, 2026"
3. "Grainline Fund I Closes at $18M to Back the Builders of the Built World" — "Jun 17, 2026"

The cards are static and inert; no hover change was isolated for them separately from the portfolio cards, so none is built. On narrow screens the three cards stack in a single column.

## Newsletter and footer

The closing block is near-black ink. It opens with a serif heading in pale cream reading "The next chapter for the trades, in your inbox.", with a "Subscribe" button in bright orange beside or beneath it. The button's behaviour was not observed, so it renders static and inert; no email field behaviour, confirmation message, or signup flow is built. The footer proper, in the same dark block, carries three small capitalised labels — "PORTFOLIO / RESOURCES / CONTACT" — and the line "Millbrook — Harbor City" in muted cream. Footer links in muted cream brighten to full cream on hover, and an underlined footer link's border brightens with it, both at the measured colour transition in the motion table. No social icons, copyright line, or address beyond that line was recorded, so none is added.

## About view

Choosing "About" replaces the homepage with the About view, built as a second view of the same page, shown and hidden in place, with a plain "Back to Home" link as a build device for returning. The view keeps the cream ground, the same navigation bar, and the same type. Its headline, in the large editorial serif, reads: "The trades don't need more panels. They need more builders." Below it stands a section headed "What we believe", with one short statement in larger text: "We're not distant capital. We're inside the industry."

Next, a section headed "Our people" lists six people with their roles, one per line, name first and role after a slash, in the plain sans-serif with the names given slightly more weight:

- "D. Hartwell / Managing Partner"
- "Priya Nair / Principal"
- "Tomás Rivera / Head of Operations"
- "June Okafor / Senior Associate"
- "Marcus Bell / Operating Partner"
- "Ana Lindqvist / Head of Community"

Finally, a section headed "Our funders" shows a single entry, "R. Ellison / Principal, Ellison Family Office". The funder list continues beyond what was recorded, so only that one entry is built; invent no further funders, photographs, or biographies. No other copy belongs on this view, and nothing on it moves beyond the navigation underline.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling stepwise through the full page and hovering at each step. On desktop, 82 animations were recorded as started and 46 as cancelled; on mobile, 4 were recorded as started and 3 as cancelled. The page measured 7007 px tall on desktop and 8864 px on mobile. No script-driven animation was running at any snapshot on either viewport; every recorded animation was a CSS keyframe animation or a CSS transition. The counts include repeated recordings of the same hover systems, plus a few partial durations of about 26 ms, 10 ms, and 2 ms consistent with transitions interrupted mid-flight; they are not separate systems. Sampling confirmed the hero: eyebrow and card row began transparent, offset 18 px down, and settled at full opacity with no offset, while the hero image began at scale 1.08 and settled at scale 1.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Hero eyebrow rise | Load | The orange eyebrow above the headline | Fades from opacity 0 to 1 while rising from 18 px below its place to rest; the headline itself does not move | 700 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Opacity and vertical offset; one iteration; fill both | Measured in rendered capture on desktop and mobile, matching the measured stylesheet value; built |
| Hero card row rise | Load | The three-card row overlapping the hero | The whole row fades from opacity 0 to 1 while rising from 18 px below its place to rest, starting after the eyebrow | 700 ms | 150 ms | cubic-bezier(0.16, 1, 0.3, 1) | Opacity and vertical offset; one iteration; fill both | Measured in rendered capture on desktop and mobile, matching the measured stylesheet value; built |
| Hero image settle | Load | The hero photograph layer | Settles from scale 1.08 down to scale 1, a slow zoom-out to rest | 2000 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Transform scale only; one iteration; fill both | Measured in rendered capture on desktop and mobile, matching the measured stylesheet value; built |
| Navigation underline | Hover | The underline pseudo-element of navigation items | An underline grows in width from nothing to the full word beneath the hovered item and retracts on hover-out, while the item dims slightly; recorded seven times at full duration on desktop | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Width only; one iteration; fill backwards | Measured in rendered capture on desktop; built |
| Portfolio card hover | Hover | The eight beige portfolio cards and their serif titles | The card ground lightens from beige toward pale cream while the title colour turns from ink to bright orange, and both reverse on hover-out; recorded repeatedly across the grid on desktop | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Background colour and text colour; one iteration; fill backwards | Measured in rendered capture on desktop; built |
| Media panel image enlargement | Hover | The image inside each media panel | The image enlarges slightly inside its frame, to scale 1.02, and returns on hover-out; recorded four times on desktop | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Transform scale only; one iteration; fill backwards | Measured in rendered capture on desktop; built |
| Media badge fill | Hover | The circular play badge centred on each media panel | The badge disc fills from translucent dark to bright orange and its ring turns orange to match, reversing on hover-out; recorded with the image enlargement | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Background colour and border colour; one iteration; fill backwards | Measured in rendered capture on desktop; built |
| Link arrow nudge | Hover | Small orange arrows accompanying links in the dark areas | The arrow shifts a short distance to the right and returns on hover-out; recorded twice on desktop | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop; built |
| Dark card lightening | Hover | Pale-bordered cards inside the dark sections | The card ground lightens very slightly, from a faint white wash to a slightly stronger one, reversing on hover-out | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Background colour only; one iteration; fill backwards | Measured in rendered capture on desktop; the exact card was not pinned down, so apply it only to such dark-section cards and keep it subtle |
| Footer link brightening | Hover | Muted cream footer links, including one underlined link | Link text brightens from muted cream to full cream, and the underlined link's border brightens with it, reversing on hover-out | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Text colour and border colour; one iteration; fill backwards | Measured in rendered capture on desktop; built |
| Mobile menu fade | Choosing the menu button | The full-width orange menu panel below the bar | The panel fades from opacity 0 to fully visible when opened | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration; fill backwards | Measured in rendered capture on mobile; built |
| Pulse | — | No element | A measured stylesheet rule describes a 2000 ms opacity pulse dipping to half opacity, but no pulsing element was observed and none was recorded | 2000 ms | not recorded | cubic-bezier(0.4, 0, 0.6, 1) | Opacity; looping; iterations infinite | Measured stylesheet value only; not assigned to any element — build no pulse |
| Detail fade | not recorded | An unassigned detail element | A measured stylesheet rule describes a 350 ms fade, but it was not assigned to an observed element and none was recorded | 350 ms | not recorded | not recorded | Opacity | Measured stylesheet value only; not built |
| Three-card hover | Hover | The "Capital", "Technology", and "Operations" cards | No hover change was recorded for these cards beyond their load rise | not recorded | not recorded | not recorded | not recorded | Not recorded — build the cards static after their entrance |
| News card hover | Hover | The three news cards | No hover change was isolated for the news cards separately from the portfolio cards | not recorded | not recorded | not recorded | not recorded | Not recorded — build the news cards static |
| Scroll reveal | Scroll | Page sections | Sections simply appear as the page scrolls; no reveal, parallax, or looping motion was recorded at any scroll step | not recorded | not recorded | not recorded | not recorded | Not recorded — build every section fully visible |
| Media playback | Choosing a media panel | The two media panels | No playback was observed and no playback animation was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build no video and no playback controls |
| Page transition between views | Choosing "About" or "Back to Home" | The homepage and About view | No transition between the two views was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — switch views plainly with no invented timing |

No other motion exists: no scroll reveal, parallax, carousel, counter, marquee, or auto-playing media — one calm hero settle, then small colour and scale responses under the pointer.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The hero entrance ran identically at both sizes — the same eyebrow rise, card row rise with its 150 ms delay, and image settle — and the page was substantially taller on mobile, consistent with the stacked layout. On mobile the navigation collapses behind a menu button that opens the full-width orange panel with its measured fade; the three hero cards stack in a single column; and the portfolio grid becomes two columns, as the hover targets recorded on mobile sit two abreast. The desktop hover systems were recorded on desktop only, so on touch screens those elements rest settled. No breakpoint values were recorded; as build decisions, stack the About split (text above photograph), the media panels, the news cards, and the newsletter heading and button, all within the same margins. Nothing scrolls horizontally, and the headline stays lower-left.

## What does not exist

- No scroll reveal, parallax, carousel, counter, marquee, or looping animation of any kind.
- No pulsing element and no unassigned detail fade, despite their stylesheet rules.
- No video playback or playback controls; the media panels are still placeholders with badges.
- No hover change on the three hero cards or the news cards.
- No body copy, icons, or links inside the three hero cards; titles only.
- No descriptions, dates, logos, or photographs on the portfolio cards; beige name cards only.
- No descriptions or images on the news cards; headline and date only.
- No button or further copy in the partner banner; the heading stands alone.
- No working contact, booking, or subscribe flow; those controls are inert.
- No login, signup, checkout, search, or account area.
- No social icons, street address, or copyright line in the footer.
- No further funders, biographies, or people beyond the six named and the one funder entry.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography; every image is a labelled placeholder box.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic editorial serif stack for headlines and portfolio titles, a generic plain sans-serif stack for everything else, and only the seven measured colours. Lay out the homepage in this order: the navigation bar with the "Grainline" wordmark, "About", "Portfolio", "News", "Contact", and the orange "Book a Call" button; the full-width hero placeholder photograph under its dark overlay with the orange eyebrow "GRAINLINE CAPITAL" and the serif headline "Stronger backing for the trades. Raised in the trades." in the lower left; the three titled cards "Capital", "Technology", and "Operations" overlapping the hero's bottom edge; the About split with its eyebrow, heading, one line of copy, and photograph placeholder; the two media panels with circular play badges; the fund section with "OUR FUND I" and the $18M line; the portfolio grid of eight beige cards in the specified order; the dark partner banner with "Partner with Grainline" alone; the three news cards with their headlines and dates; and the dark newsletter and footer block with "The next chapter for the trades, in your inbox.", the inert "Subscribe" button, "PORTFOLIO / RESOURCES / CONTACT", and "Millbrook — Harbor City". Build the About view as a second view switched in place, with its headline, belief statement, six people, and single funder entry, plus a "Back to Home" link. Implement the motion exactly as measured: on load the hero image settles from scale 1.08 to 1 over 2000 ms, the eyebrow rises 18 px while fading in over 700 ms, and the card row does the same over 700 ms after a 150 ms delay, all with cubic-bezier(0.16, 1, 0.3, 1) and fill both; navigation underlines grow over 300 ms, portfolio cards lighten and their titles turn orange over 300 ms, media images enlarge to scale 1.02 over 500 ms while their badges fill orange over 300 ms, link arrows nudge over 300 ms, footer links brighten over 300 ms, and the mobile orange menu panel fades in over 300 ms, all hover and menu transitions using cubic-bezier(0.4, 0, 0.2, 1) with no delay. Under reduced motion, show the hero settled and make every hover change instant. Build nothing else that moves.

## Verify

- The homepage shows, in order, the navigation bar, the hero photograph placeholder with the orange eyebrow and serif headline in the lower left, the three titled cards overlapping the hero's bottom, the About split, the two media panels with circular badges, the fund section, the eight-card beige portfolio grid, the dark partner banner, the three news cards, and the dark newsletter and footer block.
- On load, the hero image settles from scale 1.08 to 1 over 2000 ms, the eyebrow rises and fades in over 700 ms, and the card row rises and fades in over 700 ms after 150 ms, while the headline stays still; nothing loops and nothing reveals on scroll.
- Hovering a navigation item grows its underline over 300 ms; hovering a portfolio card lightens its beige ground and turns its title orange over 300 ms; hovering a media panel enlarges its image to scale 1.02 over 500 ms while its badge fills orange over 300 ms; footer links brighten over 300 ms; no other element moves.
- Choosing "About" switches in place to the About view with its headline, belief statement, six people with roles, and one funder entry; "Back to Home" returns; "Portfolio" and "News" anchor to their sections; "Contact", "Book a Call", "Subscribe", the portfolio cards, the news cards, and the media panels are all inert.
- Only the seven measured hex values appear in the build, headlines are editorial serif, everything else is plain sans-serif with small bold capital eyebrows, and every photograph is a labelled placeholder box.
- No video, pulse, scroll reveal, carousel, form flow, login, banner, popup, or external request appears anywhere.
- At 390 px wide the navigation collapses behind a menu button opening the orange panel with a 300 ms fade, the hero cards and media panels and news cards stack, the portfolio grid is two columns, nothing scrolls horizontally, and under reduced motion the hero is settled and hover changes are instant.
