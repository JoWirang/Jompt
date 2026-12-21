---
title: Arden Vale Portfolio
sourceUrl: https://www.adithnarein.com/
siteType: Portfolio
author: tole
tags: portfolio, product-design, creative-development, marquee, postcard
---

# Arden Vale Portfolio

## Role

You are a front-end developer building a one-page portfolio for Arden Vale, a fictional product designer and creative developer. The page is one long, playful scroll on a white ground: a slim top bar with a small portrait logo, a pulsing availability link, four anchor links, a resume link and a booking pill; a centred hero with a greeting line, a very large two-part role heading, a supporting line, an introduction paragraph and two chunky gradient call-to-action buttons; a "currently and previously at" company strip of five fictional employer logos with a hover detail card; a creative-explorations band with four technology chips; a deliberately empty projects section; a short "hold on a moment" interstitial with an animated-image placeholder; an about section whose biography uses a guided-reading effect that bolds the opening letters of words; a row of eight social-profile links with one-line descriptions; a "a little more about me" section of mottos and a long quotation; a tools section with three grouped lists and a favourites list; an interactive 3D ride panel with drag and zoom prompts; a testimonial marquee of four cards repeated three times, scrolling sideways forever and pausing on hover; a postcard-style contact section that flips over to reveal a short message form; and a footer with a copyright line and the social links again. Add nothing beyond this specification: no blog, no case-study pages, no pricing, no newsletter, no search, and no second page. The projects section stays empty on purpose — its empty state is part of the design.

## Goal

One self-contained page that feels bright, friendly and hand-made rather than corporate: white ground, near-black text, a fresh green accent, pale grey-green section washes, pill buttons, large rounded cards with dashed borders, circular portrait frames, and a deep red-brown postcard as the closing gesture. Typography does the showing off — huge bold display headings, a high-contrast serif for display lines and italic accents, a flowing script for decorative initials, and small monospace-style labels. Motion is exact where rendered capture measured it: the hero lines rise and fade in on load, the two buttons pop in after them, sections and cards reveal as they scroll into view, a rolling word/line element cycles at a steady half-second step, the availability link and the postcard hint pulse, the small portrait wiggles on narrow screens only, a halo ring breathes behind a round button, the testimonial marquee drifts on an eighty-second loop, and the postcard itself swings in on a long spring when it first appears. Where a duration was not recorded, the element simply rests in its final readable state. Photography, logos and artwork are labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional person, companies, people, places, favourites and copy written in this prompt. Every name on the page is invented; no real person, employer, school, city, platform or product name appears anywhere.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Pure white and pure black are used as named colours only, and every other tone is mixed from the seven measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every heading, card and panel settled and fully opaque at once, stop the marquee, the pulse, the wiggle and the halo, and let the postcard rest flat with both faces reachable by a plain toggle.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@arden-vale.example; the booking and resume links are inert .example addresses.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: portrait photograph of Arden Vale".
- The projects section contains no project cards. Do not invent projects to fill it.
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black ink #1a1a1a: body text, headings, and the dark end of the grey gradient button.
- Fresh green #03b249: the availability link, small accents, ticks and highlights.
- Pale panel grey #f2f2f2: card fills, the social-link cards and quiet panel grounds.
- Grey-green wash #f6f7f7: pale section backgrounds behind the company strip and tools.
- Deep red-brown #6d0b04: the postcard cover and its gradient panel.
- Warm orange #ff7402: exploration chips and small warm accents.
- Button blue #0062e3: the primary "work together" gradient button.

The page ground is plain white and the darkest text may be plain black; write those as named colours, never as extra hex values. Amber, cream and softer reds appear in the reference as further chip and postcard tones; describe them in words on placeholder labels or mix them from the measured orange and red-brown at partial opacity rather than adding hex values. Dashed borders use the ink at low opacity; shadows are soft, wide and ink-based at low opacity.

Typography by character only, never by name. Headings and body use a clean, rounded humanist sans in several weights, with very large bold display headings set tight; a high-contrast serif carries the big display lines, italic accents and the postcard wording; a flowing script face supplies decorative initials and sign-off flourishes; small labels, chips and the availability link use a monospace-style face, often uppercase and widely tracked. The hero role heading is by far the largest type on the page, around a 54 px serif line on narrow screens stepping up to a large display size on wide ones; section headings sit a step below; body copy stays at a comfortable reading size. Buttons and links that act as controls are fully rounded pills or softly rounded rectangles with a subtle top-light gradient; cards have generously rounded corners, roughly 16–28 px, with the postcard corners far rounder still; portrait frames are circular or rounded rectangles with dashed borders; chips are small pills.

## Top bar

A slim white top bar carries, at the left, a small portrait placeholder panel labelled "Placeholder: portrait of Arden Vale" beside the name "Arden Vale". Next to it sits the availability link, set small, uppercase and green, reading "Open for new roles" and pointing at a .example profile address; it pulses continuously, its opacity breathing between half and full on the measured 2000 ms loop. The centre holds four anchor links — "Home", "About", "Projects", "Contact" — each a quiet text link that gains a pale grey wash and darker text on hover at the measured 150 ms colour transition. At the right stand a plain "Resume" link and a pill link reading "Book a Call", both pointing at .example addresses. Nothing else stands in the bar: no search, no theme toggle, no menu button on wide screens. On narrow screens the bar condenses and a fixed bottom dock appears with the same anchors, so navigation stays thumb-reachable; the dock's own entrance timing was not separately recorded, so present it plainly.

## Hero

The hero is centred and airy. A small greeting line reads "I'm Arden Vale*" — the asterisk is part of the joke and stays. Below it, the huge role heading reads "Product Designer & Web Developer", set as a large serif display line, and beneath that a supporting line in the rounded sans reads "who builds thoughtful, purposeful and scalable products." The opening letters of words in the heading are emphasised, a guided-reading effect that bolds the first letters so the eye can skim; keep the full text readable by assistive technology as one phrase. A short introduction paragraph follows, in Arden's fictional voice: over the last few years he has helped ship work across cloud software, airport systems, food brands and drone tooling, and today his work is about how people meet intelligent software — mixing what users need, how things are built, and a stubborn care for the craft. Two chunky gradient buttons close the hero: a blue one reading "Let's work together" pointing at the contact anchor, and a grey-to-black one reading "Resume" pointing at a .example document. On narrow screens a small portrait placeholder panel, labelled "Placeholder: portrait of Arden Vale", appears above the greeting inside a dashed rounded frame on a faint grid ground, and it wiggles continuously — a gentle rotation of about three degrees each way on the measured 800 ms loop. That wiggle exists only at narrow widths; the wide-screen hero has no wiggling portrait.

On load, the hero arrives as one choreographed group: the greeting, the role heading, the supporting line and their container fade in while rising about 30 px, at 700 ms with a 200 ms delay and an ease-out curve; the introduction paragraph follows at the same 700 ms duration with a longer 380 ms delay. The two buttons then pop in, fading and scaling from about 0.9 to full size at 300 ms ease-in-out, the blue button after a 300 ms delay and the resume button after 550 ms. Every line must end fully opaque and readable, including with scripting disabled.

## Company strip

A section heading reads "Currently & previously at", above a row of five fictional company logo placeholders — "Vela Intelligence", "Northchip", "Cloudnest", "Brightforge" and "Skyloop Drones" — each a labelled panel reading, for example, "Placeholder: Vela Intelligence logo". A hint line invites the visitor to hover a logo to see the role. The detail card for the current employer is shown by default: it names Vela Intelligence, gives the role "Design Engineer", and carries two short lines explaining that his day job is shaping how the company shows up on the web, and that he looks for fresh ways to make intelligent software understandable through careful design, interaction and stories. Beside the card sit a "Download the résumé" panel and a second green availability link reading "Open for new roles", pulsing on the same 2000 ms loop. Hovering a company logo enlarges and slightly rotates its image panel at the measured 500 ms transition; swapping the detail card's contents on hover has no separately recorded timing, so change the text plainly. The five logo panels reveal in a staggered sequence as the section scrolls into view: 500 ms ease-out fades, delayed 0, 200, 400, 600 and 800 ms across the row.

## Creative explorations

A heading reads "Recent creative experiments", with four small technology chips beside it: "3D scenes", "Motion systems", "Shaders" and "Web graphics", the chips carrying the warm orange accent. A single link panel reading "Open the explorations" points at a .example address. The section is otherwise quiet: no gallery grid, no embedded experiments, no thumbnails beyond labelled placeholders if a panel is needed. No reveal timing was separately recorded for the chips; present the band plainly as it arrives, or with the general card reveal described in the motion table.

## Projects (empty)

The projects section is deliberately empty and must stay that way. It carries one short, playful line — "Have a little fun" — and an empty-state message reading "No projects listed here yet". There are no project cards, no thumbnails, no filter buttons and no "view all" link. The emptiness is the content: a dashed, pale panel holding the two lines, sized like a section that is cheerfully waiting. No timing was recorded for this section beyond the general scroll reveal; present it plainly.

## Interstitial

Between projects and about sits a short interstitial: a heading reading "Hold on a moment" and one animated-image placeholder panel labelled "Placeholder: small looping animated illustration". It acts as a breath in the scroll. The panel itself does not move in this build beyond any general reveal; no separate timing was recorded for it.

## About

A heading asks "So — who is this person?" Above a biography paragraph rendered with the guided-reading effect: the opening letters of each word are bolded, so the paragraph can be skimmed at speed. The biography, in Arden's fictional voice, says he studied computer science and engineering and now works in design engineering at Vela Intelligence; that along the way he has led small teams and shipped real products, learning what it takes to make digital experiences that count; that his focus is products built around people, made to grow; and that years of doing the work, getting things wrong and learning from it have shown him where good design ends and great design begins. A small note underneath explains that the reading effect has a name and links to a .example explainer. Three location lines follow as quiet data: "Harbour Town", "Northgate Institute of Technology" and "Garden City", with a life-timeline line reading "Life marathon — going since May 2001". A strength paragraph explains that what he does best is sit between design and code, a skill built through freelance work on both sides, shaping interfaces and building them for the web. A creation-cycle list names five steps, each a single verb followed by "it": "Research it", "Engineer it", "Systemise it", "Build it", "Perfect it" — the rolling word element in this area cycles its lines at the measured 500 ms ease-in-out step, each line sliding up about 24 px as it fades in. A creativity paragraph argues that ideas alone are not the point; the discipline of shaping them and the creativity of making them real are. A final paragraph notes he once led design for a student computing chapter and joined the design team behind his institute's yearly festival. Three photograph placeholders stand in this section, labelled "Placeholder: photograph of Arden Vale, one", "two" and "three", in dashed rounded frames. The biography text must remain fully readable with the effect removed and by assistive technology as ordinary sentences.

## Social links

A heading reads "Find me on", above eight social-profile links, each a pale grey rounded card with a platform label in words and a one-line description, all pointing at .example addresses:

- "Microblog" — posts about design, code and everyday life.
- "Design shots" — crisp shots of recent work.
- "Layered profile" — a stacked design profile.
- "Professional network" — the networking rabbit hole.
- "Code hosting" — commits, trials and late-night rewrites.
- "Peer network" — a cooler take on the professional network.
- "Portfolio gallery" — a detailed look at the work.
- "Link shelf" — handy if you are following along.

The eight cards reveal as they scroll into view, fading in while rising about 20 px at the measured 300 ms ease-out. Hovering a card deepens its shadow at a measured 300 ms transition; no scale or rotation timing was recorded for these cards in the rendered capture, so do not invent one.

## A little more about me

A heading reads "A little more about me". The section is a stack of short, quotable lines: an opening line saying tangled, complicated briefs that call for a little magic are exactly his territory; a motto, "The way you handle one thing is the way you handle everything", with a small note that it is a line he came across that stayed with him; a design motto saying good design is less about how a thing looks or feels and more about how it works; and a longer quotation arguing that nothing in his work is left to chance — from the smallest detail to the whole picture every choice is deliberate, and the goal is not pretty surfaces but experiences that feel considered, purposeful and out of the ordinary. Set the mottos large in the serif, the notes small in the monospace label style. No separate reveal timing was recorded for these lines beyond the general scroll reveal.

## Tools

A playful heading reads "Now playing: a favourite singer", above three grouped lists, each group a labelled column of pill items:

- "Languages": typed JavaScript, JavaScript, markup and styles, C and C++, Java, Python, SQL.
- "Frameworks": component libraries, a full-stack web framework, an enterprise web framework, a utility styling system, a small server framework, a headless content system.
- "Tools": a code editor, version control, a motion library, containers, a relational database, a document database, a hosted backend.

Below sits a favourites list — a film, a book, a boxer and a singer, all fictional: the film "The Paper Lantern Heist", the book "Salt and Cinder", the boxer "Milo Kade", the singer "June Harbor". Six small tool-logo placeholders stand in a row, labelled "Placeholder: design tool logo", "notes tool logo", "site builder logo", "code assistant logo", "mail tool logo" and "chat tool logo". A closing heading reads "Favourite tools", with a line saying perfection is not the goal — going beyond what is expected is. The list columns reveal with the general 300 ms ease-out card reveal; the individual pills have no recorded stagger, so do not invent one.

## 3D ride

A heading asks "Fancy a ride?" above a tall interactive scene panel, roughly 600 px high, rendered here as a labelled placeholder panel reading "Placeholder: interactive 3D scene of floating work pieces", with a small badge reading "3D scene". Four prompt lines sit with it, in plain words: pull the scene around with a drag; zoom with the scroll wheel; go all the way in for the full turn; and scroll outside the frame if it sticks. A caption underneath reads "A few pieces of work and intelligent-software experiments." In this build the panel may be a lightweight canvas or a static placeholder; either way it must not trap scrolling, must remain usable by keyboard, and must carry the text alternative. The drag and zoom response itself has no recorded duration — it follows the pointer directly — so do not add easing or inertia timings that were not measured. A small badge in the panel's top corner breathes continuously, its opacity and scale swelling gently on the measured 1500 ms ease-in-out loop.

## Testimonials

A heading reads "Hear from the people I have worked with", centred, revealing at the measured 600 ms ease-out as it scrolls into view. Below it, a marquee row carries four testimonial cards, each repeated three times so the loop is seamless — twelve cards in the row — drifting sideways continuously on the measured 80000 ms linear infinite loop, travelling one full set's width before repeating, and pausing while the pointer hovers over the row. Each card holds a circular portrait placeholder, a quotation, a name and a role, all fictional:

- "Mara Quinn", chief executive at Cloudnest: working with Arden meant product thinking, real empathy for users and a sharp read of the market; he took the lead on design, the interface work drew strong praise, and customers noticed — it showed in how happy they were with the product.
- "Jonas Feld", chief technology officer at Cloudnest: he came at the project from an angle nobody else had, with design answers that were clearly thought through; the care he puts into small details, the way he always starts from the user, and how keen he is to keep learning all moved the project forward.
- "Priya Nair", founder at Duskline Security: the team brought Arden in to redo the website and his energy, commitment and skill stood out from the start; he is honest, puts in the hours, and the work is reliably excellent.
- "Sofia Marek", computational designer at Atelier North: her card repeats the first card's quotation word for word — a deliberate quirk carried over from the reference; keep the duplication exactly as specified rather than writing her a fresh quote.

The marquee must pause on hover and under reduced-motion preferences, and every quotation must also be reachable without waiting for the loop, for example by keyboard focus pausing the row.

## Contact postcard

A heading reads "Get in touch!" and a subheading adds "Hey, you made it till here". The centrepiece is a postcard with very round corners. Its front is a deep red-brown gradient panel carrying a cover-art placeholder labelled "Placeholder: postcard cover artwork", a credit line reading "Artwork: a fictional illustrator", a large serif line, "What stirs the world stirs us both", a smaller line, "and we were made to make things", and a pulsing hint, "Tap it to see the other side", breathing on the same 2000 ms pulse loop; on narrow screens that hint is hidden. A round button with a breathing halo ring — the ring expanding and fading on the measured 1000 ms loop — invites the flip. Tapping or clicking the card flips it to its back: a heading reading "It would be rude to not say hi", a line about turning an idea into something real, a "From:" label with an email field whose placeholder says the sender may stay anonymous, a message field whose placeholder invites the message, and a "Send" button. The form is decorative in this build: submitting sends nothing, and the page also shows the plain address hello@arden-vale.example for anyone who prefers email. A final hint reads "Give it a tap to flip it over".

The postcard's entrance is the page's grandest motion: as it first scrolls into view it swings in from below — starting rotated about ten degrees, scaled to roughly 0.8 and offset a few hundred pixels down, fading in — settling flat over a long spring of about 3550 ms. The flip itself and the card's hover shadow run at the measured 300 ms ease transition, and the red-brown gradient panel scales subtly on hover at 600 ms. Keep both faces readable and reachable by keyboard, with the flip operable as a button rather than only by tapping the artwork.

## Footer

The footer repeats the name "Arden Vale", a line saying that with art, he believes the madness should stay visible, the eight social links again as quiet text links, and the copyright line "© 2026 Arden Vale. All rights reserved." Nothing else: no newsletter field, no sitemap columns, no legal links beyond plain text. The footer is static; no timing was recorded for any part of it.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 188 started animations and the mobile capture at 390 by 844 recorded 175 started animations, with no errors in either capture; the page measured about 7195 px tall on desktop and about 8633 px on mobile. The headline findings: this page's motion is a choreographed hero entrance, quick 300 ms scroll reveals, a constantly rolling word element, and four ambient loops — the 2000 ms availability pulse, the 800 ms narrow-screen portrait wiggle, the 1000 ms halo ring and the 80000 ms testimonial marquee — capped by the postcard's long 3550 ms spring entrance. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero greeting, role heading, supporting line and container | Fade in while rising about 30 px, after a 200 ms delay | 700 ms | ease-out |
| Load | Hero introduction paragraph | Fades in while rising about 30 px, after a 380 ms delay | 700 ms | ease-out |
| Load | "Let's work together" button | Fades in and scales from about 0.9 to full, after a 300 ms delay | 300 ms | ease-in-out |
| Load | "Resume" button | Fades in and scales from about 0.9 to full, after a 550 ms delay | 300 ms | ease-in-out |
| Scroll into view | Company logo panels, five across | Fade in, staggered 0, 200, 400, 600 and 800 ms | 500 ms | ease-out |
| Scroll into view | Social-link cards and tool columns | Fade in while rising about 20 px | 300 ms | ease-out |
| Scroll into view | Section containers and headings (general reveal) | Fade in while rising about 20 px | 300 ms | cubic-bezier(0.25, 0.1, 0.35, 1) |
| Scroll into view | Testimonials heading | Fades in while rising into place | 600 ms | ease-out |
| Auto | Rolling word/line element | Each line slides up about 24 px as it fades in, cycling continuously | 500 ms | ease-in-out |
| Auto | Availability links and postcard tap hint | Opacity pulses between about 0.5 and full, looping | 2000 ms | linear loop, ease in effect |
| Auto | Narrow-screen hero portrait | Rotates about three degrees each way, looping; wide screens have no wiggle | 800 ms | linear loop, ease in effect |
| Auto | Halo ring behind the round postcard button | Ring expands and fades, looping | 1000 ms | linear |
| Auto | Badge in the 3D panel corner | Opacity and scale swell gently, looping | 1500 ms | ease-in-out |
| Auto | Testimonial marquee row | Drifts sideways one full card set, looping; pauses on hover | 80000 ms | linear |
| Scroll into view | Contact postcard | Swings in from below, rotated about ten degrees and scaled to about 0.8, settling flat | 3550 ms | spring |
| Hover / tap | Postcard flip and hover shadow | Card flips to its back; shadow deepens | 300 ms | ease |
| Hover | Postcard gradient panel | Scales subtly | 600 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Company logo panels | Image panel enlarges and rotates slightly | 500 ms | ease |
| Hover | Top-bar anchor links | Background wash and text colour change | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Social-link cards | Shadow deepens | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Drag / scroll | 3D scene panel | Follows the pointer directly; no duration recorded | not recorded | not recorded |
| Hover | Company detail-card content swap | Text changes plainly; no timing recorded | not recorded | not recorded |
| Scroll into view | Projects empty state, interstitial, mottos, footer | No separate reveal timing recorded; present in final state | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the same choreography ran at both sizes: the hero entrance timings, the 300 ms reveals, the rolling word step and every ambient loop matched across captures, with the page growing from about 7195 px tall on desktop to about 8633 px on mobile as columns stack. The differences are specific and must be kept: the wiggling portrait exists only at narrow widths and is hidden on wide screens; the postcard's pulsing tap hint is hidden at narrow widths; the top bar condenses on narrow screens and a fixed bottom dock carries the anchors; the company logos, social cards, tool columns and testimonial cards stack or scroll in a single column without horizontal page scrolling; and the hero role heading steps down from its large display size to roughly a 54 px serif line while staying the largest type on the page. Measured breakpoints cluster around the usual medium, large and extra-large widths, with hover-only effects gated behind hover-capable pointers; exact breakpoint widths beyond the two captured viewports were not verified as layout claims, so choose conservative breakpoints that preserve this hierarchy, keep every link and the postcard flip reachable by keyboard, and never rely on hover alone to reveal content — the company detail card and the postcard back must both be reachable by tap and by focus.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge or chat widget anywhere.
- No real photography, video, audio, logos or external media; labelled placeholder panels and text only.
- No project cards anywhere — the projects section is an empty state with two lines, and inventing projects for it is a failure.
- No second page, blog, case studies, pricing, search or menu overlay; navigation is four in-page anchors plus .example links.
- No working form submission, booking flow or email sending; the postcard form is decorative and the plain .example address is shown.
- No rotating role title in the hero — the role heading is one static line whose letters emphasise, not a cycling headline.
- No wiggle on wide screens, and no pulsing tap hint on narrow screens.
- No fresh quotation for the fourth testimonial card; it repeats the first card's words exactly.
- No timed hover effect invented for any element whose timing is marked not recorded.

## Build

One self-contained page with semantic landmarks: a header holding the top bar, a main element holding the hero, company strip, explorations, empty projects, interstitial, about, social links, mottos, tools, 3D ride, testimonials and postcard sections in that order, and the footer. Custom properties for the seven measured colours, transform and opacity for all animation, and the measured durations, delays, staggers and easings from the motion table applied exactly. The guided-reading emphasis is a styling layer over ordinary text: the biography and hero heading stay single readable phrases for assistive technology and fully visible with scripting disabled. Trigger scroll reveals once, when each element first enters the viewport, and never re-hide anything afterwards; every element must end fully opaque. The marquee duplicates its four cards three times for a seamless loop, pauses on hover and on keyboard focus, and stops entirely under reduced-motion preferences, as do the pulse, wiggle, halo, badge swell and rolling word. The postcard flip is a real button with an accessible name, both faces are in the document, and the form fields are labelled even though submission is inert. Every placeholder panel carries a text alternative, every link is keyboard reachable with a visible focus outline, and the page remains complete and readable if no animation ever runs.

## Verify

Check the finished page against this prompt: a slim top bar with portrait logo, green pulsing "Open for new roles" link on the 2000 ms loop, four anchors with 150 ms hover washes, a resume link and a "Book a Call" pill; a centred hero whose greeting, huge role heading and supporting line rise and fade at 700 ms after 200 ms, whose introduction follows after 380 ms, and whose blue and grey buttons pop in at 300 ms after 300 and 550 ms, with the wiggling dashed portrait present only at narrow widths on its 800 ms loop; a company strip of five fictional logos revealing at 500 ms with 0–800 ms stagger, a default detail card, and 500 ms logo hover enlargement; an explorations band with four orange chips; an empty projects section with exactly two lines and no cards; an interstitial heading and animated-image placeholder; an about section with guided-reading biography, three fictional locations, the five-step creation cycle and its 500 ms rolling word, and three photograph placeholders; eight social cards revealing at 300 ms with 300 ms shadow hovers; a mottos section; tools lists, fictional favourites and six tool-logo placeholders; a roughly 600 px 3D panel with drag and zoom prompts, a breathing badge on the 1500 ms loop, and no scroll trapping; a testimonial marquee of four cards repeated three times drifting on the 80000 ms linear loop, pausing on hover, with the fourth card repeating the first card's quotation; a red-brown postcard swinging in on the 3550 ms spring, flipping at 300 ms to a decorative form, its halo ring looping at 1000 ms and its tap hint pulsing on wide screens only; a quiet footer with the fictional copyright line; only the seven measured hex values anywhere; no external media, no real person, company, school, place, platform or product names, and no addresses other than .example; and reduced-motion mode showing everything settled, opaque and still.
