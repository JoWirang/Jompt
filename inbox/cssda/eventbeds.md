---
title: Stayfield
sourceUrl: https://www.eventbeds.com/
siteType: Travel & Hotels
author: agot
tags: event hotels, booking platform, pill navigation, lime accent, scroll reveal
---

# Stayfield

## Role

You are a senior front-end engineer building a faithful single-page marketing site for Stayfield, a fictional platform that finds discounted hotel and apartment stays near large gatherings such as conferences, festivals, sporting fixtures, and trade shows. Recreate the layout, visual rhythm, component shapes, and motion behaviour described below as closely as possible, while using only the fictional brand, fictional people, fictional prices written in words, and placeholder media specified here. Do not copy any real company name, real review, real address, real partner logo, or real photograph.

## Goal

Produce one polished, responsive homepage that explains, in order: the promise of an ideal stay near a gathering; how searching, choosing, saving, and booking works; flexible booking reassurance; four member benefits; a members waiting-list form; partner scale; customer reviews; a founders story whose words light up while scrolling; a newsletter invitation; and a large sticky-feeling footer. The page should feel bright, rounded, playful, and commercial, with oversized lowercase display type, a dark floating pill navigation bar, lime and periwinkle accents, phone-shaped product imagery, and generous white and pale-grey surfaces.

## Rules

- Use the fictional name Stayfield everywhere. Never use any other hotel-booking brand name.
- Write every amount in words, for example "three hundred forty-nine", with no currency symbol and no currency code anywhere.
- Use labelled placeholder panels instead of photographs of people. Hotel, city, and phone imagery may be generated illustration or labelled placeholder blocks with the exact aspect ratios given.
- Partner logos must be fictional wordmarks drawn as text or simple shapes, never real logos.
- Every timing value in the motion table marked CSS-measured or CDP-rendered must be implemented with that exact duration and easing. Rows marked not recorded must not be given invented timings in comments or copy; implement them with a tasteful default and label the value as a builder choice in code comments only if needed.
- Respect prefers-reduced-motion: disable scroll-linked word highlighting, reveal translations, marquee movement, and hover scaling, and show all content in its final state immediately.
- Keep interactive elements keyboard reachable, with visible focus rings in periwinkle, and give the menu, sliders, and forms proper labels and expanded states.
- The contact address hello@stayfield.example may appear mid-sentence in the footer copy, never as the final token of a sentence.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet:

- Ink black: #000000, used for primary text and dark panels.
- Navbar near-black: #171717, the floating navigation bar background.
- Charcoal panel: #252525 and mid charcoal #474747 for secondary dark surfaces.
- White: #ffffff, the dominant page background.
- Pale grey surfaces: #f5f5f5, #f4f4f4, #f7f7f8, and #fafafa for cards and section bands.
- Hairline grey: #dddddd, #e7e7e7, and #c9c9c9 for borders and inactive states.
- Muted text grey: #606060.
- Lime accent: #cde06a, with a close variant #cfe16f, used for the primary button, price chips, highlights, and benefit accents.
- Periwinkle accent: #8d8aff, with a close variant #8c8aff, used for highlighted words, links, focus, and secondary accents.
- Body text on white is black; body text on dark panels is white; muted copy on white is #606060.

Typography:

- One geometric humanist sans family throughout, in the spirit of a rounded grotesque. Use a free alternative such as "Plus Jakarta Sans", "Outfit", or "Manrope" if the original commercial face is unavailable, and keep the same weights: regular for body, medium for interface text, and bold only where specified. A lighter "air" weight appears for oversized display words.
- Base body size is 20px with medium weight and a tight 20px to 28px line height depending on context; small body copy is 14px to 16px, and interface labels are 16px to 18px.
- Display headlines are very large, lowercase, tightly tracked, and tightly leaded. Measured sizes in the stylesheet include 120px, 72px, 65px, 64px, 48px, 42px, 40px, 38px, 32px, 28px, 26px, 24px, 22px, 20px, 18px, 16px, 14px, and 12px. The hero display word reaches roughly 120px on desktop and about 72px on a narrow phone viewport, which was also the rendered mobile headline size in capture.
- Section headlines sit around 64px to 72px on desktop, card headlines around 32px to 40px, and eyebrow or pill labels around 14px to 16px.
- Buttons use 18px medium text. The primary button has 18px vertical and 64px horizontal padding, a 10px corner radius, black text, and a lime background. Corner radii across the page are consistently rounded: 10px for buttons and inputs, 12px for the navigation bar, 16px to 24px for cards, 20px for benefit cards, and fully rounded 100px pills for chips and tags.

Layout system:

- Content is centred in a wide container of about 1280px with side gutters, while hero and footer bands run full width. The navigation bar is fixed, 95 percent of the viewport width, centred, offset 16px from the top, with 8px padding and 20px left padding.
- Sections alternate white, pale grey #f7f7f8, and black bands. Vertical rhythm is generous, with large gaps between headline, supporting copy, and card rows.
- Cards use pale grey #f4f4f4 fills, 20px radii, and soft shadows on hover. Phone mockups are tall portrait rectangles with rounded corners and a subtle device frame.

## §2 Floating pill navigation and menu overlay

- A fixed dark pill bar, background #171717, radius 12px, width 95 percent, top offset 16px, sits above all content. On the left is the Stayfield wordmark in white with a small lime mark. In the centre or right are text links: "For business", "For venues", "Partner API", and "Knowledge base", in white at about 16px to 18px. On the right are two actions: a lime "Book a demo" button and a plain "Contact us" link, plus a circular menu button.
- The bar changes state while scrolling: its background, border colours, border widths, width, and transform transition together over 400ms with ease. Rendered capture confirmed background-color, all four border colours, all four border widths, transform, and width transitioning at 400ms ease as the bar gained and lost its compact and changed states during a scroll pass. Implement a compact state after scrolling past the hero threshold: slightly narrower, with a visible hairline border and a subtle shadow, returning to the resting state near the top.
- Nav links transition colour over 300ms; the exact easing was not stated in the stylesheet, so use the CSS default and do not claim a measured easing. Hover colour is lime.
- The circular menu button is black or dark grey with a white hamburger glyph; its background transitions over 300ms, and the icon container background also transitions over 300ms. Activating it opens a full-screen or large rounded overlay panel with big links for Home, For business, For venues, Partner API, and Knowledge base, social links labelled LinkedIn, Instagram, and Facebook as generic text links, a "Book a demo" action, and a Close control. The overlay open and close timing was not recorded; keep it quick and reduced-motion safe.
- A cookie consent banner and preferences panel also exist. The banner offers "Accept all cookies", "Deny all", and "Manage cookies"; the preferences panel lists Essential, Marketing, Personalisation, and Analytics categories with toggles and a "Save settings" button. Consent buttons transition all properties over 200ms with cubic-bezier(0.39, 0.575, 0.565, 1), measured in CSS. Keep the banner as a bottom card that does not cover the primary hero action on small screens.

## §3 Hero: the perfect stay

- The hero section is 100vh tall with a minimum height of 700px, centred content, hidden overflow, and a pale background with a soft gradient wash. Behind the type is a layered cityscape illustration: several flat city building silhouettes in muted tones arranged left and right, plus a central phone mockup showing a hotel search interface. Use labelled placeholder illustration panels with the same placement if generated art is unavailable.
- The headline is the two lowercase words "perfect stay" at display size, split so that "perfect" and "stay" can sit on separate lines or flank the central phone image on wide screens. A smaller line above or below reads "Discover your next stay", and a supporting line reads "The web's best hotel deals for gatherings", broken across lines as "The web's best", "hotel deals for", and "gatherings" on narrower layouts.
- Floating price chips orbit the phone and headline. Each chip is a white or lime rounded pill with a small hotel thumbnail placeholder and an amount written in words, for example "three hundred forty-nine", "three hundred thirty-five", "two hundred eighty-five", and "one hundred twenty". Chips sit at different heights on the left and right edges and must not overlap the headline text on mobile.
- A short supporting paragraph reads: "Search gathering-exclusive deals and unlock secret prices from your favourite hotel brands and apartments. Flexible rates, massive savings, and a choice of over a million properties." The word "over" may be emphasised, and the property count may count up when the hero enters; the count-up duration was not recorded.
- A primary lime button labelled "Discover" scrolls to the how-it-works section. Secondary ghost actions may sit beside it.
- Separate tablet and mobile hero compositions exist in the markup: a tablet hero image with its own headline block, and a mobile hero with a stacked headline and a row of phone screens whose width is set by script to half their height, preserving a tall portrait ratio. Implement these as responsive variants rather than scaling the desktop collage down.
- Hero elements start at opacity 0 in the markup and are revealed by scroll-into-view and page-load interaction triggers. The interaction system contains many scroll-into-view triggers, a small number of page-load triggers, and a small number of hover triggers, but the per-element durations and easings of those interaction timelines were not extracted and are therefore not recorded. Reveal headline lines, chips, and the phone with a gentle rise and fade as a builder choice, and never present that timing as measured.

## §4 How it works: search, preference, save, book

- A section headline repeats the promise, "The web's best hotel deals for gatherings", followed by the supporting paragraph from the hero in fuller form.
- Four step cards in a row on desktop, stacking on mobile. Each card has a phone-screen placeholder image at the top, a bold step title around 32px, and one or two lines of copy:
  - "Easy search" — "Nearest hotels to your gathering are shown on an easy-to-use map."
  - "Preference" — a short line about filtering by distance, price, and amenities; the exact original supporting line for this step was not present in the static text, so write a matching fictional line and keep it brief.
  - "Save" — "Your exclusive discount code and secret prices, with savings of up to fifty percent."
  - "Book" — "Compare and book your perfect hotel or apartment in seconds."
- The step sequence is presented twice in the markup, once for a wide layout and once for a narrow or slider layout. Implement one responsive component: a four-column grid on desktop, a swipeable slider with dots on small screens. Slider dots transition background-color and colour over 100ms, measured in CSS. Previous and next arrow buttons are circular; the right and left arrows transition background-color over 300ms, and a second arrow pair transitions all properties over 300ms.
- A wide "Book and relax" panel follows, with a headline, supporting copy "Flexible options give you more time to get ready for your trip and less time stressing if things change", and a checklist: "Fully flexible rates", "Semi-flexible options", "Amend or cancel your booking online", and "On-demand customer service". Pair the panel with a large phone or hotel placeholder image and a lime accent shape.

## §5 Benefits: deals to make your eyes water

- Headline: "Deals to make your eyes water", set large and lowercase across two lines.
- Four benefit cards, each with a tall portrait aspect ratio of about 22.4 by 30.6, pale grey #f4f4f4 background, a decorative background illustration anchored to the top centre, 20px radius, a bold title, and short copy. The card itself transitions box-shadow over 200ms, and its wrapper transitions all properties over 400ms; easings were not stated in the stylesheet. On hover, lift the wrapper slightly and deepen the shadow.
- Card content, fictionalised:
  - "Gathering exclusives" — "VIP benefits only available with Stayfield."
  - "Brand discounts" — "Unlock secret prices at your favourite brands with powerful discounts."
  - "Referral scheme" — "Send your exclusive discounts to other attendees. Share the love."
  - "Safe and secure payments" — "Supported by a super-secure electronic payment partner, accepting all major credit and debit cards." Do not name a real payment company.
- Each card title also appears in a duplicated large-text treatment in the markup, suggesting a hover or scroll state where the title scales or repeats. Implement a subtle title emphasis on hover without inventing a measured timing.

## §6 Members waiting list

- A dark or lime-tinted band with the headline "Members get much more" and copy: "Join our members waiting list to get exclusive access to more deals, VIP benefits, and inspiration than ever before."
- A repeating marquee strip of the phrase "Join the waitlist" separated by asterisk marks runs across the band. The marquee duration was not recorded; implement a slow, seamless loop and pause it under reduced motion.
- A form card titled "Welcome" with the line "Join the waitlist and be the first one to get an invite." Fields: First name, Last name, and E-mail address, each a rounded input with a fill effect. The input fill layer transitions all properties over 500ms, measured in CSS. A custom radio or checkbox dot transitions all properties over 500ms as well.
- Submit button in lime. Success state text: "Thank you. You will hear from us soon." Error state text: "Oops. Something went wrong while submitting the form." Validate the e-mail field client-side and announce both states politely.
- A secondary line offers newsletter sign-up: "Sign up to our newsletter" and "Join the VIP waiting list".

## §7 Partners, reviews, founders, newsletter, footer

- Partners band: eyebrow "Partners", headline "Our high-level partners", and copy "We cooperate with top partners and provide access to a very large catalogue of properties across many countries." Below is a wall of fictional partner wordmarks in muted grey, arranged in a grid or slow marquee. Do not reproduce any real organiser, venue, or hotel logo.
- Reviews band: eyebrow "Rating and reviews", headline "Trusted by people", and a slider or grid of five short fictional reviews with fictional first names and initials. Write fresh copy in the same spirit, for example a reviewer delighted by a spectacular rate near an arena, a professional team praised for a major project, timely help finding rooms in a northern city, a useful system for company bookings, and a smooth conference booking. Amounts, if any, must be written in words. Arrows and dots follow the slider behaviour in §4.
- Founders band: headline "We are Mara and Tomas, the co-founders of Stayfield", using fictional names. The story paragraph is split into individual word spans. As the reader scrolls through the band, each word transitions opacity over 200ms with ease, moving from dim to full strength in reading order; rendered capture recorded one hundred eighty-seven such opacity transitions on founder word spans during a single scroll pass, and the stylesheet confirms the 200ms ease transition. Highlight selected words in periwinkle #8d8aff and black, matching the inline colour spans in the markup. The exact scroll threshold per word was not recorded; drive progress from the band's position in the viewport and complete the highlight before the band leaves view. Under reduced motion, show every word at full opacity.
- The founders story copy, fictionalised: two decades in gatherings and technology; frustration that event accommodation was expensive and hard to compare; the idea founded in a recent year; a mix of exclusive deals and secret discounts from large chains and boutique properties; average savings described in words; an invitation to join the newsletter; and a closing thanks. A portrait area beside the text must be a labelled placeholder, never a photograph of a person.
- Newsletter band: headline "Do not miss out on what is next", a line "Subscribe to learn more about us", an e-mail input, a consent checkbox with fictional privacy wording, and a Subscribe button. Success text: "Thanks for subscribing." Error text matches the waiting-list error pattern.
- Footer: a tall dark footer with a sticky inner block. Top row: large Stayfield wordmark, sitemap links Home and For business, Privacy policy, Terms of service, and Cookie settings. Address blocks use fictional addresses only, for example a fictional street in a fictional town, with no real postcode, no real accreditation number, and no real company registration detail. Include the sentence "Write to hello@stayfield.example for partnership questions and we will reply within two working days." so the address sits mid-sentence. Footer links transition colour over 300ms; footer social icon buttons transition background-color over 300ms. A bottom row carries the fictional copyright line and cookie settings link.
- A lightbox component exists in the stylesheet for image viewing: controls transition all properties over 300ms, and a loading spinner rotates with a spin keyframe over 800ms, linear, infinite. Include a simple accessible lightbox for partner or property placeholder imagery only if it does not complicate the page; otherwise record it as present in the source styles but unused on the homepage.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Scroll past hero threshold and back | Navigation bar background-color, border colours, border widths, width, transform | Resting pill to compact bordered pill and back | 400ms, delay 0ms | ease | CDP-rendered, confirmed by CSS transition all 400ms |
| Scroll through founders band | Each founder story word span, opacity | Dim to full opacity in reading order | 200ms per word, delay 0ms, stagger driven by scroll position, exact per-word threshold not recorded | ease | CDP-rendered, one hundred eighty-seven events, plus CSS-measured |
| Hover or focus | Primary button, all properties | Lime resting state to hover state | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Secondary button and its copy variant, all properties | Resting to hover state | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Nav link, colour | White to lime | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Footer link, colour | Muted to white or lime | 300ms | Not stated in stylesheet | CSS-measured |
| Hover | Benefit card, box-shadow | Soft shadow to deeper shadow | 200ms | Not stated in stylesheet | CSS-measured |
| Hover | Benefit card wrapper, all properties | Resting to lifted state | 400ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Slider left and right arrows, background-color | Resting to hover fill | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Second arrow pair, all properties | Resting to hover state | 300ms | Not stated in stylesheet | CSS-measured |
| Slider change | Slider dot, background-color and colour | Inactive grey to active | 100ms | Not stated in stylesheet | CSS-measured |
| Focus or filled state | Form input fill layer, all properties | Empty to filled highlight | 500ms | Not stated in stylesheet | CSS-measured |
| Toggle | Custom form dot, all properties | Unselected to selected | 500ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Menu black button, all properties | Resting to hover state | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Menu icon container, background-color | Resting to hover fill | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Footer social icon, background-color | Resting to hover fill | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Calculator-style button, all properties | Resting to hover state | 300ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Privacy link, colour | Resting to hover colour | 200ms | Not stated in stylesheet | CSS-measured |
| Hover or focus | Share post link, background-color | Resting to hover fill | 200ms | Not stated in stylesheet | CSS-measured |
| Hover, focus, or press | Cookie banner and preferences buttons, all properties | Resting to hover or pressed state | 200ms | cubic-bezier(0.39, 0.575, 0.565, 1) | CSS-measured |
| Lightbox open or hover | Lightbox controls, all properties | Hidden or resting to visible or hover | 300ms | Not stated in stylesheet | CSS-measured |
| Lightbox loading | Lightbox spinner, rotation | 0deg to 360deg, infinite | 800ms per turn | linear | CSS-measured keyframes |
| Page load and scroll into view | Hero lines, price chips, phone, section blocks, opacity and transform | Opacity 0 and offset to opacity 1 at rest | Not recorded | Not recorded | Interaction triggers present in scripts; per-element timing not extracted |
| Continuous | Waiting-list marquee strip, horizontal translation | Start offset to seamless loop point | Not recorded | Not recorded | Markup present; timing not extracted |
| Resize | Mobile phone-screen blocks, width set from height | Width equals half of height | Instant script adjustment, no transition recorded | Not applicable | Inline script behaviour |

## Responsive

- Breakpoints measured in the stylesheet: max-width 479px, max-width 767px, max-width 991px, min-width 768px, min-width 992px, min-width 1280px, min-width 1440px, and min-width 1920px, with combined ranges for tablet widths between 768px and 991px and large phones between 480px and 767px.
- At or below 991px, the navigation collapses toward the menu button, hero type steps down, and multi-column card rows become two columns or a slider. Dedicated tablet and mobile hero compositions replace the desktop collage; the mobile hero stacks the headline, keeps price chips inside the viewport, and shows a row of tall phone screens sized by script.
- At or below 767px, step cards and benefit cards stack or slide one at a time, the founders portrait placeholder moves above the story text, and the footer columns stack with the wordmark first.
- At or below 479px, display type is about 72px for the hero headline, buttons become full width where they sit in forms, the waiting-list form fields stack, and the cookie banner becomes a bottom sheet that leaves the primary action reachable.
- At min-width 1920px, containers widen and display type may scale up; keep line lengths readable and do not stretch cards beyond their aspect ratios.
- Rendered capture at a 390px by 844px phone viewport reported a 72px hero headline and no horizontal overflow. Match that: no horizontal scrolling at any width.

## What does not exist

- No video element, no embedded video player, and no canvas element were present in the served homepage markup. Do not add a hero video.
- No source maps were referenced by the downloaded scripts, so no original source recovery is claimed.
- No prefers-reduced-motion rules were present in the served stylesheet; the reduced-motion behaviour in this specification is an accessibility requirement for the rebuild, not a measured feature.
- No real prices, real partner logos, real reviews, real addresses, real accreditation numbers, or photographs of people may appear. The exact property count, country count, savings percentage, and founding year from the source copy are replaced with fictional wording.
- No booking checkout, search results page, account area, or payment flow is part of this homepage specification. Buttons that would leave the page are inert links or scroll actions.
- The per-element timings of the page-load and scroll-into-view interaction timelines, the marquee duration, the menu overlay timing, and the count-up duration were not recorded and must not be presented as measured values.

## Build

- Build a single static page with semantic landmarks: header navigation, main with one section per numbered part above, and footer. Use one stylesheet with custom properties for the palette, radii, and the measured durations, and a small script for the navigation compact state, menu overlay, sliders, founders word highlighting, form states, cookie banner, and marquee.
- A component framework is optional. If animation help is wanted, a free library such as GSAP with ScrollTrigger may drive reveals and the founders highlight, but plain IntersectionObserver plus CSS transitions is sufficient and preferred for the measured values. Implement the founders highlight with a scroll listener or ScrollTrigger scrub that toggles each word span between dim and full opacity, letting the measured 200ms ease CSS transition smooth each change.
- Phone mockups, city silhouettes, hotel thumbnails, and partner wordmarks are inline SVG or CSS shapes with labels. Keep total imagery lightweight and lazy-load below-fold placeholders.
- Forms are front-end only: validate, show the specified success or error text, and never transmit data.
- Keep class names fictional and generic. Do not reuse source file names, source class names that contain a brand root, or any real brand string outside the header sourceUrl of this specification.

## Verify

- Search the finished code for any real brand root, real person name, real city address, real partner name, and any currency symbol or currency code. Every search must return zero results outside this specification header.
- Confirm amounts appear only in words, the example e-mail address sits mid-sentence, and no photograph of a person is used.
- Scroll the full page and confirm the navigation bar compacts and returns with a 400ms ease transition, and that founder words light up in reading order with 200ms ease opacity changes.
- Hover every button, link, card, arrow, and icon and confirm the durations in the motion table: 300ms for buttons and links, 200ms for benefit card shadow and cookie buttons, 400ms for benefit wrappers, 500ms for input fill and custom dot, 100ms for slider dots.
- Test at 390px, 768px, 1024px, and 1440px widths: no horizontal overflow, hero headline about 72px on the phone width, menu overlay reachable and closable by keyboard, sliders operable by touch and keyboard.
- Enable prefers-reduced-motion and confirm all content is visible immediately, the marquee is still, and no element remains at opacity 0.
- Submit each form empty, with an invalid e-mail, and with valid details, and confirm the error and success messages match the specification.
