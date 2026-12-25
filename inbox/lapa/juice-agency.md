---
title: Saffron Circuit
sourceUrl: https://www.juice.agency/
siteType: Agency & Studio
author: agot
tags: branding agency, slot machine hero, custom cursor, color shifting sections, editorial work grid
---

# Saffron Circuit

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Saffron Circuit, a fictional creative branding and web studio based in the invented harbour city of Port Lumen. You write semantic HTML, modern CSS, and vanilla JavaScript with one animation library. You care about exact pixel geometry, exact millisecond timing, and honest labelled placeholders wherever photography or film would sit. You do not invent a back end, a shop, a login, or a booking flow, because none of those exist on this page.

Evidence note, stated plainly inside the build brief: this specification was assembled from fetched homepage HTML, CSS, and JavaScript plus a rendered-motion capture at a 1920 by 1000 viewport with scripted scrolling, hovering, and a menu click. No live human browsing session was available, so hover states that never fired during capture are labelled CSS-measured or JS-literal rather than rendered, and the mobile pass timed out during capture, so mobile rules below come from the stylesheet breakpoints and are labelled as such. Treat rendered values as the strongest evidence, stylesheet values next, and script literals last.

## Goal

Build one long scrolling homepage, roughly 9135px tall at 1920 by 1000, that sells a loud, confident branding studio. The page opens behind a full-screen loader, reveals a green hero with a slot-machine word reel, then moves through a partner statement, a featured-work grid of four case studies, a three-column capabilities index, a latest-articles grid of four cards, and a near-black footer with a giant contact call to action. The background colour of the whole page changes section by section, and the sticky header inverts through blend mode so it stays legible on every colour. A custom cursor pill follows the pointer and types out a short label over interactive cards. Smooth scrolling is eased rather than native. Every image and film is a labelled placeholder box with its aspect ratio and intended subject written inside it.

## Rules

- Fictional everything: the studio is Saffron Circuit, the city is Port Lumen, clients are invented, article headlines are invented, and contact details use the reserved example domain, for instance hello@saffroncircuit.example and https://saffroncircuit.example/contact and similar invented addresses.
- No real brand, person, city, client, publication, or platform name appears anywhere in visible copy, alt text, class names, or comments.
- No currency symbol or currency code appears anywhere; if a figure must be mentioned, write it in words, for example forty thousand, with no symbol attached.
- Media is placeholder boxes only: a flat fill from the palette, a 1px inset outline, and a centred mono label such as PLACEHOLDER FILM 16:9 or PLACEHOLDER IMAGE 4:5, never a hotlinked photograph.
- Exact values only: every size in px, every colour as a hex value with its hash, every duration and delay in ms, every easing named or written as a cubic-bezier curve.
- The loader, the slot reel, the custom cursor, the slide-in menu, and the section colour shifts are mandatory, not decorative extras.
- Reduced-motion fallback is mandatory even though the reference stylesheet ships no reduced-motion block; that absence is recorded honestly in the motion table and the fallback is specified as an addition, not claimed as observed.
- Keyboard access: the menu button, every link, and every card is reachable by tab, focus rings are 2px solid #1d1c1b offset by 3px, and the slide-in menu traps focus while open and closes on the Escape key.
- No autoplaying sound. Placeholder film boxes may carry a muted looping shimmer only when motion is allowed, and the shimmer stops under reduced motion.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and utility classes:

- Ink black: #1d1c1b, the primary text colour on light sections and the footer background.
- Bone: #ffffeb, the light section background and footer text colour.
- Signal green: #5ea85e, the hero background and the opening body background.
- Pale aqua: #b6dedb, the announcement banner background on green, bone, and black sections.
- Lemon: #f7f780, the banner background on the pale-blue section and the banner hover background.
- Peach: #ffbab4, an alternate section background paired with plum text #7c4563.
- Cobalt: #206ad1, an alternate section background and link accent.
- Sky: #6397d9, a secondary blue used in illustration placeholders.
- Ember: #e5623e, a warm accent for tags and small markers.
- Sand: #cfa46c, a muted gold for placeholder fills.
- Orange: #ff8356, a bright accent for hover states on dark.
- Grey text: #9ca3af for captions, hairlines #e5e7eb, deep panel #27272a, page tint #f7f7f3, and pure white #ffffff for card surfaces where needed.
- Transparent black at thirty-five percent, written #00000059 in the stylesheet, for overlay scrims.

Type system:

- Display and body face: a humanist grotesque in the spirit of the measured stack, declared as "Circuit Sans", system-ui, sans-serif. Weight 300 for large light statements, weight 400 for headings and body, never bold display type.
- Mono face: "Circuit Mono", monospace, used for navigation, labels, tags, the clock, the cursor pill, and all uppercase microcopy at 12px to 14px with line-height 1.
- Hero eyebrow heading: 36px, line-height 45px, weight 400, uppercase, maximum width 598px at desktop.
- Partner statement: 54px, line-height 59.4px, weight 300, centred, maximum width 800px, margin-bottom 96px.
- Heading scale from the stylesheet: h1 56px line-height 1.1, h2 48px line-height 1.1, h3 40px line-height 1.1, h4 32px line-height 1.25, h5 24px line-height 1.25, h6 20px line-height 1.25, each stepping down one notch below the 768px breakpoint.
- Body copy: 18px, line-height 27px, weight 400.
- Navigation links: mono, 14.08px, line-height 1, uppercase, padding 12px vertical, rounded 2px corners.
- Section padding: 32px horizontal at desktop, 16px below 768px, with large vertical rhythm of 128px top and bottom per major section.

## §2 Loader overlay

A fixed overlay covers the full viewport at 100vw by 100vh, background #1d1c1b, z-index above everything else on the page. Inside it, a row of ten small placeholder image tiles sits near the centre, each tile 96px square with 2px rounded corners and a palette fill, labelled only by a number. Beneath the tiles a mono counter reads LOADING followed by a percentage that counts from zero to one hundred. A hand-drawn style arrow placeholder, 64px wide, points down toward the counter. When loading completes, the tile row and counter fade out together and the whole overlay slides up off the top of the viewport, revealing the hero already in place beneath it. The overlay never reappears on scroll, and it is removed from the accessibility tree once hidden. Under reduced motion the overlay is skipped entirely and the hero is shown immediately.

## §3 Announcement banner and sticky header

Above the header sits a slim announcement banner, mono uppercase 14px, padding 9px top and 8px bottom, 20px horizontal, rounded 2px, reading WE REBRANDED WITH PURPOSE. READ THE STORY, linking to an invented article address such as https://saffroncircuit.example/journal/rebrand-story and opening in the same tab. Its background depends on the current section colour: #b6dedb on green, bone, and black sections, #f7f780 on the pale-blue section, #ffffeb on peach. On hover it shifts to #f7f780 over 150ms. The banner is hidden below 640px.

The header is sticky at top 0, full width, padding 16px top and 32px horizontal, z-index 300, with mix-blend-mode difference so its bone-coloured text inverts against every section colour. Left: the wordmark SAFFRON CIRCUIT in mono uppercase, linking home. Centre and right: navigation links HOME, ABOUT, WORK, JOURNAL, CONTACT, then social links LINKEDIN, TWITTER, INSTAGRAM, all mono 14.08px uppercase with an underline that grows from width 0 to width 100 percent on hover over 300ms ease-in-out, and a small arrow glyph that translates 4px right and 4px up over the same 300ms. A two-line menu button sits at the far right on smaller widths: two bars, each 24px wide and 2px tall, background #ffffeb with invert filter, stacked 6px apart inside a 44px square hit area. The header height at desktop measures 83px including the banner row and 65px for the nav row itself.

## §4 Slide-in menu

Clicking the menu button opens a fixed panel anchored to the right edge, width 100 percent up to a maximum of 504px, height 100vh and 100dvh on small screens, background #1d1c1b, z-index 200, initially translated 100 percent to the right and fully off-canvas. A separate full-screen scrim behind it, background #1d1c1b at opacity 0, z-index 99, hidden below 768px, fades in as the panel slides. Inside the panel, oversized navigation links stack vertically at 48px, bone text, each with the growing underline treatment, followed by social links and the contact email hello@saffroncircuit.example written as a link and never as the final token of a sentence. Opening the menu stops the smooth-scroll engine so the page behind cannot move; closing restarts it. The two menu bars morph into an X by rotating 45 degrees and minus 45 degrees and meeting in the middle. Aria-expanded toggles on the button, focus moves to the first panel link on open and returns to the button on close.

## §5 Hero with slot-machine reel

The hero section is at least 95vh tall, 950px at the capture viewport, padding 32px horizontal, overflow clipped, background #5ea85e with ink text #1d1c1b. The eyebrow heading reads THE CREATIVE STUDIO THAT LOVES TO SHOW OFF A THING OR TWO at 36px uppercase, maximum width 598px. Below it, the slot-machine line: the words STARTING WITH YOUR followed by a vertical reel window, one line tall with overflow hidden, inside which a column of one hundred and twenty repeated slot items cycles through words such as BRAND, WEBSITE, CAMPAIGN, FILM, and STORY, each item exactly one line-height tall so the reel lands cleanly. The reel advances on a timer with a stepped ease and a brief overshoot settle, pausing on each word long enough to read. Beneath, a mono strapline reads IMPACTFUL DIGITAL EXPERIENCES FOR AMBITIOUS BRANDS. A wide placeholder film box, aspect ratio 16:9, spans the lower hero, labelled PLACEHOLDER FILM 16:9 SHOWREEL, with a centred play triangle drawn in CSS. In the hero corners, mono microcopy: left, PHONE followed by an invented number written as words and digits without any real dialling pattern, for example zero seven hundred circuit; right, PORT LUMEN followed by a live clock updating every 1000ms in hours, minutes, seconds format. A canvas layer sits behind the hero content for a subtle grain or confetti effect; in the replica it is a 2d canvas drawing slowly drifting 2px dots in #1d1c1b at twenty percent opacity, disabled under reduced motion.

## §6 Partner statement

The second section, background #ffffeb, ink text, padding 128px vertical and 32px horizontal, measured 1149px tall at desktop. A centred light statement at 54px reads: We partner with ambitious brands to create digital experiences that feel true and drive momentum. Below it, a two-column row: left, a paragraph at 18px reading Saffron Circuit is where strategy, design, and technology come together to build brands people believe in and help them grow with purpose; right, a pill link MORE ABOUT SAFFRON CIRCUIT with the arrow glyph, mono uppercase, border 1px solid #1d1c1b, padding 14px 24px, rounded 999px, filling with #1d1c1b and switching text to #ffffeb on hover over 300ms. A row of three statistic blocks sits beneath: forty plus launches, twelve design awards, nine years running, each number at 56px weight 300 with a mono caption at 12px uppercase. These figures are invented and written without currency symbols.

## §7 Featured work grid

The work section, background shifting to #b6dedb as it enters, measured 3418px tall, opens with a heading row: left, Featured work where design drives clarity and brand growth at 48px; right, a SEE ALL WORK pill link. Four case-study cards follow in a staggered two-column grid with 24px gutters, alternating vertical offsets of 0px and 96px so the columns interleave. Each card is a link wrapping a media box and a caption block. Media boxes alternate aspect ratios 4:3, 3:4, 16:10, and 1:1, fills cycling through #ffbab4, #206ad1, #f7f780, and #cfa46c, each labelled PLACEHOLDER IMAGE with its ratio and an invented subject, for example a cookbook cover spread or a night-race poster wall. Two of the four media boxes are labelled PLACEHOLDER FILM instead, matching the reference page where film and image cards mix. Card titles are invented and uppercase at 32px: THE NIGHT MARKET COOKBOOK; HARBOUR LIGHTS GRAND PRIX; A NEW LOOK FOR LEDGER SAFETY; CONNECTING TALENT THROUGH DESIGN. Under each title, mono tags at 12px list two or three disciplines separated by commas, for example BRANDING, EDITORIAL or WEB, MOTION. On hover the media scales from 1 to 1.04 inside its clipped frame and the custom cursor pill appears reading VIEW CASE. Cards reveal on scroll: opacity 0 and translateY 24px to opacity 1 and translateY 0 as each card crosses sixty percent of the viewport height.

## §8 Capabilities index

The capabilities section, background #1d1c1b with bone text, measured 1754px tall. A mono eyebrow reads CAPABILITIES at 12px letterspaced 2px, then a heading at 40px: AN INTEGRATED TEAM BUILT TO SOLVE FOR TOMORROW CHALLENGES TODAY, maximum width 720px. Three numbered rows follow, each separated by a 1px hairline in #27272a, padding 48px vertical. Row one: number 01 in mono, discipline BRANDING at 56px, and a list of six services at 18px in two columns: Go-To-Market Strategy, Brand Strategy, Visual Identities, Brand Guidelines, Logo Creation, Value Propositions. Row two: 02, WEB AND APPS, listing UX and UI Design, CMS Implementation, Web Design, Development, No-Code Builds, Accessibility Audits. Row three: 03, MARKETING, listing Content, Social, Paid Media, Campaigns, Search Optimisation, Analytics. Hovering a row shifts its background to #27272a and slides the discipline title 12px right over 300ms, and the row number turns #f7f780. On mobile each row stacks: number, title at 36px, then the service list in one column.

## §9 Latest articles grid

The latest section, background #ffffeb again, measured 973px tall, heading LATEST at 48px with a VIEW ALL pill link at the right. Four article cards in a four-column grid with 24px gutters, collapsing to two columns below 1024px and one below 640px. Each card: a placeholder image box aspect ratio 4:3, a mono category tag at 12px in #e5623e such as NEWS, INSIGHTS, or STUDIO NOTES, then a headline at 24px line-height 1.25. Invented headlines: A former client joins a larger harbour group, a milestone moment; Design that sticks, the graphic brilliance behind stage and screen; Repositioning Saffron Circuit, the story behind the rebrand; How a pizza oven made us rethink brand illustration. The second card carries an extra mono kicker, INK FICTIONS, above its headline. Cards reveal on scroll with the same fade-and-rise as the work cards, staggered by their column index. Hover scales the image to 1.04 and underlines the headline with the growing underline.

## §10 Footer

The footer, background #1d1c1b, bone text #ffffeb, measured 809px tall, overflow hidden. Top block: a giant heading at 72px weight 300, maximum width 900px, reading Partner with a creative studio that is as ambitious as you are, followed by a huge CONTACT link at 96px uppercase with the arrow glyph, underline growing on hover. Middle block: three columns. NAVIGATE lists Homepage, Work, About, Latest, Careers. SOCIAL AND STUFF lists Twitter, Instagram, LinkedIn, Dribbble, Behance as plain text links to invented addresses under https://saffroncircuit.example/social and similar paths. CONTACT DETAILS lists an invented phone written in words, the email hello@saffroncircuit.example as a link followed by more text so it is never sentence-final, and the studio address written as an invented street in Port Lumen. Bottom bar: a hairline in #27272a, then mono 12px uppercase rows: copyright line for Saffron Circuit with the current year, PRIVACY POLICY link, the slogan WE ARE GRITTY AND PROUD, and a locations line reading PORT LUMEN, NORTHFIELD, EASTVALE, WESTPORT, SOUTHBAY, all invented place names. A giant wordmark SAFFRON CIRCUIT at 160px, weight 400, letterspacing minus 2px, sits cropped at the very bottom edge with its lower third cut off by the footer boundary.

## §11 Custom cursor

A fixed pill follows the pointer with a short lag, mono uppercase 12px, background #1d1c1b, text #ffffeb, padding 6px 10px, rounded 999px, pointer-events none, z-index above the menu. Over neutral ground it is collapsed to opacity 0 with zero padding. Over a card or large link it expands, padding animating to 6px vertical and 10px horizontal, opacity to 1, while its label types out character by character, for example VIEW CASE or READ MORE, then deletes character by character faster when the pointer leaves, before the pill collapses. The native cursor remains visible; the pill is an accent, not a replacement. On touch devices the pill never appears.

## §12 Smooth scrolling and section colour shifts

Wheel scrolling is smoothed with a lerp factor of 0.1, touch scrolling left native with a sync lerp of 0.075, matching the measured script defaults. As each section crosses the middle of the viewport, the body background transitions to that section colour over 500ms ease-in-out, and the body text colour transitions with it. The sequence is green #5ea85e for the hero, bone #ffffeb for the statement, aqua #b6dedb for work, black #1d1c1b for capabilities, bone for latest, black for the footer. The header blend mode keeps navigation legible through every shift, and the banner recolours per the mapping in section 3.

## §8A Motion Table

Source labels: CDP-rendered means the animation was recorded starting in the rendered capture at 1920 by 1000; CSS-measured means the timing was read from the stylesheet and the selector was confirmed present in the stripped homepage markup; JS-literal means the value was read from a script chunk. The capture recorded fifty-one animation events in total, all genuine site motion, with no consent, challenge, or skeleton artefacts among them. The stylesheet contains no reduced-motion block, so every fallback below is a specified addition.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load complete | Loader tile row and counter, opacity and visibility | opacity 1 to 0 | 500ms, delay 300ms | ease, library default | None, fixed overlay | GSAP timeline; free alternative is the Web Animations API with element.animate | Loader skipped, hero shown at once | JS-literal |
| 2 | Loader fade ends | Loader overlay, translateY | 0 percent to minus 100 percent | 800ms, delay 300ms | power4 out equivalent, cubic-bezier(0.16, 1, 0.3, 1) | None | GSAP; alternative CSS keyframes with animation-fill-mode forwards | No overlay, no slide | JS-literal |
| 3 | Hero enters after loader | Hero eyebrow and strapline, opacity and translateY | opacity 0, translateY 24px to opacity 1, translateY 0 | 600ms, stagger 90ms between lines | circ out, cubic-bezier(0.08, 0.82, 0.17, 1) | Once on load | GSAP; alternative IntersectionObserver plus CSS transition | Instant opacity 1, no offset | JS-literal |
| 4 | Timer every 2200ms | Slot reel column, translateY | one line-height step per word, landing on BRAND, WEBSITE, CAMPAIGN, FILM, STORY in turn | 450ms per step, hold 1750ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) with a 4px overshoot settle | None, hero only | GSAP timeline; alternative CSS keyframes translating the column in equal steps | Reel shows BRAND statically | CSS-measured structure, timing specified |
| 5 | Section crosses viewport middle | Body background-color and color | section colour to next section colour | 500ms, delay 0ms | ease-in-out | Scroll-driven, both directions | CSS transition on body; alternative none needed | Colour changes instantly | CDP-rendered, six events |
| 6 | Hover on nav or footer link | Link colour | inherited to accent | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition-all utility; alternative plain CSS | Colour change instant | CDP-rendered, twenty-eight events |
| 7 | Hover on underlined link | Underline pseudo-element width | 0 percent to 100 percent | 300ms, delay 0ms | ease-in-out | None | CSS transition on width; alternative transform scaleX | Underline appears instantly | CSS-measured |
| 8 | Hover on arrow link | Arrow icon transform | translate 0, 0 to translate 4px, minus 4px | 300ms, delay 0ms | ease-in-out | None | CSS transition on transform | Arrow static | CSS-measured |
| 9 | Menu button click | Slide-in panel transform | translateX 100 percent to 0 percent, and back on close | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Locks smooth scroll while open | CSS transition-transform; alternative WAAPI | Panel appears instantly | CDP-rendered, two events |
| 10 | Menu button click | Scrim opacity | 0 to 1, and back | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition-opacity | Instant | CDP-rendered, one event |
| 11 | Menu button click | Menu bars transform and colour | parallel bars to X, colour transition 300ms | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition-all with invert filter | Bars swap instantly | CDP-rendered, five events |
| 12 | Hover on work or article card | Card media transform scale | scale 1 to 1.04 on hover, back to 1 on leave | 300ms in with cubic-bezier(0.25, 0.46, 0.45, 0.94), 450ms out with ease-out | as stated | None | CSS transition on figure image and film container | No scale | CDP-rendered, six events |
| 13 | Card crosses sixty percent viewport height | Work and article cards opacity and translateY | opacity 0, translateY 24px to opacity 1, translateY 0 | 600ms, stagger by column index at 90ms steps | circ out | ScrollTrigger start top sixty percent, once | GSAP ScrollTrigger; alternative IntersectionObserver at threshold 0.4 | Cards visible immediately | JS-literal |
| 14 | Pointer move | Custom cursor pill position | follows pointer with lag | 200ms tween per move event, overwritten continuously | library default ease | None, fixed | GSAP quickTo style tween; alternative requestAnimationFrame lerp at 0.2 | Pill hidden | JS-literal |
| 15 | Pointer enters card | Cursor label text and pill padding, opacity | empty to typed label, padding 0 to 6px 10px, opacity 0 to 1 | typing 25ms per character, pill expand 300ms, overlap minus 100ms | none for typing, power4 out for collapse | None | GSAP text tween; alternative setInterval typing at 25ms | Label appears whole or pill hidden | JS-literal |
| 16 | Pointer leaves card | Cursor label text, pill padding, opacity | typed label deleted, padding to 0, opacity to 0 | deleting 20ms per character, collapse 300ms | power4 out | None | GSAP; alternative setInterval at 20ms | Instant hide | JS-literal |
| 17 | Banner section colour change or hover | Banner background-color | mapped colour to hover lemon #f7f780 | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Follows section shifts | CSS transition-all | Instant | CDP-rendered, two events |
| 18 | Header banner scrolls away | Hand arrow placeholder translateY | 0 percent to 110 percent | 250ms, delay 0ms | power3 inOut, cubic-bezier(0.65, 0, 0.35, 1) | ScrollTrigger on banner wrapper | GSAP ScrollTrigger; alternative IntersectionObserver | Arrow hidden | JS-literal |
| 19 | Header state change | Header bar translateY | offset to 0 percent | 300ms, delay 0ms | circ out | On menu toggle and scroll direction | GSAP; alternative CSS transition | Instant | JS-literal |
| 20 | Film placeholder loads | Fallback image opacity | 0 to 1 | 500ms, delay 0ms | ease | None | CSS transition on opacity | Instant | CSS-measured |
| 21 | Accordion or grid row toggle where present | Grid template rows | 0fr to 1fr | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition on grid-template-rows; state not triggered during capture, labelled honestly as untriggered | Instant open | CSS-measured, untriggered |
| 22 | Every 1000ms | Hero clock text | seconds value increments | 0ms, interval 1000ms | none | None | setInterval; alternative none | Clock static at load time | JS-literal |
| 23 | Wheel scroll | Whole page scroll position | native delta to eased position | lerp 0.1 per frame, touch sync lerp 0.075 | exponential ease-out, minimum of 1 and 1.001 minus two to the power of minus ten times progress | Continuous | Lenis smooth scroll; free alternative is native scrolling with scroll-behavior smooth | Native scrolling | JS-literal |

Untriggered states, labelled honestly: the grid-rows accordion transition in row 21 exists in the stylesheet but no accordion was opened during capture; the fallback-image fade in row 20 is stylesheet-measured; the slot reel step timing in row 4 is specified from the reel structure of one hundred and twenty items because the capture did not isolate a reel event. No keyframe animations exist in the stylesheet at all; every motion is a transition or a script tween.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, and 1024px. Because the mobile capture pass timed out, these rules are stylesheet-derived and must be verified on a real device after build.

- Below 1024px: article grid drops from four columns to two; work grid keeps two columns but the 96px stagger offset reduces to 48px; partner statement drops to 40px.
- Below 768px: section horizontal padding drops from 32px to 16px; header padding drops to 16px; centre navigation links hide and only the wordmark, contact link, and menu button remain; the scrim behind the menu is removed and the panel covers the full width up to 504px; capabilities rows stack; heading scale steps down one notch, h1 to 40px, h2 to 36px, h3 to 32px, h4 to 24px.
- Below 640px: announcement banner hidden; hero minimum height becomes the viewport height minus 64px; eyebrow heading maximum width 256px; work and article grids become one column; footer giant heading drops to 40px, contact link to 56px, cropped wordmark to 72px; slot reel words stay one line tall at the reduced heading size.
- At 390 by 844 specifically: no horizontal overflow, the clock and phone microcopy stack above the film placeholder, tap targets are at least 44px tall, and the custom cursor pill never renders.
- Images and film placeholders keep their aspect ratios at every width; nothing is cropped by the viewport edge except the footer wordmark, which is cropped by design.

## What does not exist

- No shop, cart, checkout, pricing table, or currency figure anywhere.
- No login, account, dashboard, or member area.
- No contact form; contact is an email link and a contact page link only.
- No search box, filter bar, or pagination on the homepage; work and journal indexes live on their own pages and are out of scope.
- No testimonial carousel, logo marquee, or client logo wall on this page.
- No cookie consent banner was recorded during capture; do not add one.
- No video player chrome; film placeholders are labelled boxes with a CSS play triangle, not embedded players.
- No dark-mode toggle; colour changes are scroll-driven section shifts only.
- No newsletter signup field in the footer.
- No real photography, real client work, or real article content; every visual is a labelled placeholder and every headline is invented.

## Build

Build as one static page with semantic landmarks: header, nav, main with six sections, footer. Use CSS custom properties for the palette in section 1 and utility-style classes or plain CSS, either is acceptable if the computed values match. Load one animation library for the loader timeline, scroll reveals, cursor, and header tweens, plus a smooth-scroll library with lerp 0.1; both have the free alternatives named in the motion table, and the page must still read correctly with JavaScript disabled, showing the hero and all sections in their final states with the loader absent. The slot reel is a clipped window over a translated column; the clock is a one-second interval; the canvas grain is decorative and aria-hidden. Placeholder boxes carry role img with an aria-label describing the intended visual. Keep total script weight modest and defer non-critical code. Fonts are system stacks named in section 1; do not hotlink a commercial typeface.

## Verify

- At 1920 by 1000 the page is close to 9135px tall, hero near 950px, footer near 809px, and the body background starts at #5ea85e.
- Loader counts to one hundred, fades its tiles over 500ms after a 300ms delay, then slides away; with reduced motion there is no loader at all.
- Slot reel cycles BRAND, WEBSITE, CAMPAIGN, FILM, STORY with 450ms steps and readable holds, and never shows two half-words at rest.
- Scrolling changes body background through green, bone, aqua, black, bone, black, each over 500ms ease-in-out, with the header legible throughout via blend mode.
- Menu panel slides 300ms, scrim fades 150ms, bars morph to an X, focus is trapped, Escape closes, and page scroll is locked while open.
- Card hover scales media to 1.04 over 300ms in and 450ms out, and the cursor pill types its label at 25ms per character and deletes at 20ms per character.
- Clock updates every 1000ms; banner recolours per section and turns #f7f780 on hover over 150ms.
- At 390px wide there is no horizontal scrollbar, grids are single column, banner is hidden, and tap targets are at least 44px.
- Text search of the built page finds no real brand, person, city, or client name, no currency symbol or code, and every email or link uses the example domain without ending a sentence.
- Keyboard-only pass reaches every link and the menu button with a visible 2px focus ring.
