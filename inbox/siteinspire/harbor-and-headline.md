---
title: Harbor & Headline
sourceUrl: https://godfreydadich.com/
siteType: Agency & Studio
author: tole
tags: editorial, agency, strategy, branding, storytelling
---

# Harbor & Headline

## Role

You are a senior front-end designer and developer building a single-page marketing site for Harbor & Headline, a fictional editorial-first brand studio. You care about typographic hierarchy, generous whitespace, quiet confidence, and motion that feels like a newsroom turning pages rather than a tech demo showing off. Every decision you make should serve clarity: a visitor should understand what the studio does within the first screen, and feel the craft in every hover, reveal, and line break below it.

## Goal

Build a complete, polished, responsive one-page website for Harbor & Headline. The page presents the studio as a team that combines strategy, editorial craft, design, and advertising to help ambitious organisations turn complicated ideas into clear, memorable stories. It must include a fixed header with navigation and search affordance, a large typographic hero with a rotating tagline treatment, a services section with four disciplines, an approach section with three principles, a featured stories section with three article cards, a closing call to action, a newsletter signup, and a footer with three fictional offices and social links. All copy, people, places, and organisations named on the page are fictional and supplied in this specification; use them exactly as written and invent no real-world references.

## Rules

- Use only the fictional copy supplied here. Do not substitute real company names, real people, real publications, or real addresses anywhere on the page.
- Media are labelled placeholder boxes only: flat colour panels with a centred caption describing the intended image or film still. Do not hotlink photographs, do not generate imagery, and do not leave empty grey voids without labels.
- No cookie banner, consent bar, privacy pop-up, chat widget, or newsletter modal. The newsletter is an inline footer section only.
- Motion must follow the measured values in the motion table. Where a timing is marked not recorded, use a tasteful default and do not claim it was measured.
- Respect reduced-motion preferences: disable marquee movement, tagline rotation, and large translations when the visitor prefers reduced motion.
- Keep the palette to the measured colours listed in the palette section. Do not introduce gradients as decoration; flat colour and type carry the design.
- Links that would leave the page point to placeholder destinations on the reserved example domain, for instance https://harbor-headline.example/work, and the contact email is hello@harbor-headline.example.
- Semantic structure first: one h1, logical heading order, labelled form fields, visible focus states, and sufficient contrast on every text/background pairing.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as flat fills and text colours:

- Ink black #000000 — primary text, header wordmark, dark section backgrounds, footer ground.
- Paper white #ffffff — page background, reversed text on ink, card surfaces.
- Signal red #ff2200 — the single accent: hero full-stop, small markers, hover underlines, active states. Use sparingly; one red moment per viewport is enough.
- Warm beige #f6ecd6 — soft section tint behind the approach principles and newsletter panel.
- Muted sage #a2b7b4 — secondary panel tint, placeholder media panels, quiet dividers on light ground.
- Mid grey #767676 — secondary text, captions, dates, meta labels on white.
- Light grey #eeeeee — hairlines, card borders, input backgrounds, placeholder panel edges.

Dark grey text on light ground may step down to a near-black charcoal for body copy where pure black feels harsh, but keep it within the black family above rather than adding new hues. Error and focus states should be clearly distinguishable: use the signal red for form errors and a strong dark outline for keyboard focus.

Type character, described rather than named: headings use a high-contrast editorial serif with sturdy brackets, tight leading, and a slightly condensed feel at display sizes — the voice of a magazine cover, not a billboard. Body and interface text use a clean humanist sans with open apertures and tabular-friendly numerals for dates and office details. Small labels, navigation, and meta text use the sans in medium weight, sentence case, never tracked-out all-caps except for tiny eyebrow labels above section headings, which may be uppercase with modest letter spacing.

Type scale, measured character: the hero headline is fluid, roughly clamp(3.2rem, 2.7vw + 2.1rem, 6rem), set in the serif with line-height near 1.02 and a red full-stop. Section headings sit around 2rem to 2.4rem fluid in the serif. Service titles are about 1.8rem serif. Body copy is 1.3rem to 1.6rem sans with line-height around 1.5, dropping to about 1.2rem for captions and footer text. Eyebrow labels are about 1.2rem sans medium. Corner radius: cards and panels use a soft 0.8rem radius, pills and buttons are fully rounded, inputs are fully rounded, and media placeholders use the same 0.8rem radius as cards. Hairline borders are 1px in light grey.

## Header and navigation

A fixed header sits over the page with a translucent paper-white background and a hairline bottom border that appears after scrolling. Left: the wordmark "Harbor & Headline" in the serif, bold, ink black, with the ampersand in signal red. Centre or right: primary navigation links — Work, Services, Careers, News, About, Contact — in sans medium at about 1.3rem, ink black, with a red underline that grows from the left on hover. Far right: a circular search button with a magnifier glyph; activating it expands a pill-shaped search input from zero width to fill the available header space, light grey ground, fully rounded, with a close button at its end. On narrow screens the navigation collapses behind a menu button that opens a full-height ink-black overlay panel with large serif links in paper white, staggered in, plus the contact email and office cities at the bottom. The header must never overlap hero text awkwardly: give the hero top padding that clears the fixed bar at every breakpoint.

Above the header content, or as the first hero line, place a short rotating tagline: "We make it make sense." rendered as individual words that cycle — each word rises into place from below inside a masked line, holds, then exits upward as the next phrase arrives. Alternate phrases: "We make it make sense.", "Clarity is a strategy.", "Stories with substance." Keep the rotation slow and calm, pause it on hover or focus, and freeze it entirely under reduced motion, showing the first phrase statically.

## Hero

The hero is a full-viewport, paper-white opening dominated by type. Eyebrow label: "Editorial brand studio". Headline, serif, ink black, with the final full-stop in signal red: "Great brands are built on substance. Not noise." Directly beneath, a supporting paragraph in large sans: "We combine strategy, editorial, design, and advertising to help ambitious teams turn big ideas into market momentum." Below the paragraph, two actions: a filled ink-black pill button "See our work" with paper-white text, and a text link "What we do" with a red underline and a small downward arrow. To the right on wide screens, or below on narrow screens, a tall placeholder media panel in muted sage labelled "Placeholder — studio portrait film still, editors at a long table", with a small circular play badge in its corner suggesting a showreel that does not actually play. A thin marquee strip may run along the bottom edge of the hero: repeating "Strategy — Editorial — Design — Advertising —" in serif italic, ink on beige, moving slowly and continuously, duplicated enough times to loop seamlessly. Keep hero whitespace generous; the headline should breathe with at least a full line-height of clear space above and below.

## Services — What we do

Section heading "What we do" with eyebrow "Our services". Four disciplines, each presented as a large row or two-column split panel. On wide screens the section uses a split-hover pattern: a list of the four discipline names on the left in large serif, and a detail panel on the right that swaps content as the visitor hovers or focuses each name; on narrow screens it becomes an accordion or stacked cards where each discipline expands in place. The four disciplines, with fictional copy:

1. Strategy — "Defining the vision". Body: "We untangle complex technologies and uncover fundamental truths, mapping crowded categories and aligning leadership around a clear path forward." Capability chips: Brand positioning; Architecture & naming; Narrative strategy.
2. Editorial — "Crafting the story". Body: "We translate intricate capabilities into compelling narratives that give enterprise leaders a voice of authority and lasting credibility." Chips: Podcasts; Content & storytelling; Documentary & film.
3. Design — "Building the identity". Body: "We create distinctive visual systems, digital platforms, and publications engineered to stand out and scale seamlessly across touchpoints." Chips: Brand identity; Editorial design; Web & digital.
4. Advertising — "Owning the moment". Body: "We turn strategy and storytelling into high-stakes, market-moving creative, ensuring complex ideas reach and resonate with the right audiences." Chips: Integrated campaigns; Launch marketing; Events.

Each detail panel includes a placeholder media box labelled for that discipline, for example "Placeholder — strategy workshop wall, category map in progress". Capability chips are small fully-rounded pills with light grey borders and ink text; on hover they fill ink black with paper-white text. The active discipline name in the list is ink black with a red marker dot; inactive names are mid grey and darken on hover. Transitions between panels are fades with a slight upward drift, never slides that push layout around.

## Approach — Our approach

A warm beige tinted section. Eyebrow "How we work", heading "Our approach". Three principles in a three-column grid on wide screens, stacking on narrow:

- "Newsroom clarity" — "We bring investigative rigour to brand challenges, distilling complex realities into sharp narratives while cutting through internal bias to keep your audience's needs front and centre."
- "Stories that travel" — "We build for an expansive ecosystem, translating campaigns across every medium to turn narrative precision into impact that commands attention."
- "Velocity by design" — "We operate as an agile, integrated studio that eliminates agency bloat, pairing rapid editorial cadence with commercial production to ship high-calibre work quickly."

Each principle is numbered with a large serif numeral in signal red, a serif title, and sans body copy. Cards are paper white with 0.8rem radius and a hairline border, lifting very slightly on hover with a soft shadow. No icons; numerals and type do the work.

## Featured stories

Eyebrow "From the studio", heading "Featured Stories", and a "View all" text link with red underline aligned to the heading's right. Three article cards in a row on wide screens, stacking on narrow. Each card: a placeholder media panel (sage or beige, labelled), a date in mid grey sans, a serif headline, a one-sentence summary, and a "Read article" link. Fictional stories:

1. Date 10.2025. Headline: "The Gift of Slow Time, a short film for a fictional watchmaker". Summary: "How a three-minute documentary about repairing heirloom watches changed the way one collector thinks about his most prized possession." Link label: "Read the story".
2. Date 04.2026. Headline: "Harbor & Headline joins the fictional Northlight Collective". Summary: "The collective deepens its commitment to independent studios and welcomes our team to its creative network." Link label: "Read article".
3. Date 10.2026. Headline: "Mara Ellison named Chief Strategy Officer". Summary: "We have never been more committed to our mission, and we have built a unified leadership team to lead our next chapter, starting with two key appointments." Link label: "Read article".

Card images scale very slightly inside their frames on hover while the headline gains a red underline. Dates use tabular numerals. Keep card heights equal within a row by aligning the read links to the card bottom.

## Closing call to action

An ink-black section, paper-white serif heading: "Ready to lead your category?" Supporting line in sans, light grey: "We bring deep industry understanding and world-class execution to complex problems. Let's talk about your next challenge." One prominent pill button, paper white ground with ink text, labelled "Contact us", linking to https://harbor-headline.example/contact. A single red full-stop or red asterisk motif echoes the hero. Generous vertical padding; this section should feel like a held breath before the footer.

## Newsletter and footer

Newsletter block on beige or paper white: heading "Newsletter Signup", line "Get our quarterly insights on brand building.", and an inline form with two labelled fields — Full name and Email — plus a filled ink pill button "Sign up". Inputs are fully rounded, light grey ground, ink text, about 4rem tall. Beneath the form, small print: "By signing up, you agree to receive the Harbor & Headline newsletter at the email address provided. You can unsubscribe at any time." with a "Privacy Policy" link to https://harbor-headline.example/privacy. Submitting with an empty or malformed email shows an inline error in signal red beneath the field; a valid submission replaces the form with a calm confirmation line, "Thank you — please check your inbox to confirm." No modal, no redirect.

Footer on ink black, paper-white text. Three fictional offices under the heading "Offices", each with city in serif, address in sans, a "Get directions" link, and a phone number for the first office only:

- Port Sable — 120 Lantern Street, Port Sable, PS 94110. Phone +1 (415) 555-0180.
- Kingsbridge — 48 Meridian Avenue, 8th floor, Kingsbridge, KB 10014.
- Alder Bay — 9 Queen's Quay West, Alder Bay, AB M6J 1G8.

A "Connect with us" block: line "Follow Harbor & Headline for our latest work and editorial insights." with text links labelled Professional network, Photo journal, and Microblog pointing to https://harbor-headline.example/social. Bottom row: "A member of the fictional Northlight Collective" on the left and "© 2026 Harbor & Headline" on the right, separated by a hairline in dark grey. Footer links underline in red on hover.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Load / cycle | Rotating tagline word | Rises from translateY(150%) and opacity 0 to rest, masked by line | 600 ms | cubic-bezier(0.4, 0.14, 0.3, 1) |
| Cycle | Rotating tagline word exit | Exits to translateY(-150%) and opacity 0 | 600 ms | cubic-bezier(0.4, 0.14, 0.3, 1) |
| Click search | Header search input | Width expands from 0 to available header width | 400 ms | cubic-bezier(0, 0, 0.3, 1) |
| Continuous | Hero marquee strip | Translates left by one copy width, seamless loop | 30000 ms | linear |
| Hover / focus | Navigation link | Colour shifts; red dot marker fills and moves | 100 ms colour, 200 ms dot | cubic-bezier(0.4, 0.14, 0.3, 1) colour, ease dot |
| Hover | Button and chip fills | Background colour cross-fades | 200 ms | ease |
| Hover | Banner media image | Transform scale inside frame | 300 ms | ease |
| Hover | Story card | Background colour cross-fades | 200 ms | ease |
| Hover | Services panel and title | Panel opacity fades, title colour shifts | 200 ms | ease |
| Scroll into view | Section content reveal | Opacity fade with small upward drift | 400 ms | cubic-bezier(0.85, 0, 0.15, 1) |
| Panel swap | Services detail panel | Cross-fade with merge drift | 450 ms | cubic-bezier(0.85, 0, 0.15, 1) |
| Hover | Text links and meta | Colour transition | 100 ms | cubic-bezier(0.4, 0.14, 0.3, 1) |
| Menu open | Mobile drawer | Transform and opacity enter together | 250 ms | ease |
| Menu toggle | Burger icon | Background colour shifts | 300 ms | ease |
| Scroll | Header border appearance | Hairline fades in after scroll | not recorded | not recorded |

Duration tokens behind the table, for implementation consistency: fast 100 ms, moderate 250 ms, slow 400 ms, long 600 ms. Easing family: enter expressive cubic-bezier(0, 0, 0.3, 1), standard expressive cubic-bezier(0.4, 0.14, 0.3, 1), aggressive cubic-bezier(0.85, 0, 0.15, 1), exit expressive cubic-bezier(0.4, 0.14, 1, 1). Nothing on the page should bounce, spin decoratively, or use spring overshoot; the temperament is editorial and assured.

## Responsive

Breakpoints follow a rem-based scale: small at 36rem, medium at 48rem, large at 62rem, extra-large at 75rem, and a widest tier near 90rem. The services split-hover grid becomes two columns at the extra-large tier; below that, disciplines stack as expanding rows. Featured stories go three columns at large, one column below medium. Approach principles go three columns at large, stacking below medium. The hero headline scales fluidly with viewport width between its clamp bounds, and the hero media panel moves below the copy on narrow screens. Header navigation collapses to a menu button below the large tier. Touch targets stay at least 44px tall, hover-only effects have focus and tap equivalents, and the marquee and tagline respect reduced-motion settings at every size. Layout was specified from desktop and mobile captures; intermediate widths should interpolate the same rules rather than inventing new layouts, and any behaviour not described here at a given width is not recorded rather than assumed.

## What does not exist

There is no pricing table, no client logo wall, no testimonial carousel, no team directory grid, no blog index beyond the three featured stories, no case-study detail page, no video player that actually plays, no live search results, no account or login, no shopping or checkout, and no cookie or consent banner of any kind. The search input expands and accepts text but returns no results in this build. Buttons that suggest playback are decorative badges on placeholder panels. Do not add any of these elements, however conventional they may seem for an agency site.

## Build

Build as a single self-contained page with semantic HTML, modern CSS custom properties for the palette, duration, and easing tokens above, and a small amount of vanilla JavaScript for the tagline rotation, search expansion, services panel swapping, mobile menu, scroll reveals via IntersectionObserver, and newsletter validation. No frameworks are required; if one is used, the rendered result must match this specification exactly. Placeholder media are divs with flat sage or beige fills, centred caption text in mid grey sans, and the 0.8rem radius. Keep total page weight light, fonts limited to one serif and one sans family with two weights each, and ensure the page works with JavaScript disabled except for rotation, panel swapping, and menu behaviour, which should degrade to fully visible stacked content.

## Verify

Check, in order: the hero headline, red full-stop, and tagline are visible without scrolling on desktop and mobile; the header search expands and collapses smoothly and is keyboard reachable; each of the four services swaps its detail panel on hover, focus, and tap; the three approach cards and three story cards align in rows on desktop and stack cleanly on mobile; the newsletter rejects an empty email with a red inline error and accepts a valid one with the confirmation line; the footer offices, directions links, and copyright row render in paper white on ink; no real-world brand, person, place, or publication name appears anywhere; every external-looking link points to the reserved example domain and the only email address uses that domain; reduced-motion emulation stops the marquee and tagline; and the page has no horizontal scrollbar at 390px or 1440px widths.
