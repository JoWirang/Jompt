---
title: Perpetua Motors — Electric Vehicles for City Lanes
sourceUrl: https://www.infinitemachine.com/
siteType: Automotive
author: agot
tags: electric vehicles, city mobility, product twins, test ride, minimal commerce
---

# Perpetua Motors — Electric Vehicles for City Lanes

## Role

You are a senior front-end developer building a crisp, commerce-led homepage for a fictional electric vehicle maker. You are fluent in semantic HTML, modern CSS custom properties, carousel behaviour, tabbed product storytelling, modal and cart-drawer state handling, form validation states, and precisely timed micro-interactions. You treat every millisecond, easing curve, hex value, breakpoint, and section order in this specification as a requirement, not as decoration, and you never add a model, claim, award, or price that the specification does not describe.

## Goal

Build one homepage for Perpetua Motors, a fictional maker of two small electric vehicles for city life. The page opens with a pre-order announcement bar and a hero that introduces the smaller bike-lane model with its early pre-order amount written in words, a specification strip, and calls to action. A twin product section then compares the bike-lane model and the faster road model side by side. Below that, a tabbed story section cycles through design, performance, and technology with a centred carousel, followed by an awards row, a test-ride booking call to action with a fictional showroom, a newsletter and callback form block, and a large multi-column footer. A cart drawer, a test-ride location sheet, and a callback modal exist as overlays.

All brand names, model names, places, awards, metrics, and copy in this specification are fictional placeholders invented for this build. Every photograph is a labelled placeholder box or a hand-drawn inline SVG; do not hotlink, embed, or reproduce any real photograph, logo, badge, map, or artwork. Amounts are always written in words, never with a currency symbol or code.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step and no network request of any kind; any carousel library you use must be inlined or replaced by the free alternatives named in the motion table.
- Fictional identity only. The brand is Perpetua Motors and the models are the Nilo and the Vetta. Never write any real company, model, publication, city, address, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image area is a labelled box with a dashed inner border and a short caption such as "Placeholder: side view of the small model" or "Placeholder: showroom map". Nothing loads or imitates a real media file, and there is no video element anywhere on the page.
- Icons are inline SVG drawn by hand: arrows, a cart glyph, chevrons, plus and minus signs, and simple geometric marks. No icon font and no icon library.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: a skip link, visible focus rings, aria-expanded on drawer and modal triggers, aria-selected on tabs, aria-labels on icon-only controls, alt text on every placeholder figure, and a prefers-reduced-motion block that stills carousel travel and overlay entrances.
- Forms are inert demonstrations. The newsletter and callback forms validate locally and show success or error messages, but nothing sends data anywhere, and no payment is ever taken.
- Keep the page honest about scope: no configurator, no checkout, no account area, and no booking calendar. Those destinations exist only as links pointing at inert fragment identifiers or as the inert overlays described here.

## Honest caveats

This specification was reconstructed from served HTML, CSS, and JavaScript plus a headless rendered-motion capture, without a live visual browser session. Section order, copy structure, palette, type scale, and breakpoints come from the served code. Motion values are labelled by source in section 8A: rendered capture first, then CSS measurement, then JavaScript or configuration literals. The first rendered capture attempt timed out waiting for full page load and a second, quieter capture recorded no animation events; a third capture that hovered navigation and buttons and clicked the story tabs recorded sixteen genuine transition events, and those events are the rendered evidence cited here. Mobile behaviour is partly derived from media queries and a narrow-viewport pass at 390px wide that reported no horizontal overflow; fine mobile spacing is therefore a faithful interpretation, not a pixel-verified measurement. The served page carries no top-level heading element, so this build supplies one visually integrated heading for accessibility without changing the composition.

# Replica Specification

## §1 Palette and type

Define these custom properties on the root element and use them everywhere; never hard-code a near-miss colour in a component.

- Asphalt black: #000000, the primary text and dark-field colour, with a softer ink step at #0f0f0f and a near-black panel step at #111111.
- Fog white: #fefefe and pure white #ffffff for light fields and text on dark.
- Electric green: #00ff57, the signature accent for the pre-order bar, active markers, and small highlights. It is used sparingly and never as body text on white.
- Model red: #e00020 for the small model's colour story, alert red #e82b2b for form errors, and a guide cyan #00d1ff plus deck blue #093ffd and deck lime #f7ff00 reserved for tiny diagram and telemetry accents inside placeholders.
- Steel grey scale: #f5f5f5, #f6f6f6, #eeeeee, #e4e4e4, #dddddd, #d9d9d9, #e0e1e4, #d0d0d0, #dbdbdb, then mid greys #858789 and #676767, and a steel step at #d2d2d2. Hairlines use #e5e5e5 and #dddddd; secondary text uses #666666 and #999999; an icon grey #797596 colours small glyphs.
- A legacy link blue #3898ec and a theme blue #007aff appear in inherited component styles; keep them out of the visible design except inside focus treatment if needed, where the electric green is preferred.

Typography uses two voices from one grotesque family: a display cut for headings and a text cut for body copy, in the spirit of a Helvetica-style grotesque, falling back to Helvetica Neue, Helvetica, Arial, and sans-serif; do not load a font file. A wide, extended, uppercase voice in the spirit of a Eurostile-style face is used only for the wordmark and model badges, falling back to the display cut. Body text sits between 14px and 16px with line-height near 1.5. The rem scale is generous: small text at 1.2rem and 1.4rem, body emphasis at 1.6rem and 1.8rem, sub-headings at 2rem, 2.4rem, and 2.8rem, section headings at 3.2rem and 3.6rem, and the largest statement heading at 4rem and above on wide screens, all with tight line-height between 1.05 and 1.2 and slightly negative letter-spacing on headings. Mono-spaced figures are used for specification values so numbers align in the spec strips.

Spacing follows an eight-step scale: 6px, 10px, 20px, 30px, 34px, 47px, 60px, and 93px. Corners are mostly soft: a 0.8rem radius on cards and fields, fully round 999px pills on buttons and chips, circles at fifty percent for icon buttons, and square corners on full-bleed media placeholders. Buttons are pill shaped with a hairline border that fills on hover; the filled variant is black with white text and inverts on hover, and the secondary variant is white or transparent with black text.

The signature easing is cubic-bezier(0.215, 0.61, 0.355, 1), used for almost every hover and state transition at 450ms. A second easing, cubic-bezier(0.165, 0.84, 0.44, 1), drives logo and hero-mark width changes at 350ms. Form and radio states use cubic-bezier(0.25, 0.46, 0.45, 0.94) at 400ms. Quick chip and call-to-action states run at 120ms to 150ms with the signature easing.

## §2 Announcement bar, navigation, and hero

At the very top, a slim announcement bar in electric green with black text announces that pre-orders for the Nilo are open and that the early amount, written in words as three thousand two hundred, holds until a stated fictional date in mid-January. A shorter variant of the same message appears on narrow screens. The bar is dismissible, and dismissing it collapses its height without shifting the hero headline.

The navigation sits inside the hero field rather than in a separate chrome bar. On the left, the wordmark in the extended uppercase voice. In the centre or right, text links labelled Nilo, Vetta, Accessories, and Test Ride, each with the underline-and-shadow hover transition in section 8A, and a cart link labelled with a live count in parentheses, starting at zero. The navigation background is transparent over the hero and gains a white field with a hairline when the page scrolls, per the navigation wrapper transition in section 8A. On phones the links collapse behind a menu button that opens a full-width white panel; the cart link stays visible.

The hero itself is a dark field introducing the Nilo. A large placeholder occupies most of the frame, captioned "Placeholder: small model, three-quarter front view, city lane", with the model name set very large across or beneath it. An eyebrow line reads "Early bird pre-order" beside the amount in words, three thousand two hundred, and a primary pill button labelled "Explore Nilo" with an arrow icon. A specification strip of four cells runs along the hero foot: Usage, Bike Lane; Range, thirty-two miles; Top Speed, twenty miles per hour; Passengers, Two. Each cell has a small grey label above a larger value. A scroll arrow at the hero edge fades in and out with hover and scroll position. The hero is built as a one-slide carousel shell even though a single slide ships, so the slide track, wrapper, and pagination styling exist and a second slide could be added without restructuring; do not invent a second hero slide.

## §3 Twin product comparison

The next section, on white, presents the two models as twin boxes side by side on desktop and stacked on phones. Each box has a top area with a large vehicle placeholder, a model badge, and a colour story, and a bottom area with the model name, a one-line promise, a specification strip, and two buttons.

The left box is the Nilo. Its eyebrow reads "Early bird pre-order" with the amount in words, three thousand two hundred. Its promise reads "A new vehicle designed for the bike lane." Its specification strip repeats Usage Bike Lane, Range thirty-two miles, Top Speed twenty miles per hour, Passengers Two. Its buttons are "Learn More" as a text link with arrow and "Pre-order" as a small filled pill with an icon.

The right box is the Vetta. Its eyebrow reads "Starting at" with the amount in words, seven thousand six hundred. Its promise reads "Best in class performance and technology." Its specification strip reads Usage Car Lane, Range fifty-eight miles, Top Speed sixty-two miles per hour, Passengers Two. Its buttons are "Learn More" and "Order" in the same styles.

The whole top area of each box is a link, and hovering a box deepens its border and shadow with the signature transition. The two boxes must remain visually equal in height on desktop even though their copy differs, and the specification strips must align cell for cell.

## §4 Tabbed story carousel

A statement section opens with the heading "The Best Small Vehicles on Earth" in the largest heading scale, followed by three tabs labelled Design, Performance, and Technology. Selecting a tab centres the matching slide in a carousel and swaps the supporting paragraph and the two slide buttons beneath it, with the fade-and-rise transition in section 8A.

The carousel shows one centred slide with neighbours peeking at the edges on desktop, slides sized automatically rather than full width, twenty-four pixels of space between slides on desktop and eight pixels on phones, starting on the middle slide, without looping and without a grab cursor. Each slide is a large placeholder with a caption: a design detail for Design, a rider in motion for Performance, and a dashboard close-up for Technology. Mouse-wheel input over the carousel advances slides only when the wheel gesture is primarily horizontal, so vertical page scrolling is never trapped.

The supporting copy rotates with the tabs. Design reads, in fresh fictional words, that honest materials, robust construction, and simple forms were considered down to the last millimetre. Performance reads that instant torque and near silence make every ride the best part of the day. Technology reads that the vehicles are integrated systems with custom firmware, connected telemetry, keyless start, satellite positioning, and over-the-air updates, so hardware and software work as one. Beneath the copy, two buttons appear, one per model, labelled "Explore Nilo" and "Explore Vetta", and the button row itself fades and rises as tabs change. Tabs are real buttons with aria-selected, arrow-key navigation, and a visible active state in black with an electric green marker.

## §5 Awards row

A quiet awards section follows, headed simply "Awards". Three award items sit in a row on desktop and stack on phones. Each item is a link containing a small badge placeholder, an award name, and a year, and each carries the same colour and shadow hover transition as the navigation links. The fictional awards are a design annual best-inventions listing for the current year, a city product design prize, and an innovation award from a fictional business magazine. No real publication, jury, or badge artwork may be named or imitated; the badge placeholders are labelled with the fictional award initials only.

## §6 Test-ride call to action and location sheet

A split call-to-action section invites the visitor to book a test ride in a fictional harbour city. The left side carries the heading "Book a test ride in Port Meridian", a paragraph explaining that the showroom is open daily for walk-ins and appointments, a fictional street address written as a numbered avenue in the harbour district, and a filled pill button labelled "Book Test Ride". The right side is a large placeholder captioned "Placeholder: showroom map, harbour district", with a pin marker drawn as inline SVG.

Selecting the button opens a location sheet: a bottom sheet on phones and a centred panel on desktop, entering with the rise-and-fade keyframes in section 8A. The sheet heading reads "Choose a location for your test ride", lists the Port Meridian showroom with its fictional address, and offers a close button in a circular white chip. Choosing the location swaps the sheet content to a short inert confirmation naming the showroom and inviting the visitor to leave details in the callback form below; it never opens a calendar and never reserves a real slot. Escape and backdrop selection close the sheet and return focus to the button that opened it.

## §7 Newsletter, callback form, and footer

A form section headed "Stay up to date with Perpetua" carries a compact newsletter form: an email field, an optional telephone field with a country-code selector listing fictional dialling options written as country initials with their codes, and a filled "Submit" button. Submitting with a valid email swaps the form for a thank-you message; submitting empty or malformed shows an error message in alert red and marks the field. Both messages exist in the markup from the start and toggle visibility, exactly as a no-script fallback would require.

A separate callback modal, opened from a "Want us to reach out?" prompt, collects first name, last name, email, telephone with the same country-code selector, and a postal code, with the same success and error message pattern. The modal is a centred white panel over a dark backdrop, with a circular close chip, and it traps focus while open.

The footer is large and structured. A top row carries the wordmark, the fictional city line "Port Meridian", and a connect column listing Social, Video, and Short Posts as text links, plus two app badges drawn as labelled placeholder chips. Link columns follow: Explore, with Nilo, Compare, Test Ride, Showroom, Insurance, Mission, Press, Questions, Careers, Newsroom, and Events; Sales, with Contact, Find us in Stores, Deploy a Fleet, and Become a Dealer; Legal, with Terms, Privacy, and Battery Safety Tips. A bottom row carries the copyright line naming the fictional company with the current year. Every footer link uses the signature colour and shadow hover transition, and every destination is an inert fragment identifier.

## §8 Cart drawer

Selecting the cart link opens a cart drawer from the right over a dark overlay. The drawer heading reads "Your cart". Because the demonstration cart starts empty, the drawer shows an empty message, a subtotal row with the amount written in words as zero, and a checkout button that is present but disabled with an explanatory note. The drawer markup also contains a hidden line-item template with a thumbnail placeholder, a product title, a discount line, quantity decrease and increase buttons around a quantity readout, a remove control, and a coupon line, so the structure is complete even though no item is ever added by this page. The drawer and its overlay fade and slide with the quick transitions in section 8A, the close control is a circular chip, and Escape closes the drawer with focus returned to the cart link. The cart count in the navigation stays at zero throughout.

## §8A Motion Table

Sources are labelled per row. Rendered capture means the transition was observed starting in a headless browser capture that hovered navigation and buttons and clicked the story tabs; that capture recorded sixteen genuine events. CSS measured means the value comes from a stylesheet declaration. Configuration literal means the value comes from carousel or component configuration in the served code. Where rendered and declared easing agree, one value is given; this page showed no rendered-versus-declared easing conflict in the captured rows.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover or focus, then leave | Navigation link, box-shadow | Resting underline shadow to deepened shadow and back | 450ms each way, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition; no library needed | Instant state swap | Rendered capture, four events |
| 2 | Hover or focus, then leave | Secondary pill button, background-color and color | White field and black text to black field and white text, and back | 450ms each way, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant swap | Rendered capture, four events |
| 3 | Story tab selected | Slide button row, opacity and transform | Opacity 0 and raised offset to opacity 1 at rest | 400ms, no delay | ease | None, tab driven | CSS transition on data-attribute state; free alternative is the Web Animations API | Content swaps instantly | Rendered capture, two events |
| 4 | Story tab selected | Supporting heading text, opacity and transform | Opacity 0 and raised offset to opacity 1 at rest | 400ms, no delay | ease | None, tab driven | CSS transition | Instant swap | Rendered capture, two events |
| 5 | Hover or focus, then leave | Award item link, box-shadow and color | Resting to deepened shadow and darker text, and back | 450ms each way, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant swap | Rendered capture, four events |
| 6 | Hover or focus | Any text link, box-shadow, border-color, color, opacity, background-color | Resting to hover state per component | 450ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant | CSS measured |
| 7 | Hover or focus | Filled pill button, border-color, color, opacity, background-color | Black field to inverted field | 450ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant | CSS measured |
| 8 | Focus | Form field, box-shadow, color, border-color | Hairline border to focused border with soft shadow | 450ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant, focus ring still visible | CSS measured |
| 9 | Hover or focus | Accordion-style toggle and carousel arrow, color and opacity | Grey to black, opacity to full | 350ms toggle, 450ms arrow, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant | CSS measured |
| 10 | Hover or focus | Colour swatch, border-color | Hairline to black ring | 450ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant | CSS measured |
| 11 | Scroll away from top | Navigation wrapper, background-color | Transparent to white | 350ms, no delay | Default ease, none declared | Triggered by scroll position | CSS transition with a scroll listener; free alternative is IntersectionObserver on the hero | Instant swap | CSS measured |
| 12 | Scroll or resize | Wordmark and hero mark, width | Large mark to compact mark | 350ms, no delay | cubic-bezier(0.165, 0.84, 0.44, 1) | Triggered by scroll position | CSS transition | Instant resize | CSS measured |
| 13 | Hover or scroll | Hero scroll arrow, opacity | 0 to 1 and back | 450ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | Fades out once the hero is passed | CSS transition | Arrow static or hidden | CSS measured |
| 14 | Hover or focus | Small pill button, color and background-color | Resting to hover fill | 350ms color, 375ms background, no delay | Default ease, none declared | None | CSS transition | Instant | CSS measured |
| 15 | Hover or focus | Filter chip and checkout button, background-color | Resting to hover fill | 400ms, no delay | Default ease, none declared | None | CSS transition | Instant | CSS measured |
| 16 | Selection change | Radio-style option, color | Grey to black | 400ms, no delay | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Instant | CSS measured |
| 17 | Cart drawer open and close | Drawer and overlay, all properties | Off-canvas right and transparent overlay to rest, reverse on close | 200ms, no delay | Default ease, none declared | Locks background scroll while open | CSS transition; free alternative is the Web Animations API | Drawer appears instantly | CSS measured |
| 18 | Modal open and close | Modal group, all properties | Hidden and offset to centred rest | 200ms, no delay | linear | Locks background scroll while open | CSS transition | Instant | CSS measured |
| 19 | Location sheet open | Sheet panel, opacity and transform translateY | Opacity 0 and translateY(16px) to opacity 1 at rest | 280ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | Locks background scroll while open | CSS keyframes; no library needed | Sheet appears at rest with no travel, animation removed | CSS measured, keyframes declared |
| 20 | Hover or focus | Sheet call to action and soonest-slot chip, background-color and opacity; location chip, background-color and color | Resting to hover fill | 150ms call to action, 120ms chip, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) for the call to action, default ease for the chip | None | CSS transition | Instant | CSS measured |
| 21 | Story carousel navigation | Slide track, transform translateX | Centred slide to neighbouring centred slide | Carousel default speed, no delay stated in configuration | Carousel default ease | Horizontal wheel only, force-to-axis | Swiper with centred auto slides, 24px space on desktop and 8px on phones, initial slide index one, no loop, no grab cursor; free alternative is a scroll-snap rail with tab buttons | Instant slide change | Configuration literal |
| 22 | Carousel pagination change | Pagination bullets, transform with top, left, or right offsets; pagination container, opacity | Bullet scales and shifts to active position | 200ms bullets, 300ms container, no delay | Default ease, none declared | None | Swiper pagination styling; free alternative is plain buttons with an active class | Instant | CSS measured |
| 23 | Lightbox or carousel loading | Spinner, transform rotate | 0deg to 360deg, endless | 800ms lightbox spinner, 1000ms carousel preloader, no delay | linear | None | CSS keyframes | Spinner replaced by a static loading label | CSS measured, loader motif, excluded from the genuine count |
| 24 | Browser autofill | Input background-color | Browser autofill colour held back | Effectively permanent hold, 5000s and 9999s declarations | ease-in-out and ease-out | None | CSS autofill guard; this is a colour-suppression hack, not motion, and must not be built as an animation | Same guard | CSS measured, excluded from motion |
| 25 | Page navigation | View transition pseudo-elements | Suppressed, opacity held at 0 | 0ms | None | None | View transitions disabled by declaration; build no page-transition effect | Same | CSS measured |

Two honest notes on this table. First, this page's motion is almost entirely short state transitions rather than scroll choreography: nothing in the served code or the capture shows scroll-triggered reveals, parallax, or entrance timelines, so none may be invented in the build. Second, the sixteen rendered events all came from deliberate hover and tab interaction; a passive load-and-scroll capture recorded zero events, which is consistent with a page whose motion waits for the visitor.

## Responsive

Breakpoints follow the served media queries. At and below 479px, the phone layout applies: announcement bar uses its short message, navigation collapses to wordmark, cart, and menu button, hero specification strip becomes two columns, twin boxes stack, story carousel slides take most of the width with 8px spacing, awards stack, the test-ride section stacks with the map placeholder below the copy, form fields go full width, and footer columns wrap two per row. The page must show no horizontal overflow at 390px wide.

From 480px to 767px, specification strips return to four columns, footer columns sit three per row, and the location sheet remains a bottom sheet. From 768px to 991px, twin boxes may sit side by side with reduced padding, the story carousel shows peeking neighbours, and the test-ride section splits into two columns. From 992px upward, the full desktop composition applies with the complete navigation, centred carousel with 24px slide spacing, and four-column footer. Wider refinements apply at 1120px and 1240px within the desktop range, adjusting hero type size and container padding, and the container stops growing beyond the widest step near 1792px, centring with generous side margins. Hover-only states must have focus and touch equivalents, and no information may be available only on hover.

## What does not exist

There is no video anywhere on the page, hero included. There is no configurator, colour picker with live pricing, finance calculator, or trade-in tool. There is no working checkout, payment field, or order confirmation; the cart drawer demonstrates an empty state only. There is no account, sign-in, order tracking, or saved-vehicle area. There is no booking calendar, time-slot picker, or reservation confirmation beyond the inert location sheet. There are no customer reviews, star ratings, or owner testimonials. There is no comparison table beyond the twin boxes, no specification download, and no dealer search with a real map. There is no live chat, cookie banner in this build, or language switcher. Anything that looks like one of these is a labelled link to an inert fragment identifier.

## Build

Build the page as one HTML document. Structure it as announcement bar, header navigation inside the hero section, hero, twin comparison, tabbed story carousel, awards, test-ride call to action, newsletter form, footer, then the three overlays: cart drawer, location sheet, and callback modal. Use CSS custom properties from section 1 for every colour, spacing step, and easing token. Implement the story carousel with a scroll-snap rail and tab buttons if you do not inline a carousel library, honouring the centred slide, spacing, initial middle slide, no-loop, and horizontal-wheel rules in row 21. Keep one small state handler per overlay with open, close, Escape handling, focus trap, and focus return. Validate both forms locally and toggle the pre-rendered success and error messages. Write every amount in words at the point of use, including the subtotal. Keep every placeholder as a figure with a caption and alt text, and draw every icon as inline SVG.

## Verify

Check the finished page against this list before calling it done. The announcement bar dismisses without shifting the hero. Navigation links, buttons, and award items show the 450ms signature-easing hover transitions, and the navigation gains its white field on scroll. The hero specification strip and both twin-box strips align cell for cell, with amounts written in words and no currency symbol anywhere. The three story tabs centre their slides, swap copy and buttons with the 400ms fade-and-rise, and work by keyboard. The awards row names only fictional awards. The test-ride sheet rises over 280ms, confirms inertly, and closes by button, backdrop, and Escape with focus returned. Both forms show success and error states without sending data. The cart drawer opens to its empty state with a disabled checkout and the count stays at zero. At 390px wide there is no horizontal overflow. With reduced motion enabled, carousel travel and overlay entrances are instant and no spinner rotates. No real brand, model, publication, city, address, or external request appears anywhere in the document.
