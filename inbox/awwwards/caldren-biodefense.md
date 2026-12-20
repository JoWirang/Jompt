---
title: Caldren Biodefense
sourceUrl: https://www.hadrian.org/
siteType: Health & Wellness
author: tole
tags: biodefense, nonprofit, scroll-story, dark-landing, tabs
---

# Caldren Biodefense

## Role

You are a front-end developer building the site of Caldren Biodefense, a fictional non-profit organisation defending against machine-enabled biological threats. Build two pages: a long homepage and a Team page. The homepage runs in this order: a fixed top navigation, a full-bleed photographic hero with one centred headline, a two-column intro statement, tall eyebrow-led sections ("WHO WE ARE", "OUR MISSION", "THE SITUATION"), a pale "WHAT WE DO" capabilities sequence that shows one capability at a time as the reader scrolls, a pale "WHO WE DEFEND" section with a vertical tab list beside a large changing paragraph, a "LATEST" heading block, a centred closing call to action, and a multi-column dark footer. The Team page carries a heading, one intro statement, a grid of eight team cards, and a careers invitation above the same footer. Every photograph is a labelled placeholder box in flat tones; no real photo, logo artwork, video, or audio is loaded. There is no login, no signup, no pricing, and no form anywhere in the build.

## Goal

The page should feel grave, sparse, and institutional — a quiet briefing document rather than a sales pitch. Black and white dominate, broken by one long pale mint-cream passage where the capabilities and the defended audiences live, and by a single warm photographic hero. Sections are tall with large empty gaps, so each statement arrives alone; content feels pinned and scroll-driven, one idea at a time. Type does the expressive work: very large bold slightly condensed headlines, a tall narrow serif for body statements, and small capital labels marking each chapter. Motion is slow and deliberate — headline lines unmasking by clip, panels settling over a few hundred milliseconds, link labels rolling upward with a long skew settle, tabs deepening in colour — never bouncy, never decorative.

## Rules

- Use only the fictional name, headings, and copy in this prompt. Invent no further people, metrics, funders, partners, articles, or contact details beyond the single example email in the footer.
- Keep the palette to the six measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first, then measured stylesheet values. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, delay, or easing.
- Two homepage sections were recorded as eyebrows only, with no body text captured. Render "WHO WE ARE" and "OUR MISSION" as eyebrow-led tall sections with generous empty space and no invented copy.
- Only two capability panels were captured in full. The third capability slot is a labelled placeholder reading "Third capability: not recorded" with no invented title, layer label, or body text.
- Only two paired lines of "THE SITUATION" were captured. Show exactly those two pairs; do not complete the set.
- No article titles or dates were captured under "LATEST". Show the heading and its link only, with no invented article list.
- No banner, consent prompt, popup, chat widget, login, signup, donation form, or checkout exists in this build.
- Placeholder boxes carry centred labels at partial opacity describing what would sit there, for example "Hero photograph: city street at sunset, lone figure walking away". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A small measured palette carries the whole site:

- `#01433a` — deep teal-green, the darkest saturated tone: sigil marks, active-tab brackets, and deep accents on pale sections.
- `#040505` — near-black, the principal dark ground for the hero surround, dark sections, and footer.
- `#111414` — soft black, raised panels and card grounds on dark sections.
- `#1f2626` — dark slate-green, borders and secondary surfaces on dark sections.
- `#728784` — muted sage grey, secondary text, dotted rules, and inactive tab labels.
- `#E1EDEA` — pale mint-cream, the ground of the "WHAT WE DO" and "WHO WE DEFEND" passage and light text on dark.

Everything else is a colour word, never a further hex value. The hero photograph placeholder is warm sunset orange over dark grey with a pale sky, described in words only. Body text is white on near-black and black on pale mint-cream; secondary text is pale grey on dark and sage grey on pale. Sections alternate dark, white, and pale mint-cream in long tall bands with large empty gaps between statements.

Type works in three voices. The display voice is a large bold slightly condensed sans-serif with tight letter spacing, used very large for the hero headline and large for section headings. The statement voice is a tall narrow serif at large size for the intro statement, capability descriptions, and the "WHO WE DEFEND" paragraph. The label voice is a small uppercase sans-serif with wide letter spacing for eyebrows, layer labels, navigation, tabs, and footer labels; a monospace label variant may carry the footer sigil names. Geometry is mostly square and institutional: hairline and dotted rules, square corner brackets marking the active tab, and little or no corner rounding.

## Navigation

A fixed header sits at the top of every page. On the left is the wordmark "CALDREN" in bold capital sans-serif. On the right, in order, are the links "About", "Team", "Journal", and "Work with us". Only "Team" leads anywhere in this build, to the Team page; the other three are inert text links whose destinations were not recorded. As the reader scrolls, the header translates and changes height over 475 ms while its pale ground panel slides with it, both on the same easing in §8A, so the bar compacts rather than vanishing. Hovering one navigation link dims its siblings toward half opacity over 250 ms while the hovered link stays at full strength. Link labels use the rolling treatment described in §8A: the label slides up and a duplicate rises beneath it, settling out of a slight skew over a long 1925 ms tail. At narrow width the links give way to a two-bar menu button whose bars morph as timed in §8A; the opened menu itself was not recorded, so it is a plain full-width list of the same four links.

## Hero

The hero is a full-bleed photographic placeholder filling the first viewport: a city street at sunset in warm orange and dark grey under a pale sky, one lone figure walking away from camera, labelled at partial opacity "Hero photograph: city street at sunset, lone figure walking away". Centred over it, in very large bold white condensed sans-serif, stands the headline "Machine-Aware Biodefense", set over two or three centred lines. On first load the page is briefly solid black before the photograph and headline arrive. The headline lines unmask one after another by clip-path, each over 975 ms with delays of 0 ms, 125 ms, and 250 ms, as timed in §8A. No button, subheading, or scroll cue accompanies the hero; the statement below it does the explaining.

## Intro statement

Beneath the hero, on a dark ground, a two-column statement opens the argument: a small capital eyebrow in the left column and a large serif statement in the right. The statement reads: "We are building an immune system for an age of thinking machines." Beneath it, a smaller supporting line reads: "Caldren uses machine intelligence to find biological threats before they cause harm, and to build defences that act with comparable speed and precision." The section is tall, with long empty space around the text, and its narrow text column settles into place over 450 ms as it enters view, as timed in §8A.

## WHO WE ARE and OUR MISSION

Two tall eyebrow-led sections follow in sequence, each marked only by its small capital label: "WHO WE ARE", then "OUR MISSION". No body text for either section was captured in the source observation, so each is rendered as its eyebrow over generous empty space on alternating dark and white grounds, with no invented statement, statistic, or image. Their height and emptiness are part of the rhythm: the reader scrolls through quiet chapters before the argument sharpens.

## THE SITUATION

This section opens with the eyebrow "THE SITUATION" and the label "NEW CAPABILITIES". A large serif statement reads: "There is more to fear now than before. New tools make it easier to harm, harder to detect, and faster to spread." Beneath it stand two captured pairs of small capital lines, each pair setting a promise against its shadow: "GENOMES READ AT SCALE" against "OUTBREAKS PREVENTED", and "PROTEINS DESIGNED" against "EPIDEMICS FORECAST". The full set of pairs was not captured, so exactly these two pairs appear, spaced far apart in the tall section, with dotted hairline rules between them that draw in over 450 ms as recorded in §8A.

## WHAT WE DO — Our Capabilities

The page turns pale here: a long mint-cream passage opens with the eyebrow "WHAT WE DO" and the heading "Our Capabilities" in large bold black type. The sequence is scroll-driven and pinned in feel: one capability is visible at a time, and scrolling swaps the panel for the next. Each capability panel is a narrow column — a title, a small capital layer label, a serif paragraph, and an explore link with a small arrow — settling over 450 ms as it takes the stage, as timed in §8A. The two captured capabilities are:

- "Threat Mapping" — layer label "THE ANTICIPATION LAYER" — "We model attacks before they happen. We use large language models, formal methods, and expert knowledge to define how machine intelligence could be used to create biological threats — and use these same techniques to understand what defences are needed." — link "EXPLORE THREAT MAPPING".
- "Protective Systems" — layer label "THE FIELD LAYER" — "We build safety into the real world. We design protective systems — sensors, filters, and infrastructure — to deploy in homes, hospitals, schools, offices, and field settings. We work with government, industry, and philanthropy to deploy the right defences in the right places." — link "EXPLORE PROTECTIVE SYSTEMS".

A third capability follows in the sequence, but its title, layer label, body, and link were not captured. It renders as a same-sized placeholder panel labelled "Third capability: not recorded", holding the scroll rhythm without invented content. The explore links are inert; hovering one nudges its arrow sideways over 300 ms after a 75 ms delay, as timed in §8A.

## WHO WE DEFEND

Still on the pale mint-cream ground, this section opens with the eyebrow "WHO WE DEFEND". On the left stands a vertical tab list of three labels — "Nations", "Sectors", "Households" — in medium sans-serif, resting at roughly two-thirds black strength. On the right, a large serif paragraph changes with the active tab. Clicking a tab marks it active with square corner brackets at its corners and fades the new paragraph in from pale grey to black; hovering a tab deepens its colour to full black over 250 ms, the same shift that marks the active state. The three paragraphs are:

- Nations: "Governments are on the front line of the biodefence challenge — but few have the technology or expertise to meet it."
- Sectors: "Industries of all kinds — healthcare, agriculture, biotech, manufacturing — rely on our shared biological infrastructure. They need defences that match their needs, their threat models, and their operational constraints."
- Households: "Every individual has a right to be safe from biological threats — whether in their home, school, or workplace."

## LATEST

Back on a light ground, the eyebrow "LATEST" sits above the heading "The latest from Caldren" in large bold type, with a quiet "Read More" link carrying the rolling-label treatment. No article titles, dates, or summaries were captured, so the section is the heading and link over empty space only; no article cards, thumbnails, or invented headlines appear.

## Closing call to action

A centred closing block on a dark ground carries two lines: a small capital label "Work with us" and, beneath it in large bold type, "Let us build that immune system together." The label is an inert link; no form, address field, or booking step follows it. Its hover behaviour was not separately recorded beyond the general rolling-label treatment, so it rests otherwise unchanged under the pointer.

## Footer

The footer is a multi-column dark band on the near-black ground. Three sigil labels in small capital monospace stand as column heads: "Threat Watch", "Response Command", and "Field Protection". The link columns carry "Contact", "Network", and "Social" in one group and "Legal", "Privacy Policy", and "Terms of Service" in another, all inert text. The example contact "hello@caldren.example" appears in small sage-grey text. Along the bottom runs "© 2026 CALDREN BIODEFENSE" on one side and the fictional home city "Port Anselm" on the other, in small capital labels. No newsletter field, social icons, or further small print accompany the footer.

## Team page

The Team page keeps the same fixed header and footer. It opens with the heading "Who We Are" in large bold type, followed by one serif intro statement: "We are a team of scientists, engineers, and policy experts, united by one mission: protect humanity from the existential threat of machine-enabled bioweapons." Beneath the heading "Meet the team" stands a grid of eight cards, each a placeholder portrait box in flat tones with a centred label, a name, and a role:

- "Mara J. — Chief Executive Officer"
- "Tomas E. — Chief Technology Officer"
- "Priya H. — VP, Engineering"
- "Kenji K. — Head of Research"
- "Alba W. — VP, Operations"
- "Ruth A. — VP, Policy"
- "Dr. S. M. — Director, Threat Mapping"
- "Ivo K. — VP, Product"

The page closes with the invitation "Want to join us?" and an inert "Explore Careers" link with the rolling-label treatment, above the shared footer.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 172 animations started; on mobile, 31 started. The signature easing is a strong in-out curve, cubic-bezier(0.85, 0, 0.15, 1), carrying the header, tabs, link rolls, and panel reveals. The hero headline unmasks by clip-path over 975 ms in three staggered lines at both sizes. Narrow text panels settle over 450 ms with cubic-bezier(0.4, 0, 0.2, 1) throughout the scroll, at both sizes. The longest motion is the rolling link label's duplicate settling out of skew over 1925 ms with cubic-bezier(0.19, 1, 0.22, 1). Fractional durations in the raw capture are interrupted reversals of these same transitions and are not separate timings.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Load black flash | Load | Whole page, then hero | Page is briefly solid black before the hero photograph and headline arrive | not recorded | not recorded | not recorded | not recorded |
| Headline unmask | Load | Hero headline lines | Three lines reveal by clip-path in sequence | 975 ms | 0 ms, 125 ms, 250 ms | cubic-bezier(0.85, 0, 0.15, 1) | not recorded |
| Panel settle | Scroll into viewport | Narrow text columns, capability panels | Column settles into place as it enters view | 450 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Panel settle, wide | Scroll into viewport | Wider statement blocks | Block settles, the second of a pair slightly delayed | 500 ms | 0 ms; 120 ms | cubic-bezier(0.85, 0, 0.15, 1) | not recorded |
| Overlay and rule draw | Scroll into viewport | Section overlay, dotted hairline, corner arrow | Overlay, dotted rule, and arrow settle together | 450 ms | 0 ms | cubic-bezier(0.85, 0, 0.15, 1) | not recorded |
| Header compact | Scroll | Fixed header and its ground panel | Header translates and changes height; ground panel slides with it | 475 ms | 0 ms | cubic-bezier(0.85, 0, 0.15, 1) | not recorded |
| Nav sibling dim | Hover | Navigation links | Non-hovered links dim toward half opacity; hovered link stays full | 250 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Link label roll | Hover | Rolling link labels | Label slides up out of view as its duplicate rises beneath | 575 ms | 0 ms | cubic-bezier(0.85, 0, 0.15, 1) | not recorded |
| Link duplicate skew settle | Hover | Duplicate label beneath rolling links | Duplicate settles from a slight skew to upright on a long tail | 1925 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | not recorded |
| Tab colour deepen | Hover or active | "WHO WE DEFEND" tab labels | Label colour deepens from two-thirds black to full black | 250 ms | 0 ms | cubic-bezier(0.85, 0, 0.15, 1) | not recorded |
| Tab switch | Click | Active tab and paragraph | Active tab gains square corner brackets; paragraph fades from pale grey to black | not recorded | not recorded | not recorded | not recorded |
| Capability swap | Scroll | Capability panels | One capability at a time; scrolling swaps the panel, tied to scroll position | not recorded | not recorded | not recorded | not recorded |
| Explore arrow nudge | Hover | Arrow icon in explore links | Arrow nudges sideways after a short delay, returns without delay on leave | 300 ms | 75 ms in; 0 ms out | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Menu icon morph | Click, narrow width | Two-bar menu button | Bars translate and rotate into a cross; middle bar width collapses | 675 ms bars; 525 ms width | 0 ms | cubic-bezier(0.85, 0, 0.15, 1) | not recorded |
| Closing label hover | Hover | "Work with us" label | No change recorded beyond the general rolling-label treatment | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the hero renders immediately in its final state with no black flash, headline lines stand unmasked, panels and rules arrive settled, the header holds one height, link labels swap instantly without roll or skew, and tab switches change paragraph and brackets at once.

## Responsive

Responsive behaviour was captured at two sizes only, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The same animation families run at both sizes: the 975 ms headline unmask with its 125 ms stagger steps, the 450 ms panel settles, the 500 ms statement settles, and the 450 ms overlay and rule draws all started at the narrow size with identical durations and easings, and the page is comparably tall at both. Two differences are recorded. At narrow width the navigation links give way to a two-bar menu button whose bars morph over 675 ms with a 525 ms width collapse when clicked, and the header translates over 475 ms without the recorded height change seen at wide width. Hover-only motion — tab colour deepening, nav sibling dimming, link label rolls — does not occur at the narrow size. The narrow layout itself was not visually verified beyond this animation evidence, so the stacking that follows is a build adaptation, not a claimed replica: at narrow width the hero headline wraps over more lines while staying centred, the intro statement stacks eyebrow above statement, capability panels run full-width one at a time in reading order, the "WHO WE DEFEND" tabs stack above their paragraph keeping click-to-switch and the corner brackets, the team grid becomes one card per row, and the footer columns stack above the copyright line. Nothing exists at one size that is absent at the other.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every photograph and portrait is a labelled placeholder box in flat tones.
- No login, signup, donation form, checkout, pricing page, or documentation page; "About", "Journal", "Work with us", the explore links, and the footer links are inert text.
- No body copy under "WHO WE ARE" or "OUR MISSION", no third capability content beyond its labelled placeholder, no further "THE SITUATION" pairs beyond the two given, and no article list under "LATEST".
- No prices, metrics, testimonials, funder logos, or named partners.
- No recorded hover effect on the closing "Work with us" label beyond the rolling-label treatment, and no auto-advance of the capability sequence; it moves with scroll only.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build two pages — the long homepage and the Team page — sharing the fixed header and dark footer. Use the six measured hex values exactly as given and colour words for everything else. Set headlines in a large bold slightly condensed sans-serif with tight letter spacing, statements and paragraphs in a tall narrow serif, and eyebrows, labels, navigation, and tabs in small uppercase letter-spaced sans-serif with a monospace variant for footer sigils. Render the hero photograph and team portraits as labelled placeholder boxes, keep the two eyebrow-only sections empty of invented copy, the third capability as its labelled placeholder, and "LATEST" as heading and link only. Implement only the recorded motion: the brief black load flash, the 975 ms clip-path headline unmask staggered by 125 ms, 450 ms panel settles and rule draws, 500 ms statement settles, the 475 ms header compaction on scroll, 250 ms nav sibling dimming and tab colour deepening, the 575 ms link label roll with its 1925 ms skew settle, click-to-switch defend tabs with corner brackets, the scroll-tied capability swap, the 300 ms explore-arrow nudge after 75 ms, and at narrow width the 675 ms menu-icon morph with 525 ms width collapse. Honour reduced motion by rendering everything settled with no flash, roll, or skew.

## Verify

Check that the header carries the "CALDREN" wordmark and the four links in order, compacts over 475 ms on scroll, and dims non-hovered links over 250 ms; that the page opens briefly black before the hero placeholder and the headline "Machine-Aware Biodefense" unmask line by line over 975 ms with 125 ms stagger steps; that the intro statement and supporting line follow in two columns; that "WHO WE ARE" and "OUR MISSION" stand as eyebrows over empty tall sections; that "THE SITUATION" shows its statement and exactly the two given pairs; that the pale capabilities passage shows "Threat Mapping", then "Protective Systems", then the labelled third placeholder, one at a time on scroll, with explore arrows nudging over 300 ms after 75 ms; that "WHO WE DEFEND" switches its paragraph by clicking "Nations", "Sectors", and "Households", marking the active tab with corner brackets and deepening tab colour over 250 ms on hover; that "LATEST" shows heading and "Read More" only; that the closing block and footer carry exactly their given copy including the example contact and "Port Anselm"; and that the Team page shows its statement, eight named cards, and careers invitation. Hover a rolling link and confirm the 575 ms label roll with the duplicate settling out of skew over 1925 ms. At a narrow width, confirm the menu button morphs over 675 ms, the same headline and panel timings run, and everything stacks in reading order. Confirm no banner, form, price, invented copy, or extra hex colour appears anywhere.
