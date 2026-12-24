---
title: Ashbourne Estates — Four Decades of Patient Property Stewardship
sourceUrl: https://www.groupeshapiro.com/
siteType: Real Estate & Architecture
author: agot
tags: real estate, property management, video hero, scroll reveal, corporate
---

# Ashbourne Estates — Four Decades of Patient Property Stewardship

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional, family-held property company. Work from this specification alone. Every colour, size, duration, and easing value below is deliberate; implement the stated numbers rather than substituting fashionable defaults. Where a value is labelled as rendered, it was observed running in a browser; where it is labelled as measured, it comes from the stylesheet; where it is labelled as a script literal, it comes from the page script. Keep those labels in your own notes so a reviewer can tell observed motion from inferred motion.

## Goal

Build one long, calm, confidence-led homepage for Ashbourne Estates, a fictional owner, developer, and manager of office, retail, industrial, and residential property. The page opens with a full-bleed muted looping video hero under a white sticky header, states a forty-year track record in one large uppercase headline, then walks the visitor through an introduction, four property categories with alternating image and text rows, a short statement of difference, a team invitation, and a deep-navy footer with contact details and a mailing-list form. The tone is patient and institutional rather than salesy: generous white space, a restrained navy and sky-blue palette, serif body copy paired with a geometric sans for headings, and slow one-second scroll reveals that never bounce, overshoot, or call attention to themselves.

## Rules

- Use only fictional content. The brand is Ashbourne Estates. People, places, addresses, phone numbers, and email addresses in this specification are invented placeholders; keep them invented. The contact email is leasing@ashbourne-estates.example and must never appear as the final token of a sentence, so always follow it with punctuation-free trailing words or place it on its own line.
- Never print a currency symbol or currency code anywhere. If a figure ever needs a monetary unit, write the amount out in words.
- All imagery and video are labelled placeholders. Use neutral labelled blocks or royalty-free stand-ins named for their role, such as hero-video-placeholder, office-building-placeholder, retail-frontage-placeholder, warehouse-placeholder, residences-placeholder, and team-placeholder. Do not reproduce any real photograph, logo, wordmark, or building.
- The hero video is muted, autoplaying, looping, and inline, with a still poster placeholder behind it. It carries no audio track, no controls, and no caption burned into the frame.
- Motion is slow and linear-feeling. The dominant reveal is 1000ms. Nothing on the page uses a spring, a bounce, or an elastic curve.
- Respect reduced-motion preferences even though the reference stylesheet declares no reduced-motion block: under a reduce preference, reveals resolve instantly to their final state, the hero video pauses on its poster, and smooth scrolling becomes instant.
- Keep the page self-contained. No external file paths, no build-step assumptions, and no tool names in the delivered page copy.
- Links that would leave the homepage may point at in-page anchors or at example destinations. Do not invent live external destinations.

# Replica Specification

## §1 Palette and type

### Palette

- Paper white: #ffffff. Page background, header background, and text on navy.
- Ink black: #000000. Body copy and footer background band.
- Deep navy: #01234d. Primary brand colour: section backgrounds, button text, menu text, popup close disc.
- Heading navy: #023472. Large uppercase headings.
- Darkest navy: #001632. Alternate deep section background and footer depth.
- Mid navy shadow tone: #07203c. Sparing depth accents only.
- Sky blue: #297fe0. Link hover colour, light-blue italic subheadings, filled pill button background.
- Pale sky: #2ac4f4. Rare bright accent; use at most twice on the page.
- Silver blue-grey: #ccd3db. Silver section background and menu hover fill.
- Hairline grey: #cccccc. Borders, toggle tracks, dividers.
- Pale panel grey: #f1f1f1. Quiet panel fills.
- Near-white panel: #f9f9f9 and #f0f0f0. Alternating form and card surfaces.
- Field grey: #eeeeee. Text input background.
- Mid grey text: #666666. Secondary captions.
- Light grey text: #999999. Tertiary captions and placeholders.
- Divider grey: #dadada. Footer and list rules.
- Success green: #25af25. Form success state only.
- Alert red: #d2232a. Form error state only.

Use navy and white as the dominant pair, sky blue as the single interactive accent, and the greys only for structure. Do not introduce a second accent hue.

### Type

- Heading face: a geometric humanist sans-serif, weights 300, 400, and 600. Headings are uppercase, tightly leaded, and never letter-spaced wide.
- Body face: a bookish text serif at weight 400, base size 19px on desktop. Body copy is black on white or white on navy, line height about 1.5.
- Hero and section headline: 55px, weight 600, line height 1.0625, uppercase, colour #023472 on light ground or #ffffff over the video.
- Category title, first line: 45px, weight 300, uppercase, sans-serif.
- Category title, second line: 36px, italic serif, colour #297fe0, sitting directly under the first line as a paired lockup.
- Large lead paragraph: about 1.2223em (roughly 23px against the 19px base), line height 1.3.
- Menu and button label: 16px sans-serif, weight 400 for menu items, weight 300 for buttons.
- Small print and footer menu: 14px to 16px.
- Form field text: 18px serif, black, on #eeeeee.
- At narrow widths the 55px headline steps down to 37px, the 45px category title to 32px, and the 36px italic line to 26px. The rendered mobile headline measured 19px for the top-level heading element because the visible hero line is a styled span inside it; keep the visual size at the 37px step and do not shrink the visible line to 19px.

### Layout constants

- Content column: maximum width 1020px, centred, horizontal padding 15px, vertical section padding 120px top and bottom on desktop.
- Wide variant: width calc(100vw - 100px), maximum width 1800px, used only where a section explicitly calls for it.
- Two-column rows split 50/50 with 15px gutters each side; supporting splits of 30/70, 40/60, and 66/34 exist for text-heavy rows.
- Photograph placeholders have 8px corner radius and cover-fit cropping. Tall photographs use a 4/3 aspect ratio.
- Buttons have 8px radius in the outline style and a fully rounded 999px radius in the filled pill style.

## §2 Header and navigation

A white header sits at the top and becomes sticky once the visitor scrolls, pinning to the top edge with a high stacking order. Its background transitions over 600ms with ease when the sticky state engages. On the left sits a simple fictional wordmark placeholder, text only, reading Ashbourne Estates in the heading sans. On the right, a horizontal menu in 16px navy sans-serif: About Us, The Team, Properties, Careers, Self Storage, Contact Us, and a short two-letter language switch. Menu items have 5px top, 15px side, and 6px bottom padding, a 1px transparent border, and a hover fill of #ccd3db. Every link on the page transitions all properties over 400ms with ease, and link hover colour is #297fe0. On narrow screens the menu collapses behind a bars icon that swaps to a close icon when opened; the mobile menu panel lists the same items stacked, plus the language switch written out in full as a words-only label. The header never grows a shadow and never changes height between states; only its background and position change.

## §3 Video hero

The hero fills the first viewport width and height. A muted, autoplaying, looping, inline video placeholder covers the frame with cover-fit cropping, centre positioning, and a brightness filter of 70 percent so white text stays legible. Behind the video sits a still poster placeholder with the same cover treatment, so the hero never shows an empty box while the video loads or if it is blocked. Content is anchored to the bottom of the hero inside a 1020px column with 65px of bottom padding, left aligned. The headline reads, in fictional copy: More than forty years as a trusted name in property. It is set at 55px, weight 600, uppercase, white, line height 1.0625, and it reveals with the staggered rise described in the motion table: four hero elements enter one after another with delays of 0ms, 200ms, 400ms, and 600ms. There is no hero button, no scroll arrow with a label, and no statistic strip. The video itself is the only moving element once the entrance settles, and it loops seamlessly without a visible cut or fade.

## §4 Introduction: built for long-term relationships

The first white section uses the standard 1020px column and 120px vertical padding. A two-column row places a tall 4/3 photograph placeholder on one side and text on the other. The heading reads Built for long-term relationships, with the words long-term kept on one line. The lead paragraph, in invented copy, says the company has partnered with tenants and owners for four decades and prides itself on quality, integrity, and steady service, guiding clients through each step of a property journey. A text link with a right-pointing chevron reads Learn more about us. The chevron and link colour transition over 400ms with ease on hover, and the chevron glyph itself was observed transitioning colour and font-weight over 400ms. The whole block reveals on scroll with the standard 1000ms fade-and-rise.

## §5 Property categories

A section heading reads Discover our properties across two lines, followed by four category rows. Each row pairs a photograph placeholder with a two-line title lockup, a paragraph or two of invented copy, and a Browse properties link with a chevron. Rows alternate image-left and image-right on desktop and stack image-first on mobile.

### §5.1 Office

Title lockup: Office over Real estate in italic sky blue. Copy describes a long record in office property, an active hand in every building, firm negotiation with suppliers, line-by-line expense review, and challenges to municipal tax assessments believed excessive, so that well-located space can be offered at competitive rates without cutting service. No figures, no rates, and no monetary amounts appear.

### §5.2 Retail

Title lockup: Retail over Real estate. Copy stresses that location and cost both matter, that the buildings sit in active commercial areas with access and visibility, and that acquisitions often come through off-market transactions, lender repossessions, and distressed sales where long-term value can be created and shared with tenants as fairer rents.

### §5.3 Industrial

Title lockup: Industrial over Real estate. Copy covers warehouses, distribution centres, and flexible manufacturing space positioned for logistics efficiency, plus an in-house construction team that modifies buildings to suit each tenant.

### §5.4 Residential development

Title lockup: Residential over Development. Copy states that nearly one thousand condominium homes have been delivered in the home region, that projects favour practical and well-designed living space, and that a further large development of about seven hundred and fifty homes is prepared for when conditions turn favourable. Write both numbers as words or plain numerals without any currency unit.

After the four rows, a centred link reads View all properties. At very wide viewports, 1800px and above, a related project grid variant shows four items per row with tall 880px media blocks; below that, the category rows remain the primary presentation. At 600px and below, project items take the full width with 15px side padding and automatic media height.

## §6 Our difference

A deep-navy #01234d section with white text. Heading: Our Difference. One short paragraph in invented copy explains that finding property away from the open market can lower occupancy costs for tenants, and invites the reader to ask the leasing team about savings across the portfolio. A filled pill button in #297fe0 with white 16px text, 8px vertical and 16px horizontal padding, and 999px radius reads Meet the team. The button transitions all properties over 400ms with ease. This section is deliberately brief: one heading, one paragraph, one button, generous navy space around them.

## §7 Team invitation and contact

A white section returns to the two-column pattern with a team photograph placeholder. Heading: Your dedicated property partner. Copy invites the reader to explore what commercial property in the home region and neighbouring markets can offer, and to connect with the team. A chevron link reads Contact us. Below, a contact block lists an invented address in the form: Suite 400, 1200 Harbourview Square, a fictional city name, and a fictional postal code written as letters and digits. Two invented phone numbers in a plain spaced format and the email leasing@ashbourne-estates.example appear on their own lines, each preceded by a small icon glyph for location, phone, or envelope. Icons are simple line glyphs in navy; do not use any real brand icon set artwork.

## §8 Footer

The footer is deep navy, darkening toward #001632, with white text in three columns. First column, headed Company: About Us, The Team, Careers, Contact Us, and the language switch written in full. Second column, headed Properties: Office, Retail, Industrial, Residential, Land, Self Storage. Third column, headed Mailing List: one sentence inviting sign-up for occasional updates, an email field, and a Subscribe button. The email field has an #eeeeee background, 18px serif text, padding of 1.5em top, 1em sides, and 0.5em bottom, a 1px transparent border, and a floating label that starts at 18px from the top and left and transitions all properties over 200ms linear. Social icons for three generic networks sit in a row as simple glyphs with 400ms ease colour transitions. A bottom bar carries an invented copyright line with the current year written as a numeral, the fictional brand name, and a credits line naming a fictional design studio. Footer links hover to #297fe0 over 400ms ease.

## §8A Motion Table

Trust order for every row: CDP rendered values first, then CSS measured values, then script literals. Rows that could not be triggered during capture are labelled untriggered and carry their measured or literal values only.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero headline block, opacity and top offset | Opacity 0 and top 20px to opacity 1 and top 0px | 1000ms duration, delays 0ms, 200ms, 400ms, 600ms across four elements, stagger 200ms | ease in the stylesheet; rendered events reported linear timing for the keyframe run | Runs once on load, no scroll needed | Plain CSS keyframes; free alternative is the Web Animations API with the same values | Elements appear in final state with no rise | CDP rendered, 4 events |
| 2 | Scroll into view | Section blocks, opacity and transform | Opacity 0 and translateY(50px) to opacity 1 and translateY(0) | 1000ms duration, 0ms delay, no stagger | ease as rendered; the stylesheet declares the transition with no timing keyword, so the default ease applies | Fires once when the block enters the viewport during downward scroll; stays visible afterwards | CSS transition plus an intersection observer; free alternative is a scroll listener toggling a visible class | Block is visible immediately, no transform | CDP rendered, the dominant event family |
| 3 | Scroll into view | In-place reveal variant, opacity only | Opacity 0 to opacity 1 with the same 50px rise suppressed by the in-place modifier in practice | 1000ms duration, 0ms delay | ease | Same once-only viewport trigger | CSS transition; free alternative as row 2 | Instant final state | CDP rendered |
| 4 | Scroll | Sticky header, background colour | Transparent or white to solid white #ffffff when pinned | 600ms duration, 0ms delay | ease | Engages when the header reaches the top edge and stays pinned | CSS position sticky plus transition; free alternative is a scroll class toggle | Background swaps instantly | CDP rendered, 1 event; CSS measured background 600ms ease |
| 5 | Hover | Any link, colour | Inherited colour to #297fe0 | 400ms duration, 0ms delay | ease | None | CSS transition on the anchor element; no library needed | Colour swaps instantly | CDP rendered colour events; CSS measured all 400ms ease |
| 6 | Hover | Chevron glyph in text links, colour and font-weight | Navy regular to sky blue heavier weight | 400ms duration, 0ms delay | ease | None | CSS transition; free alternative is swapping two glyph weights with no transition | Instant swap | CDP rendered, 5 font-weight events on chevron glyphs |
| 7 | Hover | Menu item, background fill | Transparent to #ccd3db | 400ms duration, 0ms delay | ease | None | CSS transition; no library needed | Instant fill | CSS measured; untriggered in capture |
| 8 | Hover | Outline button and its chevron, colour and spacing | Navy #01234d text to sky blue, chevron margin shifts | 400ms duration, 0ms delay | ease | None | CSS transition on button and icon; no library needed | Instant state change | CSS measured; untriggered in capture |
| 9 | Hover | Filled pill button, background | #297fe0 to a deeper navy state | 400ms duration, 0ms delay | ease | None | CSS transition; no library needed | Instant state change | CSS measured; untriggered in capture |
| 10 | Click | Popup overlay, opacity | Hidden to fully visible, then the popup box gains its play state | 200ms duration for the fast fade, 0ms delay | Default script easing, effectively ease | Page behind is locked while open | Script fade helper; free alternative is a CSS opacity transition of 200ms | Overlay appears instantly | Script literal, fast fade; untriggered in capture |
| 11 | Click | Popup close and overlay dismissal, opacity | Visible to hidden | 400ms duration, 0ms delay | Default script easing | Scroll restored on close | Script fade helper; free alternative is a CSS opacity transition of 400ms | Instant dismissal | Script literal; untriggered in capture |
| 12 | Menu open | Mobile menu items, opacity and top offset | Opacity 0 and top 20px to opacity 1 and top 0px | 600ms duration inside the mobile menu, shorter than the 1000ms desktop hero run | ease | Menu panel itself is fixed; page scroll locked while open | CSS keyframes with a duration override; free alternative is the Web Animations API | Items appear instantly | CSS measured duration override; untriggered in capture |
| 13 | Directional reveal | Left, right, and centre reveal variants, opacity and side offset | Left variant from left offset minus 20px, right variant from plus 20px, centre variant opacity only, all ending at offset 0 and opacity 1 | 1000ms duration, 0ms delay | ease | Once-only viewport trigger as row 2 | CSS keyframes; free alternative is transform-based transitions | Instant final state | CSS measured keyframes; untriggered in capture |
| 14 | Hide state | Reveal elements leaving, opacity | Opacity 1 to opacity 0 | 500ms duration, 0ms delay, fill both | ease | Applied when a hide class replaces the play class | CSS keyframes; free alternative is a 500ms opacity transition | Instant removal | CSS measured; untriggered in capture |
| 15 | Focus and typing | Form field and floating label, border and label position | Label resting at 18px top and left to raised small label; field background stays #eeeeee | 200ms duration, 0ms delay | linear | None | CSS transition; no library needed | Label jumps to raised position | CSS measured all 200ms linear; untriggered in capture |
| 16 | Toggle | Checkbox and radio glyphs, colour and box | Empty box glyph to filled state | 125ms duration, 0ms delay | ease-in-out | None | CSS transition on the pseudo-element; no library needed | Instant state change | CSS measured; untriggered in capture |
| 17 | Toggle | Switch track and knob, position and colour | Knob left 3px to right position, track #cccccc to accent | 100ms duration, 0ms delay | linear | None | CSS transition; no library needed | Instant state change | CSS measured all 100ms linear; untriggered in capture |
| 18 | Anchor navigation | Page scroll position | Current offset to target section offset minus a fixed header allowance | 500ms duration, 0ms delay | Default script easing | Animated scroll; user input during the run should cancel it | Script scroll animation; free alternative is native smooth scrolling with scroll margin | Instant jump to target | Script literal 500ms; untriggered in capture |
| 19 | Hover | Property thumbnail image, transform and opacity | Resting scale to a slight emphasis | 400ms duration, 0ms delay | ease-in-out | None | CSS transition on the image; no library needed | No scale change | CSS measured; untriggered in capture |
| 20 | Hover | List overlay image and title | Resting to emphasised overlay state | 400ms duration, 0ms delay | ease-out | None | CSS transition; no library needed | Instant state change | CSS measured; untriggered in capture |
| 21 | Ambient | Video arrow ring, border width and colour | Border width 0px in white to 15px transparent | 1500ms duration, infinite iterations | ease-out | None | CSS keyframes; free alternative is a pulsing outline via box shadow | Ring is static or removed | CSS measured; untriggered in capture |
| 22 | Accordion style expansion | Slide up and down panels, height and opacity | Collapsed to expanded and back | 1000ms duration, 0ms delay | ease | Content below shifts smoothly | CSS transition; free alternative is a grid-row animation | Instant expand and collapse | CSS measured; untriggered in capture |

Capture summary for the reviewer: forty-two genuine animation events were rendered during load and stepped scrolling. The family counts were seven link colour transitions at 400ms ease, five chevron font-weight transitions at 400ms ease, a large set of 1000ms ease opacity and transform reveals on section blocks, one 600ms ease sticky-header background transition, and four 1000ms hero keyframe runs delayed by 0ms, 200ms, 400ms, and 600ms. No consent banner, loader, spinner, player chrome, or skeleton artefact contributed to that count. The hero entrance easing is the one conflict to note: the stylesheet declares ease for the keyframe run while rendered events reported linear timing, so implement ease and treat the rendered label as a reporting artefact rather than a design intent. Likewise the section reveal transition is declared with duration only, and rendered events confirm the default ease at 1000ms.

## Responsive

- 1800px and above: wide project grid shows four items per row, media blocks 880px tall, and category title lockups stack their two lines vertically with left alignment.
- 1400px and 1200px steps: container and type scale through the standard breakpoints; the 1020px column remains centred with growing side margins.
- 1199px and below: category title lockups stack vertically and align left; two-column rows begin to compress.
- 992px and below: the filled pill button returns to normal flow positioning; columns that were 50/50 move toward full width; the header menu is replaced by the bars toggle.
- 600px and below: project items take 100 percent width with 15px side padding and automatic media height; category titles step to 32px and 26px; section vertical padding reduces from 120px.
- 480px, 375px, and 320px steps: headline steps to 37px, gutters stay at 15px, tap targets stay at least 44px tall, and nothing scrolls horizontally. A rendered mobile pass at 390px wide showed no horizontal overflow and a page height of about eight thousand pixels, which is expected for this long stacked layout.
- Short viewports at 500px height and below: hero content bottom padding tightens so the headline never collides with the header.
- Print: a print stylesheet exists; hide the video, header menu, and footer form, and print text in black on white.

## What does not exist

- No pricing table, no rent figures, no availability search, no map, and no property listing cards with prices on this homepage.
- No testimonial carousel, no logo wall, no statistics counter animation, and no awards strip.
- No chat widget, no cookie banner in the captured render, no newsletter modal on load, and no exit-intent popup. The popup mechanism exists in script for content links, but nothing opens it automatically.
- No dark-mode toggle, no search field in the header, and no breadcrumb trail.
- No parallax scrolling, no scroll-jacking, no horizontal scroll section, and no pinned storytelling sequence. Reveals are simple once-only fades with a 50px rise.
- No second accent colour, no gradient text, and no drop shadows except the popup box shadow of 50px blur in black at eighty percent opacity.
- No real photography, real logo, real address, real phone number, or real email anywhere in the build. Every such element is a labelled fictional placeholder.

## Build

Build a single static page with semantic landmarks: header, main, sections with labelled headings, and footer. Use plain CSS with custom properties for the palette values in section one, and a small script for four behaviours only: adding the visible class when reveal blocks enter the viewport, adding the play class to hero elements on load with the 200ms stagger, toggling the mobile menu and swapping its icon, and the popup open and close fades at 200ms and 400ms. Anchor navigation may use native smooth scrolling with a scroll margin that clears the sticky header, matching the 500ms scripted scroll closely enough that visitors cannot tell the difference. The mailing-list form validates the email shape on the client, shows a success state in #25af25 or an error state in #d2232a, and never sends data anywhere. Images are labelled placeholder blocks with the role names given in the rules; the hero video placeholder is a muted looping inline video element with a poster, or a still placeholder with a subtle slow zoom if no video asset is available, provided the brightness treatment and bottom-anchored headline remain. Keep heading order logical, give every icon an accessible label or hide it from assistive technology, ensure focus states are visible against both white and navy, and make the language switch a real link with a clear label. Do not load any analytics, tag manager, or icon font from a third party; inline the few glyphs needed as simple shapes or text symbols.

## Verify

- Load the page and confirm the hero headline elements rise in sequence with delays of 0ms, 200ms, 400ms, and 600ms, each run lasting 1000ms, over a dimmed looping video placeholder.
- Scroll slowly through the whole page and confirm every section block fades in while rising 50px over 1000ms with ease, exactly once, with no bounce and no repeat on scroll back up.
- Confirm the header pins to the top on scroll and its background settles to solid white over 600ms ease.
- Hover every link, menu item, button, and chevron and confirm 400ms ease transitions to #297fe0 or the #ccd3db menu fill, with no instant snaps.
- Open and close the mobile menu at a narrow width and confirm the icon swap, stacked items, and 600ms item entrances.
- Open a popup from a content link and confirm a 200ms fade in and a 400ms fade out, with the close disc in #01234d.
- Focus the mailing-list field and confirm the floating label moves over 200ms linear; submit an invalid address and a valid address and confirm the red and green states.
- Resize through 1800px, 1199px, 992px, 600px, and 390px widths and confirm the grid, title, and stacking changes described in the responsive section, with no horizontal scrollbar at any width.
- Enable reduced-motion emulation and confirm reveals are instant, the hero shows its poster, and anchor jumps are instant.
- Search the delivered page text for any currency symbol or code, any real place or brand name, and any email address that is not the fictional example address; all three searches must return nothing.
