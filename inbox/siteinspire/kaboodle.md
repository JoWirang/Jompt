---
title: Gatherlyard — Live Events, From On Sale to On Site
sourceUrl: https://kaboodle.com/
siteType: Tech & SaaS
author: agot
tags: event ticketing, live events platform, festival technology, access control, cashless payments
---

# Gatherlyard — Live Events, From On Sale to On Site

## Role

You are a senior front-end engineer building a marketing homepage for a fictional live-events technology company. You write semantic HTML, modern CSS with custom properties, and small amounts of vanilla JavaScript, with GSAP plus ScrollTrigger and Swiper as the only animation libraries. Every measurement in this specification is exact: use the pixel, millisecond, and hex values given, and do not substitute approximate values.

## Goal

Build a single-page marketing site for Gatherlyard, a fictional platform that sells event ticketing, access control, cashless payments, staff accreditation, and audience marketing tools to festival and venue organisers. The page must feel like a confident, dark, purple-led product site: a fixed header, a full-bleed photographic hero with a rotating story carousel, a grid of upcoming fictional events, a six-product tabbed showcase, a trusted-by logo wall, a pinned scroll-driven feature sequence, testimonials, a closing call to action, a newsletter block, and a footer. All copy, brand names, event names, artist names, venues, cities, people, and numbers in the finished page are fictional and taken from this specification. Every photograph, logo, and dashboard screenshot is a labelled placeholder box; never hotlink or invent a real image.

## Rules

- One self-contained page. No external fonts from a CDN account, no analytics, no cookie banner, no chat widget, no embedded third-party widgets.
- Fictional content only. The brand is Gatherlyard. Do not use any real company, artist, venue, festival, or city name anywhere in visible copy, alt text, or metadata.
- Media are labelled placeholder boxes: a flat tinted rectangle with a centred caption such as "Placeholder — hero crowd photograph, 1920 by 1080". Placeholder boxes keep the exact aspect ratios specified per section.
- Prices and money amounts, where mentioned, are written in words, for example "forty-two pounds per ticket" spelled out as words, never with a currency symbol or code.
- Contact links use the reserved example domain, for example hello@gatherlyard.example, and such an address never ends a sentence, so no full stop ever follows it directly.
- Motion must match the Motion Table in section 8A exactly: trigger, element, property, from-value, to-value, duration, delay, stagger, and easing are all specified. Do not add extra decorative animation.
- Honour prefers-reduced-motion: every animation in the table lists its reduced-motion fallback, and the fallback is mandatory, not optional.
- The page must work with JavaScript disabled as a readable static document: all copy visible, tabs shown stacked, carousel slides shown in a vertical list, and no element left at opacity 0.
- Accessibility: visible focus rings of 2px solid #781fff offset by 2px, aria-selected on tabs, aria-expanded on menu buttons, alt text on every placeholder, and a skip-to-content link as the first focusable element.
- Capture caveat: assembled from fetched HTML, CSS, and JavaScript plus headless rendered-motion capture at 1920 by 1000 and 390 by 844; no live human browsing session was available, so untriggered hover states are labelled CSS-measured or JS-literal in the Motion Table.

# Replica Specification

## §1 Palette and type

Palette, exact hex values:

- Ink background, used for dark sections and body text: #0f0f14.
- Primary purple, used for buttons, active states, badges, and the story card: #781fff.
- Page background, a very pale blue-grey: #f0f5fa.
- Card grey, used for muted panels: #dce1f0.
- White: #ffffff.
- Mid grey for secondary text on light backgrounds: #9ca3af.
- Hairline grey for borders on light backgrounds: #dedede.
- Deep panel grey for testimonial and footer sub-panels: #1a1a22, derived as a one-step lift from #0f0f14 and used only where a dark panel sits on a dark section.

Dark sections use background #0f0f14 with white text and top corners rounded to 24px, overlapping the previous section by a negative top margin of 24px, so each dark band appears to slide over the one before it. Light sections use background #f0f5fa with #0f0f14 text. Purple is never used as a large background except for one story card and the primary buttons.

Type: one grotesque sans family throughout, weight 500 for headings and body emphasis, weight 400 for long body copy, letter-spacing of minus 4 percent on body text. Use a system grotesque stack if a licensed grotesque is unavailable; do not load a lookalike from a public font CDN under a different name. A monospace family is used only for small numeric labels such as slide counters "01 / 03" and event dates in the trending menu.

Type scale, exact:

- H1: 40px, line-height 1.0, below 768px; 64px from 768px; 80px from 1280px. Weight 500, letter-spacing minus 4 percent.
- H2: 32px below 768px; 45.6px from 768px; 56px from 1280px. Line-height 1.05.
- H3: 24px below 768px; 36px from 768px; 40px from 1280px. Line-height 1.1.
- Lead paragraph: 20px, line-height 28px.
- Body: 16px, line-height 24px.
- Small: 14px, line-height 20px.
- Caption and eyebrow: 12px, line-height 16px, uppercase, letter-spacing 8 percent.
- Button label: 14px, weight 500, line-height 20px, with a trailing arrow glyph at 18px.

Layout grid: content max-width 1440px, side padding 24px below 1024px and 48px from 1024px. Section vertical padding 64px top and 96px bottom below 768px; 96px top and 128px bottom from 768px. Breakpoints used by the reference layout are 480px, 768px, 1024px, 1280px, 1440px, and 1920px; this build uses 768px, 1024px, and 1280px as the three structural breakpoints and treats 480px as a small-phone adjustment only.

## §2 Fixed header and navigation

The header is fixed to the top of the viewport, full width, height 72px on desktop and 64px below 1024px, transparent over the hero and gaining background rgba(15, 15, 20, 0.9) with a 4px backdrop blur once the page has scrolled more than 24px. Left: the wordmark "Gatherlyard" at 22px weight 500 in white, with a 10px purple square dot after the final letter. Centre-left navigation, 14px labels with 32px gaps: "Organise events", "Work with us", "Our products", "Blog", "Discover events". Right: a text link "Help centre", a text link "My tickets", a purple pill button "Book a demo", and an outlined pill button "Create an event". Pill buttons are 44px tall, padding 14px 20px, border-radius 4px, background #781fff for the filled variant and transparent with a 1px white border for the outlined variant.

"Our products" opens a mega menu on hover on desktop and on tap below 1024px. The panel is white, border-radius 16px, padding 32px, width 720px, anchored under the nav item, listing six products in two columns of three: Advanced ticketing, Self-service ticketing, Access control, Cashless payments, Staff and accreditation, Marketing and CRM. Each entry has a 16px title, a 14px one-line description in #9ca3af, and a right arrow. "Discover events" opens a similar panel listing "Trending events" with four fictional event names — "Harbourlight: 2027 Shows", "Winter Closing with Dana Vale", "Piano People: Groove Station", "Moss and Fern Live" — plus a "See all events" link. Menu panels animate height from 0 to their scroll height over 300ms with easing circ.inOut, and close 200ms after the pointer leaves. On touch devices the first tap opens the panel and does not follow the link; the second tap follows it.

Below 1024px the centre navigation collapses behind a burger button at the right. The mobile menu is a full-screen #0f0f14 overlay, padding 24px, listing the five nav items at 32px, then the six products at 18px, then the two call-to-action buttons stacked full width. Sub-menus inside the mobile menu expand as accordions with height animated over 300ms circ.inOut.

## §3 Hero with story carousel

The hero fills the first viewport: min-height 100vh, dark #0f0f14 background, a full-bleed placeholder photograph of a festival crowd at dusk covering the whole hero at 55 percent opacity, with a bottom gradient from transparent to #0f0f14 over the lower 40 percent. Content sits in the lower two thirds, left aligned, max-width 1440px.

Eyebrow: "Live events platform" in 12px uppercase white at 70 percent opacity. H1 on two lines: "Experience" then "live together", 80px at desktop. Under it a lead paragraph, max-width 620px, 20px: "Gatherlyard rallies the best technology, brands, and talent in the entertainment and event industry for your live experience, helping you to bring people together." Two buttons follow: filled purple "Organise events" and outlined white "Discover events", each 52px tall, padding 16px 24px, with a trailing arrow.

Below the buttons, a story carousel occupies the bottom strip of the hero. It shows three story cards, each 420px wide and 236px tall on desktop, border-radius 16px, with a placeholder image filling the card, a dark gradient at the bottom, an eyebrow label, a title, and a one-line summary. The three fictional stories are:

1. Eyebrow "Client spotlight", title "Welcome to Gatherlyard, Fern Hollow!", summary "Discover how we will help them get ready for another eclectic late-summer weekend."
2. Eyebrow "Product update", title "Extras just got smarter", summary "We have made extras more flexible for your customers and more profitable for you."
3. Eyebrow "Success story", title "Silverworks Yard", summary "Go behind the scenes and discover how Gatherlyard powered the ultimate summer festival series."

The carousel loops, autoplays with a 5000ms delay, and uses a coverflow-style effect: the active card is full opacity and full scale, side cards step down by 0.8 opacity and 0.3 scale per position, with three side slides visible on each side at desktop width. A pager under the cards shows three text links with a 2px progress bar; the active bar fills from translateX minus 100 percent to 0 over 5000ms linear, and on slide change the previous bar exits to translateX 100 percent over 200ms circ.inOut. Previous and next arrow buttons, 48px circles with a white 1px border, sit at the right of the pager. On mobile the cards are 85 percent of viewport width and one card is visible at a time.

## §4 Upcoming events grid

A light section on #f0f5fa. Header row: H2 "Unrivalled festivals and live experiences" on the left, a text link "View all events" with arrow on the right. Below, a grid of ten event cards: four columns at 1280px and wider, three columns from 1024px, two from 768px, one below 768px, gap 24px. Each card is white, border-radius 12px, overflow hidden, with a 3 by 2 placeholder image at the top, then padding 20px containing a 12px monospace date, an 18px event title, and a 14px venue line in #9ca3af. The ten fictional events are:

1. 10 April 2027 — Cam Stockman — Number 90 Hideout, Brindleford.
2. 11 July 2027 — Peggy Vale — Silverworks Yard, Brindleford.
3. 12 March 2027 — Sidney Charlesworth — 26 Leake Yard, Brindleford.
4. 4 to 6 June 2027 — Fern Hollow Festival — Chelmsworth Racecourse, Chelmsworth.
5. 28 March 2027 — Piano People: Groove Station — The Magazine Hall, Brindleford.
6. 17 July 2027 — Dana Vale — Silverworks Yard, Brindleford.
7. 5 March 2027 — Omar Plus — Here at the Outernet Hall, Brindleford.
8. 19 to 20 March 2027 — Marsolo — The Causeway, Brindleford.
9. 27 March 2027 — Centreforce — The Magazine Hall, Brindleford.
10. 5 March 2027 — Chris Lorenzo-Bell — 26 Leake Yard, Brindleford.

Hovering a card on desktop scales its image to 1.05; the scale transition runs 300ms ease-in-out normally and stretches to 1000ms while hovered at 1024px and wider. The card itself does not move, and the title colour shifts to #781fff over 300ms.

## §5 Product tabs showcase

A dark section, background #0f0f14, rounded top corners 24px, overlapping the events section by 24px. Eyebrow: "Discover a world beyond ticketing". H3: "Your all-in-one solution, from on sale to on site". Under the heading, a tab bar with six tabs — Advanced ticketing, Self-service ticketing, Access control, Cashless payments, Staff and accreditation, CRM and marketing — each a pill 44px tall, padding 12px 20px, border 1px solid rgba(255, 255, 255, 0.25), white 14px label; the active tab has background #781fff and no border. The tab bar scrolls horizontally on mobile with no visible scrollbar.

Each tab panel is a two-column layout from 1024px: left column 45 percent with the product title at 40px, a lead paragraph, a call-to-action button, and three feature rows; right column 55 percent with a large placeholder dashboard image, aspect ratio 3 by 2, border-radius 16px, object-fit contain aligned to the bottom. Each feature row has a 20px feature title, a 14px description at 70 percent white, and a hairline divider rgba(255, 255, 255, 0.15). Panel content, all fictional:

- Advanced ticketing. Lead: "The ultimate ticketing solution for events that go beyond entry. Boost revenue with integrated upsells, flexible payment plans, and a seamless, fully customised booking journey." Button: "Book a demo". Features: "Designed to upsell — Encourage more spend per head at point of sale or post purchase."; "Integrated payment plans — Award-winning, super flexible integrated payment plan technology, the best in ticketing."; "Resale made easy — Maximise revenue and attendance and reduce touting with our native resale platform."
- Self-service ticketing. Lead: "A ticketing system for all organisers, no matter your experience. Designed to simplify the event experience for you and your attendees." Button: "Create an event". Features: "Simple and fast setup — No need to be a ticketing expert. Set up your event and start selling your tickets in minutes."; "Fully customisable — Customise tickets, badges, and emails in your branding."; "Manage attendees with ease — Track registrations and sales in real time, using data to manage your event more efficiently."
- Access control. Lead: "Ensure a secure and streamlined entry process for events of all sizes. Simple, reliable, and robust scanning, even during internet outages. Say goodbye to queues." Button: "Book a demo". Features: "Scan in the blink of an eye — No training required. Red means no, green means go."; "Flexible access management — Group attendees by event, ticket type, or period to assign them custom access rights."; "Control access from your browser — Manage check-ins in real time from any web browser."
- Cashless payments. Lead: "Enhance the attendee experience with cashless: a complete management tool that boosts sales, reduces queuing times, and accelerates transactions." Button: "Book a demo". Features: "Leader in cashless technology — Six hundred plus cashless events supported annually."; "Fast top-ups — Quick account top-up via QR code."; "Security at all levels — Triple level security across support, terminal, and system to protect transactions."
- Staff and accreditation. Lead: "Manage and coordinate your staff and teams with ease. Allocate the right access to the right people with a flexible, fully integrated accreditation management system." Button: "Book a demo". Features: "Reduce admin — Say goodbye to the hassle of recruitment, scheduling, and sending out email campaigns."; "Manage access to zones — Ensure precise flow control by allocating zone access to the correct people."; "Real-time monitoring — Manage requests with a rapid validation process. Make changes in just a few clicks."
- CRM and marketing. Lead: "Make the most of your data. Create, analyse, and optimise your marketing campaigns, combining precision and performance." Button: "Book a demo". Features: "Enhanced CRM — Unlock the full potential of your customer data for smarter, more effective decisions."; "Campaigns that convert — Launch targeted email, social, paid, and web campaigns that truly connect."; "Data analysis — Turn data into actions and create personalised customer experiences."

Tab switching animates the outgoing panel to opacity 0 and translateX minus 64px when moving forward, or plus 64px when moving backward, over 300ms power2.inOut; the incoming panel starts at opacity 0 and translateX plus 64px (forward) or minus 64px (backward) and settles to opacity 1 and translateX 0 over 300ms power2.inOut with a 50ms delay. The panel container height animates to the new panel scroll height over the same 300ms with the same 50ms delay. The first panel activates when the section scrolls into view. On touch devices, a horizontal drag on the panel of more than 40px switches tabs, with drag resistance 0.6 and edge resistance 0.8, and the panel snaps back to translateX 0 over 150ms power3.out after a 150ms delay.

## §6 Trusted-by wall and partner section

A light section. Eyebrow centred: "Trusted by". Below, a wall of thirty-six placeholder logo boxes in a grid of six columns at desktop, four at 768px, three below, gap 32px; each box is 160px by 48px, a flat #dce1f0 rectangle with a centred fictional wordmark caption in 14px #9ca3af, for example "Placeholder logo — Fern Hollow", "Placeholder logo — Silverworks Yard", "Placeholder logo — Piano People", and thirty-three more invented names in the same pattern. Logos render at 60 percent opacity and reach full opacity on hover over 300ms. A review-badge placeholder box, 220px by 64px, sits centred under the wall with the caption "Placeholder — review badge, five stars".

Then a two-part feature block. Eyebrow: "Choose a partner in growth". H3: "The tech to scale, with the support to match." First sub-block, H3 "Minimum friction, maximum revenue.", with three labelled chips — "Seamless flow", "Integrated upsells", "Native payment plans" — and a paragraph: "Our fully white-label booking portal lets you stack tickets, accommodation, transport, and extras in one seamless flow. Further increase conversions with our native, award-winning payment plans." Button: "Book a demo". Second sub-block, H3 "Own your data.", chips "Data dashboard", "Pixel tracking", "Marketing integrations", paragraph: "Our bespoke dashboard lets you monitor performance in real time. Capture data pre-event with waitlists, optimise your marketing efforts with full pixel tracking and integrations, and retarget abandoned baskets with personalised emails." Link: "Learn more". Each sub-block pairs its text with a 4 by 3 placeholder image, alternating sides.

## §7 Pinned support sequence, testimonials, closing, footer

Pinned sequence: a dark section with three stacked content items — "Setup", "Account management", "Onsite and customer support" — under the H3 "With you every step of the way." and the paragraph "We build your branded booking journey, with an experienced account manager assigned to you directly. From customer service to onsite crew, our dedicated team is on hand seven days a week to support your event." Button: "Get in touch". On desktop the section pins for three viewport heights of scroll. As each item leaves, its text children translate to minus 80px over a scrubbed 300ms-equivalent with 60ms stagger and fade to opacity 0 over a scrubbed 200ms-equivalent with 60ms stagger, both linear; its image clip-path collapses from polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%) to polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%). The incoming item rises from translateY 80px to 0 with 60ms stagger, fades in with 60ms stagger, and its figure scales from 1.2 to 1. A left rail shows numbered markers "01", "02", "03"; the active marker is purple and clicking a marker smooth-scrolls the window to that item over 1000ms power1.inOut. On mobile there is no pinning; the three items stack normally.

Testimonials: a light section headed "Testimonials", a carousel of six quote cards, each 640px wide on desktop, white, border-radius 16px, padding 40px, a 24px quote, then a 48px round placeholder avatar, a 16px name, and a 14px role in #9ca3af. The six fictional quotes are:

1. "Our focus is always on creating seamless, guest-first experiences, from the moment someone discovers an event to the moment they walk through the doors. Gatherlyard has been an invaluable partner in helping us deliver on that promise." — Bradley Thompson, Group Managing Director, Broadwick Yards.
2. "Gatherlyard has been integral in keeping dialogue with our community and protecting our data. The tools they provide help us promote our shows in a way that is not reliant on generic ticket agent marketing." — Jamie Taggart, Director, Mighty Hoopla Nights.
3. "Best move I ever made." — Danny Newby, Director, Big Green Coach Trips.
4. "A massive thank you for all the hard work in getting our packages up and running so quickly. I have had great feedback from customers regarding our fast communication and the efficient sorting of any booking issues." — Abi Ackroyd, Head of Vacations, Deep Dish Travel.
5. "Since moving to Gatherlyard in 2023, we have not looked back. They have helped us increase our average basket price significantly year on year." — Chris Rutherford, Founder, Fern Hollow Festival.
6. "Working with Gatherlyard since 2019 has been an absolute joy. As a large-scale music festival, our needs at times can be complicated, but the team always go above and beyond to help us achieve our end goals." — Sian Kelleher, Executive Director, Victorious Fields.

The testimonial carousel wraps around, has no page dots and no prev-next buttons, and is driven by pager links; on selection the outgoing card image clip-path collapses upward over 300ms circ.inOut while the incoming card image reveals from polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%) to the full rectangle over 300ms circ.inOut.

Closing call to action: a purple card, background #781fff, border-radius 24px, padding 64px, H3 in white "Want to see how we can power your event?", and a white filled button "Book a demo" with purple text. Beside it, a newsletter block: H3 "Sign up to our newsletter", paragraph "Do you want to be notified about all the latest festivals in the country and around the globe?", an email input 52px tall with placeholder "Email address", a "Register" button, and a checkbox labelled "Accept terms and conditions". Submitting with an empty or malformed address shows an inline error in 14px under the input; a valid submission replaces the form with the message "Thank you — please check your inbox to confirm." No network request is made.

Footer: dark #0f0f14, padding 64px top and 40px bottom. Top row: the wordmark, then link columns "About", "Blog", "Careers", "Work with us" and "Support", "Terms and conditions", "Privacy and cookies", "Help centre", then "Follow us" with four 40px round placeholder social icons. A contact line reads "Write to us at hello@gatherlyard.example for organiser enquiries" with the address mid-sentence. Bottom row: "© Gatherlyard 2026" at 14px in #9ca3af, and the two pill buttons "Book a demo" and "Create an event" repeated at the right.

## §8A Motion Table

Source labels: CDP-rendered means the animation was recorded starting in the headless rendered capture at 1920 by 1000 with scroll steps; CSS-measured means the value was read from the stylesheet and the selector was confirmed present in the homepage markup; JS-literal means the value was read from the JavaScript bundle. Rendered capture recorded 445 genuine animation events on this page; consent-banner, analytics, and review-widget motion is excluded from that count and from this table.

1. Scroll reveal, text blocks. Source: CDP-rendered. Trigger: element enters the viewport with a bottom offset of 10 percent of viewport height. Element: reveal container children. Property: opacity 0 to 1 over 800ms ease-in-out, transform translateY 40px to 0 over 1500ms cubic-bezier(0.19, 1, 0.22, 1). Delay: 0ms, or 100ms where a delay-100 class is present. Stagger: children cascade with the delay utilities 0ms, 50ms, 100ms, 150ms, 200ms. Scroll behaviour: plays once, does not reverse. Library: CSS transitions triggered by an in-view class; free alternative is IntersectionObserver plus the same CSS, no library needed. Reduced motion: opacity only, 1ms, no translation.
2. Scroll reveal, inner variant. Source: CDP-rendered. Trigger: same in-view trigger. Element: purple story card and badge elements. Property: opacity 0 to 1 over 600ms ease-in-out, transform translateY 40px to 0 over 1400ms cubic-bezier(0.19, 1, 0.22, 1). Delay 0ms or 100ms. Library and fallback as row 1.
3. Scroll reveal, compact variant. Source: CDP-rendered. Trigger: same in-view trigger. Element: feature rows, icon circles, tab copy. Property: opacity 0 to 1 over 500ms ease-in-out, transform translateY 40px to 0 over 1000ms cubic-bezier(0.19, 1, 0.22, 1). Delays 0ms, 50ms, 100ms, 150ms, 200ms by position. Library and fallback as row 1.
4. Media fade-in. Source: CDP-rendered. Trigger: image enters viewport and finishes lazy loading. Element: placeholder image. Property: opacity 0 to 1 over 500ms cubic-bezier(0.4, 0, 0.2, 1). Delay 0ms. Library: CSS transition; free alternative identical. Reduced motion: instant.
5. Hero story carousel slide. Source: CDP-rendered. Trigger: autoplay every 5000ms, pager click, or arrow click. Element: carousel slides and wrapper. Property: transform over 300ms ease, slide opacity over 300ms ease, with coverflow opacity step 0.8 and scale step 0.3 across three side slides. Library: Swiper with carousel effect; free alternative is a scroll-snap track plus a small autoplay timer, accepting the loss of coverflow scaling. Reduced motion: autoplay off, slides crossfade over 1ms, manual navigation only.
6. Carousel pager progress. Source: JS-literal. Trigger: slide becomes active. Element: pager progress bar. Property: translateX minus 100 percent to 0 over 5000ms linear; outgoing bar to translateX 100 percent over 200ms circ.inOut. Library: GSAP; free alternative is a CSS keyframe animation of the same duration. Reduced motion: bar shown full, no fill animation.
7. Event card image zoom. Source: CSS-measured, selector present on nineteen cards. Trigger: pointer hover at 1024px and wider. Element: card image. Property: transform scale 1 to 1.05, transition 300ms ease-in-out, stretching to 1000ms duration while hovered. Library: CSS only. Reduced motion: no scale.
8. Button arrow slide. Source: CSS-measured. Trigger: button hover. Element: arrow icon inside the button. Property: keyframed slide — opacity 1 and translateX 0 at 0 percent, opacity 0 and translateX 50 percent at 50 percent, opacity 0 and translateX minus 50 percent at 51 percent, opacity 1 and translateX 0 at 100 percent — over 300ms cubic-bezier(0.785, 0.135, 0.15, 0.86), forwards, once per hover. Library: CSS keyframes. Reduced motion: no slide.
9. Text link underline sweep. Source: CSS-measured. Trigger: link hover. Element: link background underline, 1px tall. Property: background-size and background-position keyframes — 100 percent size anchored right at 0 percent, 0 percent size anchored right at 50 percent, 0 percent size anchored left at 51 percent, 100 percent size anchored left at 100 percent — over 800ms cubic-bezier(0.785, 0.135, 0.15, 0.86), forwards. Library: CSS keyframes. Reduced motion: static underline.
10. Nav submenu arrow. Source: CSS-measured. Trigger: hover on a submenu item with children. Element: item arrow. Property: margin-right 0 to minus 12px with opacity 1 to 0 at 50 percent, margin-right 12px and opacity 0 at 51 percent, back to 0 and opacity 1 at 100 percent, over 400ms cubic-bezier(0.785, 0.135, 0.15, 0.86), forwards. Library: CSS keyframes. Reduced motion: none.
11. Mega menu open and close. Source: JS-literal. Trigger: pointer enter, pointer leave after 200ms, or tap on touch. Element: menu panel. Property: height 0 to scroll height, or scroll height to 0, over 300ms circ.inOut. Library: GSAP; free alternative is a CSS grid-template-rows 0fr to 1fr transition of 300ms. Reduced motion: instant show and hide.
12. Product tab switch. Source: JS-literal. Trigger: tab click, or horizontal drag beyond 40px on touch. Element: outgoing and incoming panels plus container height. Property: opacity and translateX 64px in the direction of travel, 300ms power2.inOut, incoming delay 50ms; container height to new scroll height, 300ms power2.inOut, delay 50ms; touch snap-back translateX to 0 over 150ms power3.out after 150ms delay. Library: GSAP; free alternative is the Web Animations API with the same values. Reduced motion: instant swap, no translation.
13. Pinned support sequence. Source: JS-literal. Trigger: scroll through a pinned section spanning three viewport heights, desktop only. Element: item text children, item images, numbered markers. Property: scrubbed — outgoing text translateY 0 to minus 80px, 300ms-equivalent, stagger 60ms, linear; outgoing fade 200ms-equivalent, stagger 60ms, linear; outgoing image clip-path collapse to the top edge; incoming text translateY 80px to 0, 300ms-equivalent, stagger 60ms; incoming fade 200ms-equivalent, stagger 60ms; incoming figure scale 1.2 to 1. Marker click smooth-scrolls over 1000ms power1.inOut. Library: GSAP ScrollTrigger; free alternative is position sticky plus IntersectionObserver crossfades, losing the scrub. Reduced motion: no pin, items stacked, all visible.
14. Testimonial change. Source: JS-literal. Trigger: pager link selection. Element: card images. Property: outgoing clip-path to polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%) over 300ms circ.inOut; incoming from polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%) to the full rectangle over 300ms circ.inOut. Library: GSAP plus a wrap-around carousel; free alternative is scroll-snap with crossfade. Reduced motion: instant swap.
15. Anchor smooth scroll. Source: JS-literal. Trigger: in-page anchor click. Element: window scroll position. Property: scroll to target with offset equal to header height plus 100px above 768px viewport width, plus 60px at or below, over 500ms power2.inOut. Library: GSAP ScrollTo; free alternative is CSS scroll-behavior smooth with scroll-margin-top. Reduced motion: instant jump.
16. Accordion and expandable text. Source: JS-literal, present in the bundle; the homepage markup contains the mobile-menu accordion but no FAQ accordion, so this row is labelled untriggered on the homepage. Trigger: header click. Element: panel. Property: height and autoAlpha over 300ms circ.inOut; expandable clamped text height over 300ms power2.inOut. Library: GSAP; free alternative as row 11. Reduced motion: instant.
17. Generic hover transitions. Source: CDP-rendered and CSS-measured. Trigger: hover on cards, chips, and icon buttons. Element: background colour, colour, opacity, height, and rotation utilities. Property: 300ms duration with cubic-bezier(0.785, 0.135, 0.15, 0.86) for the circ variant, cubic-bezier(0.4, 0, 0.2, 1) for the standard ease-in-out variant, and a 75ms delay on the group-hover reveal rows that expand from height 0 to 40px. Library: CSS only. Reduced motion: colour changes instant, height changes instant.

No prefers-reduced-motion rules exist in the reference stylesheet; the fallbacks above are therefore specified by this prompt rather than copied, and they are mandatory.

## Responsive

At 390 by 844 the rendered page height is about 5963px with no horizontal overflow, and the H1 renders at 40px. Below 1024px: header height 64px, burger menu replaces centre navigation, hero buttons stack full width, story cards are 85 percent of viewport width, events grid is two columns from 768px and one column below, product tabs scroll horizontally and panels stack with the image above the copy, logo wall is three columns, the pinned sequence unpins into a stack, testimonial cards are 88 percent of viewport width, and the closing card and newsletter stack. Below 480px: side padding 16px, H2 32px, event cards single column with 16px padding, footer columns stack two per row. Touch targets are at least 44px tall everywhere. The tab bar, carousel, and testimonial track must never cause horizontal page scroll; overflow is contained inside each component.

## What does not exist

There is no pricing table, no checkout, no login form, no search results page, no event detail page, no blog index, and no map on this homepage; links to those destinations are inert placeholders pointing to the example domain. There is no video element and no canvas element anywhere on the page; all motion is DOM, CSS, and library-driven. There is no dark-mode toggle, no language switcher, and no cookie banner in this build. The date-picker, search-overlay, and FAQ-accordion components exist in the reference bundle but are not present in the homepage markup, so they are not built here beyond the mobile-menu accordion. No real photography, logos, or screenshots are used; every media slot is a labelled placeholder box.

## Build

Build order: first the static document with all sections and copy, verified readable with JavaScript disabled; second the palette, type scale, and responsive grid; third the header, mega menus, and mobile menu; fourth the hero carousel with pager progress; fifth the events grid and hover states; sixth the product tabs with keyboard support (arrow keys move between tabs, Home and End jump to first and last); seventh the logo wall, partner blocks, and pinned sequence; eighth testimonials, closing card, newsletter validation, and footer; ninth the reveal system, anchor smooth scroll, and reduced-motion fallbacks. Use GSAP with ScrollTrigger for rows 6, 11, 12, 13, 14, and 15 of the Motion Table, Swiper for row 5, and plain CSS for everything else. Keep total JavaScript under 120 kilobytes gzipped excluding libraries.

## Verify

Check each item and report pass or fail with evidence: header height 72px desktop and 64px mobile; H1 80px at 1920px wide and 40px at 390px wide; hero carousel autoplays at 5000ms and the pager bar fills linearly over 5000ms; ten event cards render with the exact fictional names and dates; card image hover scale is 1.05 with a 1000ms hover duration at desktop width; six product tabs switch with 300ms power2.inOut and 64px travel; logo wall shows thirty-six placeholder boxes; pinned sequence pins for three viewport heights on desktop and stacks on mobile; six testimonials render with the exact fictional quotes; newsletter rejects a malformed address inline and accepts a valid one without a network request; every Motion Table row matches its stated duration, delay, stagger, and easing when inspected in browser developer tools; with prefers-reduced-motion emulated, no element translates, scales, or autoplays; with JavaScript disabled, all copy is visible and nothing sits at opacity 0; no horizontal scrollbar at 390px, 768px, 1024px, or 1920px; no real brand, artist, venue, or city name appears anywhere in the page.
