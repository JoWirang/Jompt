---
title: Confetti Cove Celebrations
sourceUrl: https://miamipartydecor.com/
siteType: Landing Page
author: tole
tags: balloons, events, celebrations, landing page, quote flow
---

# Confetti Cove Celebrations

## Role

You are a senior front-end designer and developer building a single-page marketing and enquiry site for Confetti Cove, a fictional celebration-styling studio. The studio designs, delivers, and installs balloon arrangements, photo backdrops, room surprises, and event installations for birthdays, baby celebrations, bridal gatherings, corporate occasions, and waterfront events in the fictional coastal towns of Coral Bay and Lantern Harbour. Build the page as a polished, conversion-focused landing page: a photographic hero, an interactive style-finder, a browsable catalogue of looks with an add-to-quote basket, a multi-step request form, service and occasion grids, featured setups, delivery information, inspiration cards, a process strip, frequently asked questions, testimonials, and a footer. Every brand name, person, place, price, review, and line of copy in this specification is fictional. Use labelled placeholder boxes for all photography; do not hotlink or reproduce real imagery.

## Goal

The page must persuade a visitor planning a celebration to do one of three things: start the style-finder quiz, add one or more looks to a quote basket, or open the quote request form. Secondary goals are to communicate same-day delivery where the schedule allows, full setup handled by the studio, and a clear service area. The tone is warm, capable, and a little playful: generous white space, rounded cards, and a vivid magenta accent used sparingly.

## Rules

- One page only. Navigation items may scroll to sections on the same page or open panels; do not build separate routes.
- All copy, names, places, prices, and reviews are fictional, exactly as supplied in this specification or invented in the same spirit. Contact details use .example addresses only, for example hello@confetticove.example.
- No cookie or consent banner of any kind. Do not replicate, imitate, or include one.
- No real logos, brand names, character names, or city names from any existing business. The studio is Confetti Cove; the towns are Coral Bay and Lantern Harbour.
- Photography is represented by labelled placeholder boxes with descriptive captions, for example "[Photo placeholder: magenta and gold balloon arch over a dessert table]". Keep the aspect ratios specified per section.
- The quote flow is a front-end simulation: validate fields gently, show a summary, and end with a thank-you state. Do not send data anywhere.
- Respect prefers-reduced-motion: when it is set, disable slide, fade, orbit, and pulse animations and make transitions effectively instant.
- Keep the design light by default with an inverted (dark) mode toggle in the header that restyles surfaces, text, and borders without changing layout.
- Every interactive element needs a visible focus state and an accessible label. Sliders need previous and next buttons as well as swipe or drag support.
- Do not invent motion timings beyond the Motion Table in §8A. Where a timing is marked not recorded, choose a restrained value consistent with neighbouring rows and note the assumption in a code comment.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as the core system:

- Magenta primary: #C6005A — primary buttons, active states, key links, the add-to-quote control.
- Bright pink accent: #E3007C — hover states, highlights, small badges, gradient partner for the primary.
- Ink: #20222B — headings and body text on light surfaces; the main dark surface in inverted mode.
- Paper: #FFFFFF — card surfaces, header background, text on magenta and on dark surfaces.
- Mist: #F7F7FB — page background tint and alternating section background.
- Butter yellow: #F7D66E — seasonal badge, star ratings, small celebratory accents; never body text.
- Lagoon teal: #20B7A5 — success states, delivery checkmarks, secondary accent in the style-finder.

Supporting neutrals such as hairline borders and muted text should be derived as tints and shades of ink and mist rather than introducing new hues. Gradients, where used, run from the magenta primary to the bright pink accent, or from ink to a slightly lifted ink in inverted mode. Photography placeholders may use soft washes of pink, yellow, and teal to suggest balloon colour stories, always behind a clear label.

Type is by character, not by named family. Headings use a rounded, friendly geometric sans-serif with soft terminals, bold weight, tight letter-spacing, and sentence case; the hero headline is large, roughly clamp-sized between phone and desktop, with a line height near 1.05. Body text uses a clean humanist sans-serif at a comfortable reading size with a line height around 1.55. Eyebrow labels above section headings are small, uppercase, letter-spaced, and coloured magenta or muted ink. Buttons use the heading face at semibold weight. Numbers in the marquee-number cards and the step indicator use the heading face at heavy weight. A serif italic may appear sparingly in testimonial pull-quotes for contrast; keep it quiet.

Layout rhythm: a centred content column with generous side padding, sections separated by large vertical padding, cards with large corner radii and soft shadows, pill-shaped primary buttons, and circular icon buttons. The overall impression is a bright, tidy catalogue with celebratory colour, closer to a friendly shopfront than to an avant-garde portfolio.

## §2 Announcement bar and header

At the very top sits a slim announcement bar in ink or magenta with three short messages separated by dividers: "Balloon delivery from $48", "Serving Coral Bay and Lantern Harbour", and "Same-day delivery when the schedule allows", followed by a phone link "Call (555) 014-2280". On narrow screens the bar condenses to the single most important message plus the call link.

Below it, a sticky header on paper white holds the Confetti Cove wordmark on the left — the name in the rounded heading face with a small balloon-dot motif — and navigation in the centre or right: Services, Events, Themes, Ideas, and Videos. Services opens a mega-menu panel listing the service catalogue in columns: Balloon Bouquets, Celebration Backdrops, Balloon Arches and Garland, Room Balloon Styling, Balloon Sculptures, Boat Balloon Styling, Shimmer Backdrops, Balloon Walls, Balloon Boxes, Balloon Centrepieces, Greenery Wall Backdrops, Marquee Numbers, and Flower Arrangements. Events opens a panel of occasions: Bridal Shower, Birthday, Gender Reveal, Corporate Event, Valentine's Day, Mother's Day, Baby Shower, Welcome Home, and Kids' Celebrations. Themes lists fictional theme ideas such as "Retro Beach Club", "Teddy Bear Picnic", and "Jungle Canopy". Ideas lists article-style entries such as "24 Boat Celebration Theme Ideas" and "25 Balloon Styling Ideas for Your Next Event". On the right of the header sit a circular search button, a circular inverted-mode toggle, and a pill-shaped magenta "Get a Quote" button. The header gains a subtle shadow and slightly reduced height once the page scrolls. On mobile the navigation collapses behind a menu button that opens a full-height panel with expandable groups; the quote button remains visible.

Menu panels open with a fade-and-slide-down entrance (see §8A), close on outside click or Escape, and keep focus trapped while open on mobile. The search button opens a search field overlay with a text input and suggested terms; submitting it filters the catalogue section and scrolls to it, as a front-end simulation.

## §3 Hero

The hero is a full-width photographic band, tall on desktop and portrait-cropped on mobile, represented by a labelled placeholder: "[Photo placeholder: sweeping magenta, blush, and gold balloon arch framing a celebration table, guests blurred in the background]". A soft ink gradient rises from the bottom so white text stays legible. Content sits low-left within the content column: an eyebrow "Balloon styling and event design", the headline "Custom balloon styling for unforgettable celebrations", a supporting line "We design, deliver, and install arches, backdrops, and room setups for your event.", and two calls to action: a magenta pill "Request Event Styling" that opens the quote form, and a lighter pill "Find Your Celebration Style" that scrolls to the style-finder. On mobile the headline wraps to three or four lines, the buttons stack full-width, and the image placeholder keeps a portrait crop so the arch remains the subject. No carousel in the hero; a single strong image with a slow, subtle settle-in is enough, and any entrance timing not in §8A is not recorded, so keep it restrained.

## §4 Style-finder quiz

Directly below the hero sits the style-finder, a card on mist or paper with the heading "Find Your Celebration Style" and a three-step question flow. Step one asks "What styling do you want?" with the subline "Pick a styling type to get started." and a horizontally scrollable row of selectable option cards, each a small photo placeholder with a label: Balloon Bouquets, Marquee Numbers, Balloon Walls, Balloon Sculptures, Shimmer Backdrops, Celebration Backdrops, Room Balloon Styling, Boat Balloon Styling, Balloon Arches and Garland, Greenery Wall Backdrops, Flower Arches, Marquee Letters, Balloon Boxes, Balloon Centrepieces, and Flower Arrangements. Step two asks "What style should it feel like?" with vibe options such as Elegant, Playful, Romantic, Bold, and Minimal. Step three asks "What colours are you thinking?" with the subline "Pick up to three colours you would love to see together." and a row of colour swatches with names. A progress indicator reads "1 / 3" and updates per step, with previous and next arrow buttons at the sides of the option row. Selecting an option highlights it with a magenta ring and a small check; the question text swaps with a short crossfade-and-shift (see §8A for the swap timing). A brief highlight pulse draws the eye to each new question. While results load, show a simple floating balloon loader; it is a loading artifact, not a design feature to elaborate.

Below the questions, a "Matching Services" results area shows a count line such as "48 of 258 looks to explore" and the instruction "Tap + Quote to add a service to your request." Results are a horizontal slider of look cards. Each card has a photo placeholder, a fictional look name such as "Sixteenth Birthday Balloon Room", "First Birthday Backdrop", "Helium Bouquet in Chrome Colours", "Two Hundred Roses Flower Box", "Blue and Gold Balloon Column", or "Golden Fiftieth Number Sculpture", and a "+ Quote" pill button. Tapping "+ Quote" adds the look to the quote basket, flips the button to an added state, and updates a basket count in the header area or a floating basket pill. Arrow buttons scroll the slider by one card group; cards snap neatly. If results cannot load, show an honest empty state: "We could not load these choices. Please try again." with a "Try again" button. Options are real buttons; the current step is announced politely.

## §5 Quote request form

The quote form opens as a modal panel over a dimmed backdrop when any quote call to action is tapped, or when the basket pill is tapped with items inside. The panel header reads "Request This Styling" with a step indicator "1 of 4" and a close button. Step one, "What are we starting with?", lists the basket items (or a chosen service) and offers "Customise Balloon Colours" swatches, with the note "You can adjust colours now and describe changes later." Step two, "When should everything be ready?", offers a date picker presented as a month calendar grid with weekday headers and previous/next month arrows, plus a time select with half-hour slots from 8:00 AM to 11:30 PM, and a delivery address field with the helper "Address suggestions and delivery planning use map services. Avoid sensitive personal information in notes." Step three, "What should we adjust?", is a notes textarea with the placeholder "Add style notes, substitutions, extra details, or anything we should know." Step four, "How should we reach you?", collects name, email, and phone with the note "Phone or email is enough to send the request.", followed by a summary block listing Budget, Ready By, and Address, each showing an em dash until filled. A small-print line reads "We use your details to prepare your quote and contact you about your request. Sending a request does not confirm a booking or sign you up for marketing." with fictional Privacy and Terms links pointing to .example pages.

Footer controls are "Back", "Next", and on the final step "Send Request". Steps slide and fade in on change (see §8A). Validation is gentle: highlight the missing field, explain in plain words, and never clear entered data. On send, show a success state: "Request received." and "Thank you. Your request was received. We will contact you soon." with a "Close Request" button. The modal backdrop fades in and the panel slides up on open, and reverses on close, using the popup timings in §8A. Ornamental orbiting light beams may glow softly behind the panel header on desktop; keep them subtle, disable them under reduced motion, and never let them intercept clicks.

## §6 Services grid

A section headed by the eyebrow "What we create" and the heading "Explore Our Styling Services", with the intro "Choose your styling style. We will plan the design, delivery and installation, with rental pickup arranged when needed. Your quote will confirm the services and fees." A seasonal highlight card (for example a New Year's Eve card with a butter-yellow badge and "Explore ideas" link) may top the grid. The grid itself holds ten service cards, each with a photo placeholder, a title, and a one-line description: Balloon Bouquets ("Helium bouquets and polished balloon gifts with local delivery options."), Marquee Numbers ("Light-up numbers for birthdays, anniversaries, and milestone celebrations."), Balloon Walls ("Statement balloon walls for photos, birthdays, launches, and branded events."), Balloon Sculptures ("Custom balloon sculptures for birthdays, themed celebrations, and special occasions."), Shimmer Walls ("Premium shimmer wall backdrops for birthdays, corporate events, and evening celebrations."), Event Backdrops ("Custom backdrop setups with balloons, florals, shimmer, signage, and props."), Hotel Room Styling ("Romantic, birthday, welcome home, and surprise room setups handled end to end."), Boat Celebration Styling ("Balloon styling and compact luxury setups for boats, marinas, and waterfront events."), Balloon Garlands ("Organic balloon garlands for backdrops, tables, walls, doors, and poolside setups."), and Greenery and Flower Walls ("Green wall and floral-style backdrops for photo-ready event styling."). Cards lift slightly and deepen their shadow on hover with the standard card transition in §8A; the whole card is a link-like target that opens the quote form preselected with that service. Under the grid, three reassurance items with small icons: "Same-day delivery — Balloon delivery options when the schedule allows.", "Full setup handled — Delivery, installation, styling, and pickup when needed.", and "Local service area — Serving Coral Bay and Lantern Harbour events."

## §7 Occasions, process, and featured setups

The occasions section carries the eyebrow "Event styling in Coral Bay" and the heading "Styling for Every Event", intro "Find a style for birthdays, baby celebrations, bridal showers, corporate events, and special surprises." Eight occasion cards follow, each with a photo placeholder, title, and short line: Birthday Styling, Baby Shower Styling, Kids' Celebration Styling, Romantic Room Styling, Wedding and Bridal Shower Styling, Gender Reveal Styling, Corporate Event Styling, and Welcome Home Styling. Descriptions stay practical, e.g. pink-and-blue reveal backdrops for gender reveal.

Next, a process band with the eyebrow "Handled for you" and heading "We Design, Deliver and Install" shows four steps with numbered or icon markers: Custom Design ("We plan the colours, theme and layout around your occasion and space."), Delivery ("Our team brings your styling to the agreed venue."), On-Site Setup ("We arrange the balloons, backdrops and props in your event space."), and Rental Pickup ("We arrange collection when needed and confirm the details in your quote.").

The featured setups section, eyebrow "Find your style", heading "Featured Event Setups", intro "Explore these examples and tell us which colours and details you like.", is a slider or masonry-style grid of ten look cards with longer captions, for example: "Photo Backdrops for Celebrations — A tropical birthday arch backdrop with large aqua, pink, blush, and orange balloons and floral accents."; "Butterfly Birthday Balloon Setup — An organic garland in pink, lilac, and beige with floral balloons and butterfly details."; "Hotel Room Birthday Styling for a Fortieth — Red, black, and chrome silver ceiling balloons with a marquee number."; "Garden Balloon Wall — Oversized garden flowers over a green organic balloon wall with gold centres."; "Welcome Home Styling with Blue Moon Backdrop — Silver shimmer wall, organic garland, star elements, and a butterfly light."; "Helium Bouquet with Chrome Colours — Large chrome latex balloons with small helium accents, floating at varied heights."; "Valentine Room Balloon Styling — Red floating hearts around a heart-shaped balloon mosaic with a rose-petal pathway."; "Photo Wall Backdrop — A gold and black shimmer backdrop with cinematic foam cutouts for a photo feature."; "Mega Birthday Room Styling for a Twelfth — Rose-gold accents and layered garlands around the bed and doorway."; and "Silver and White Birthday Room — Hanging star foil balloons, clear bubble balloons, and floor mosaic letters." Each card offers the same "+ Quote" action as the catalogue. A closing line under the grid reads "Have a date and venue in mind? Tell us what you are planning." with a magenta "Get a Quote" button.

## §8 Delivery, inspiration, how it works, FAQ, reviews, footer

Eyebrow "Delivery and setup", heading "Same-Day Balloon Delivery and Event Setup in Coral Bay", body explaining delivery to hotels, restaurants, homes, venues, marinas, and offices, and a checklist with teal checkmarks: "Serving Coral Bay and Lantern Harbour", "Same-day balloon delivery when schedule and inventory allow", "Hotel room, suite, condo, home, and office styling", "Boat, marina, restaurant, and venue setup coordination", and "Pickup for rentals and larger installations when needed". A link reads "View Balloon Delivery Details".

The inspiration section, eyebrow "Inspiration", heading "Ideas for Your Celebration", intro "Find themes, colour combinations and details to share with us.", shows four article cards with photo placeholders and fictional titles: "25 Balloon Styling Ideas for Your Next Event", "11 Sweet Sixteen Balloon Ideas for a Birthday Celebration", "24 Boat Celebration Theme Ideas for Your Celebration", and "13 Red and Pink Heart Arch Ideas for Proposals".

The how-it-works strip, eyebrow "How it works", heading "From Idea to Installed Styling", has four numbered steps: Choose your style ("Browse our services or send an inspiration photo."), Share event details ("Tell us your date, venue, guest arrival time and budget."), Review your quote ("Agree on the design, services, timing and price."), and We deliver and install ("We set up at your venue and collect rentals as arranged.").

The FAQ section, eyebrow "Questions", heading "Coral Bay Event Styling FAQ", is an accordion of six questions with fictional answers in the same practical tone: how far in advance to book (a week for large installations, same-day possible for bouquets), whether same-day delivery is available, what affects price and delivery fee (fees from $48, depending on distance, parking, access, setup time, crew, and pickup), whether there is a minimum order (ask when requesting a quote, include a budget), how much setup time and access is needed (venue rules, elevators, hotel access approval), and whether rentals are collected afterwards (depends on the booking; confirm the access window and any removal fee). Accordion rows expand with a height-and-fade transition (see §8A), one open at a time, with a rotating chevron.

The reviews section, heading "Read our customer reviews", shows six short fictional testimonials in cards with butter-yellow star rows: "Beautiful balloons for my daughter's birthday. Custom colours and great design." — Marina L.; "All I have to say is wow. They did an amazing job for my sister's bachelorette celebration. Thank you so much." — Laurel D.; "The best service in town. And very beautiful and creative designs." — Yossi K.; "Amazing service, very polite on the phone, patient. I will keep using this vendor all the time." — The Rosen Family; "Confetti Cove made my sixtieth birthday amazing and meaningful. Highly recommend." — Keith B.; and "Amazing job on my uncle's recent event. The balloons and set-up were perfect." — Brian D. A closing call-to-action band follows: "Get a Celebration Styling Quote", "Contact hours: 8 AM to 9 PM. Online requests open 24/7.", and a magenta quote button.

The footer is ink-dark with the wordmark, columns of links (About Us, Contact Us, FAQs, Balloon Delivery), the email hello@confetticove.example, small-print links to fictional Privacy Policy, Terms and Conditions, and Refund Policy pages on .example addresses, and the line "© 2026 Confetti Cove Studio". No consent-settings link, no banner, nothing of that kind.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is marked not recorded and must not be presented as measured. Loading-spinner artifacts are excluded from the genuine counts and from the design rows below.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Buttons, cards, links on hover and focus | background-color, border-color, colour, box-shadow, transform | 200 ms | ease | Rendered transitions, both viewports; measured button transition variable |
| Catalogue and service cards on hover | transform lift with box-shadow deepening | 200 ms | ease | Rendered; the most frequent transition pair in capture |
| Header menu panels and mobile submenu on open | slide-in from top with fade | 400 ms | ease in stylesheet; linear reported by capture | Rendered animation, desktop and mobile |
| Rotating or fading showcase elements | fade-in | 600 ms rendered; 400 ms in some mobile rows | linear reported by capture | Rendered animation |
| Search field and form fields on focus | border-color, box-shadow, background-color | 200 ms | ease | Measured field transition variable; rendered border transitions |
| Option chips and selectable cards | border colour on all four sides | 180 ms | ease | Rendered transitions, both viewports |
| Style-finder question swap | opacity and transform crossfade-shift | 260 ms | cubic-bezier(0.22, 0.72, 0.22, 1) | Measured swap duration and easing variables; rendered opacity/transform rows at 260 ms on mobile |
| Style-finder container resize between steps | min-height, padding, gap, margin adjustments | 340 ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured resize duration and easing variables |
| New-question highlight pulse | highlight animation on the question heading | 1500 ms | ease-in-out | Measured stylesheet animation |
| Quote basket pill entrance | slide and settle into place | 300 ms | cubic-bezier(0.2, 0.75, 0.25, 1) | Measured stylesheet animation |
| Modal backdrop open and close | fade in / fade out | 400 ms | ease | Measured stylesheet; rendered backdrop rows |
| Modal panel close | slide out downward | 400 ms | ease | Measured stylesheet; rendered row |
| Form step change | step content slides and fades in | 220 ms | ease | Measured stylesheet animation |
| Form success state | success message rises and fades in | 280 ms | ease | Measured stylesheet animation |
| Accordion and expanding rows | height with opacity | 260 ms height, 200 ms opacity | ease | Measured stylesheet transition |
| Slider arrows and small icon buttons | transform nudge, opacity | 180 ms | ease | Rendered and measured transitions |
| Ornamental beams behind quote panel | slow orbit of three light beams | 14000 ms, 18500 ms, 23000 ms | linear, infinite | Measured stylesheet animations |
| Ornamental beam glow | opacity pulse | 7200 ms, 9400 ms, 6600 ms | ease-in-out, infinite | Measured stylesheet animations |
| Neon accent in request panel | glow pulse | 1050 ms | ease-in-out, infinite | Measured stylesheet animation |
| Slider programmatic scroll | smooth scroll to card group | 420 ms | not recorded | Script literal for slider duration; easing not recorded |
| Hero image entrance | settle-in | not recorded | not recorded | Not isolated in capture |
| Scroll-triggered section reveals | fade or rise on entering viewport | not recorded | not recorded | Not isolated in capture; do not invent |
| Testimonial or featured slider autoplay | auto-advance | not recorded | not recorded | No autoplay timing observed |

General motion character: short, soft, and functional. Almost everything interactive settles in 180–260 ms with a plain ease; panels and menus take 400 ms; only ornamental glows run long and slow. Nothing bounces, nothing springs dramatically, and reduced-motion preferences remove the ornamental loops entirely.

## Responsive

Design and verify at a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844; those are the two sizes this specification is grounded in, and intermediate widths should interpolate sensibly rather than being treated as separately verified. On desktop, the content column is wide with multi-column card grids (three to four across for services and occasions), the mega-menu opens as a panel under the header, the style-finder option row shows several cards at once with side arrows, and the quote modal is a centred panel. On mobile, grids collapse to one or two columns, the navigation moves behind a menu button with expandable groups, the hero placeholder switches to a portrait crop with stacked full-width buttons, the style-finder becomes a swipeable single-card row, catalogue sliders show one card with a peek of the next, the quote modal becomes a near-full-screen sheet sliding up from the bottom, and a floating quote or basket pill stays within thumb reach. The announcement bar condenses to one message plus the call link. Touch targets stay at least 44 px. Text never overlaps placeholders, and horizontal scrolling is confined to intentional sliders with visible arrows. Honest limit: tablet widths and very large monitors were not separately verified; use fluid grids and a maximum content width so they degrade gracefully.

## What does not exist

- No cookie or consent banner, settings link, or preferences dialog.
- No real photography, logos, brand names, character themes, or city names; placeholders and fictional copy only.
- No checkout, cart payment, account system, login, or order tracking. The basket only feeds the quote request.
- No separate pages or routes; everything lives on the one landing page, with panels and a modal for depth.
- No blog article bodies, video player, map embed, live chat widget, or social feed. Inspiration cards and the Videos nav item are visual entries only.
- No autoplay hero carousel, parallax scrolling, scroll-jacking, or full-screen loader intro.
- No pricing table with fixed packages; prices appear only as fictional starting points such as delivery from $48, with the quote confirming the total.

## Build

Build as a single self-contained page with semantic landmarks: header, main with labelled sections, and footer. Use CSS custom properties for the seven palette values and for the shared transition timings so the 200 ms button transition, 260 ms question swap, and 340 ms container resize stay consistent. Implement the style-finder as a small state machine (step, selections, results) with the results slider fed by a local array of fictional looks; the add-to-quote action updates a basket array and the basket pill count. Implement the quote modal as a four-step form with a summary that reflects basket items, date, time, address, and contact details, ending in the success state. The inverted-mode toggle flips a class on the root element and swaps surface, text, and border variables; persist the choice only in memory for the session. Sliders use scroll-snap with arrow buttons scrolling by card width, matching the 420 ms programmatic scroll feel. Accordions use buttons with aria-expanded and animate height and opacity. All placeholder boxes carry visible labels and descriptive alternative text. Keep JavaScript framework-free or use a light framework if preferred; the behaviour matters, not the stack. Focus must be visible; the modal traps and returns focus.

## Verify

- Open at 1440 × 900: all sections render in order with no overlap.
- Open at 390 × 844: portrait hero, stacked buttons, menu panel, swipeable style-finder, single-card sliders with a peek, bottom-sheet quote modal, and a reachable quote pill.
- Run the style-finder through all three steps; confirm the progress indicator, selection rings, question swap, and matching-services count update, and that "+ Quote" adds items and updates the basket.
- Open the quote form from the header, from a service card, and from the basket; walk all four steps, trigger gentle validation, and reach the "Request received." success state.
- Toggle inverted mode and confirm surfaces, text, and borders restyle with no layout shift.
- Check hover and focus transitions feel consistent with §8A: 200 ms ease for buttons and cards, 400 ms for menu panels, 260 ms for the question swap.
- Enable reduced motion and confirm ornamental orbits, pulses, and slides are disabled.
- Search the finished page for any real brand or city names, any non-.example contact address, and any consent banner; there must be none.
- Confirm every image area is a labelled placeholder.
