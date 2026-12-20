---
title: Hearthwell Home Heating
sourceUrl: https://www.backedbyample.com/
siteType: Business & Services
author: tole
tags: heat-pump, home-energy, cream-editorial, pill-navigation, count-up-stats
---

# Hearthwell Home Heating

## Role

You are a front-end developer building the marketing website of Hearthwell, a fictional home-heating service that helps householders swap an ageing gas boiler for an air-source heat pump, with the grant paperwork, the installation, and the aftercare handled for them. The build is one long homepage plus one clearly separated secondary view, "Replacing your boiler with a heat pump", reached from a card on the homepage and rendered after the footer in the same file with an anchor link back. The homepage opens under a white pill-shaped sticky header on a pale cream ground, with a large illustrated house and outdoor heat-pump unit beside a two-line headline. Below it, three statistics count up from zero, a numbered four-step "how it works" row explains the journey, a row of trusted energy names sits as plain text, a savings band puts three money figures side by side, a card grid covers four kinds of household, a four-item reassurance list explains why to choose the service, a partners band invites trade partners in, a "where next" card grid routes five audiences, and a large dark green closing band with a rounded-corner house photograph ends the page above a dark green footer. The tone throughout is plain, friendly, and unpushy: no jargon, no hard sell, honest advice, fixed prices agreed up front. There is no shop, no checkout, no quote form, and no booking flow in this build, because none of those were observed; every call to action is presentational.

## Goal

The site should feel like a warm kitchen on a cold morning: pale cream and white bands alternating down the page, dark brown-grey headlines set large and light in a rounded sans-serif, a bright orange used sparingly for the header toggle and highlights, a teal-green accent inside the hero illustration, and a deep dark green reserved for the closing band and footer so the page lands somewhere calm and confident. Everything is rounded — the pill header, the cards, the photograph corners, the buttons — and the spacing is generous, so the page reads as spacious and domestic rather than technical. Numbers do the persuading: an efficiency multiple, a grant figure, and a percentage of free guidance count up from zero as they scroll into view, and the savings band repeats the money story in three large figures. Motion is soft and unhurried. Text arrives as small spans that fade in while rising about twenty pixels, staggered a few hundredths of a second apart, over a long gentle ease; whole panels fade in over the same duration; hover states on cards and links settle in a fifth of a second with a small shadow and transform shift. Nothing bounces for attention, nothing spins, and every element comes to rest in a still, fully readable final state. All illustration and photography are labelled placeholder boxes; no real media is loaded.

## Rules

- Use only the fictional company name, navigation labels, copy, partner names, and figures written in this prompt. Invent no further sections, testimonials, prices, savings claims, partners, accreditations, or contact details.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other tone — white, dark green, mid grey — is set as a named colour word or mixed from the measured colours at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The header navigation labels and every call to action are presentational: they may show the hover motion the motion table records, but they submit nothing, open nothing, and navigate nowhere, because no destination or flow beyond them was observed. The single working link is the "Replacing your boiler" card, which anchors to the secondary view rendered after the footer.
- The small orange toggle beside "Get started" in the header is rendered visually only. Its function was not observed, so it switches nothing and is not labelled as a control.
- Partner names are rendered as text only. Do not invent logo artwork for them.
- The secondary view renders its observed headings and calls to action only. Its hero copy is labelled as page-text-only, not screenshot-verified, and no body copy is invented for its three heading blocks.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: illustration — house exterior with outdoor heat-pump unit, teal and orange on pale cream".
- Respect reduced-motion preferences: under reduced motion the span fade-and-rise, panel fades, count-up, and hover transitions are all skipped, statistics show their final values immediately, and every element rests settled and fully opaque.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values. The measurements did not verify each colour's exact role, so the roles below are the build assignment, matched to the tones observed on screen — pale cream grounds, bright orange highlights, a teal illustration accent, and near-black brown headline text:

- Bright orange #e55204: the header toggle, small highlights, and the warm accent inside the hero illustration placeholder.
- Pale cream #f3e6d0: the main alternating page band behind the hero and every second section.
- Lighter cream #f8ecda: the softer cream used for card faces and inset panels on the cream bands.
- Teal #32c6ad: the cool accent inside the hero illustration placeholder and small graphic details.
- Dark brown #1e0d01: headline and body text on cream and white.
- Off-white #fafafa: the alternating white band and the face of the pill header.

Colour beyond these values is described in words only: white for the pill header's brightest face where it lifts off the cream, dark green for the closing band and the footer band, and mid grey for hairline dividers and secondary captions. The dark green was observed on screen but no measured hex for it is available, so it stays a named colour word and is never written as a hex value.

Type is described by character only; no proprietary font names are used. Headlines are a large, light-weight, rounded sans-serif, set big with tight leading and generous space around them, in dark brown on cream or white and in cream on the dark green closing band. Body copy is a regular humanist sans-serif at a comfortable reading size. Eyebrow labels above section headings are small capital sans-serif with wide letter-spacing. Statistic figures are the headline face at a very large size, so the count-up reads as the loudest element in its band. Buttons and navigation labels are the body face at a small-to-regular size, sentence case except for one all-caps "FIND OUT MORE" link in the trusted-by band.

## §2 Header

A white pill-shaped sticky header floats at the top of the page with a small margin from the viewport edges, staying in place while the page scrolls beneath it. On the left sits the wordmark "Hearthwell" in dark brown. Across the middle and right, in order, are the navigation labels "Homeowners", "For Partners", "Installers", and "About Us", then a small bright orange toggle switch, then the label "Get started". The toggle is a small rounded track with a knob, drawn in the measured orange, sitting immediately to the left of "Get started"; it is decorative in this build and switches nothing. The header face is off-white, its text dark brown, and it casts a very soft shadow where it lifts off the cream ground. No other header behaviour was observed: there is no shrinking state, no colour change on scroll, and no mega-menu. On narrow screens the pill remains, but how the labels collapse was not verified; see the Responsive section for the honest limits and the stacking this build uses instead.

## §3 Hero

The hero sits on the pale cream band directly under the pill header and is built in two parts: a large illustration of a house exterior with an outdoor heat-pump unit beside it, in teal and orange on pale cream, occupying the left or top of the band, and the headline block beside or below it. The illustration is a labelled placeholder box reading "Placeholder: illustration — house exterior with outdoor heat-pump unit, teal and orange on pale cream", filled with the lighter cream and outlined so its extent is clear. The headline is two lines, "Warmer homes," over "lower bills", set very large and light in dark brown. Beneath it, one sentence of supporting copy: "We help you replace your gas boiler with a heat pump — making it cheaper, simpler and easier than ever." Two calls to action follow: "See how it works" and "Book a free consultation", rendered as rounded buttons, one filled and one outlined, both presentational. On first load the hero area is briefly blank pale cream, then the headline and illustration fade in from pale to full; the rendered timing for that arrival is in the motion table. No other hero copy, badge, rating, or scroll cue was observed.

## §4 Statistics

Directly below the hero, on the alternating band, a three-column row of statistics. Each statistic is a very large figure over a short label, in order: "4x" with the label "more efficient than a gas boiler", "£6,800+" with the label "in grants available", and "100%" with the label "free expert guidance". The figures are dark brown, the labels smaller and quieter beneath them. When the row scrolls into view, the three figures count up from zero — starting at "0x", "£0+", and "0%" and passing through mid-count states such as "2x", "£3,350+", and "49%" — before settling on their final values. The count-up itself was observed; its duration was not measured, so the motion table marks it not recorded and the build must not invent a timing claim for it beyond making the count visible and settling on the exact final figures. Under reduced motion the final figures show immediately with no counting.

## §5 How it works

An eyebrow label reads "The Hearthwell way" above the heading "How Hearthwell works". Below, a numbered four-column step row, each column carrying a large step number, a short bold step title, and one line of explanation. Step 1: "Get your free heat pump quote" — "Answer a few questions about your home". Step 2: "Choose the right system for your home" — "We'll recommend the best heat pump for your home, and transparent fixed pricing". Step 3: "Get your free consultation" — "A friendly expert walks you through your quote, your savings and your install". Step 4: "We handle everything" — "From install to grants to aftercare, we take care of it all". Beneath the row, a single call to action repeats the first step's wording: "Get your free heat pump quote". The four columns are evenly spaced on the band with generous gutters; the numbers are set in the headline face so the sequence reads at a glance. No icons were recorded for the steps, so none are invented; the numbers carry the row.

## §6 Trusted by

A quiet band headed "Trusted by leading names in energy". Beneath the heading, five fictional energy names are set as plain text in a single row, evenly spaced, in dark brown at a modest size: "Northgate Gas", "Gridline Networks", "Harbour Energy", "Caldera Heating", and "Aireon Systems". No logo artwork is drawn for any of them; the names alone carry the band, exactly as observed. Below or beside the row sits one small all-caps link, "FIND OUT MORE", presentational like every other link. The band is deliberately the quietest on the page — no cards, no borders, no ratings — so the names read as a calm row of reassurance between the steps and the savings figures.

## §7 Savings

An eyebrow label reads "Your home, your way" above the heading "Savings you can feel", followed by one intro line: "We help you keep more of your money with smarter, greener heating." Below, three money figures stand side by side, each a large figure with a small label: "Save up to" over "£2,100" over "per year on energy bills"; "£6,800" over "government grants available"; and "0%" over "finance options available". A single call to action follows: "Find out how much you could save". The three figures were recorded verbatim, but they were not all visible together in a single screenshot during observation, so their joint on-screen layout is presented here as the natural three-across row the page structure implies rather than as a screenshot-verified arrangement; that limit is stated honestly rather than smoothed over. The figures themselves are exact and must not be altered.

## §8 Real homes

The heading reads "Real homes, real savings" with the subheading "Explore your heat pump journey" beneath it. Below is a card grid of four text cards, each a rounded lighter-cream face with a short title: "Replacing your boiler", "Moving to a new home", "For landlords", and "For developers". No card photography was recorded, so the cards are text only, with no invented imagery, addresses, or savings stories attached to them. The first card, "Replacing your boiler", is the one working link on the page: it anchors down to the secondary view rendered after the footer. The other three cards are presentational. Cards lift very slightly on hover with the short shadow-and-transform transition recorded in the motion table; nothing else about their hover state was observed.

## §9 Why choose Hearthwell

An eyebrow label reads "The Hearthwell difference" above the heading "Why choose Hearthwell", followed by the intro line: "We make switching easy — no pushy sales, no jargon, just honest advice and a team that cares." Below, four reassurance items, each a short bold title over one sentence: "No jargon, ever" — "We explain everything in plain English — no confusing terms or hidden fees."; "Fixed prices" — "One price, agreed up front. No surprise costs or extras."; "5-year warranty" — "Every installation backed by our 5-year warranty for peace of mind."; "Expert support" — "Our team is here before, during and after your install." A single call to action closes the section: "Explore how we help". The four items sit in a two-by-two or four-across arrangement on the alternating band with the same generous gutters as the step row; no icons were recorded for them, so the titles and sentences carry the section alone.

## §10 Partners

A short band headed "Backed by the best", with one line of copy beneath it: "We work with the country's leading energy companies and installers." A single call to action follows: "Become a partner". The band is brief by design — heading, sentence, button — acting as a breath between the reassurance list and the routing grid below. No partner logos, partner counts, commission figures, or application form were observed in this band, so none are added.

## §11 Where next

The heading reads "Where next?" with the intro line "Not sure where to start? Pick your path and we'll guide you from there." Below is a card grid of five routing cards, each a rounded face with a title and, for the first four, a short strapline: "Homeowners" — "Start your heat pump journey"; "For Partners" — "Grow with Hearthwell"; "Installers" — "Join our installer network"; "About Us" — "Our mission and team"; and "Get started", which carries no strapline. All five cards are presentational; their destinations were not observed. The grid closes the main content before the dark green closing band, so the last decision the page asks for is simply which audience the visitor belongs to.

## §12 Closing and footer

The closing is a large dark green band, described in words only because no measured hex for the green is available. Inside it, a rounded-corner photograph of a house is represented by a labelled placeholder box reading "Placeholder: photograph — house exterior at dusk, warm windows, rounded corners". The headline reads "The planet's future starts at home", set large and light in cream. Three calls to action follow: "Get started today", "See how it works", and "Book a free consultation", the first filled and the others outlined against the green. Directly beneath, the footer continues the same dark green band. Its copy is minimal: the line "Made with ♥ in Britain" on one side, and the three small links "Terms", "Privacy", and "Cookies" on the other. No address, company number, social icons, newsletter field, or sitemap columns were observed in the footer, so none are invented; the footer stays as spare as it was found.

## §13 Secondary view: replacing your boiler

After the footer, clearly separated from the homepage, sits the secondary view reached from the "Replacing your boiler" card, titled "Replacing your boiler with a heat pump". Its hero area carries an eyebrow label "A seamless journey", the heading "How replacing your boiler works", and the call to action "Get your free quote". This hero copy is labelled in the build as page-text-only, not screenshot-verified: during observation the text was present in the page but not visible in the screenshot, pale on pale or still fading in when captured, so its exact on-screen styling is not claimed. Below the hero, three heading blocks appear in order — "Your old boiler, upgraded", "Why a heat pump?", and "The process" — rendered as headings only, because no body copy, step list, or figures were recorded for them and none may be invented. The view closes by repeating the call to action "Get your free quote". An anchor link returns the visitor to the homepage card grid. Nothing else belongs in this view.

## §8A Motion Table

Rendered timings were captured at desktop and mobile sizes and agree closely; the table gives the shared values and notes where the two viewports differed. Text-span arrivals dominate: dozens of small spans fade from near-zero opacity to full while rising about twenty pixels, staggered in twenty-millisecond steps. Panel fades share the same long duration. Hover transitions are short. The statistics count-up and the header toggle have no measured timing and are marked not recorded.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Notes |
|---|---|---|---|---|---|---|
| Load / scroll into view | Headline and body text spans | Fade from opacity ~0 to 1 while rising ~20px to rest | 900 | 0–120, staggered in 20ms steps | cubic-bezier(0.44, 0, 0.13, 0.96) | The dominant arrival; 27 rendered events per viewport |
| Load | Hero illustration / container panels | Fade from opacity ~0 to 1, no travel | 900 | 0 or 200 | cubic-bezier(0.44, 0, 0.56, 1) | Hero area briefly blank cream, then fades in |
| Scroll into view | Section panels and blocks | Fade from opacity ~0 to 1 with a ~10px rise | 650–900 | 0 | Soft ease-out; one 650ms panel used a sampled spring-like curve | Exact per-section mapping not established |
| Scroll into view | Three statistics | Count up from zero to final values | not recorded | not recorded | not recorded | Mid-count states observed; no measured duration |
| Hover | Cards and linked blocks | Small transform shift with box-shadow change | 200 | 0 | ease | Rendered as paired transform and box-shadow transitions |
| Hover | Navigation and button links | Variant swap settling to rest | 200 | 0 | cubic-bezier(0.44, 0, 0.31, 0.96) | No visible change was observed on two checked labels in manual hover rounds; keep any change subtle |
| Hover | One header link | Opacity dip and recovery | 400 | 0 | Sampled spring-like curve with slight overshoot | Desktop only; element identity not established |
| Scroll into view | Two lower-page blocks | Fade/settle to rest | 700 | 0 | Sampled ease-out curve | Block identity not established |
| — | One unidentified container | Slow linear animation | 10000 | 0 | linear | Purpose not established; do not build a visible effect from this row |
| Click | Header orange toggle | Unknown | not recorded | not recorded | not recorded | Function not observed; render visually only |

Measured stylesheet values agree with the rendered picture: the only durations found in the page's own styles were effectively none, with real motion driven from script, and a 900ms duration and a 200ms transition were found in that script — matching the two dominant rendered values above. No keyframe rules were found in the stylesheet. Where the table says not recorded, the element rests settled with no invented timing. Under reduced motion every row is skipped and all content rests fully opaque in its final state, with statistics showing their final values at once.

## Responsive

Responsive behaviour was only partly verified. The original observation covered one desktop viewport; a later rendered capture at a mobile size (390×844) confirmed the same motion system runs there — the same 900ms staggered span arrivals, the same panel fades, the same 200ms hover transitions — and the page simply grows taller as content stacks. How each grid reflows at intermediate widths, whether the pill header collapses its labels into a menu, and the exact breakpoints were not verified, and this build does not claim them. Build sensibly from the structure: the three statistics stack into one column on narrow screens, the four step columns and four reassurance items stack or pair up, the savings figures stack, the card grids become single-column, the hero illustration sits above the headline, and the pill header keeps the wordmark, the toggle, and "Get started" visible while the middle labels wrap or hide behind nothing fancier than a simple stacked row. Keep touch targets comfortable, keep the count-up and arrivals identical at every size, and never let a band's text touch the viewport edge.

## What does not exist

- No consent banner, popup, chat widget, or award badge anywhere in the build.
- No original hero illustration: the house-and-heat-pump artwork is a labelled placeholder box, because the original artwork was not available as an asset.
- No original closing photograph: the rounded-corner house photo is a labelled placeholder box.
- No partner or trust logos: the five energy names are text only, with no invented logo artwork.
- No card photography and no customer stories, addresses, or per-home savings figures on the real-homes cards.
- No quote form, consultation booking flow, checkout, account area, or pricing table; none was observed.
- No function for the header orange toggle; it is drawn, not wired.
- No body copy inside the secondary view's three heading blocks, and no screenshot-verified styling claimed for its hero.
- No footer sitemap, address, company registration line, social icons, or newsletter field.
- No invented sections beyond those specified, including any finance section: a finance area was named only in passing during observation with no copy or layout recorded, so it is not built.

## Build

Build a single self-contained page with no external assets and no audio. Structure it in the order specified: pill sticky header; hero on pale cream with the labelled illustration placeholder and two-line headline; three counting statistics; the four-step how-it-works row; the trusted-by text row; the savings figures; the four real-homes cards with the first anchoring to the secondary view; the four reassurance items; the partners band; the five where-next cards; the dark green closing band with its labelled photograph placeholder; the dark green footer; then the clearly separated secondary view with its page-text-only hero label, three bare headings, and repeated call to action. Alternate pale cream and off-white bands down the homepage, use only the six measured hex values plus named colour words for white, dark green, and mid grey, and set type by character — large light rounded sans headlines, regular sans body, small capital eyebrows — with no proprietary font names. Implement the motion table exactly: staggered 900ms span fade-and-rise arrivals as sections enter, 900ms panel fades, the statistics count-up settling on the exact final figures, and 200ms hover shadow-and-transform on cards and links, all skipped under reduced motion. Every call to action except the one anchor card is presentational. Contact-style details, if any are ever needed, use .example addresses only, for example hello@hearthwell.example.

## Verify

Check the finished page against this prompt before calling it done. Confirm the header is a white pill that sticks, with the wordmark, four labels, orange toggle, and "Get started" in order, and that the toggle does nothing. Confirm the hero headline, supporting sentence, and both calls to action match word for word, and that the illustration is a labelled placeholder. Scroll the statistics into view and confirm they count from zero and settle exactly on "4x", "£6,800+", and "100%". Read every section heading, eyebrow, step, item, card, and figure against the specification, including the five trusted names as text only and the savings figures "£2,100", "£6,800", and "0%". Confirm the closing and footer are dark green with the exact footer line and three links, and that the secondary view sits after the footer with its page-text-only label, three bare headings, and no invented body copy. Confirm only the six measured hex values appear anywhere in the styles, that arrivals run 900ms with twenty-millisecond stagger steps, that hover transitions run 200ms, and that reduced motion leaves everything settled and readable. Confirm no banner, popup, form, logo artwork, or extra section has crept in.
