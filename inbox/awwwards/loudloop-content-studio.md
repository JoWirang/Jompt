---
title: Loudloop Content Studio
sourceUrl: https://www.gethyped.nl/
siteType: Agency & Studio
author: tole
tags: social content, agency, playful, video, scroll animation
---

# Loudloop Content Studio

## Role

You are a front-end builder recreating a single-page marketing site for a fictional social-first content studio. Build it as one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. A small animation library loaded from a public CDN is allowed for scroll-driven and pointer-driven motion, but the page must still read correctly if that library fails to load: every section, heading, card, and call to action must be present in the static markup and legible without JavaScript.

## Goal

Produce a loud, cheerful, cream-and-candy agency homepage that sells short-form social content, commercials, brand films, case-study videos, recruitment films, event aftermovies, and photography. The page should feel like a stack of oversized rounded cards, tilted stickers, and looping video tiles, with huge tight-tracked headlines, pill buttons whose corners morph on hover, and playful elastic motion everywhere the pointer goes. The visitor journey is: a giant promise in the hero, proof numbers, an audience picker, a strategy statement, four stacked expertise panels, a numbered services list, selected work, and a contact footer with a message form.

## Rules

- Use only the fictional brand, people, clients, and copy given in this specification. Do not invent real company names, real client logos, or real contact details.
- All email addresses and links must use the `.example` suffix, for example `hello@loudloop.example`. Never use a real-looking domain for fictional contact details.
- Every photograph and video is a labelled placeholder box: a rounded rectangle with a soft gradient or solid candy fill, a small centred label such as "Placeholder: vertical short-form video, baker dusting croissants", and a play glyph where a video is implied. Do not hotlink stock imagery and do not leave empty grey boxes without labels.
- Do not build any cookie banner, consent dialog, privacy pop-up, newsletter modal, or marketing overlay of any kind.
- Keep the palette to the seven measured colours in section 1. Tints may be made with opacity over the cream background, but do not introduce new hues.
- Motion timings must follow the Motion Table in section 8A. Where the table says "not recorded", choose a tasteful value yourself and do not present it as measured.
- Respect `prefers-reduced-motion`: disable marquee loops, elastic pointer trails, and scroll-scrubbed transforms, and show all content in its resting state.
- Buttons and cards must be keyboard reachable with a visible focus ring, and hover-only effects must have a focus-visible equivalent.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours only:

- Warm cream page background: `#faf4ec`
- Near-black ink for text, outlines, and dark panels: `#161616`
- Off-white for cards and button faces: `#fffef7`
- Signal orange-red, the primary accent: `#fa5424`
- Bubblegum pink, secondary accent: `#fcb8fa`
- Bright sky blue, secondary accent: `#0d8dff`
- Fresh green, secondary accent: `#33c791`

The cream is the default ground for almost every section. Ink text sits directly on cream. The four candy accents are used as full-bleed panel fills, sticker pills, and card backgrounds, always with ink or off-white text chosen for contrast: ink on pink and green, off-white on blue and orange-red. Panels and cards use very large corner radii, roughly 1.5 to 2.5 rem, and thin ink outlines on some sticker elements. Shadows are soft, low, and warm rather than grey.

Typography is a single neutral grotesque sans-serif family throughout, in weights from light to bold, with semibold as the workhorse for headlines. Headlines are enormous and tight: the hero line runs at roughly 8rem on desktop with a line-height near 0.95 and letter-spacing around -0.05em; section headlines step down through roughly 6rem, 5rem, 3.5rem, and 2rem at the same tight tracking. Body copy is a comfortable 1rem to 1.25rem with line-height near 1.4. Small labels, eyebrows, and button text are semibold, sometimes uppercase, with normal tracking. Numbers in the proof strip and the numbered service list use the same grotesque at display size, never a serif or a mono face. If the exact family is unavailable, any clean humanist grotesque with a true semibold is acceptable; do not substitute a condensed, rounded, or display face.

Layout rhythm: a global page padding of about 2.5rem on desktop, sections separated by generous vertical space, content capped at a wide container, and cards arranged in asymmetric grids where neighbouring tiles are deliberately offset vertically and rotated by one or two degrees so the page feels hand-placed rather than gridded.

## §2 Header and navigation

A slim header sits at the top of the cream page. On the left, the fictional wordmark "Loudloop" in bold ink lowercase, followed by a small orange-red dot. In the centre or right, plain text links: "What we make", "Work", "About", "Jobs", and "Contact". On the far right, a pill call-to-action button labelled "Start a project" with an off-white face, ink text, and a small arrow glyph. The header is not a dark bar; it floats on the cream ground and stays legible over candy panels when it sticks. On scroll the header background may gain a translucent cream fill; the exact scroll threshold and fade timing are not recorded, so keep it subtle.

One navigation item, "What we make", carries a small chevron and opens a dropdown panel on hover and on focus: an off-white rounded card, roughly 15rem wide, listing the seven services from section 6, each row with a small arrow that slides in on hover. The measured dropdown behaviour is a fade plus a 4px upward settle over 150ms, and the chevron rotates over 200ms. The dropdown must also open from the keyboard and close on Escape.

Pill buttons everywhere share one signature interaction: the button background is a separate layer whose four corner radii animate on hover, so the pill appears to squish and re-round, over 450ms with a springy overshoot easing of cubic-bezier(0.34, 1.37, 0.64, 1). The label colour flips at the same time. This corner-morph is the single most repeated motion on the page and must be present on the header call to action, hero buttons, card links, and footer buttons.

On narrow screens the centre links collapse behind a menu button; the menu opens as a full-width cream panel with the same links at display size. The exact menu animation timing is not recorded.

## §3 Hero

The hero fills the first viewport on cream. An eyebrow line reads "Social-first content studio". Below it, a three-beat headline stacked over three lines, each line ending with a full stop: "Be loud." / "Be seen." / "Be booked." The middle line may carry an orange-red highlight swipe or a tilted pink sticker behind one word. Under the headline, one supporting sentence: "Social-first content that stops thumbs, reaches the right people, and turns attention into bookings."

Two buttons sit under the sentence: a filled ink pill "See the work" and an outlined pill "Plan an intro call", both with the corner-morph hover from section 2.

Around and behind the headline, scatter four to six tilted media tiles: vertical 9:16 placeholder boxes labelled as short-form videos, for example "Placeholder: vertical video, barista pouring latte art", "Placeholder: vertical video, sneaker unboxing on a pink set", and "Placeholder: vertical video, festival crowd at golden hour". Tiles are rotated between -6 and 6 degrees, have large radii, and a couple carry small sticker pills such as "12M views" or "Shot in one day". On desktop, moving the pointer across the hero tile cluster makes the nearest tile straighten, scale up slightly, and come to the front while its neighbours settle back; this pointer-follow tile behaviour is measured at 800ms with a strong overshoot easing of cubic-bezier(0.34, 1.56, 0.64, 1) applied to translate, scale, and rotate together. On touch devices the tiles simply rest at their tilted angles.

Below the hero copy, a proof strip presents two oversized statistics side by side: "10M+ organic views — attention you do not have to buy" and "30+ brands helped — from start-up to multinational". The numerals are display-size semibold; the captions are small and quiet. A thin ink rule separates the strip from the hero above.

## §4 Audience picker: who it is for

A section headed by an eyebrow "Who it is for" and a headline "You have a goal. We have ideas to spare." Below, a grid of six audience cards, two or three across on desktop:

1. "Companies and industry" — "Show what makes your team different."
2. "Brands and webshops" — "Content that makes your brand impossible to ignore."
3. "Retail and hospitality" — "From online attention to people through the door."
4. "Education" — "Show why students should choose you."
5. "Healthcare" — "Real people. Stories that land."
6. "Government and organisations" — "Make your message visible and understandable."

Each card is an off-white rounded rectangle with the audience name at heading size, a diagonal arrow glyph in the top corner, and the one-line promise beneath. On hover or focus, the card fill floods with bubblegum pink and the whole card rotates by about -1 degree; neighbouring cards in the row may tilt the opposite way by about 1 degree. The measured flood-and-tilt transition is 200ms. The whole card is a link to a fictional audience page such as `https://loudloop.example/for-retail`.

## §5 Strategy statement and expertise stack

First a centred statement block on cream: a large headline "Strong content starts with strategy, a sharp concept, and a clear goal." followed by a paragraph explaining that there are no loose videos without a plan, and that strategy, creativity, and smart formats combine into content that keeps working. A single outlined pill button reads "Meet the studio".

Then the expertise stack: four full-width rounded panels, each a different candy colour, that stack and pin as the visitor scrolls. Each panel carries an eyebrow "Expertise", a huge title, a two-digit index, an English slogan line, one paragraph, a text link, and a tilted media placeholder:

1. Pink panel — "Social strategy", index 01, slogan "Know what you are doing." Copy about translating brand, audience, and goals into a creative plan. Link: "More about social strategy".
2. Blue panel — "Content creation", index 02, slogan "Make them look." Copy about concepts through to production that grabs attention and makes the brand recognisable. Link: "More about content creation".
3. Orange-red panel — "Activation", index 03, slogan "Be where it matters." Copy about putting the story in front of the right people, organically and with paid campaigns. Link: "More about activation".
4. Green panel — "Data", index 04, slogan "Learn. Improve. Repeat." Copy about discovering what works and making every next production stronger. Link: "More about data".

Scroll behaviour: as each new panel arrives, the previous panel pins, rotates a few degrees, scales down toward 0.7, tilts back in 3D, and fades out while the next panel covers it. This is a scroll-scrubbed effect tied to one viewport height of scrolling per panel, with a gentle power1.in ease on the transform and power1.inOut on the fade; because it is scrubbed, it has no fixed millisecond duration. A small "scroll" hint near the stack fades out over 200ms once the stack is reached. If reduced motion is preferred, or on small screens where pinning is impractical, the four panels simply stack in normal flow with no rotation.

Inside each panel, the media placeholder is a rounded box rotated about 2.5 degrees, filled with a contrasting candy colour, labelled for example "Placeholder: behind-the-scenes photo, studio shoot with ring light".

## §6 What we make: numbered services

An eyebrow "What we make" introduces a list of seven services. Each row shows a two-digit number, a large service title, a bold one-line promise, a short paragraph, and a link. Rows are separated by hairline rules, and several rows include a wide media placeholder beside the text:

1. "Social content" — "Fresh content every month. More visible every month." Concept, shoot, and edit handled end to end so the client can focus on the business. Link: "Discover social content".
2. "Commercials" — "One strong idea. All the attention." Creative campaigns that set the brand apart and get people moving. Link: "Commercials".
3. "Brand films" — "Show what truly makes you different." People, craft, and story in one film, for customers and future talent alike. Link: "Brand films".
4. "Client cases" — "Let your customers do the talking." Real stories from happy clients as proof. Link: "Client cases".
5. "Recruitment videos" — "Show talent where it belongs." An honest, attractive picture of the company, culture, and workplace. Link: "Recruitment videos".
6. "Aftermovies" — "Live it all over again." Energetic event films for visitors reliving the day and everyone who missed it. Link: "Aftermovies".
7. "Photography" — "Photography that hits just as hard." Photos for site, social, and campaigns, often in one shoot and one style with the video. Link: "More about photography".

Where a service row is expandable, the accordion opens with a grid-rows transition measured at 600ms with cubic-bezier(0.625, 0.05, 0, 1), and its chevron rotates over the same 600ms while its colour shifts over 300ms. Only one row needs to be open at a time; the first row may start open.

A wide statement band follows the list: the headline "Content that scores." with a paragraph about telling the client's story in a way the audience feels, creatively made, smartly placed, and aimed at results, plus a filled pill button "Start the noise". Behind or beside this band, a pointer-trail effect may spawn small tilted media thumbnails as the pointer moves across it: each spawned thumbnail pops in with an elastic scale over 600ms, drifts with the pointer's velocity over 1500ms with a power4.out ease, then shrinks away over 300ms after a 100ms delay with a back.in ease. Cap the number of live thumbnails, throttle spawning to pointer distance travelled, and disable the effect entirely for touch and reduced-motion visitors. The thumbnails are the same labelled placeholder boxes, miniaturised.

## §7 Selected work and results cards

A section headed "Selected work" with a link "See all our work". Three large case cards sit in an asymmetric row, each a tall rounded media placeholder with a headline and a fictional client name:

1. "From zero to fully booked in three weeks" — client "Crumb and Craft Bakery".
2. "Soft in flavour, strong on screen" — client "Juniper Roast Coffee".
3. "Content you can almost taste" — client "Verde Taco Bar".

Each card is a link to a fictional case page such as `https://loudloop.example/work/crumb-and-craft`. On desktop the three cards parallax at different rates while the section scrolls through the viewport: the first rises least, the third most, in a linear scrubbed motion with no fixed duration. On screens 478px wide and below this parallax is disabled and the cards stack.

Nearby, a draggable infinite strip of smaller result cards loops horizontally: the strip auto-scrolls slowly, can be grabbed and dragged with pointer or touch, and wraps seamlessly. While pressed, the cards tilt and shrink slightly (scale 0.95, random rotation up to about 10 degrees) over 500ms with a back.inOut ease, then spring back on release; the strip position itself eases toward the drag target over 500ms with a power3 ease. Cards in the strip are small candy-coloured tiles with a metric and a label, for example "3.2M views — one bakery short", "48K saves — recipe series", and "Sold out — weekend drop". Duplicate the set in markup or script so the wrap has no visible seam, and pause auto-scroll while the strip is hovered or focused.

A second playful cluster, the results fan, shows five overlapping tilted cards. Moving the pointer across the cluster straightens and enlarges the card under the pointer (scale 1.1, rotation to 0) over 800ms with an elastic.out(1, 0.75) ease, while the previously active card relaxes back to a random tilt over the same 800ms; leaving the cluster recentres everything with the same elastic ease. On touch devices the cards rest fanned and tappable.

A horizontal marquee band may run between sections: a repeating line of sticker words such as "Strategy — Concept — Shoot — Edit — Post — Repeat —" translating linearly over 30000ms per loop, infinite, pausing on hover. Keep the marquee text decorative and hidden from assistive technology, with the same words available in normal copy nearby.

## §8 Contact footer and message form

The footer is a dark ink panel with large radii, or a cream section ending in an ink band. It opens with a huge line "Let's make some noise!" and a sub-line inviting the visitor to mail directly, with the fictional address `hello@loudloop.example` as a large underlined link and a filled pill button "Start a project".

Footer columns: "Expertises", "Work", "About", and "Contact" links; a "Follow us" column with fictional social links to `https://social.example/loudloop`; a contact column with the email above, a fictional phone number "+31 6 1234 5678", and a fictional address "14 Confetti Lane, 1234 AB Exampletown"; and legal links "Terms" and "Privacy statement" pointing at `.example` pages. A bottom row carries "© 2026 Loudloop" and "Design by the Loudloop studio".

A contact form, reachable from the header and footer calls to action, collects: full name (required), email (required), phone (optional, marked "Optional"), and message (required), plus a required checkbox "I accept the privacy terms" with the terms as a link. The submit button reads "Send message", and an alternative line offers "Or call +31 6 1234 5678". On submit, show an inline success panel: "Thanks for your message! We have received it and will get back to you soon. Get ready to make some noise." On failure show "Something went wrong while submitting." with a retry path. The form may be a slide-over panel with a "Close" button; its open and close timing is not recorded, so use a calm 300ms fade-and-rise and trap focus while it is open. Validate required fields inline with orange-red error text and do not submit anywhere real; a front-end-only confirmation is correct for this replica.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be presented as measured. Loader, spinner, and consent artefacts are excluded from all counts and from this table.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Pill button background, hover/focus | Four corner radii morph, label colour flips | 450ms | cubic-bezier(0.34, 1.37, 0.64, 1) | Rendered capture, both viewports |
| Hero tile cluster, pointer move (desktop, hover-capable, min-width 768px) | Nearest tile translate/scale/rotate to front, neighbours settle | 800ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Rendered capture and stylesheet |
| Audience card, hover/focus | Fill floods pink, card rotates about -1deg | 200ms | ease | Stylesheet |
| Header dropdown, hover/focus | Fade in, settle up 4px; chevron rotates | 150ms panel, 200ms chevron | default ease | Script-injected stylesheet |
| Expertise stack, scroll | Previous panel pins, rotates, scales to 0.7, tilts in 3D, fades | Scrubbed over one viewport height, no fixed ms | power1.in transform, power1.inOut fade | Script literal |
| Scroll hint near expertise stack | Fades out when stack is reached | 200ms | default | Script literal |
| Services accordion, click | Rows expand/collapse, chevron rotates, colour shifts | 600ms expand and rotate, 300ms colour | cubic-bezier(0.625, 0.05, 0, 1) | Script-injected stylesheet |
| Statement band pointer trail | Thumbnail elastic pop-in, drift with velocity, shrink out | 600ms in, 1500ms drift, 300ms out after 100ms delay | elastic.out(2, 0.6), power4.out, back.in(1.5) | Script literal |
| Draggable results strip | Position eases to drag target; cards tilt and scale 0.95 while pressed | 500ms and 500ms | power3; back.inOut(3) | Script literal |
| Results fan, pointer move | Active card straightens, scale 1.1; previous card relaxes | 800ms | elastic.out(1, 0.75) | Script literal |
| Selected work cards, scroll (above 478px) | Three cards parallax at different rates | Scrubbed, no fixed ms | none (linear) | Script literal |
| Mobile swipe hint arrow | Nudges 5px sideways, infinite | 1200ms | ease-in-out (rendered as linear in capture) | Rendered capture, mobile |
| Marquee band | Horizontal loop, pauses on hover | 30000ms per loop, infinite | linear | Stylesheet |
| Generic link and icon hovers | Colour and transform shifts | 200ms to 300ms | ease and cubic-bezier(0.509, 0.188, 0.041, 0.989) | Stylesheet |
| Smooth scrolling | Eased wheel scrolling, lerp 0.1, wheel multiplier 0.7, touch smoothing off | Continuous | n/a | Script literal |
| Hero headline entrance | Lines reveal on load | not recorded | not recorded | Not observed |
| Header background on scroll | Translucent cream fill appears | not recorded | not recorded | Not observed |
| Mobile menu open/close | Full-width panel reveal | not recorded | not recorded | Not observed |
| Contact form panel open/close | Fade and rise | not recorded | not recorded | Not observed |
| Statistic counters | Numbers count up into view | not recorded | not recorded | Not observed |

Rendered capture summary for honesty: desktop produced 145 raw animation events, of which 105 were started transitions and 40 were cancellations; excluding one consent-dialog artefact leaves 104 genuine started events, dominated by the 450ms button corner-morph and the 800ms hero tile motion. Mobile produced 112 raw events, of which 103 were started and 9 were cancellations, all 103 genuine, dominated by the 450ms corner-morph, a 600ms card transform, and the infinite 1200ms swipe-hint nudge. No consent control was clicked in either viewport.

## Responsive

Three stylesheet breakpoints shape the layout: 991px, 767px, and 479px. Above 991px the full desktop composition applies: 2.5rem page padding, multi-column card grids, the hero tile cluster scattered around the headline, and display headlines at full size. Between 768px and 991px, grids drop to two columns, headline sizes step down, and the expertise panels keep their stacked scroll behaviour with reduced padding. At 767px and below, audience and work cards stack in one column, the header links collapse behind the menu button, the hero tiles become a horizontal swipeable row with a small animated swipe hint (the 1200ms nudge in the Motion Table), and the proof statistics stack vertically. At 479px and below, page padding tightens, headlines reach their smallest step while staying tight-tracked, buttons stretch closer to full width, and the selected-work parallax is disabled.

Honest limits: the layout was verified from the rendered page at desktop 1440x900 and mobile 390x844, and from the stylesheet breakpoints above. Intermediate widths, landscape phones, and very large monitors were not directly verified, so interpolate sensibly between the stated breakpoints rather than inventing new compositions. Hover effects are desktop-only by design; every hover state needs a tap or focus equivalent that does not hide content.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up anywhere on the page.
- No real client logos, real testimonials with real names, or real photography; all media are labelled placeholders and all clients are fictional.
- No pricing table, checkout, cart, account login, or member area.
- No blog index, article pages, search box, or language switcher in this replica; navigation links point at fictional `.example` destinations.
- No autoplaying sound, no video with audio, and no background music.
- No dark-mode toggle; the cream-and-candy scheme is the only theme.
- No chat widget, support bubble, or newsletter pop-up.
- No map embed; the footer address is plain text.

## Build

Build one page with semantic landmarks: header with nav, main with one section per numbered part above, and a footer. Use CSS custom properties for the seven palette colours, the radius scale, and the headline size steps so the candy panels and sticker pills stay consistent. Implement the button corner-morph with a background layer whose four corner radii transition together at 450ms with the springy easing from the Motion Table. Implement the expertise stack and selected-work parallax with scroll-driven animation, either a small library or native scroll timelines, always with a static stacked fallback. Implement the hero tile pointer-follow, results fan, draggable strip, and pointer trail in vanilla JavaScript with pointer events, gated behind hover-capable media queries and the reduced-motion preference. Keep all copy in the markup, not injected by script, so the page is complete without JavaScript. Form handling is front-end only: validate, then swap in the success or error panel.

## Verify

- Open the page at 1440x900 and 390x844 and confirm every section from hero to footer renders, stacks, and remains readable with JavaScript disabled.
- Hover and keyboard-focus every pill button and confirm the corner-morph runs at 450ms with the overshoot easing and the label stays legible.
- Move the pointer across the hero tiles, the results fan, and the statement band on desktop; confirm the 800ms elastic tile motion, the fan straightening, and the thumbnail trail, then confirm all three are inert on touch and with reduced motion enabled.
- Scroll through the expertise stack and confirm each panel pins, tilts, scales, and fades as the next covers it, and that the selected-work cards parallax only above 478px.
- Open and close the services accordion and the header dropdown by mouse and keyboard; confirm the 600ms accordion easing, the 150ms dropdown fade, and visible focus rings throughout.
- Submit the contact form empty, then complete; confirm inline errors, the success panel, and that nothing is sent to a real endpoint.
- Search the finished page for any real brand name, real email domain, or consent banner; there must be none. Confirm only the seven palette colours appear as hex values.
