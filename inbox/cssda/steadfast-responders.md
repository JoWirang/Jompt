---
title: Calmharbour Responders — Stronger Together in Service
sourceUrl: https://www.publicsafetymentalhealth.ca/
siteType: Health & Wellness
author: agot
tags: mental-health, responders, resource-hub, accessibility, green-editorial
---

# Calmharbour Responders — Stronger Together in Service

## Role

You are a senior front-end engineer and accessibility specialist rebuilding a public-interest mental-health resource homepage as a single self-contained page. You care about calm typography, generous white space, obvious emergency information, and motion that never startles a reader who may already be distressed. You implement exactly the measured timings below and label every value with its source.

## Goal

Build the homepage for Calmharbour Responders, a fictional support organisation for frontline responders, their families, and their employers. The page must feel warm, green, and editorial rather than clinical: a giant reassuring headline, a role picker that routes three audiences to tailored resources, tabbed pathways for recognising signs, getting help, and staying well, story and resource cards, a land acknowledgement, and a footer with emergency contacts and partner placeholders. Every brand, person, place, organisation, and sentence of copy is invented for this replica.

## Rules

- Use only the fictional names and copy in this specification. Do not import real logos, photographs, partner marks, or article text; every image is a labelled placeholder box with a short description of what would sit there.
- Emergency information is never hidden behind animation. The crisis strip renders in the first paint, is reachable by keyboard, and keeps working with scripts disabled.
- Motion is gentle and short. Nothing loops, bounces, shakes, or pulses on this page, even though the underlying stylesheet ships a large unused keyframe library. Only the transitions listed in section 8A are implemented.
- Respect reduced-motion preferences globally: under that setting every animation and transition duration collapses to one millisecond, matching the measured stylesheet behaviour.
- Keep the type-size toggle and language toggle functional in the replica, because accessibility controls are part of the design, not decoration.
- Contact details use invented addresses on a reserved example domain, written mid-sentence so they never end a sentence, for example write to hello@calmharbour.example for the newsletter list.
- Amounts, counts, and statistics are written in words where they appear. There are no prices on this page at all.
- Source labels matter. Values marked CDP were rendered and recorded through the browser animation domain during capture. Values marked CSS were measured in the fetched stylesheet but their trigger was not exercised. Values marked JS were found as literals in fetched script chunks. Rendered values win whenever they disagree with declared values.

# Replica Specification

## §1 Palette and type

Palette, measured from the fetched stylesheet in order of frequency and importance:

- Deep pine ink: #2D3931, the dominant dark green-grey used for body text and dark panels.
- Harbour teal: #124E47, the hero headline colour, confirmed rendered at desktop and mobile sizes.
- Mid leaf green: #336141, the feature-banner background and primary button fill.
- Pale mist: #D8E7E3, soft section backgrounds and card tints.
- Seafoam: #B1D0C8, secondary tints, borders, and hover washes.
- Signal amber-orange: #F37D3B, the single warm accent for calls to action, markers, and the emergency toggle.
- Darker pine: #303C34, footer and header depth.
- Warm paper: #F3EFEA, alternating warm section background.
- Deep lagoon: #00574F, link and focus states.
- Sand line: #E6E0D5, hairline rules on warm backgrounds.
- Pure white: #FFFFFF and near-black #21272A complete the set. A muted red #B00C1D appears only for form errors and is never decorative.

Type is one family throughout: Poppins with a generic sans-serif fallback, loaded in weights three hundred through nine hundred including italics, although the page itself uses regular, medium, semibold, and bold. The measured scale steps up at two breakpoints. On small screens headings run thirty-two, twenty-eight, twenty-five, twenty-two, and nineteen pixels for levels one to five. At the middle breakpoint they become forty-two, thirty-six, twenty-eight, twenty-four, and twenty pixels. On wide screens they reach sixty-one, thirty-nine, thirty-one, twenty-five, and twenty pixels. Body sizes are eighteen pixels large, sixteen pixels regular, and fourteen pixels small. The hero headline is the exception that defines the page: rendered at one hundred and fifty pixels on a nineteen-twenty-wide desktop viewport and fifty pixels on a three-ninety-wide phone, in harbour teal, tight leading, spanning two lines. Card titles sit near twenty-two to twenty-eight pixels, eyebrow labels are small uppercase with wide letter spacing, and footer text drops to fourteen pixels.

## §2 Emergency strip and header

The very top of the page is a slim crisis strip. Its visible sentence reads, in fictional form: If you are in crisis, call your local emergency number, call or text the fictional crisis line, or go to the nearest hospital. A toggle button at the right expands and collapses the strip detail, with an accessible name explaining that it opens and closes the emergency content. The strip uses the deep pine background with white text and the amber-orange accent on the toggle, so it reads as urgent without shouting.

Below it sits the main header: the Calmharbour wordmark placeholder at the left, a search toggle, and a menu toggle on smaller screens. A utility row carries an about link, three letter-A buttons that switch the whole site between small, regular, and large font sizes, and a two-option language toggle labelled with two invented language codes. The primary navigation lists seven items: What Is New, Resource Hub, Service Directory, Mental Health, Get Involved, plus two further items that open the audience pathways. On desktop the navigation is a horizontal row in medium-weight Poppins; on mobile it collapses behind the menu toggle into a full-width panel. The search toggle reveals a search field with autocomplete guidance text for keyboard and touch users, announced politely to assistive technology.

## §3 Hero banner

The hero is a wide editorial banner. A small eyebrow introduces the organisation, then the giant headline Stronger, Together. in harbour teal, followed by the supporting line Strength does not mean silence, and a second line explaining that strength is built in connection, not alone. A paragraph invites frontline responders, their families, and their workplaces to explore resources that reduce stigma, support wellbeing, and build safer, stronger communities. A definition popover explains the fictional term responder personnel as people whose work keeps communities safe and answers emergencies, with a close control. To the right or below, depending on width, a collage of placeholder images in horizontal and vertical crops sits inside a banner wrapper whose lower edge is cut by a diagonal clip path on screens at least seven hundred and forty-four pixels wide: a white wedge two hundred pixels tall, clipped as a polygon running from the top-left corner across to a point one hundred and fifty-five pixels from the left at the bottom. A quotation card overlays the collage with an invented line about hope and someone who cares, attributed to a fictional retired officer who founded a peer-support group. The horizontal and vertical collage images fade their opacity over eight hundred milliseconds with an ease curve when the banner settles, a rendered behaviour recorded during capture; implement it as a one-time entrance fade, never a loop.

## §4 Role picker

Directly under the hero, a Get Started section asks the visitor to select the role that best describes them so resources can be tailored. Three large selectable cards follow: Frontline Responder, Employer or Supervisor, and Family Member or Supporter. Each card is a full-area link with a title, a one-line description, and an arrow marker in amber-orange. Selecting a card swaps the content below without a page reload in the original pattern; in the replica, switching updates the pathway tabs and resource lists with the transitions in section 8A, and the selected card gains a mid-leaf background with white text. Keyboard focus is visible with a two-pixel lagoon outline offset from the card edge.

## §5 Pathway tabs

Three tabs organise the guidance: Know the Signs, Getting Help, and Staying Well. The active tab is underlined in amber-orange and its panel shows three groups. First, Stories From the Field: one wide story card with a placeholder image, an invented headline about a paramedic building a healthier workplace after a stress injury, and a summary about lived experience, recovery, and early support. Second, Resources: three smaller cards covering a wellbeing toolkit, a tip sheet about starting supportive conversations shoulder to shoulder, and an audio collection of self-guided relaxation exercises, each labelled with its format such as Toolkit, Tip Sheet, or Audio and Podcasts. Third, More to Explore: a compact link list pointing to crisis support, peer support groups, clinical services, and an awareness tip sheet. Switching the audience in the role picker re-skins these groups with employer-flavoured content (a leadership toolkit, a risk-assessment tool, an organisational policy toolkit) and family-flavoured content (a family research project, a family evidence hub, a guided meditation video), proving the tab system is data-driven rather than three hard-coded pages. An Explore More Resources button closes each panel.

## §6 Feature banner and resource cards

A full-bleed feature banner in mid leaf green carries a large white headline and a placeholder image; the whole banner is one link with generous padding, eighty-five pixels at the bottom and thirty-five at the sides on small screens. On hover its background colour transitions over three hundred milliseconds ease-in-out and its image transforms over the same duration and curve, both recorded rendered during capture; the pseudo-element arrow or underline likewise transforms over three hundred milliseconds ease-in-out. Resource cards elsewhere are white or mist-tinted rectangles with a format eyebrow, a semibold title near twenty-two pixels, a two-line summary in regular body size, and a text link. Cards lift their background tint on hover using the site-wide three-hundred-millisecond ease-in-out transition that dominates the stylesheet.

## §7 Land acknowledgement and footer

Before the footer, a quiet acknowledgement section on warm paper recognises, in invented wording, that the organisation works on lands with long Indigenous histories, and commits to respectful partnership, collaboration, and reconciliation in support of health, safety, and wellbeing for all. The footer itself is deep pine with white text: the wordmark placeholder, two emergency contact blocks (immediate emergency and mental-health crisis, each with a call link), a funding line naming a fictional regional government, two In Partnership With rows of partner logo placeholders, a short informational-purpose note linking to terms and privacy pages, a newsletter subscribe link, and five social icon placeholders. A back-to-top control sits above the footer. The copyright line names the fictional association and the current year in words where practical.

## §8A Motion Table

Capture method, stated honestly: no live-browser observation was available for this replica. Motion was recorded with a headless browser driven through the DevTools animation domain, scrolling the full page, hovering, and clicking role and tab controls, plus a separate mobile-viewport pass at three hundred and ninety by eight hundred and forty-four pixels. The first desktop attempt timed out during load and was discarded; a commit-wait variant with media and tracker requests blocked produced seventeen events, of which one was a browser-update banner artefact and is excluded, leaving sixteen genuine events. Untriggered states below are labelled CSS-measured or JS-measured, never claimed as observed.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load and banner settle | Hero collage horizontal images, opacity | transparent to fully opaque | 800 ms, delay 0 ms, no stagger | ease | Runs once on load, independent of scroll | Plain CSS transition; no library needed | Duration collapses to 1 ms | CDP, eight events |
| 2 | Page load and banner settle | Hero collage vertical images, opacity | transparent to fully opaque | 800 ms, delay 0 ms | ease | Runs once on load | Plain CSS transition | 1 ms collapse | CDP, two events |
| 3 | Hover or focus on feature banner | Feature banner background colour | mid leaf green to deeper pine tint | 300 ms, delay 0 ms | ease-in-out | None; hover only | Plain CSS transition | 1 ms collapse | CDP, two events |
| 4 | Hover or focus on feature banner | Feature banner image, transform | resting scale to slightly enlarged | 300 ms, delay 0 ms | ease-in-out | None | Plain CSS transform transition | 1 ms collapse, no enlargement | CDP, two events |
| 5 | Hover or focus on feature banner | Banner pseudo-element arrow, transform | resting offset to shifted offset | 300 ms, delay 0 ms | ease-in-out | None | Plain CSS | 1 ms collapse | CDP, two events |
| 6 | Hover on navigation links, buttons, cards | Colour, background, border, shadow (all properties) | resting to hover state | 300 ms, delay 0 ms | ease-in-out | None | Plain CSS; this is the dominant declared transition, one hundred and ninety occurrences | 1 ms collapse | CSS |
| 7 | Hover on secondary links | All properties | resting to hover state | 300 ms | ease | None | Plain CSS | 1 ms collapse | CSS |
| 8 | Menu, search, and emergency toggles | Panel height and opacity | collapsed to expanded | 300 ms height with ease-in; 200 to 250 ms opacity with ease or ease-in-out | ease-in for height | None; toggles are in the header | Plain CSS plus a small script toggling a class; free alternative is the native details element | Instant open and close | CSS |
| 9 | Role card selection | Selected card background and text colour | white card to mid leaf with white text | 300 ms | ease-in-out | None | Plain CSS class toggle | 1 ms collapse | CSS |
| 10 | Tab switch | Pathway panel opacity | fading out old panel to fading in new panel | 200 ms | ease | None | Plain CSS; free alternative is instant swap with aria-selected state | Instant swap | CSS |
| 11 | Scroll into view | Section reveal elements using the shipped animation utility classes | faded and offset to resting | 1750 ms base duration, with three-quarter, double, and delayed variants up to five seconds in the library | cubic-bezier(0.215, 0.61, 0.355, 1) for entrances | IntersectionObserver driven; the fetched scripts contain one observer and requestAnimationFrame helpers, no animation library | CSS keyframes plus IntersectionObserver; free alternative is a scroll-triggered class toggle | 1 ms duration, single iteration, exit classes end transparent | CSS and JS |
| 12 | Font-size toggle | Root font size class | small to regular to large | 300 ms on affected text where transitions apply | ease-in-out | None | Plain CSS class toggle | Instant resize | CSS |
| 13 | Definition popover open and close | Popover opacity and transform | hidden to shown | 200 ms transform, 250 ms opacity | ease-in-out | None | Plain CSS; free alternative is the native popover attribute | Instant | CSS |

Notes on declared versus rendered values: the hero image fade is declared through the same utility system yet rendered at eight hundred milliseconds with a plain ease curve, so the rendered value is specified above and the declared library durations in row eleven are kept only for untriggered reveal classes. The stylesheet also declares a large keyframe library (bounce, shake, swing, tada, wobble, heart-beat, and many fade, zoom, slide, and flip variants with durations from seven hundred and fifty milliseconds to five thousand two hundred and fifty milliseconds and easings including cubic-bezier(0.55, 0.055, 0.675, 0.19) and cubic-bezier(0.175, 0.885, 0.32, 1)); none of those selectors were present and triggered on the homepage during capture, so they are recorded here as absent-component library code and must not be wired to visible elements. Two embedded videos exist in the served markup as resource entries; in the replica they are labelled placeholder boxes with a play marker, never autoplaying media. There is no canvas element on the page. Script chunks contain no GSAP, no Framer, no stagger or spring literals; motion is CSS transitions plus observer-driven class toggles, with jQuery-era helpers in the bundle.

## Responsive

Breakpoints measured in the stylesheet: six hundred and fifty, seven hundred and forty-four, nine hundred and fifty, nine hundred and eighty, one thousand and seventy, one thousand two hundred, one thousand three hundred, and one thousand nine hundred and twenty pixels, with seven hundred and forty-four, one thousand two hundred, and one thousand nine hundred and twenty carrying most rules. Below seven hundred and forty-four pixels the navigation collapses behind the menu toggle, the hero headline renders at fifty pixels on a three-ninety-wide phone with no horizontal overflow, role cards stack in one column, resource cards stack, and the diagonal hero wedge disappears. The mobile capture measured a page height of about seven thousand two hundred pixels at that width. Between seven hundred and forty-four and one thousand two hundred pixels cards form two columns and the hero collage sits beside the headline. Above one thousand two hundred pixels the full heading scale applies, the hero headline reaches its one-hundred-and-fifty-pixel rendered size at nineteen-twenty width, and content is capped in a centred column with wide side margins. Hover-only effects are guarded by hover-capable media queries in places; on touch devices every hover state must also be reachable by focus or tap.

## What does not exist

- No pricing, checkout, donation form, or account sign-in anywhere on this homepage.
- No autoplaying video, no canvas animation, no parallax scrolling, no marquee, and no looping decorative motion.
- No dark mode toggle; the palette is fixed light with dark green sections.
- No chat widget, no cookie-driven personalisation in the replica, and no browser-update banner; that banner appeared during capture as a third-party artefact and is excluded from the design.
- No real partner logos, real article headlines, real crisis numbers, or real place names; all are fictional placeholders.
- The large keyframe library in the stylesheet does not drive any visible homepage element and must not be added for flair.

## Build

Build one static page with semantic landmarks: header, nav, main, section elements with labelled headings, and footer. Use CSS custom properties for the palette and type scale exactly as measured, stepping the heading variables at the seven-hundred-and-forty-four and one-thousand-two-hundred breakpoints. Implement the emergency strip, header toggles, role picker, and pathway tabs with small vanilla scripts that toggle classes and ARIA states; keep all content readable with scripts disabled by rendering the first role and first tab panel in markup. Images are placeholder boxes with role img and an aria-label describing the intended photograph, sized to the horizontal and vertical crops of the hero collage and the card ratios. The feature banner is a single anchor wrapping its headline and image placeholder. Add the global reduced-motion rule collapsing durations to one millisecond. Ship no animation library; IntersectionObserver plus CSS transitions cover every row of the motion table.

## Verify

- Header check: fictional title, exact source address, one valid site type, author, and five tags are present.
- Palette check: every hex value in section one appears in the built stylesheet, and the hero headline computes to harbour teal at fifty pixels on a three-ninety-wide viewport and about one hundred and fifty pixels at nineteen-twenty width.
- Motion check: hero images fade over eight hundred milliseconds ease once; feature banner background, image, and arrow each transition over three hundred milliseconds ease-in-out on hover and focus; no element loops.
- Reduced-motion check: with the preference emulated, all durations compute to one millisecond and content is fully visible.
- Accessibility check: emergency strip reachable first by keyboard, toggles expose expanded state, tabs follow the arrow-key pattern, focus outlines are visible, and the font-size toggle visibly rescales text.
- Content check: no real brand, person, place, or partner name appears outside the source address; placeholder boxes are labelled; the page has no horizontal overflow at three hundred and ninety pixels wide.
