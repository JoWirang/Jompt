---
title: Cross-Ice
sourceUrl: https://altshiftstudio.com/
siteType: Agency & Studio
author: tole
tags: b2b-design-studio, hockey-scoreboard, giant-wordmark, project-grid, lime-accent
---

# Cross-Ice

## Role

You are a front-end developer building the website of Cross-Ice, a B2B product design studio that dresses its whole pitch in ice-hockey language: shifts, shots, hits, seasons, and a live scoreboard in the footer. The site has two views. The homepage is one long page on a pale off-white ground: a fixed navigation bar that shrinks into a floating rounded pill as the page scrolls, an enormous black "cross-ice" wordmark filling the width of the hero, a thin curved rink line drawn beneath it, a short headline and subheading, then a very large pale stretch of near-empty space carrying a faint particle field. Below that come a testimonial row of portrait cards, a selected-work grid of six large project cards in a loose two-column arrangement, a capabilities list, an image strip, a client-logo row, and a black footer panel with a giant faint watermark wordmark, a lime headline, and a scoreboard strip that counts the visitor's time on the page. Two overlay cards hang off the navigation: a work overlay listing the projects with small thumbnails, and a contact overlay with a countdown line, an email address, and a copy button. The second view is a single case study, reached by clicking a project card, with a small control at the top that switches back home. Every other control is inert, because where it leads was never verified. No real photography is loaded: every image area is a labelled placeholder box in a flat tone.

## Goal

The site should feel like a rink-side scoreboard crossed with a confident studio portfolio: mostly pale, empty, and black-on-cream, with one electric lime doing all the shouting. The pale ground and black text carry almost everything; the lime appears only where the eye is meant to land — the contact pill, the highlight sweep under project descriptions, the footer headline, and small accents inside placeholder fields. Type is a very heavy, tight, plain sans-serif for the giant wordmark and headings, with small bold uppercase labels and compact body text underneath; everything looks bold, tight, and deliberate. Motion is entrance-led and unhurried: the navigation slides down and settles, the rink lines draw themselves, headline blocks arrive with a slight skew, sections fade up out of a blur as they are scrolled to, project images unclip slowly, and overlays fade and scale in over a dimmed backdrop. Nothing loops except the footer scoreboard clock and, on narrow screens, the cycling headline blocks. Every element ends settled and fully readable, and the page is content to leave two and a half screens almost blank.

## Rules

- Use only the fictional brand, projects, clients, people, figures, and copy in this prompt. Invent no further quotes, prices, dates, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The testimonial row is static. It reads as a looping marquee, but no repeating animation was captured at either viewport size and its timing is not recorded, so the cards simply sit in a repeating horizontal row at rest.
- The large blank stretch between the hero and the testimonials is preserved as empty pale space with a faint particle-field placeholder. The particle movement itself was not recorded; only the panel's entrance is built.
- Sections reveal once as they enter view and then rest fully visible. Placeholder fields rest in their final state; no grey loading-box state is built.
- The scoreboard clock ticks once per second, the shots counter increments by one per project-card click, and the player profile changes from rookie to burner when shots reaches two. These are the observed behaviours; the exact profile trigger was not verified.
- The contact and work overlays open from the navigation and close back to the page. No message can be sent, nothing can be booked, and the copy button copies the example email address only.
- No cookie banner, consent prompt, loader, carousel, or marketing overlay exists anywhere.

## Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- `#fdffe5` — near-white lime tint; the palest wash, used for tinted panel grounds and the lightest placeholder fields.
- `#f9ffb8` — pale lime wash; soft highlight fields behind testimonial portraits and quiet placeholder areas.
- `#f4ff8a` — light lime; secondary highlight, hover washes, and the lighter end of placeholder fields.
- `#ebff3c` — the primary electric lime; the contact pill, the project-description highlight sweep, the footer headline, and every accent that must shout.
- `#d6e81b` — deeper lime; pressed and hover states of lime elements and the stronger edge of highlight sweeps.
- `#b2c216` — olive-lime; thin rules, outlines, and the darkest lime detail work.
- `#2bbc76` — mid green; used sparingly inside placeholder fields where project imagery would carry green tones.

Everything else is a colour word: the page ground is pale off-white cream, text and the wordmark are black, the footer panel and mobile menu are black, placeholder fields may use dark charcoal, muted purple, and grey tones described in words, and hairlines are black at low opacity. No other hex value appears anywhere.

Type is by character, not by name. Display type is a very heavy, tight, plain grotesque sans-serif, set with tight letter-spacing and compact line-height, used at enormous size for the hero wordmark and large for section headings. Labels are small, bold, uppercase sans-serif with slight tracking. Body text is a plain, compact sans-serif, mostly bold-looking, set short and direct. No serif, no script, no monospace anywhere except the scoreboard figures, which may use tabular figures of the same sans-serif.

## Navigation bar and floating pill

A fixed bar sits at the top of the viewport. On load it slides down into place: it starts transparent, scaled to 0.99, and shifted 4 pixels up, then settles fully opaque at natural size over 400 ms after a 200 ms delay, with a smooth decelerating ease. At rest at the top of the page the bar is full-width and flush; as the visitor scrolls, it morphs into a floating rounded pill — its padding, corner radius, background, outline, shadow, and maximum width all transition together over 400 ms, in two phases, one immediate and one after a 400 ms delay, so the bar first lifts off the edges and then finishes rounding into the pill. The pill then follows the page for the whole scroll.

Inside the bar: the wordmark sits at the left as a small logo placeholder; the items "WORK", "STUDIO", "CAREERS", and "CONTACT" sit as small bold uppercase labels; "BOOK A CALL" and "MENU" complete the set. The "CONTACT" item is a lime pill. Hovering the logo shrinks it slightly over 300 ms. Hovering "WORK" or "STUDIO" produces no visible change. Buttons and pill labels answer the pointer with a small scale transition over 300 ms. "WORK" opens the work overlay and "CONTACT" opens the contact overlay, as described below. "STUDIO", "CAREERS", "BOOK A CALL", and "MENU" render static and inert; their destinations were not verified. On narrow screens the bar carries the wordmark, a short greeting line, and a menu button that opens the mobile menu panel described in the responsive section.

## Hero

The hero opens with a small left-aligned header line, then the word "cross-ice" set enormous in black, filling the full width of the page, tight and heavy. Beneath the wordmark a thin curved line like a hockey-rink arc is drawn, with a centre circle and a vertical centre line: the circle draws itself over 750 ms after a 150 ms delay, and the vertical line scales in over 550 ms after a 250 ms delay, both with soft custom eases. The hero sits inside a large rounded card panel with a pale raised ground; the card expands into place over 300 ms after a 50 ms delay.

Below the arc, the headline reads "We build products. that move the needle." — keep the full stop mid-sentence exactly as written. The headline arrives in blocks: each block starts transparent, shifted 12 pixels left, scaled slightly wide, and skewed, then settles over 400 ms after a 250 ms delay on wide screens. The subheading reads "A B2B design studio that helps ambitious SaaS & fintech teams ship better products, faster." A button labelled "SEE OUR WORK" and a small label "OUR FOCUS" complete the hero. "SEE OUR WORK" renders static and inert. On wide screens a custom cursor image pops in over the hero with a springy 300 ms pop and fades in over 600 ms; it does not exist on touch screens.

## The blank stretch and particle panel

Between the hero and the testimonials there is a very large blank off-white stretch, about two and a half screens tall, with no visible copy. It carries a faint particle-field panel on a pale raised ground. The panel enters by fading up out of a blur, rising 16 pixels, over 1000 ms after a 50 ms delay. A fallback image inside the panel fades out over 200 ms with an ease-out as the panel settles. The particle movement itself was not recorded, so the field rests as a still, faint placeholder texture of small dots in lime and grey tones on the pale ground. Do not fill this stretch with copy, cards, or decoration beyond the faint field and the rink hairlines continuing through it. The emptiness is the design.

## Hall of fame testimonials

The section heading reads "HALL OF FAME" and the subheading reads "Kind words from founders & product leads we've scored with." Below, portrait cards sit in a horizontal row, and the same cards repeat along the row. Each card is a labelled placeholder portrait box in a pale lime or grey tone with the quote beneath it. The three quotes, in order:

- "Your work is excellent — clean, purposeful and fast. It's made our platform so much better."
- "I feel like we have a superpower. We have become a design-driven company."
- "Cross-Ice are a rare combination: fast, thoughtful, and opinionated in all the right ways."

The row does not move. No marquee, auto-scroll, or drag behaviour is built, because no repeating animation was captured and no timing is recorded. Portraits rest in their final visible state; the plain grey boxes seen while images loaded are not reproduced.

## Selected work

The section heading reads "SELECTED WORK" and the subheading reads "The proof is in the products." Six large project cards follow in a loose two-column arrangement, alternating offsets so the grid feels staggered rather than ruled. Each card is a large labelled placeholder image panel with the project name, a category line, and a one-line description beneath it. The projects, in order:

- "Summit", "Fintech · Fundraising", "A modern fundraising platform for founders and investors."
- "Vista", "AI · PropTech", "A smarter way to plan, run, and review property viewings."
- "Northpay", "Fintech · Crypto", "A wallet and account infrastructure for the digital economy."
- "Fizz", "SaaS · MarTech", "A bold brand and product refresh for the creator economy's favourite platform."
- "Foundry", "Fintech · B2B", "Real-time treasury for modern finance teams."
- "Verdict", "Fintech · Credit", "A decision engine for the future of credit."

Placeholder panels use dark, green, and purple photographic tones described in words, with the measured lime and green accents in small areas. As each card scrolls into view its image panel unclips and settles from a 0.98 scale to natural size over 1050 ms with a strong custom ease. Hovering a card scales its image slightly, to about 1.02, with an opacity shift, over 500 ms, and sweeps a bright lime highlight under the description text: the highlight background grows across the text over 500 ms. Clicking any project card switches to the case-study second view. Project images rest in their final visible state; no grey loading state is built.

## What we do

The section heading reads "WHAT WE DO" and the subheading reads "Everything you need to ship a product users love." A capabilities list follows, each item on its own row separated by a hairline: "Product Strategy", "UX/UI Design", "Design Systems", "Branding", "Web Development", "Motion & 3D". A button labelled "SEE WHAT WE DO" sits with the list and renders static and inert.

This section carries the clearest scroll-reveal choreography on the page. The heading arrives with the kinetic reveal: transparent, shifted 12 pixels left, scaled slightly wide and skewed, settling over 600 ms. The headline paragraph and description fade up out of a blur, rising 16 pixels, over 700 ms, the description after a 100 ms delay. The list items fade up the same way over 700 ms with staggered delays of 0, 80, 160, and 240 ms down the list. Each reveal runs once and rests fully visible.

## Shots from the ice

The heading reads "A FEW SHOTS FROM THE ICE". Below it, a strip of still image panels, each a labelled placeholder box in dark and lime tones. As the strip scrolls into view, an overlay over the panels unclips over 1050 ms after a 180 ms delay with the same strong custom ease as the project images. The panels themselves are still; no carousel, auto-advance, or hover motion is built for this strip.

## Our clients

The heading reads "OUR CLIENTS" and the subheading reads "Trusted by ambitious teams." A single row of client names follows as text wordmarks: "Vista", "Summit", "Verdict", "Foundry", "Northpay", "Fizz". The names render static and inert, in black, evenly spaced, with no logos loaded and no hover change.

## Work overlay

Clicking "WORK" in the navigation opens an overlay card anchored to the top right of the viewport, over a dimmed backdrop. The backdrop fades in over 500 ms; the card fades and scales in over 200 ms with the page's main decelerating ease, and its container padding shifts over 200 ms as it settles. Inside, the six projects are listed with small thumbnail placeholder boxes, each about 96 by 104 pixels, beside the project name. Hovering a listed project sweeps the lime highlight under its name over 500 ms, and its thumbnail image scales slowly over 1200 ms. Clicking a listed project switches to the case-study second view. Clicking the backdrop or the navigation item again closes the overlay with the same timings in reverse.

## Contact overlay

Clicking "CONTACT" opens a matching overlay card over a dimmed backdrop, with the same timings: backdrop fading over 500 ms, card fading and scaling over 200 ms, container padding shifting over 200 ms. Inside, a countdown line reads "Good shifts start in 3... 2... 1...", followed by the email address "hello@cross-ice.example" and a small button labelled "Copy". The copy button copies the example address and answers the pointer with the same 300 ms scale transition as other buttons. No form, no sending, and no booking flow exists. Clicking the backdrop closes the overlay with the timings in reverse.

## Footer and scoreboard

The footer is a black panel. Behind everything sits a giant faint "cross-ice" watermark wordmark in black at slightly raised opacity, cropped by the panel edges. The call to action reads "Ready to score goals?" above the headline "Let's get to work" set large in the primary lime. A "BOOK A CALL" button and a "MENU" label sit with the headline and render static and inert.

Along the bottom runs the scoreboard strip, four cells in a row: "00:00 TIME ON ICE", "— SHOTS", "— HITS", and "ROOKIE PLAYER PROFILE". The clock counts up live, one second per tick, in minutes and seconds, for as long as the visitor stays on the page. The shots cell starts as an em dash and increments by one each time a project card is clicked, showing 1, then 2, and so on. When shots reaches two, the profile cell changes from "ROOKIE" to "BURNER". The hits cell stays an em dash; no behaviour for it was verified. The bottom line reads "© 2025 Cross-Ice".

## Case study second view

Clicking a project card, in the grid or in the work overlay, switches to the case-study view. The same navigation pill and footer frame it, and a small control at the top switches back to the homepage. The case study shown is for Summit. The heading reads "Summit", with the tag "Fintech" and the detail "$4M seed led by Northgate Ventures". Section labels read "INTRO" and "PROBLEM". The problem paragraph reads: "Raising capital is a full-time job. Founders juggle scattered spreadsheets, endless email threads, and investor updates that are impossible to track. The process is messy, slow, and takes time away from building the product." A pull quote reads "The alternative was always some spreadsheet that gets lost." with the attribution "Mara Ellison" and "Founder & CEO, Summit". An impact block labelled "CROSS-ICE IMPACT" carries two figures: "2 seasons together" and "5 products designed". A large labelled placeholder image panel in dark and lime tones sits with the heading. Nothing else on this view navigates.

## §8A Motion Table

Rendered timings were captured at 1440 by 900 and 390 by 844. Both passes completed with no errors, and every started animation ran exactly once; no infinitely repeating animation was captured at either size. Where the rendered pass contradicts older measured stylesheet values, the rendered timing wins and the older value is dropped.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|---|
| Navigation entrance | Load | Fixed navigation bar | Fades in from transparent, scale 0.99, shifted 4 px up, settling to opaque natural size | 400 ms | 200 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Navigation pill morph | Scroll | Navigation bar and pill | Padding, corner radius, background, outline, shadow, and maximum width transition as the bar becomes a floating pill, in two phases | 400 ms | 0 ms and 400 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Rink circle draw | Load | Hero centre circle | The circle stroke draws itself | 750 ms | 150 ms | cubic-bezier(0.2, 0.6, 0.84, 0.75) |
| Rink line scale-in | Load | Hero vertical centre line | The line scales in | 550 ms | 250 ms | cubic-bezier(0.05, 0.2, 0.64, 0.3) |
| Hero card expand | Load | Hero card panel | The rounded card expands into place | 300 ms | 50 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hero headline blocks, wide | Load | Headline blocks | Fade in from transparent, 12 px left, slightly wide and skewed, settling straight | 400 ms | 250 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Headline blocks, narrow | Load and cycle | Headline blocks | Entrance and exit repeat: blocks arrive and leave with the same skew settle | 600 ms each way | 0 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Particle panel entrance | Scroll | Particle-field panel | Fades up out of a blur, rising 16 px | 1000 ms | 50 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Particle fallback fade | Load | Fallback image in particle panel | Fades out as the panel settles | 200 ms | 0 ms | ease-out |
| Custom cursor pop | Pointer, wide only | Custom cursor image | Springy pop from small and skewed to natural size | 300 ms | 0 ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) |
| Custom cursor fade | Pointer, wide only | Custom cursor container | Opacity fades in | 600 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Section fade-blur-up | Scroll | Headlines, paragraphs, list items | Fade up out of a blur, rising 16 px; list items stagger | 700 ms | 0, 80, 100, 160, 240 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Section kinetic reveal | Scroll | Section headings | Fade in from transparent, 12 px left, slightly wide and skewed | 600 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Project image unclip | Scroll | Project card image panel | Clip-path opens while scale settles from 0.98 to 1 | 1050 ms | 0 ms | cubic-bezier(0.83, 0, 0.17, 1) |
| Shots strip unclip | Scroll | Image strip overlay | Clip-path opens over the panels | 1050 ms | 180 ms | cubic-bezier(0.83, 0, 0.17, 1) |
| Project image hover | Hover | Project card image | Scales to about 1.02 with an opacity shift | 500 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Highlight sweep | Hover | Project description and overlay project names | Lime highlight background grows across the text | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Button scale | Hover | Buttons and pill labels | Small scale answer to the pointer | 300 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) |
| Logo shrink | Hover | Navigation logo | Shrinks slightly | 300 ms | 0 ms | ease-in-out |
| Overlay backdrop | Click | Work and contact overlay backdrops | Dimmed backdrop fades in and out | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Overlay card | Click | Work and contact overlay cards | Card fades and scales in; container padding shifts | 200 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Overlay thumbnail scale | Hover | Work overlay thumbnails | Thumbnail image scales slowly | 1200 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Mobile menu panel | Click, narrow only | Mobile menu | Dark panel fades and scales in and out | 800 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Mobile greeting and logo | Click, narrow only | Greeting line and logo | Opacity cross-fades as the menu opens and closes | 150 ms | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Mobile menu indicator | Click, narrow only | Menu indicator span | Slides and resizes between items | 250 ms | 0 ms | ease-in-out |
| Scoreboard clock | Timer | Footer scoreboard | Time counts up one second per tick; shots increment per project click; profile changes at two shots | 1000 ms per tick | 0 ms | not recorded |
| Testimonial row | None | Testimonial cards | Static repeating row; no marquee timing recorded | not recorded | not recorded | not recorded |
| Particle field movement | None | Particle field | Still placeholder texture; movement not recorded | not recorded | not recorded | not recorded |

Notes on reconciliation: the older stylesheet inspection recorded a 700 ms navigation reveal that did not appear in either rendered pass; the rendered 400 ms slide-down after a 200 ms delay replaces it. The fade-blur-up at 700 ms and the kinetic reveal at 600 ms were confirmed rendered, with the stagger delays above. The cursor pop at 300 ms was confirmed on the wide pass only. The project highlight sweep, previously unmeasured, rendered as a 500 ms background-size transition, which replaces any shorter stand-in. No repeating or marquee animation started in either pass, so the testimonial row rests static. The scoreboard is script-driven and produced no stylesheet animation; its one-second tick is the observed behaviour.

## Responsive

Both sizes were captured rendered, 1440 by 900 and 390 by 844, and the page height was nearly identical, so the long blank stretch and section order survive on narrow screens. At 390 by 844 the wordmark still fills the width, the project grid stacks to one column, testimonial cards stack or scroll in their static row, and the scoreboard cells wrap two by two. The navigation collapses to wordmark, greeting line, and menu button; the menu opens a black rounded panel that fades and scales over 800 ms, with the greeting and logo cross-fading over 150 ms after a 400 ms delay, and an indicator sliding between items over 250 ms. The headline blocks cycle their entrance and exit at 600 ms each way on narrow screens, where the wide layout plays a single 400 ms entrance after a 250 ms delay. Section reveals, image unclips, and overlay timings match the wide layout. Hover behaviours — image scale, highlight sweep, button scale, logo shrink, custom cursor — are wide-screen only and rest settled on touch. Exact intermediate breakpoints were not verified; use one breakpoint where the two-column grid and full navigation no longer fit.

## What does not exist

- No cookie banner or consent element exists.
- No video or audio element exists.
- No testimonial marquee, auto-scroll, or carousel exists; the row is static.
- No particle animation exists beyond the panel entrance and fallback fade; the field is a still texture.
- No grey loading-box state exists; every placeholder rests in its final state.
- No navigation exists for "STUDIO", "CAREERS", "BOOK A CALL", "MENU", "SEE OUR WORK", "SEE WHAT WE DO", or the client names; those controls render inert.
- No form, booking flow, checkout, or message sending exists; the contact overlay only shows an example email address with a copy button.
- No hits-counter behaviour exists; the hits cell stays an em dash.
- No custom cursor exists on touch screens.
- No real photography, logo files, or external assets are loaded; every image area is a labelled placeholder box.
- No colour beyond the seven measured hex values and named colour words exists anywhere.

## Build

Build a single-page site with two views and two navigation overlays, in plain HTML, CSS, and JavaScript or a small component framework. Structure the homepage in exact order: fixed navigation, hero card with wordmark, rink lines, headline, subheading, and labels, the blank particle stretch, hall of fame, selected work, what we do, shots from the ice, our clients, and the black footer with scoreboard. Keep the case study as a second view swapped in on project click, with a control back home. Implement reveals with an intersection observer firing once per element, the scoreboard with a one-second interval and a click counter, and the overlays as fixed cards over dimmed backdrops. Use only the seven measured hex values plus black, white, and named colour words. Every image area is a labelled placeholder box stating what it stands for, such as "Summit project image" or "Founder portrait". Keep all copy exactly as written in this prompt, including the full stop in the hero headline.

## Verify

- The navigation slides down over 400 ms after 200 ms, morphs into a floating pill over 400 ms in two phases on scroll, and the lime contact pill, inert items, and logo hover shrink all behave as described.
- The hero wordmark fills the width, the rink circle draws over 750 ms after 150 ms, the centre line scales in over 550 ms after 250 ms, the card expands over 300 ms after 50 ms, and the headline blocks settle from their skew.
- The blank stretch is about two and a half screens of pale space with a still particle texture, entering over 1000 ms after 50 ms, with no copy inside it.
- Hall of fame shows the heading, subheading, three exact quotes, and a static repeating portrait row with no marquee movement.
- Selected work shows six projects in order with exact names, categories, and descriptions; images unclip over 1050 ms on scroll, scale on hover over 500 ms, and the lime highlight sweeps descriptions over 500 ms.
- What we do shows six capabilities with hairlines, the kinetic heading over 600 ms, and fade-blur-up reveals over 700 ms with 0, 80, 100, 160, and 240 ms staggers.
- Shots from the ice unclips over 1050 ms after 180 ms, and the client row shows six inert names in order.
- The work and contact overlays open over 500 ms backdrops with 200 ms cards, the contact overlay shows the countdown line, example email, and copy button, and both close cleanly.
- The black footer shows the faint watermark, lime headline, and scoreboard; the clock ticks each second, shots increment per project click, the profile flips from rookie to burner at two shots, and hits stays an em dash.
- Clicking a project opens the Summit case study with exact heading, tag, detail, problem paragraph, quote, attribution, and impact figures, and the top control returns home.
- At 390 by 844 the layout stacks, the black mobile menu fades and scales over 800 ms, headline blocks cycle at 600 ms each way, and hover effects rest settled.
- No banner, consent prompt, form, real media, extra hex value, or invented copy appears anywhere.
