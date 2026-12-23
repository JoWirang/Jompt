---
title: Fernholt Talent
sourceUrl: https://devdifferent.io/
siteType: Business & Services
author: agot
tags: dark landing page, developer subscription, pricing cards, accordion faq, modal dialogs
---
# Fernholt Talent

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page marketing site for a fictional service that places senior front-end developers into product teams on a monthly subscription. Work from the specification below only. Every brand, person, product, place, price, and sentence of copy in your build is fictional and supplied here; do not invent real-world names, do not fetch assets from the network, and do not reproduce any existing site's wording. Media are labelled placeholders that you draw with CSS, inline SVG, or generated gradients.

## Goal

Build one self-contained page, narrow and centred like a letter, on a near-black background. The page sells two developer tiers from glowing cards, explains a three-step hiring process, shows a live-availability ticker of skill labels, offers three dashed add-on team blocks that expand, tells a short studio story with a tilted case-study card and a tilted world-map panel, presents a pale rotated article card, answers nine questions in an accordion, and closes with a call to action, an email card, and a login link. Two tier dialogs and one long case-study article overlay open above a blurred backdrop. The mood is quiet, mono-spaced, and precise: small type, hairline borders, soft coloured glows, and short two-hundred-millisecond hover transitions rather than showy animation.

## Rules

- One page only. No routing, no backend, no real form submission, no analytics, no external fonts or images; use system font stacks that approximate the specified faces.
- All copy is the fictional copy given in this specification. Prices are written in words, never with currency symbols or codes, exactly as specified.
- Email addresses use the reserved example domain and are never the final token of a sentence; always follow them with punctuation inside a longer sentence or place them inside a labelled card.
- No telephone numbers anywhere. No real company, client, framework-vendor, or city names; skill labels are the fictional ones listed below.
- Every photograph, portrait, map, and video is a labelled placeholder panel with a caption such as Placeholder: team portrait. Never hot-link media.
- Motion must match section 8A exactly: durations, delays, easing curves, and triggers are measured values, not suggestions. Where a state could not be triggered during capture, the table says so honestly; implement the stated fallback behaviour and label it in code comments as untriggered in capture.
- Respect reduced-motion preferences for every row of the motion table, using the fallback column.
- Keep the layout column narrow on desktop; do not widen it into a conventional full-width marketing page. The narrowness is the design.
- Interactive elements are real buttons or links with visible focus states, aria-expanded on accordion triggers, and Escape-to-close on overlays.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and rules:

- Page background: #0c0c0e, a near-black blue-grey. The body text colour is #ffffff.
- Card surface: #161617, rising to #252529 on button hover and #212122 on email-card hover.
- Card gradient border: linear-gradient from #4f4f53 to #28292e at the eight percent stop, used as a one-pixel frame around pricing and question cards.
- Modal gradient frame: linear-gradient at two hundred five degrees through #505054, #28282e at twenty-three percent, #2f2f34 at eighty-three percent, and #4d4d50.
- Accent green: #2ac670. Accent orange: #e65f3f. Accent blue: #3fa1f2. A yellow accent appears on one add-on trigger; use #e8c33c as the closest measured-family value and note it as an approximation in a comment.
- Muted text: white at sixty-four percent opacity for body copy (#ffffffa3), white at seventy-nine percent for answers (#ffffffc9), white at fifty percent for the email card (#ffffff80), and #5b5c63 for grey text on pale surfaces.
- Hairlines: white at eight to sixteen percent opacity (#ffffff14, #ffffff29) for borders; dashed add-on borders use #ffffff14 rising to #ffffff47 on hover over a #ffffff08 fill rising to #ffffff14.
- Pale article card: #eeecea background, #2a2b2f text, hover background #d6d3d0.
- Backdrop: black at fifty percent opacity (#00000080) with a six-pixel backdrop blur; close buttons sit on black at eighty percent (#000000cc) with a sixteen-pixel blur.
- Availability dot: #2ac670 with a glow shadow of zero offset, sixteen-pixel blur, two-pixel spread in the same green.

Type:

- Headings and interface text use a clean grotesque sans stack (system-ui, then Helvetica, then Arial). Body size fifteen pixels, line-height one point two.
- Long-form and label text uses a mono stack (ui-monospace, then a generic monospace) at fifteen pixels, line-height one point four. Most paragraph copy on the page is mono; this contrast is essential.
- H1: thirty-eight pixels, weight six hundred, line-height one point twenty-four, margin twenty pixels above and ten below.
- H2: twenty pixels, weight six hundred, line-height one point two, margin-bottom twenty-four pixels.
- Card titles: fifteen pixels, weight six hundred, margin-top sixteen pixels. Prices: fifteen pixels, weight four hundred, line-height one point four, margin-top eight pixels.
- Small labels and ticker text: thirteen to fourteen pixels. Footer and meta text: twelve to thirteen pixels.
- A serif italic accent face is loaded by the original for occasional emphasis; approximate with Georgia italic and use it sparingly, for example inside the case-study quotes.

Geometry:

- The content column is three hundred sixty pixels maximum width, centred, with eighty pixels of top padding. Sections are full width inside the column with sixty pixels of vertical padding; short sections drop the bottom padding.
- Pricing cards are two hundred twenty pixels wide, fourteen-pixel radius, one-pixel gradient frame, hidden overflow, with a one-hundred-twenty-pixel blurred colour ball (sixteen-pixel blur, fifty percent opacity) glowing from behind the content: green on the left card, orange on the right.
- Buttons are pill-shaped with twenty-pixel radius, twenty-four pixels of horizontal padding, a #161617 fill and a top-down white sheen gradient from six percent opacity to transparent. The small variant uses sixteen pixels of horizontal padding.
- Question cards: twelve-pixel radius, one-pixel gradient frame, sixteen-pixel trigger padding, twelve-pixel horizontal content padding.
- Add-on team blocks: twelve-pixel radius, two-pixel dashed border, sixteen-pixel horizontal content padding.
- The world panel has an eight-pixel radius, a one-pixel #ffffff29 border, sixty pixels of top margin, thirty pixels of bottom margin, and a two-degree rotation. The pale article card rotates minus one degree, has a thirteen-pixel radius and twenty-eight pixels of padding.
- Dialogs: maximum width three hundred eighty pixels, eight-pixel radius, one-pixel gradient frame, one hundred twenty pixels of vertical margin inside the scrolling backdrop, and a deep shadow of zero by sixteen pixels, one hundred twenty pixel blur, minus four spread, pure black.

## §2 Hero and tier cards

At the top, a small centred wordmark placeholder reads Fernholt Talent in the grotesque face. Below it the H1, centred, reads: Hiring builders is a hassle, we make it a bit simpler. Under the headline, a centred mono paragraph at sixty-four percent white reads: Add a senior front-end developer to your team, or assemble a whole product crew, as simply as a monthly subscription. A call-to-action row follows with a six-pixel gap and thirty-four pixels of top margin: a primary pill button labelled Book a discovery call, and a smaller secondary pill labelled See how it works that scrolls to the process section.

Below the call to action, two pricing cards sit side by side with an eight-pixel gap inside sixty pixels of wrapper padding. The left card glows green and is titled Senior builder, with the price line one thousand eight hundred per month written in words. The right card glows orange and is titled Principal builder, priced at two thousand eight hundred per month in words. Each card shows a small plus icon in its corner and is a button: clicking opens the matching tier dialog described in section seven. Card text colour starts in the accent colour and settles to white; the colour transition is one hundred twenty-five milliseconds with default easing. Hovering a card brightens its glow ball; keep this as an opacity change on the same one-hundred-twenty-five-millisecond timing so no new motion is invented.

## §3 Process and availability ticker

The next section heading reads How does it work? followed by a three-row grid: a twenty-four-pixel number column and a flexible text column, twenty-one-pixel row gaps. The rows read: one, Tell us about your project and the kind of builder you need. Two, We test each candidate against an exercise designed around your actual product. Three, Start working together; the whole process typically takes two weeks.

Under the steps, a full-width availability card reuses the pricing-card frame with a soft light-reflection ball of eighty pixels, twenty-pixel blur, offset minus five pixels from the top and twenty-five from the left. Inside, a title row pairs an eight-pixel glowing green dot with the words Builders available right now. Beneath it, a ticker strip with an eight-pixel radius, a #ffffff0a fill, a one-pixel #ffffff1f border, and a soft shadow scrolls two identical rows of skill labels, each label pairing a small square glyph with a fictional skill name: Viewcraft, Typefield, Framekit, Swiftlane, and Webloom, repeated twice so the loop is seamless. The strip is forty-four pixels tall with twenty-four-pixel gaps between items and labels at sixty percent white. The ticker motion itself could not be isolated as a rendered animation event during capture; implement it as a slow linear translation of the duplicated row and label it honestly in comments as untriggered in capture, with a static row under reduced motion.

## §4 Add-on team blocks

A section headed Add on a support team introduces three dashed blocks stacked with eight-pixel gaps and thirty-eight pixels of top margin. Each block is an accordion: a trigger row with a coloured plus-and-cross glyph (orange, yellow, then blue), a title, and a price in words, and a hidden content region with sixteen-pixel horizontal padding and hidden overflow.

- Manager, plus five hundred per month in words. Copy explains that a manager keeps the project organised, sets recurring meetings, creates tasks, monitors progress, and sends daily or weekly reports, with a shared board giving a real-time view of the workflow.
- Quality assurance, plus four hundred per month in words. Copy explains weekly testing, bug identification, and keeping user stories clear so quality and usability keep improving.
- Designer, plus eight hundred per month in words. Copy compares building without design to driving without a map, notes ten design credits included in the base package, and offers extra missions when a project needs more.

Hovering a block lightens its fill from #ffffff08 to #ffffff14 and its dashed border from #ffffff14 to #ffffff47 over two hundred milliseconds. Expanding animates the content height from zero; the height animation is driven by script in the original and produced no CSS animation event during capture, so implement a measured height transition of four hundred milliseconds with an ease curve and mark it untriggered in capture. The glyph rotates forty-five degrees into a cross when open, on the same timing.

## §5 Story, case study, and article card

A section headed What is our story? carries mono paragraphs: the team is product builders, designers, managers, and developers spread across three fictional regions, with years of experience across subscription platforms and mobile apps. A wide case-study button with a four-hundred-millisecond background transition invites the reader to read the case study, opening the article overlay from section seven. Further paragraphs describe founding the service out of frustration with slow, complicated hiring under tight deadlines and budgets, and discovering that remote collaborators in far time zones brought exceptional craft and communication. A final paragraph jokes about the hundreds of undersea cables connecting the team.

The tilted world panel follows: a labelled placeholder for a dotted world map, rotated two degrees, inside its hairline border. Below it, a short section presents a pale article card rotated minus one degree, wider than the column at one hundred twenty percent width on desktop, with dark text: a heading asking whether the reader has heard of the fictional component-bridge tool, a paragraph explaining that it turns visual components into production code, and three checkmarked bullets: higher front-end quality, faster implementation, simpler updates. Hovering deepens the card background from #eeecea to #d6d3d0 over four hundred milliseconds. A small autoplaying muted looping video placeholder may sit inside this card; label it Placeholder: product demo video, keep it muted and non-interactive, and never let it capture clicks.

## §6 Questions accordion

A section headed Questions? lists nine question cards with eight-pixel gaps. Each card has the gradient frame, a trigger row with the question in grotesque type and a ten-pixel cross glyph, and a hidden answer in mono at seventy-nine percent white with sixteen pixels of bottom margin. Hovering a card shifts its inner background over two hundred milliseconds; this exact transition was captured rendered, twice, on the first card.

The nine fictional questions and answer themes are: Can I hire more than one builder? (yes, and the support team can manage several without raising the add-on cost). Can I cancel anytime? (month-to-month, cancel or pause freely). How do you qualify builders? (recommendations plus a contextual exercise per project). What if I am not satisfied? (replacement, root-cause review, and a fifteen-day refund window when conditions are met). Why only senior builders? (junior management overhead outweighs the saving). Why focus on front-end? (deep expertise where design meets engineering). Do you have back-end or mobile builders? (possible through the network, with longer lead time). Can I hire a builder for only one month? (yes, share the project details). Can you build my product team? (yes, builders plus designers, managers, and quality assurance). Write each answer in two or three plain sentences in that spirit; do not copy any existing wording. Only one answer needs to be open at a time, but allowing several open is acceptable if the height animation stays smooth.

## §7 Closing, dialogs, and article overlay

The closing section repeats the headline pattern: H2 reading Let us work together? a mono paragraph inviting the reader to explore whether the fit is right, and the same pill call to action, Book a discovery call. Below sits an email card: a seven-pixel radius, twenty-four pixels of padding, a forty-nine-degree sheen gradient, mono medium-weight text at fifty percent white, containing the label Email us and the address hello@fernholt.example written inside the card and followed by more sentence text so the address is never sentence-final. A quiet Login link with a two-hundred-millisecond background transition sits under the card. Both the call to action and the email card are inert placeholders in the replica: the button may open a small dialog saying booking is disabled in this replica, and the email link points to the example domain.

Two tier dialogs share the backdrop pattern: fixed, full-screen, black at fifty percent with six-pixel blur, thirteen pixels of padding, content centred, independently scrollable. Each dialog repeats its tier title and price in words, a one-line summary, and a four-row bullet grid: full-time availability, a named fictional time-zone band, managed in a shared board or your preferred tools, and communication in your preferred chat and video tools. A thirty-eight-pixel circular close button with a cross glyph sticks near the top of the backdrop and lightens on hover over two hundred milliseconds. Dialogs start hidden with zero opacity; opening fades and settles them. The open and close choreography could not be triggered during capture because the capture clicks landed on accordion triggers instead, so implement a two-hundred-millisecond ease-in-out opacity fade with a four-pixel rise and mark it untriggered in capture. Escape and backdrop clicks close the dialog and return focus to the card that opened it.

The case-study article overlay uses the same backdrop with a wider reading column. Its content: an eyebrow reading Case study, an H1 asking How we built Harborlight, a meta line noting two builders, one designer-manager, and three months to the first release, an introduction paragraph about a fictional property platform with large ambitions, then five numbered chapters with grey mono body text, two pull quotes in bordered quote blocks (one blue, one green) attributed to fictional people with fictional roles, and generous sixty-pixel spacing before each chapter number. The overlay scrolls independently; the page behind it must not scroll while it is open.

## §8A Motion Table

Sources are labelled per row. CDP rendered means the animation was recorded from the live page during capture; CSS measured means the value was read from the stylesheet; JS literal means a value found in script; untriggered means the state exists in markup and styles but produced no rendered event during capture, so the timing is an honest implementation choice, not a measurement. Capture note: the page load event never settled, so capture used a document-content-loaded variant with media and analytics requests blocked, then hovered the primary button and first pricing card, and clicked the first question trigger and first add-on trigger. Nine genuine rendered events were recorded, all hover transitions; no loader, spinner, consent, or player artefacts are counted.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover on or off | Primary pill button background colour | #161617 to #252529 and back | 200ms, delay 0ms, no stagger | ease-in-out | None; hover only | Plain CSS transition; no library needed | Instant colour swap | CDP rendered, twice |
| 2 | Hover on or off | Question card inner background colour | Base fill to hover fill and back | 200ms, delay 0ms | ease | None | Plain CSS transition | Instant swap | CDP rendered, twice |
| 3 | Hover on or off | Add-on team block background and dashed border colour, all four sides | #ffffff08 to #ffffff14 fill; #ffffff14 to #ffffff47 border | 200ms, delay 0ms | ease | None | Plain CSS transition | Instant swap | CDP rendered, five events |
| 4 | Hover | Pricing card text colour | Accent green or orange toward white | 125ms, delay 0ms | ease (default, not stated in stylesheet) | None | Plain CSS transition | Instant swap | CSS measured |
| 5 | Hover | Small developer pill inside dialogs: colour, background, glow shadow | Transparent to #ffffcc fill, black text, twenty-pixel white glow | 200ms, delay 0ms | ease-in-out | None | Plain CSS transition | Instant swap | CSS measured |
| 6 | Hover | Close buttons, backdrop and dialog variants, background colour | Black eighty percent to lighter black | 200ms, delay 0ms | ease (default) | None; button is sticky inside backdrop | Plain CSS transition | Instant swap | CSS measured |
| 7 | Hover | Case-study button, article card, main dialog button, secondary button background colour | Base to hover fill; article card #eeecea to #d6d3d0 | 400ms, delay 0ms | ease (default) | None | Plain CSS transition | Instant swap | CSS measured |
| 8 | Hover | Inline text link colour | White to accent | 800ms, delay 0ms | cubic-bezier(0.24, 0.118, 0.509, 0.96) | None | Plain CSS transition | Instant swap | CSS measured |
| 9 | Hover | Footer link-block colour | Muted to white | 400ms, delay 0ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | None | Plain CSS transition | Instant swap | CSS measured |
| 10 | Click trigger | Question and add-on accordion content height, glyph rotation | Height zero to measured content height; glyph rotates forty-five degrees | 400ms, delay 0ms, one panel at a time | ease | Panel expands in flow; page height grows | Script-measured height with CSS transition; free alternative is the native details element with a grid-template-rows transition | Instant open and close, glyph still rotates instantly | Untriggered in capture; inline height zero states measured in markup |
| 11 | Click pricing card or case-study button | Backdrop and dialog opacity, dialog vertical offset | Opacity zero to one; offset four pixels to zero | 200ms, delay 0ms | ease-in-out | Backdrop scrolls independently; body scroll locked | Plain CSS classes plus focus trap; free alternative is the native dialog element | Instant appearance, no offset | Untriggered in capture; hidden zero-opacity states measured in markup |
| 12 | Page load and continuous | Availability ticker row translation | Zero to minus fifty percent of duplicated row width, looping | Slow linear loop, duration chosen so labels stay readable, delay 0ms | linear | Independent of page scroll | CSS keyframes on a duplicated row; free alternative is a static wrapped row | Static row, no translation | Untriggered in capture; duplicated row structure measured in markup |
| 13 | Scroll into view | Section reveal states implied by zero-opacity inline styles | Opacity zero to one, small rise | 500ms, delay 0ms, stagger 0ms | ease | Triggered once when the section enters the viewport | IntersectionObserver plus CSS transition; free alternative is no reveal at all | Content visible immediately | Untriggered in capture; zero-opacity initial states measured, script duration literals of 200, 400, 500, and 600ms exist in the runtime bundle but are not mapped to elements |
| 14 | Continuous | Demo video placeholder playback | Muted looping playback, no controls | Native media timing | Not applicable | Plays only while visible if you add that guard | Native video element with a generated placeholder; free alternative is a static labelled panel | Static labelled panel, no autoplay | Markup measured: one autoplaying muted looping plays-inline video, clicks suppressed |

Notes on honesty: no keyframe animation exists in the site stylesheet; the only keyframes anywhere are a generic spinner in the framework stylesheet, which is not part of this page design and must not be built. There is no reduced-motion block in the original stylesheet, so every fallback above is your addition, required by the rules. Script duration literals of two hundred, four hundred, five hundred, and six hundred milliseconds exist in the runtime bundle; because they could not be mapped to specific elements, they are reported in row thirteen rather than presented as measurements.

## Responsive

Breakpoints measured in the stylesheet are nine hundred ninety-one, seven hundred sixty-seven, and four hundred seventy-nine pixels. At and below nine hundred ninety-one pixels the pricing wrapper loses its side padding. At and below seven hundred sixty-seven pixels the column widens slightly to a three-hundred-ninety-six-pixel maximum with eighteen-pixel side padding, the pricing and article wrappers become full viewport width with eight-pixel side padding, pricing cards take the full available width with an eight-to-ten aspect ratio, and the article card takes ninety percent width. The availability card keeps its natural height. Keep the two pricing cards side by side down to small widths if they fit; stack them only when the column can no longer hold two readable cards, and say so in a comment, because the original keeps the row. Accordion triggers keep sixteen-pixel padding at every width so touch targets stay at least forty-four pixels tall. Dialogs keep thirteen-pixel backdrop padding and full available width on phones. A mobile capture pass at three hundred ninety by eight hundred forty-four pixels reported no horizontal overflow; the headline size could not be read in that pass because the page had not finished rendering, so keep the thirty-eight-pixel H1 and allow it to wrap rather than inventing a smaller measured value. One decorative element is offset one hundred sixty-four pixels right and one hundred thirty-four down at tablet and phone widths in the original initial states; reproduce the offset only if your layout needs it and label it decorative.

## What does not exist

- No navigation bar, menu, or footer link columns; the page is a single centred column with a wordmark, sections, and a login link.
- No photographs of people, no client logo wall, and no testimonial carousel; quotes exist only inside the case-study overlay.
- No contact form, booking calendar, chat widget, cookie banner, or newsletter signup in the replica, whatever third-party embeds the original may load.
- No search, filtering, pagination, or routing; the article and dialogs are overlays on the one page.
- No light theme, theme toggle, language switcher, or currency switcher. Prices are words, always.
- No parallax, scroll-jacking, custom cursor, preloader, or page-transition curtain. The only continuous motion is the ticker and the muted demo placeholder.
- No spinner or skeleton loading states; content is present immediately.
- No social-media icon row and no map embed; the world panel is a labelled placeholder.

## Build

Build a single self-contained HTML file with embedded CSS and a small script, or a single component in any framework, as long as the result is one page with no network dependencies. Structure it semantically: header with wordmark, main with one section per numbered part of this specification, dialogs as dialog elements or labelled overlay divs, and accordions as buttons controlling regions. Define the palette and timing values as CSS custom properties at the root so the motion table maps one-to-one onto code: two hundred, one hundred twenty-five, four hundred, and eight hundred millisecond durations, and the two measured cubic-bezier curves. Draw glow balls as absolutely positioned blurred circles behind card content with pointer events disabled. Duplicate the ticker row in markup with the duplicate hidden from assistive technology. Measure accordion content height in script for the height transition, or use the grid-template-rows technique if you prefer pure CSS, keeping the four-hundred-millisecond ease. Trap focus inside open dialogs, close on Escape and backdrop click, lock body scroll while an overlay is open, and restore focus on close. Add the reduced-motion media query implementing every fallback in the table. Label every placeholder visibly. Keep all fictional copy exactly as specified, with prices in words and the example-domain address never sentence-final.

## Verify

Check the finished page against this list before calling it done. The column is three hundred sixty pixels wide on desktop and the background is #0c0c0e. Headings are grotesque, body copy is mono at fifteen pixels, and the H1 is thirty-eight pixels. Both pricing cards glow, green then orange, and open their dialogs. Hover transitions feel short: buttons and cards settle in about two hundred milliseconds, the article card in about four hundred, and inline links drift over eight hundred with the measured curve. Accordions expand smoothly with rotating glyphs and correct aria-expanded values. The ticker loops seamlessly and stops under reduced motion. Dialogs and the article overlay blur the page behind them, scroll independently, and close with Escape, backdrop click, and the circular close button. At three hundred ninety pixels wide there is no horizontal scrolling and every trigger is comfortably tappable. Search the file for currency symbols and codes, telephone patterns, real brand names, and sentence-final example addresses; there must be none. Finally, enable reduced motion in your browser and confirm every row of the motion table falls back as specified.
