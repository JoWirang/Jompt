---
title: Kindred Sprint Studio — Design Partner for Early Teams
sourceUrl: https://speeddialdesign.framer.website/
siteType: Agency & Studio
author: agot
tags: design subscription, startup studio, portfolio ticker, pricing plans, scroll reveal
---
# Kindred Sprint Studio — Design Partner for Early Teams

## Role
You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional one-person design subscription studio. You care about restraint: near-white surfaces, hairline borders, small type, generous white space, and motion that feels like a calm spring rather than a showpiece. You will not invent a dark theme, a gradient hero, a video background, or a stock-photo collage. Every number in this specification is intentional; implement it exactly, and where a value is labelled as measured, treat it as the contract.

## Goal
Build one long, quiet, conversion-focused page that sells ongoing product-design help to early-stage company founders. The page must read, in order, as: a compact hero with a short headline, a supporting paragraph, an availability note and a mail link; an endless horizontal ticker of work-sample cards; a short row of client quotations; a services section; a benefits grid; a three-step process; a comparison bar showing the cost contrast with a full-time hire; three pricing-plan cards; a short personal introduction from the fictional designer; and a minimal footer. The visitor should understand the offer within the first viewport, see proof of work immediately below it, and reach pricing without ever meeting a modal, a carousel control cluster, or a sign-up form.

## Rules
- One page only. No routing, no accounts, no checkout, no form submission, no analytics, no cookie banner.
- All copy, names, companies, quotations, plan names and amounts in the finished page are fictional and taken from this specification. Amounts are written in words, never with currency symbols or digits grouped as money.
- Media are labelled placeholders: work-sample cards, portrait, and any moving clip are neutral rectangles with a short caption such as Work sample placeholder. Do not hotlink images and do not reproduce photographs of people.
- Motion is spring-based and transform/opacity/filter only. Never animate width, height, top, left, margin or padding for entrances.
- Respect prefers-reduced-motion everywhere, as detailed in the motion table.
- Keyboard focus must be visible on every link and button, with a two-pixel outline offset by three pixels.
- Do not add sections that are not listed here. The What does not exist section is binding.

# Replica Specification

## §1 Palette and type
Palette, measured from served styles and rendered computed styles:
- Page background: #fcfbfc, a barely warm off-white. This is the body background everywhere; sections do not alternate colours.
- Primary ink: #0f141a for headings and strong text.
- Secondary ink: #536471 for body paragraphs and captions. A related grey, #5c5c5e, appears in a few muted labels; use #536471 consistently instead of mixing both.
- Card surface: #ffffff.
- Hairline border: #0000001a, that is black at roughly ten percent opacity, one pixel. A solid light grey #dcdcdc is used for a few dividers and placeholder fills.
- Pale blue-grey fill: #cfd9de, used behind some work-sample placeholders.
- Link blue: #0099ff for inline text links, underlined.
- Accent green tint: #ebffe5 with a stronger green #84e0a4 and a pale mint #b3ffdf, reserved for the availability pill and the positive side of the comparison bar.
- Burnt orange: #c15a00, used sparingly for a small warning or unavailable label. Never use it as a background for large areas.
- Pure black #000000 appears in the logo mark and in one dark pill button; white text sits on that pill.
No gradients anywhere. No coloured section bands. Shadows are almost absent: cards are separated by hairlines, not elevation. If a shadow is needed under the sticky navigation pill, use a single soft shadow of black at eight percent opacity, offset zero by eight pixels, blur twenty-four pixels, and nothing stronger.

Type:
- Display and headings: Geist, weight six hundred, with a system sans fallback stack. If that family is unavailable, use a neutral grotesque sans and keep the same sizes and tracking; do not substitute a serif.
- Body and interface text: Inter, weight four hundred, fallback system sans.
- Condensed labels: a condensed sans in the spirit of Roboto Condensed may be used only for tiny uppercase eyebrow labels; keep it optional.
- Hero headline: forty-two pixels, line-height fifty point four pixels (one point two), letter-spacing minus zero point eight four pixels (minus two percent), weight six hundred, colour #0f141a. It is deliberately modest, not a giant display line.
- Section headings: thirty-two pixels, line-height thirty-eight point four pixels, weight six hundred, colour #0f141a.
- Card and step headings: twenty pixels, line-height twenty-four pixels, weight six hundred.
- Body paragraphs: sixteen pixels, line-height twenty-two point four pixels (one point four), colour #536471.
- Small text, list items and captions: fourteen to sixteen pixels, line-height one point four.
- Eyebrow and navigation labels: twelve to fourteen pixels, weight five hundred, colour #0f141a, sentence case, never tracked-out uppercase except tiny status labels at eleven pixels with letter-spacing zero point zero six em.
- Buttons: fourteen pixels, weight five hundred, sentence case.

Layout constants:
- Content column maximum width nine hundred pixels, centred, with twenty-four pixels of side padding on desktop. A wider one thousand pixel shell wraps the ticker so cards can bleed slightly wider than the text column.
- Section vertical padding: ninety-six pixels top and bottom on desktop, sixty-four on small screens. Hairline dividers separate major sections.
- Card corner radius: sixteen pixels for plan and benefit cards, twelve pixels for work-sample cards, nine hundred ninety-nine pixels for pills and buttons.
- Grid gap: twenty-four pixels between cards, sixteen pixels inside compact rows.
- Desktop page height in capture was roughly eight thousand two hundred pixels at a nineteen-twenty by one-thousand viewport; do not pad sections to chase that number, let content decide.

## §2 Sticky navigation
A slim sticky bar sits at the top, transparent over the page background at rest, gaining the soft shadow above once the page scrolls. Left: a small square logo placeholder, twenty-eight pixels, black rounded square with a white letter K, followed by the wordmark Kindred Sprint in sixteen-pixel semibold. Centre or right: five text links in this order — Services, Benefits, Process, Pricing, More work — each fourteen pixels, colour #0f141a, padding eight by twelve pixels, pill hover background #0000000d. Far right: a dark pill button labelled General inquiry, background #0f141a, white text, padding ten by eighteen pixels, radius nine hundred ninety-nine pixels, linking to the contact email described in the footer. Anchor links scroll smoothly to their sections with an eighty-pixel scroll margin so headings never hide under the bar. On mobile the five links collapse behind a simple menu button; the menu opens as a white panel under the bar with the same links stacked at forty-eight-pixel row height. Do not add a search box, a language switcher, or a sign-in link.

## §3 Hero
Centred or left-aligned inside the nine-hundred-pixel column, top padding one hundred forty pixels to clear the sticky bar, bottom padding seventy-two pixels. Order of elements:
1. Availability pill: pale green tint #ebffe5 background, one-pixel border in #84e0a4 at forty percent, radius nine hundred ninety-nine, padding six by twelve pixels, eleven-pixel uppercase label reading Currently booked for new projects, with a six-pixel green dot before the text. The fictional studio is intentionally shown as booked; the call to action is therefore an inquiry, not a purchase.
2. Headline, forty-two pixels: Design partner for early-stage founders. Keep it to two lines at desktop width.
3. Supporting paragraph, sixteen pixels, #536471, maximum width five hundred fifty pixels: Premium design help for young companies that want to raise sooner, ship a first version faster, and look credible while doing it.
4. A row with the dark pill button General inquiry and a quiet underlined text link See the work that anchors to the ticker.
Hero text enters with the character/word blur-rise described in the motion table: words start at opacity zero point zero zero one, blurred by four to eight pixels, translated down eight pixels, and settle to opacity one, blur zero, no translation. The pill and buttons fade in after the headline. Nothing in the hero loops, pulses, or parallaxes.

## §4 Work ticker
Directly under the hero, a full-bleed horizontal ticker of work-sample cards. Each card is roughly three hundred twenty pixels wide by two hundred forty pixels tall on desktop, radius twelve pixels, hairline border, placeholder fill alternating among #cfd9de, #dcdcdc and #ffffff, with a small caption at the bottom-left such as Work sample placeholder — onboarding flow. Eleven distinct placeholders repeat to fill the loop; duplicate the set at least twice so the loop is seamless. The track translates horizontally at a constant linear pace, one full set over roughly ten seconds based on the captured ten-thousand-millisecond linear animation on the ticker container, then wraps without a visible jump. Pause the ticker on hover and on keyboard focus within it. The ticker is decorative proof of work: cards are not links, have no hover zoom, and carry aria-hidden on the duplicated set so screen readers hear the captions once. Under reduced motion the ticker stops and becomes a horizontally scrollable row.

## §5 Quotations
Inside the text column, a small eyebrow label Collaborators and clients, then two quotation cards side by side on desktop, stacked on mobile. Card: white surface, hairline border, radius sixteen pixels, padding twenty-eight pixels. Quotation text sixteen pixels, #0f141a, line-height one point five. Attribution below in fourteen pixels, #536471. Fictional quotations:
- First card: They understood the brief in one call and shipped screens our engineers could build without a single follow-up meeting. Attributed to Mara Ellison, founder at a fictional venue-software company.
- Second card: Curious, customer-obsessed, and unusually strategic for someone who also sweats every pixel. Attributed to Theo Grant, design director at a fictional travel company.
A third short quotation appears later beside pricing; do not duplicate these two. No star ratings, no avatar photographs; initials in a thirty-two-pixel pale circle are enough.

## §6 Services
Section heading Services, thirty-two pixels. Two introductory paragraphs, sixteen pixels, #536471, maximum width six hundred forty pixels: Good design helps people adopt a product and believe in the mission behind it. Then: We partner with founders in many time zones to craft polished products and tools, delivering senior design support without the cost of a full-time hire. Below, a list of five service rows, each row a hairline-topped line with a twenty-pixel semibold label on the left and a one-line description on the right: Product design; Web and mobile apps; Prototypes and interaction; Product websites; Design systems. Rows are forty-eight to sixty-four pixels tall, descriptions fourteen pixels in #536471. Hovering a row shifts its label four pixels right using the spring in the motion table; the row is not a link and must not look like one, so keep the cursor default.

## §7 Benefits
Section heading Benefits. A two-by-two grid of white cards, radius sixteen pixels, hairline border, padding twenty-eight pixels, gap twenty-four pixels. Each card has a twenty-pixel semibold heading and a sixteen-pixel paragraph in #536471:
- Global and fully async — Updates arrive as short written notes and recorded walkthroughs, so no standing meetings are required.
- Rapid delivery — Most requests return within two to three working days, so progress is visible every week.
- Easy to manage — Requests live on one shared board; add, reorder and comment without another tool to learn.
- Pause anytime — Billing can pause when work slows, and unused days carry forward.
Cards reveal on scroll with the fade-rise in the motion table, staggered by position. No icons are required; if used, keep them twenty-pixel line icons in #0f141a, never coloured illustrations.

## §8 Process and comparison
Section heading Simple process. Three columns on desktop, stacked on mobile. Each column: a thirty-six-pixel circle, white text on #0f141a, containing the step number; a twenty-pixel heading; a sixteen-pixel paragraph in #536471.
- Step one, Subscribe: Join a plan and receive an invite to a private channel where goals and direction are agreed.
- Step two, Request: Add as many design requests as needed — mockups, prototypes, specifications, systems — to one shared board.
- Step three, Receive: Designs arrive within two to three working days on average, then iterate until the result is right before the next request begins.
Below the steps, a comparison panel: heading Higher quality results, sooner. Paragraph: Compared with hiring a full-time designer, a subscription is usually less expensive, easier to manage, and faster to start. Two horizontal bars: the first labelled Full-time hire with the amount written as more than one hundred thousand a year, bar filled in #dcdcdc to full width; the second labelled Kindred Sprint with the amount written as from two thousand a month, bar filled in #84e0a4 to roughly one fifth width. Bars grow from scaleX zero to their final width when scrolled into view, transform-origin left. Amounts stay in words exactly as written here.

## §9 Pricing plans
Section heading Flexible plans. Three cards in a row on desktop, stacked on mobile, gap twenty-four pixels. Card: white, hairline border, radius sixteen pixels, padding thirty-two pixels. The middle card may carry a one-pixel #0f141a border to mark it as the common choice, but no coloured ribbon and no scale transform. Each card contains a twenty-pixel plan name, a sixteen-pixel description in #536471, a checklist of five items at fifteen pixels with small check marks in #0f141a, and a full-width pill button at the bottom. Because the studio is booked, every button reads Unavailable and is disabled in appearance, grey #dcdcdc background, #536471 text, not focusable as a purchase action; keep a separate text link under the grid, Join the waitlist by email, for inquiries.
- Launch: For founders who need steady, ongoing design support. Pause anytime. Checklist: Unlimited design and prototyping; One request at a time; Delivery in about three days; Async written updates; Pause anytime.
- Studio: For faster-moving teams heading into their next stage. Pause anytime. Checklist: Unlimited design and prototyping; One request at a time; Priority delivery in about two days; Async written updates; Website build support; Pause anytime. Six items are acceptable here.
- Probe: Three custom app screens to get pitch-ready, hand off to engineers, or test a prototype. A one-week sprint: Monday start, Wednesday revisions, Friday delivery. Checklist: Three mobile app screens; Editable design file; Interactive prototype; One round of revisions.
Under the grid, three short reassurance lines in fourteen pixels, separated by dots: Save capital. Pause anytime. No messy contracts. No surprises. A final line notes that payments are handled by a secure payment provider, without naming one.

## §10 Introduction and footer
A two-column block: left, a portrait placeholder rectangle, roughly three hundred by three hundred sixty pixels, radius sixteen, fill #cfd9de, caption Portrait placeholder. Right: heading Hi, I am Rowan. Two paragraphs, sixteen pixels, #536471: For more than ten years I have partnered with founders and small teams to turn ambiguous ideas into products people can actually use. Then: My work spans web and native apps, and I am known for careful taste, attention to detail, and a bias toward fast iteration. Below, a line Prefer email, followed by the fictional address hello@kindredsprint.example placed mid-sentence so it is never the final token, for example: Write to hello@kindredsprint.example and expect a reply within two working days.
Footer: hairline top border, padding forty-eight pixels vertical. Left: the wordmark and a copyright line with the fictional studio name and the current year written as a word-free numeral year only. Right: the same five anchor links as the navigation, fourteen pixels. No social icons, no newsletter form, no address block.

## §8A Motion Table
Evidence labels: CDP means rendered animation events captured from the live page in a headless browser at nineteen-twenty by one-thousand plus a mobile pass; CSS means declarations measured in served styles; JS means literals found in downloaded script chunks. Trust order is CDP first, then CSS, then JS. The capture recorded fifty-four animation events; one zero-millisecond event is excluded as a no-op, leaving fifty-three genuine events. No consent, loader, spinner, player, skeleton, challenge or shimmer artefacts were present. Important honesty note: this page ships almost no CSS transition or keyframe declarations — measured CSS had zero transition declarations and zero keyframes — because motion is driven from script as spring animations rendered through the Web Animations API. CDP therefore shows sampled linear easing curves that approximate springs; the declared spring parameters come from JS literals. Implement the springs, not the sampled curves, and treat the CDP durations and delays as the rendered truth.
1. Trigger: page load. Element: hero headline words. From opacity zero point zero zero one, blur eight pixels, translateY eight pixels; to opacity one, blur zero, translateY zero. Duration three hundred milliseconds per word, delay fifty milliseconds per word index (CDP delays zero, fifty, one hundred, one hundred fifty, two hundred milliseconds across groups), spring with bounce zero (JS), rendered easing a sampled ease-out curve (CDP). Scroll: none, load only. Library: a spring-capable motion library, or the free alternative of the Web Animations API with a sampled easing string. Reduced motion: words appear at final state immediately, no blur.
2. Trigger: page load. Element: hero paragraph and supporting lines, tokenised by word. From opacity zero point zero zero one, blur four pixels, translateY eight pixels; to opacity one, blur zero, translateY zero. Duration one thousand milliseconds, start delay two hundred milliseconds, then eighty-millisecond stagger between line groups (CDP delays two hundred, two hundred eighty, three hundred sixty, four hundred forty, five hundred twenty milliseconds; JS start delay point two seconds, per-word delay point zero eight seconds, spring bounce zero). Scroll: load only. Library and free alternative as row one. Reduced motion: instant final state.
3. Trigger: page load and scroll into view. Element: section blocks and cards (ticker container, quotation cards, benefit cards, plan cards). From opacity zero point zero zero one; to opacity one, with no translation for most blocks. Duration one thousand milliseconds, delay eight hundred milliseconds for the first below-hero blocks and three hundred milliseconds for one early block (CDP), spring bounce zero, duration one second (JS). Scroll: each block animates once when it first enters the viewport; do not replay on scroll up. Library as row one. Reduced motion: blocks visible immediately.
4. Trigger: continuous. Element: work ticker track. From translateX zero; to translateX minus fifty percent of the doubled track, linear, duration ten thousand milliseconds per loop (CDP single ten-second linear event on the ticker container), infinite iterations, no delay. Scroll: runs regardless of scroll position but pauses on hover or focus. Library: plain CSS keyframes are the free and preferred implementation here. Reduced motion: animation removed, row becomes manually scrollable.
5. Trigger: hover on a card or pill. Element: interactive cards and ghost buttons. From scale one; to scale zero point nine six on press-like hover states in the source pattern, returning on leave. Duration four hundred milliseconds with bounce point two for the return spring, two hundred milliseconds for the inward spring (JS); CDP captured two four-hundred-millisecond overshoot curves, peak about one point zero one five, confirming a slight spring overshoot. Scroll: none. Library: spring motion library, free alternative CSS transition with cubic-bezier(0.34, 1.56, 0.64, 1) at four hundred milliseconds. Reduced motion: no scale change, colour change only.
6. Trigger: tap or click on ticker arrow controls, if arrows are shown. Element: arrow button. From scale one; to scale zero point nine while pressed. Duration one hundred fifty milliseconds (JS while-tap literal). Scroll: none. Free alternative: CSS active state with a one-hundred-fifty-millisecond transition. Reduced motion: no scale.
7. Trigger: hover on service rows. Element: row label. From translateX zero; to translateX four pixels. Duration two hundred milliseconds, easing cubic-bezier(0.12, 0.23, 0.5, 1) (JS tween literal). Scroll: none. Free alternative: CSS transition on transform. Reduced motion: label does not move; underline instead.
8. Trigger: scroll into view. Element: comparison bars. From scaleX zero, transform-origin left; to scaleX one for the long bar and about zero point two for the short bar. Duration eight hundred milliseconds, spring bounce zero (JS carousel/section spring literal reused as the house spring), delay zero. Scroll: once only. Free alternative: IntersectionObserver plus CSS transition eight hundred milliseconds ease-out. Reduced motion: bars at final width immediately.
9. Trigger: scroll into view. Element: process step columns. From opacity zero point zero zero one, translateY ten pixels; to opacity one, translateY zero. Duration four hundred fifty milliseconds, spring bounce point two five (JS), staggered one hundred milliseconds per column. Scroll: once only. Free alternative: Web Animations API with an overshoot easing. Reduced motion: instant.
10. Trigger: navigation link hover and focus. Element: pill background. From transparent; to black at five percent opacity. Duration two hundred milliseconds, easing cubic-bezier(0.27, 0, 0.51, 1) (JS). Scroll: none. Free alternative: CSS transition on background-color. Reduced motion: colour change is allowed, it is not movement.
11. Untriggered, JS-labelled only: a layout spring of four hundred milliseconds with bounce point two, a zero-duration tween for instant state swaps, and a carousel transition of eight hundred milliseconds spring bounce zero with a three-second autoplay interval were found in script chunks but were not separately confirmed as distinct rendered events beyond rows three to five. If a carousel variant of the ticker is built, use those values; otherwise omit. A view-transition tween of two hundred milliseconds, easing cubic-bezier(0.27, 0, 0.51, 1), also exists in script and is untriggered on this single page.
Caveats for this table: there was no live human browser observation; evidence is headless CDP capture plus served HTML, inline styles and script chunks. Several CDP events had no resolvable node class, so grouping is by duration and delay pattern rather than by named element. Rendered easing strings are sampled spring curves, not declared easings. Hover states were exercised programmatically; exact hover targets for rows five to seven are inferred from JS literals and should be treated as JS-labelled where CDP did not isolate them.

## Responsive
Breakpoints measured in served styles: a desktop variant at minimum width one thousand pixels and a compact variant below nine hundred ninety-nine point nine eight pixels; there is no separate tablet design. At three hundred ninety by eight hundred forty-four the capture showed no horizontal overflow, headline thirty-two pixels, and a page height around seven thousand three hundred pixels.
- Below one thousand pixels: content column padding twenty pixels; hero headline thirty-two pixels, line-height thirty-eight pixels; section headings twenty-eight pixels; navigation links collapse into the menu panel; quotation, benefit, process and pricing grids stack to one column with sixteen-pixel gaps; ticker cards shrink to about two hundred forty by one hundred eighty pixels; comparison bars keep full width with labels above the bars; introduction stacks portrait above text, portrait height two hundred eighty pixels.
- Between one thousand and twelve hundred pixels: keep the nine-hundred-pixel column; pricing cards may stay three-across with tighter padding of twenty-four pixels.
- Touch targets: minimum forty-four pixels tall for links in the mobile menu and all buttons.
- The ticker must never cause horizontal page scroll at any width; clip it inside an overflow-hidden wrapper.
- Text must not overlap the sticky bar when jumping to anchors; keep the eighty-pixel scroll margin at all widths.

## What does not exist
No dark mode toggle, even though a dark colour-scheme token exists in served styles. No blog, no case-study pages, no team grid, no client logo wall beyond the ticker placeholders, no testimonials carousel, no star ratings, no frequently-asked-questions accordion, no newsletter signup, no chat widget, no cookie banner, no modal, no video hero (moving clips in the source are represented only as labelled placeholders), no canvas or WebGL, no parallax, no custom cursor, no preloader, and no footer social links. Do not add a contact form; email is the only contact route.

## Build
Build as a single static page with semantic landmarks: header, main, section elements with labelled headings, footer. Use CSS custom properties for the palette in §1. Implement entrances with an IntersectionObserver that adds a visible class once per block, or with a spring motion library if the stack already includes one; the free alternative is the Web Animations API with sampled easing strings generated from the spring parameters in §8A. The ticker is pure CSS keyframes translating a doubled track by minus fifty percent, paused on hover and focus-within, removed under reduced motion. Anchor scrolling uses scroll-behavior smooth, disabled under reduced motion. All placeholders are div elements with role img and an aria-label, or figure elements with figcaption; duplicated ticker content is aria-hidden. Buttons that read Unavailable use aria-disabled and are not links. Keep total script small; no framework is required, and no external fonts are required if system fallbacks are used with the specified sizes.

## Verify
Check each item in a real browser before calling the page done:
- Hero headline measures forty-two pixels on desktop and thirty-two on a three-hundred-ninety-pixel viewport; body text sixteen pixels in #536471 on #fcfbfc.
- No horizontal scrollbar at nineteen-twenty, one-thousand, seven-hundred-sixty-eight and three-hundred-ninety pixel widths.
- Ticker loops seamlessly for at least thirty seconds, pauses on hover, and stops under reduced motion.
- Every section block fades in once on scroll and never replays or stays invisible if script fails; with script disabled, all content is visible.
- Pricing buttons read Unavailable, amounts are in words, and no currency symbol appears anywhere on the page.
- The fictional email address appears mid-sentence and is a working mail link.
- Keyboard tab order follows visual order, focus outlines are visible, and anchor jumps land below the sticky bar.
- Reduced-motion emulation: no blur-rise, no ticker movement, no scale hovers, instant anchor jumps.
- Search the finished source for any real brand, person, company or place name from outside this specification; there must be none.
