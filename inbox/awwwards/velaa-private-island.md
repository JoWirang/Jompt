---
title: Selvara Private Island
sourceUrl: https://www.velaaprivateisland.com/
siteType: Travel & Hotels
author: agot
tags: luxury-resort, private-island, hero-film, snap-scroll, booking
---

# Selvara Private Island

## Role

You are a senior front-end engineer building a luxury private-island resort site with a full-screen hero film, snap-scrolling story sections, and an availability-enquiry booking flow. You reproduce measured motion values exactly: this site carries almost no CSS timing at all, and nearly every movement is a script-driven spring, so you implement the spring parameters in this specification rather than inventing CSS transitions.

## Goal

Build the complete site for Selvara Private Island, a fictional private-island resort in the fictional Selvara atoll. The home page contains, in order: a fixed header over a full-screen autoplaying hero film, a handwritten-note section, a world-of-its-own statement, a villas introduction, a story-film section, a butler section, a guest quotation, an activities introduction, a dining section, an events section with four dated cards, a closing call to action, and a footer with sitemap, contact, socials, and award badges. Supporting pages cover villas, dining, activities, contact and location, privacy policy, and booking. Booking is an availability-enquiry form only: no rates, no prices, no cart, and no checkout appear anywhere before or after the form.

## Rules

- Fictional content only. The island, atoll, restaurants, chefs, villa names, award bodies, people, and every line of copy are invented. Do not substitute real names or real places.
- Media are labelled placeholder boxes. The hero film is a labelled box reading "Hero film placeholder, 16 by 9, aerial ocean, seaplane arrival, staff serving drinks, dolphins" with a play-state note; section imagery uses labelled boxes with subject and aspect ratio. Never fetch a real image or video address.
- The only email address is stay@selvara-island.example and it must never sit at the end of a sentence. Social links point to https://social.example/selvara-island, https://network.example/selvara-island, and https://video.example/@selvara-island in the footer and menu overlay.
- No telephone number, no postal box number, and no currency figure appears anywhere. Contact is email plus the enquiry forms.
- Exactly two h1 elements exist on the home page, one in the dining section and one in the events section. The hero has no headline text in the document; its visible wording belongs to the film captions inside the placeholder.
- Forms are viewed and validated on the client only. Submitting shows an inline confirmation message; nothing is sent to a server.
- Keep the build self-contained: static pages, one stylesheet, one script, no build step required to view the result.

# Replica Specification

## §1 Palette and type

Colour tokens, declared once as custom properties:

- Deep umber: #4B4335. This warm dark brown is the primary text colour on light ground and the footer ground colour.
- Shell paper: #E8E6DF for light section backgrounds and text on dark ground.
- Midnight ink: #040326 for the deepest overlay scrims over film and imagery.
- Near black: #010101 for body text at small sizes where umber would soften contrast.
- Mist grey: #D9D8D4 for hairlines, disabled controls, and placeholder box borders.
- Film scrim: midnight ink at 35 percent opacity over the hero placeholder so the header stays legible; caption scrims step from 20 percent to 55 percent opacity from top to bottom of each full-screen section.

Type: a thin high-contrast serif for display lines, with a humanist sans for interface text and body copy, and a neutral sans for form fields. Display lines set at clamp(48px, 6.5vw, 104px), weight 300, line-height 1.05, letter-spacing 0. Section statements set at clamp(36px, 4.5vw, 72px) in the same serif. Body copy sets at 18px sans, line-height 1.6, maximum measure 58 characters. Header links, buttons, and labels set at 13px sans, uppercase, letter-spacing 0.14em. Footer sitemap entries set at 16px with two-digit numerals at 13px. The handwritten note sets in a script face at 28px, line-height 1.5, maximum width 720px, centred. At 390px mobile width the h1 measures 48px.

Layout: full-screen sections are 100vh with snap alignment; text blocks sit inside a 72px side margin on desktop, narrowing to 24px on mobile; two-column story sections split 55 percent imagery to 45 percent text with an 80px gutter. The header is 88px tall, transparent over film, with three zones: menu and section links left, centred wordmark, language selector and booking button right.

## §2 Header, menu overlay, hero film

The header carries, left to right: a MENU toggle, links labelled VILLAS, DINING, and ACTIVITIES, the centred wordmark "SELVARA" in letterspaced serif at 28px, a language selector labelled EN, and a BOOK NOW button with a 1px shell-paper border and 14px by 28px padding. The header hides while scrolling down and reappears while scrolling up; implement the hide as a translateY(-100 percent) state driven by scroll direction, animated with the standard spring described in the motion table. Hovering MENU produces no visible change; preserve that stillness. While the header is hidden, its controls are unreachable, which is expected behaviour.

MENU opens a slide-in navigation panel from the left, 480px wide on desktop and full width on mobile, shell-paper ground, listing ten numbered entries: 01 Villas, 02 Dining, 03 Activities, 04 Wellbeing, 05 Spa, 06 Kids Club, 07 Events and News, 08 Celebrations, 09 Magazine, 10 Gallery. Below the list sit contact lines with the email address placed mid-sentence and a Contact and Location link, then social links labelled Photo feed, Social feed, and Video channel pointing at the example addresses in the rules. The same toggle closes the panel. Panel entrance uses the standard spring; link rows stagger in with the 75ms stagger described in the motion table.

The hero is a full-screen autoplaying film placeholder, muted, looping, with captions burned into the film itself reading, across successive scenes, "The legend of Selvara" and "an island for the first time". Scenes cut between aerial ocean and cloud, a seaplane arrival, staff serving drinks beside the aircraft on turquoise water, and dolphins. In a two-frame pixel comparison about 2.8 seconds apart, 97.12 percent of sampled pixels change, confirming a continuously playing film rather than a still image; your placeholder should cross-fade its scene labels on a similar cadence so the page never reads as static. A SOUND ON toggle sits bottom-right at 13px uppercase; toggling it flips the label to SOUND OFF and would unmute a real film, but with the placeholder it only flips the label and an aria-pressed state. A SCROLL cue sits bottom-centre, 13px uppercase with a 1px vertical line 48px tall beneath it. No intro, preloader, or splash screen plays on load or reload; content renders immediately and the film plays continuously. No cookie dialog appears at any point.

## §3 Handwritten note and statement sections

The note section centres the handwritten text: "Selvara began as our family home, born from a love for this atoll. It is a very personal part of our lives, and we are honoured to share it with you." Two signature placeholders sit beneath, labelled "Signature placeholder, first host" and "Signature placeholder, second host", each 180px by 64px; do not invent signature lettering. The section ground is shell paper, text deep umber.

The statement section pairs a full-bleed imagery placeholder with two serif lines: "Selvara is a world of its own." and "A place you do not just visit. You belong." followed by the body line "Everything you need to make a day unforgettable is here, waiting for you." Lines reveal with the word-stagger spring: each word rises and fades with a 75ms stagger between words, 400ms per word, as detailed in the motion table.

## §4 Villas introduction and story film

The villas introduction carries the serif line "The art of coming home, where every corner feels familiar" and body copy beginning "From the moment you arrive, the world outside fades. The air is lighter here, and the warmth of your welcome stays with you all day." A text link labelled "Find your home" leads to the villas page. Imagery is a labelled placeholder, "Beach villa terrace placeholder, 4 by 3".

The story section centres the line "More than paradise, it is the feeling of being exactly where you are meant to be" over a wide imagery placeholder, with a control labelled "Discover the Story of Selvara". Activating the control opens a modal containing a labelled film placeholder, "Story film placeholder, 45 seconds", with a close button; the modal entrance uses the 800ms variant in the motion table. Escape closes the modal and returns focus to the control.

## §5 Butler, guest quotation, activities introduction

The butler section carries two serif lines, "An invisible thread of care," and "always one step ahead", with body copy beginning "Your personal butler is the guardian of your peace. It is beyond service; it is a deep, intuitive care that notices before you ask." Imagery placeholder: "Butler preparing a terrace breakfast placeholder, 4 by 5".

The guest quotation section centres, at 40px serif: "For the first time in years, we did not have to manage a single thing. They had our full trust." No attribution name is shown.

The activities introduction carries the serif line "Freedom in its purest form, following your rhythm" and body copy beginning "Everything at Selvara begins with the spirit of joy and adventure. Chase the adrenaline of the reef, or drift through the day at your own pace." A text link labelled "Step into adventure" leads to the activities page. Imagery placeholder: "Snorkellers over a reef placeholder, 16 by 9".

## §6 Dining and events on the home page

The dining section holds the first home-page h1: "A symphony of flavours and shared moments". Body copy begins "From fine dining under the stars to toes-in-the-sand lunches, every meal is an expression of love." Four fictional restaurant names are listed as text links to the dining page: Verdine, the tasting-menu room; Kaito, the teppanyaki counter; Saffron, the garden kitchen; and Lido, the beach grill. A link labelled "Explore all dining" leads to the dining page.

The events section holds the second home-page h1: "The magic of the unexpected". Body copy begins "We take pride in the extraordinary. From charming surprises to show-stopping performances, we craft moments that stay with you." A link labelled "See what awaits" leads onward. Four event cards follow in a row, each with a category label at 13px uppercase, a date range, and a title at 22px serif: Culinary, Nov 6, 2026 to Nov 8, 2026, "Chef Ines Bergstrom, Gastronomy Month 2026"; Culinary, Nov 11, 2026 to Nov 13, 2026, "Chef Tomas Reyer, Gastronomy Month 2026"; Culinary, Nov 18, 2026, "Sparkling wine evening hosted by Claire Besson and Marc Aubert"; Seasonal, Dec 20, 2026, "Selvara thirteenth anniversary celebration". Cards reveal with the 75ms stagger spring. No prices appear on any card.

## §7 Closing call to action and footer

The closing section centres two serif lines, "A secret held for you." and "Your island is waiting.", over a dusk imagery placeholder, with a BOOK YOUR STAY button, shell-paper ground, umber text, 18px by 40px padding, linking to the booking page. The header BOOK NOW button links to the same page.

The footer, deep umber ground with shell-paper text, contains four zones. Sitemap: eleven numbered entries, 01 Villas, 02 Dining, 03 Activities, 04 Wellbeing, 05 Spa, 06 Kids Club, 07 Events and News, 08 Celebrations, 09 Magazine, 10 Gallery, 11 Sustainability. Contact: the email address placed mid-sentence, and a Contact and Location link; no telephone number. Socials: Photo feed, Social feed, and Video channel links to the example addresses. Badges: four text badges reading "Travel Guide Verified Responsible Hospitality 2026", "Travel Guide Five-Star 2026", "Preferred Partner Collection", and "Serandipity Hotel Partner", set as bordered labels, not images. The footer closes with a Privacy Policy link and the line "© 2026 Selvara Private Island".

## §8 Supporting pages

Villas page: title "Selvara - Villas", six h1 lines in order: "Villas"; "In harmony with nature, designed for the soul"; "Villas, built for intimacy"; "Houses, where you gather"; "Residences, your second home"; "The whole island, all to yourself". Intro copy: "Whether you seek a quiet one-bedroom retreat or a sprawling residence of 1,300 square metres, our homes adapt to you and the life you bring with you. We believe true luxury is comfort you cannot quite put into words. It is not just what you see. It is what you feel." Eight fictional listings, each with a labelled imagery placeholder, guest capacity, floor area, bedroom count, and pool length: Deluxe Beach Pool Villa, 2 plus 1 guests, 313 square metres, 1 bedroom, 9 metre pool; Beach Pool Villa, 2 plus 1, 287 square metres, 1 bedroom, 8 metre pool; Sunset Deluxe Water Pool Villa, 2 plus 1, 245 square metres, 1 bedroom, 9 metre pool; Sunrise Water Pool Villa, 2 plus 1, 223 square metres, 1 bedroom, 7 metre pool; Ocean Pool House, 4 plus 1, 493 square metres, 2 bedrooms, 11 metre infinity pool; Beach Pool House, 4 plus 1, 581 square metres, 2 bedrooms, 10 metre infinity pool; Four private residences named Alba, Brisa, Cala, and Duna, 10 guests, 1324 square metres, 4 bedrooms, 17 metre pool; The Romantic Residence, 2 plus 1, 598 square metres, 1 bedroom, 17 metre pool. An "Island buyout details" section closes the page. Slideshow previous and next buttons exist on the page and are disabled at the top position; disabled buttons use mist grey text and do not respond.

Dining page: title "Selvara - Dining", two h1 lines, "Dining" and "Make any moment distinctly yours". Copy begins "From rare sparkling wines to the theatre of Japanese teppanyaki, dining at Selvara is about more than food." Six fictional venues: Verdine; Kaito, noted for the atoll largest private wine cellar; Saffron, with chefs from 14 nations; Lido; Perle, the sparkling-wine bar; and the Beach Bar. Restaurant carousels carry Previous slide and Next slide buttons with a counter reading, for example, "1 of 4", and pagination dots; activating Next advances the counter to "2 of 4", swaps the slide placeholder, and moves the active dot. Carousel slide changes use the standard spring.

Activities page: title "Selvara - Activities", five h1 lines: "Activities"; "Beyond the shore, into the infinite blue"; "Space to move and play, the island way"; "The beauty of the perfect swing"; "Days you will want to live again, made for any version of you". Copy begins "You could spend months here and still wake up to something new ahead. Every day is a discovery waiting to happen. An impulse over breakfast, a different idea by lunch, anything is possible. It is not what you can do. It is where to begin." A golf academy by fictional coach Rafael Ortega with a 9-hole course is described, plus three event notes: an expert padel clinic Dec 16 to 21, 2026; a junior captains adventure day; and a watersports showcase.

Contact page: title "Selvara - Contact", one h1 "Contact", copy "We cannot wait to welcome you to our island." Travel notes in invented form: a 45 minute seaplane ride from the fictional international airport at Port Selvara; private jets land at the fictional regional airfield, a 7 minute seaplane transfer away. A contact form carries First Name, Last Name, Email, Phone optional, and Your Message fields with a SEND button; the phone field is an empty input, never a displayed number. A map placeholder box, labelled "Map placeholder, island and transfer route", replaces any embedded map.

Privacy page: title "Selvara - Privacy Policy", ten h1 lines covering interpretation and definitions, collecting and using personal data, data-protection rights, social page notes, do-not-track policy, children privacy, links to other websites, changes to the policy, and contact. Last updated January 6, 2023. The operating company is named in invented form as Selvara Island Resorts Private Limited, with a fictional registered office described by floor and street name only, no postcode.

Booking page: title "Selvara - Booking", no h1; the top heading is an h2 reading "Reserve your home". The availability-enquiry form carries a Villa Type dropdown listing the eight villa categories, Check-In and Check-Out date fields, Adults defaulting to 2, Children defaulting to 0, Villas defaulting to 1, and a CHECK AVAILABILITY button. No rates are shown before or after submission; submitting with valid dates shows an inline message that the team will reply by email. The remaining menu destinations, Wellbeing, Spa, Kids Club, Events and News, Celebrations, Magazine, Gallery, and Sustainability, exist as links; build each as a simple page with its title, one serif statement line, and a labelled imagery placeholder, without inventing detailed programme content.

## §8A Motion Table

Source labels: CDP rendered means the value was captured from the running page; CSS measured means the value was read from the stylesheet; JS literal means the value was read from script code; live means the behaviour was observed by operating the page. Trust order where sources disagree: CDP rendered, then CSS measured, then JS literal, then live impression. The stylesheet census is near zero by design: one transition declaration in the whole served page, belonging to the smooth-scroll library, and zero keyframe animations. Every row below therefore comes from rendered script animation, not CSS.

| # | Movement | Trigger | Element and property, from to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Word and line reveal | Section enters viewport | Each word or line, opacity 0 to 1, translateY(24px) to 0 | 400ms per item, stagger 75ms, delays 0, 75, 150, 225, 300, 375, 450, 525, 600, 675, 750, 825, 900, 975, 1050, 1125, 1200, 1275, 1350ms | Spring rendered as a sampled linear curve, stiffness 400, damping 30 | CDP rendered, JS literal |
| 2 | Header link group arrival | Page load | Header items, opacity 0 to 1, translateY(-12px) to 0 | 400ms, stagger 100ms, delays 0, 100, 200, 300ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP rendered |
| 3 | Story modal entrance | Discover control activated | Modal panel, opacity 0 to 1, scale 0.98 to 1 | 800ms, delay 0ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP rendered |
| 4 | Ambient slow drift | Continuous while section visible | Background imagery placeholder, scale 1 to 1.06 | 10000ms | linear | CDP rendered |
| 5 | Scripted tween base | Various state changes | Panels and cards, opacity and transform | 500ms base duration literal in script | Spring, stiffness 400, damping 30 | JS literal |
| 6 | Hero film scene cuts | Continuous playback | Film scenes cut aerial to arrival to service to dolphins; 97.12 percent pixel change in about 2.8 seconds | Scene cadence not recorded | Cut, no cross-fade recorded | live |
| 7 | Snap-section scroll | Scroll gesture | Page settles one full-screen section per step, 13 steps to the footer | not recorded | Smooth-scroll library behaviour | live |
| 8 | Header hide and show | Scroll direction change | Header translateY(0) to translateY(-100 percent) scrolling down, reverse scrolling up | Use row 1 spring, 400ms | Spring, stiffness 400, damping 30 | live, timing from CDP rendered |
| 9 | Menu panel slide-in | MENU toggle | Panel translateX(-100 percent) to 0, rows stagger 75ms | 400ms, stagger 75ms | Spring, stiffness 400, damping 30 | live, timing from CDP rendered |
| 10 | Dining carousel advance | Next slide button | Slide placeholder swap, counter 1 of 4 to 2 of 4, active dot moves | 400ms | Spring, stiffness 400, damping 30 | live, timing from CDP rendered |
| 11 | Villas slideshow buttons | Page top position | Previous and Next buttons disabled, mist grey, no response | not recorded | not recorded | live |
| 12 | Sound toggle | SOUND ON activated | Label flips to SOUND OFF, aria-pressed flips | not recorded | not recorded | not recorded, control not activated in reference |
| 13 | Language selector | EN activated | Language menu | not recorded | not recorded | not recorded |
| 14 | Smooth-scroll library rule | Library internal | Auto-toggle duration declaration | 1ms | None, not a motion duration | CSS measured, not countable |
| 15 | Booking and contact submit | Form submission | Inline confirmation message | not recorded | not recorded | not recorded, forms never submitted in reference |

Likely libraries: a component framework with a spring animation runtime drives rows 1 to 5 and 8 to 10, and a smooth-scroll library drives row 7; the measured spring is stiffness 400 with damping 30, rendered by the browser as a sampled linear easing curve over 400ms. The free alternative is the Web Animations API: precompute the same spring curve as a linear easing with sampled stops, or animate with cubic-bezier(0.12, 0.23, 0.5, 1) where the table states that curve, keeping every duration, delay, and 75ms stagger unchanged. Scroll snapping uses native scroll-snap-type on the section container as the free alternative to the smooth-scroll library.

Reduced-motion fallback: the reference stylesheet contains zero prefers-reduced-motion declarations, so no reduced-motion branch was measured. Build one anyway as an accessibility requirement, and note in code that it is an addition: under prefers-reduced-motion: reduce, word reveals resolve instantly with no stagger, the ambient 10000ms drift stops, snap scrolling becomes free scrolling, the hero placeholder holds a single scene label, and panel and modal entrances become instant opacity changes.

## Responsive

Breakpoints measured in the stylesheet: max-width 809px for mobile, 810px to 1199px for tablet, min-width 1200px for desktop, and min-width 1920px for wide screens. At 390 by 844 mobile emulation the h1 measures 48px, there is no horizontal overflow with scroll width equal to the 390px viewport width, and the full home page height is about 13266px. Implement: below 810px the header keeps only MENU, wordmark, and BOOK NOW, hiding the VILLAS, DINING, and ACTIVITIES links and the EN selector into the menu panel; side margins drop to 24px; two-column story sections stack with imagery first; event cards stack one per row; the menu panel becomes full width; display lines clamp to the 48px floor. Between 810px and 1199px side margins are 48px and event cards form two columns. At 1920px and wider, content stops growing and centres with the film and full-bleed sections still edge to edge.

## What does not exist

No prices, rates, currency figures, shop, cart, or checkout anywhere, including behind the booking form. No displayed telephone number. No account sign-in. No cookie dialog. No accordion and no tabs on any page visited. No carousel controls on the home page. No headline text in the hero document markup. No intro or preloader on load or reload. No hover change on the MENU toggle. The Home key does not return to the top because scrolling runs in a custom container; do not fight that behaviour, but keep keyboard focus visible at all times.

## Build

Build static pages for home, villas, dining, activities, contact, privacy, and booking, plus simple title pages for the remaining menu destinations. One stylesheet carries the palette tokens, type scale, snap sections, and placeholder styling; one script carries the spring animator, header hide on scroll direction, menu panel, modal, carousels, sound toggle label, and form validation with inline confirmation. Implement the spring once, stiffness 400 and damping 30, sampled into a linear easing for the Web Animations API, and reuse it for every reveal with the 75ms stagger and 400ms duration from the motion table. Placeholder boxes carry visible labels and a 1px mist-grey border. Keep every invented name, date, area, pool length, and capacity from this specification exactly as written.

## Verify

Check each item in a browser before calling the build done. Two h1 elements on the home page, dining then events, and none in the hero. Header hides scrolling down and returns scrolling up; MENU hover changes nothing; the panel lists ten numbered entries and closes from the same toggle. Hero placeholder cycles scene labels and the sound toggle flips its label. Word reveals run 400ms with a 75ms stagger up to a 1350ms final delay. Header items arrive at 400ms with 100ms stagger delays. The story modal enters over 800ms. Ambient drift runs 10000ms linear. Dining carousel Next moves the counter from 1 of 4 to 2 of 4 and moves the active dot. Villas slideshow buttons are disabled at the top. Booking shows no rates and defaults to Adults 2, Children 0, Villas 1. At 390px width there is no horizontal overflow and the h1 measures 48px. With reduced motion enabled, reveals resolve instantly and nothing drifts. No price, phone number, cookie dialog, or real-world name appears anywhere.
