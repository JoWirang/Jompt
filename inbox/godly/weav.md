---
title: Answerloom Support Agents
sourceUrl: https://weav.com/
siteType: Tech & SaaS
author: agot
tags: ai support agents, blue hero, live chat demo, feature tabs, saas landing
---

# Answerloom Support Agents

## Role

You are a senior front-end engineer and product designer building a complete, production-quality marketing homepage for a fictional artificial-intelligence customer-support platform. Work from the measured specification below: the colour tokens, type sizes, radii, and motion values are targets recorded from a real rendered page, not loose inspiration. Where a value is labelled CDP, CSS, or JS, that label tells you how it was measured and how much to trust it; CDP values describe what the browser actually rendered and win over declared stylesheet values when the two disagree.

## Goal

Build one long, confident software-as-a-service homepage that proves the product instead of merely describing it. The page opens on a saturated blue hero with a two-line headline, a website-address field with a pulsing outline, and a working-looking chat demonstration card in which a fictional shop assistant greets the visitor, offers three starter questions, and types, thinks, and answers in a loop. Below the hero: a trust strip, a benefits section with a seven-item feature tab list, a sequence of alternating product-story sections with large interface placeholders, a pricing teaser, a launch section, a six-card product index, three article cards, a developer section, a closing call to action, and a dense multi-column footer. The visitor should leave understanding that the agent learns from documentation, resolves questions alone, and hands over to humans inside one shared inbox.

## Rules

- Use only the fictional brand, copy, customer names, and article titles supplied here. No real company, product, helpdesk, or documentation platform may be named anywhere; migration articles refer only to a legacy helpdesk, a legacy docs tool, and a legacy chat bot.
- No currency symbols or currency codes, no telephone numbers, and no real addresses. Pricing is described in words with a [pricing placeholder] where figures would sit. The only contact address is hello@answerloom.example, always followed by further text in the same sentence so it never ends a sentence.
- Interface screenshots are labelled placeholders with an art-direction note, for example [interface placeholder: shared inbox with an agent draft]. Never hotlink real product imagery and never reproduce any real logo; customer marks in the trust strip are invented wordmarks set in type.
- The chat demonstration is a scripted loop with invented dialogue. It must never collect input, never send anything anywhere, and its text field is decorative with an aria-hidden treatment plus a visually hidden explanation that the demonstration is illustrative.
- Motion is purposeful and mostly small: a pulsing call-to-action outline, chat messages rising 8px as they fade in, a typing caret, and short 150ms to 400ms transitions. No parallax, no scroll-jacking, no confetti, no cursor followers.
- Respect prefers-reduced-motion: the pulsing outline, caret blink, message rise, and tab transitions all stop, and the chat demonstration presents its final state statically. The measured page only disables motion inside the address-field component; the replica must do better and cover the whole page.
- Semantic structure with one h1, section headings in order, a real tablist pattern for the feature list with arrow-key support, and visible focus rings in the ink colour on light surfaces and white on blue.

# Replica Specification

## §1 Palette and type

Measured colour tokens (CSS-measured custom properties, with usage counts confirming the hierarchy):

- Signal blue #2052eb: the hero background, primary buttons, links on light surfaces, and the closing call-to-action field. This is the loudest colour on the page and it owns the first viewport.
- Ink #262320: primary text on light surfaces, the chat end-card background, and hairlines at reduced opacity. Almost every border is ink at 10 percent opacity, written as rgba(38, 35, 32, 0.1), and secondary text is ink at 60 percent, rgba(38, 35, 32, 0.6).
- Blush pink #fadbe5: the soft section tint behind the benefits area and the pink text accent used on blue. It appears at full strength and at 10, 20, and 5 percent washes.
- White #ffffff: cards, the chat demonstration surface, the address field, and text on blue.
- Mist #e7e7e2: quiet panel backgrounds and divider fills.
- Deep teal #194249: a secondary dark surface for one product-story panel and the chat demonstration frame accents.
- Supporting pastels, used one per card or illustration and never as text on white: mint #bff3a5, peach #f7dbc3, aqua #a5f0f3, sky #b2d7fc, and the two saturated accents ember #ff5a15 and violet #922796 plus oxblood #682024 for small graphic details only.

Type system (CSS-measured):

- Display and interface face: a humanist grotesque in light, book, and medium weights, used for headlines, navigation, and buttons. Free alternative: Inter Tight for headlines with Inter for interface text, which matches the measured fallback stack closely.
- Body and chat face: Inter at 400 and 500, with a mono face, Geist Mono or Fragment Mono in the measured stack, reserved for the developer section, eyebrow labels, and small metadata. Free mono alternative: IBM Plex Mono.
- Size ladder: hero headline 66px on wide screens stepping through 53px to 42px on phones, the 42px mobile size confirmed by rendered measurement; section headlines 53px and 42px; card headlines 34px and 28px; lead paragraphs 24px and 22px; body copy 18px; interface and chat text 16px; buttons 18px; metadata and footer text 13px and 12px. Headline line-height is tight, roughly 1.05 to 1.15, with slightly negative letter-spacing; body line-height sits near 1.45.
- Buttons and the address field share one geometry: height 52px on desktop and 56px in the stacked mobile form, radius 12px for the button inside a 16px radius field shell, horizontal padding 22px to 24px, label 18px at weight 500, line-height 25px.

Layout constants: content sections use generous vertical rhythm, roughly 96px to 128px of padding on desktop halving on phones; cards use 20px to 24px radii; small chips and icon tiles use 8px to 12px radii; the chat demonstration card is white with a 24px radius, an inset 1px ink-at-12-percent ring, and internal padding of 40px vertical and 56px horizontal on desktop. The page is long: rendered height was about 13898px at 1920px wide and about 14955px at 390px wide, with no horizontal overflow at either width.

## §2 Header

A slim top bar over the blue hero: wordmark at the left, then Product, Pricing, and Blog as plain text links, and at the right a Sign in text link beside a Get started button. On light sections the bar does not persist as a sticky element; it belongs to the hero. The wordmark is set in the display face with a small woven-thread glyph, invented for this replica, drawn as inline SVG. Navigation links are 16px to 18px, white on blue, with no underline at rest. The Get started button inverts the hero scheme: white background, ink or blue label, 12px radius. Below the medium breakpoint the links collapse behind a menu button that opens a simple stacked panel; the measured page ships separate desktop and mobile header variants, and the replica may do the same provided both are fully operable. Do not add a search field, a language switcher, or a banner above the header.

## §3 Hero and address field

The hero sits on signal blue #2052eb with white and blush text. Eyebrow-free and centred or left-weighted depending on width, the headline reads: AI customer service agents, built for modern support, set at 66px stepping down to 42px, with the second line allowed to take the blush pink. The subheading, 22px to 24px, explains in two sentences that Answerloom learns a business from its website and documents, then resolves most customer questions on its own, day and night, in the brand voice, and that setup takes minutes. Keep the claim qualitative in the replica: say most questions, never a percentage, because no statistic may be presented as measured fact for the fictional brand.

Under the subheading sits the signature address field: a white shell, radius 16px, padding 6px, flex row with a 6px gap, an inset 1px ring of ink at 20 percent, containing a text input with the placeholder Your website address and a blue button labelled Build my agent, height 52px, radius 12px, padding 12px vertical and 22px to 24px horizontal. While the field is not focused, its outline pulses as specified in §8A; focusing stops the pulse and the shell transitions its shadow and background over 150ms. Beneath the field, one reassurance line at 14px to 16px: Ready in about a minute, and no payment card is required. On phones the field stacks: shell becomes transparent with no shadow and no pulse, input and button go full width, button height becomes 56px at 17px label size. Submitting the field in the replica validates that something address-like was typed, then scrolls to the chat demonstration and replays it with the typed name woven into the greeting line; it never navigates away and never transmits the value.

## §4 Chat demonstration

Directly under the hero copy, a wide white card, radius 24px, inset ring ink at 12 percent, padding 40px by 56px, holding a centred phone-like chat column. The column header shows an invented shop avatar, a single initial in a tinted circle, the shop name Bramble and Thread, and a status line. The assistant greets the visitor, then three starter chips appear: Track my order, Shipping and returns, and Find a product. A composer row at the bottom shows the placeholder Ask me anything, a send button that starts at 30 percent opacity and reaches full opacity when the scripted visitor message is being typed, and a small Powered by Answerloom line under it. The loop then plays: a visitor message rises in, a thinking indicator shows, the assistant answer rises in with a small source note, a product carousel card may appear, and an end card slides up offering to try the same with the visitor site, with a replay button. A caption under the card explains that the assistant learned all of this from the shop documents, and invites the visitor to try it with their own site. All dialogue is invented, short, and about orders and returns in the abstract; no order numbers, no prices, no dates. The whole demonstration is aria-hidden with a visually hidden summary, because it is an illustration, not a control. Message bubbles: visitor messages right-aligned on ink or blue, assistant messages left-aligned on mist #e7e7e2, radius near 16px with one tighter corner, text 16px, gaps of 16px between messages inside a 16px padded, overflow-hidden message column with smooth scrolling.

## §5 Trust strip and benefits

A quiet strip under the hero: one line, Trusted by the brands that set the standard for customer experience, followed by a row of invented customer wordmarks in ink at reduced opacity, set in varied type styles so they read as logos without being images. Then the benefits section on blush #fadbe5 or white: a headline in the form Ask Answerloom, with a sample question, What are the benefits of Answerloom, and a lead paragraph promising support for every customer without scaling headcount, expert agents deployed in minutes, and precise automated resolutions around the clock.

Below the lead, the feature tab list: seven items, AI agents, Unified inbox, Chatbots, Ask Answerloom, Knowledge base, Training, and Reporting. Selecting a tab swaps the panel beside or below it: a headline, two sentences, a View agents style link whose label matches the tab, and a large interface placeholder tinted with one pastel per tab. The default panel describes intelligent agents that know the product, resolve routine queries at any hour with accuracy, and scale support without growing the team. Implement as a true tablist with roving tabindex and arrow keys. Panels cross-fade or swap instantly per §8A; no sliding carousel.

## §6 Product story sections

A sequence of large alternating sections, each with an eyebrow or kicker, a 42px to 53px headline, a lead paragraph, two or three checkmarked benefit lines, a text link, and a big interface placeholder panel in a pastel or teal field. In order:

- Problem solved. Headline: Solve real problems, not just questions. Copy argues that the agent escapes the automated bot loop through deep product expertise, mastering the product and resolving complex issues the first time. Benefit lines: Deep product knowledge; Upload additional training any time; Leave the bot loop behind and deploy an expert. A repeated sub-card headline reads: Stop circling with bots, start solving with specialists.
- Speed. Headline: Support more customers in just a few minutes. One short paragraph: designed for speed, built with the deep intelligence needed for the toughest questions. This section is mostly a large interface placeholder with three small stat-style captions, all qualitative, no invented numbers.
- Continuous improvement. Headline: Train Answerloom once, watch it improve forever. Copy describes learning from resolved conversations, knowledge-base articles, and internal training material, sharpening tone and precision with every interaction. Benefit lines: Learns from your team best tickets; Updates instantly as your documents evolve; Smarter with every customer interaction. A side note adds that agents retrain as data changes and learn about new launches automatically.
- Tone. Headline: Master of your tone, partner to your team. Short copy about mirroring team expertise so every conversation feels human, beside a placeholder showing a draft reply in two tones.
- Unified workspace. Headline: A workspace where humans and AI work together. Benefit lines: One inbox across all channels; Context stays connected everywhere; Your team and expert AI in one inbox. Link label: Explore inbox.
- Replies. Headline: Generate replies in any channel. Copy: one tool for the team and one experience for customers, drafts done first, the human keeps the final click or chooses full autonomy. Sub-headline: The first draft is already done.

## §7 Pricing, launch, index, articles, developer, closing

Pricing teaser: headline Pricing that scales with your business, one sentence promising transparent pricing with no end-of-month surprises, a [pricing placeholder] panel, and an Explore pricing link. No figures, no tier names with amounts, no toggle that implies monthly or annual prices.

Launch section: headline Launch in minutes, no code required, copy about connecting documentation and files and syncing the website to build expert agents in minutes, with Get started and Learn more actions. A repeated card headline reads Live in minutes, expert on day one, with copy about automatic training on existing data and no complex setup.

Product index: headline Explore Answerloom, then six cards in a grid, each with an icon tile, a name, and a one-line descriptor: AI agents, agents that actually do things; Inbox, a shared workspace for AI and humans; Chatbots, conversations that resolve issues; Ask Answerloom, internal answers your team can trust; Knowledge base, a help centre that writes itself; Reporting, clarity through outcomes. Cards are white or mist with 20px radii and ink-at-10-percent hairlines.

Articles: headline The latest from Answerloom, three cards with abstract pastel artwork placeholders, a Guides eyebrow, a date in words such as Mid-December, and these invented titles: Moving from a legacy helpdesk without losing a ticket; A seven-step checklist for moving your docs; Leaving a legacy chat bot behind, safely. Each card has a two-sentence summary about exports, redirects, and cutover in the abstract. No real platform names.

Developer section: a sample internal question, What features does the API support, above the headline Developer choice, enterprise standard, one sentence about a clean API and real-time webhooks, a mono-type code placeholder panel, and a Developer docs link.

Closing call to action on blue: headline You have seen how it works, now put it to work, one sentence inviting the visitor to start resolving more issues and try it free, and a white Get started button. Footer below on ink or white: four link columns headed Product, Solutions, Resources, and Company, listing the feature names, support solutions, documentation, blog, status, changelog, guides, about, contact, affiliates, and pricing, plus a bottom row with Privacy policy, Terms of service, Affiliate terms, a social handle written as a placeholder, and the copyright line with the fictional company name. Every footer link is a placeholder anchor.

## §8A Motion Table

Evidence labels: CDP means recorded by the browser Animation domain during capture, with the domcontentloaded variant as the primary run and an interact variant for hover values; CSS means measured in the stylesheet; JS means read in script. Rendered easing is what the browser reported; declared easing is what the stylesheet wrote. Where they differ, implement the rendered behaviour and note the declared value in a code comment.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 1 | Scroll into view during page scroll (CDP, six instances) | Reveal blocks, opacity and transform via Web Animations | Offset and transparent to resting position and opaque; exact offset not exposed by the event, use translateY 16px to 0 | 400ms, delay 0ms, no stagger measured | Rendered as a linear() easing approximating a strong ease-out curve, beginning near 0.024 at 2.6 percent and reaching about 0.81 at 33 percent; approximate with cubic-bezier(0.16, 1, 0.3, 1) | Fires once as blocks enter; no scrubbing, no parallax | Framework appear animation in the original; free alternative is IntersectionObserver plus element.animate with the same duration and curve | Blocks appear in final state with no movement |
| 2 | Idle, field not focused (CDP, two instances; CSS declared) | Address field shell, box-shadow pulse | Inset ring 2px white with outer glow 0 and 18px, relaxing to inset 1px at 75 percent white, outer ring expanding to 12px and fading out, glow to 28px and fading out, by 70 to 100 percent | 2600ms per cycle, delay 0ms, infinite | Declared ease-out; rendered reported as linear, so implement the keyframe stops exactly and let the stops shape the feel | None; hero only, and absent in the stacked mobile form | Plain CSS keyframes; free alternative is the same keyframes | No pulse; static inset ring |
| 3 | Chat loop step (CDP, eleven instances across visitor, assistant, thinking, carousel, and system messages; CSS declared) | Chat message, opacity and transform | opacity 0 and translateY 8px to opacity 1 and translateY 0 | 350ms, delay 0ms, messages sequenced by the loop script rather than a CSS stagger | Declared cubic-bezier(0.2, 0.8, 0.2, 1); rendered reported as linear; use the declared curve, which matches the visual rise | Inside the demonstration card; message column scrolls smoothly | CSS keyframes with fill both; free alternative is the same keyframes | Messages appear in place |
| 4 | Scripted typing state changes (CDP, six instances; CSS) | Chat send button, opacity | opacity 0.3 to 1 and back | 200ms, delay 0ms | ease, rendered and declared agree | Inside the demonstration card | CSS transition; free alternative is the same declaration | Instant state change |
| 5 | Chat loop reaches its end card (CDP; CSS) | End card, opacity and transform | opacity 0 and lowered, pointer-events none, to opacity 1 at rest, pointer-events auto | 400ms, delay 0ms | ease | Inside the demonstration card, absolute at bottom 86px, centred | CSS transition on opacity and transform; free alternative is the same declarations | Card appears in place |
| 6 | Chat loop restart or replay (CSS) | Message column, opacity | opacity 1 to 0 and back as the loop resets | 400ms, delay 0ms | Default ease; only the duration was declared | Inside the demonstration card | CSS transition; free alternative is the same declaration | Instant reset |
| 7 | Hover on the address-field button (CDP interact variant; CSS) | Primary button, transform, background-color, opacity | Resting to slightly pressed or brightened hover state | 150ms, delay 0ms | ease for the transform as rendered; the stylesheet declares the three properties at 150ms | None | CSS transition; free alternative is the same declaration | Instant hover state, still visible |
| 8 | Focus or hover on the address field (CSS) | Field shell, box-shadow and background-color | Resting ring to focused ring | 150ms, delay 0ms | Default ease | None | CSS transition; free alternative is the same declaration | Instant |
| 9 | Hover on the chat replay button (CSS) | Replay button, background-color | White at 10 percent to a stronger wash | 200ms, delay 0ms | Default ease | Inside the demonstration card | CSS transition; free alternative is the same declaration | Instant |
| 10 | Typing in the chat demonstration (CDP; CSS) | Text caret, opacity blink | opacity 1 to 0 at the midpoint and back, 1px wide and 17px tall | 1000ms per cycle, delay 0ms, infinite | steps(1), a hard blink, rendered linear by the browser | Inside the demonstration card | CSS keyframes; free alternative is the same keyframes | Steady caret, no blink |

Excluded artefacts, recorded but not replicated as content motion: a 1000ms linear spinner inside the chat thinking state and a separate 1000ms spinner-circle animation from the embedded widget, plus a 0ms visibility transition with a 200ms delay on the widget shell. The thinking state in the replica may show three static dots or the caret alone; do not build a loading spinner as a design feature. No marquee, no logo carousel motion, and no scroll-scrubbed animation were measured.

## Responsive

Measured breakpoints cluster at 600px, 810px, 1200px, and 1440px, with component-level variants below 400px and between 600px and 810px. At 390px wide: no horizontal overflow, hero headline 42px, address field stacked with a 56px full-width button and no pulse, chat card padding reduced so the chat column keeps readable margins, feature tabs become a horizontally scrollable row or stacked list with the panel below, story sections stack with the placeholder after the copy, the six-card index becomes one column, article cards stack, and footer columns wrap two per row. At 810px and above, story sections alternate side by side, the index grid reaches two then three columns, and the chat card takes its full 40px by 56px padding. At 1200px and above the hero headline reaches 66px and section headlines 53px. The trust wordmarks wrap rather than shrink below legibility. Touch targets stay at least 44px tall even where the visual label is smaller.

## What does not exist

No pricing figures or plan comparison table, no sign-up form beyond the address field, no live chat that accepts real messages, no video, no testimonial carousel, no logo marquee, no statistics band with numbers, no integration logo wall, no search, no language switcher, no dark-mode toggle, no cookie banner in the replica, and no sticky header or floating action button. The embedded support widget that the measured page loads for its own visitors is not part of the replica; the scripted demonstration card replaces it. Do not add a back-to-top button or a newsletter form; the footer has none.

## Build

Build as a single page with semantic HTML, one stylesheet using the token names from §1 as custom properties, and one script for the tablist, the address-field interaction, the chat loop, and the reveal-on-scroll behaviour. The chat loop is a small state machine with timed steps: greeting, chips, visitor message, thinking, answer, optional carousel, end card, pause, reset; each message element receives the rise animation from §8A row 3 as it is inserted, and the loop pauses when the card is off-screen or the tab is hidden. Reveal blocks use IntersectionObserver with the 400ms Web Animations call from row 1 and unobserve after firing. Placeholder panels carry their art-direction label visibly in small mono type so reviewers can see what belongs there. No framework is required; if one is used, it must not add its own animation defaults on top of the measured values.

## Verify

Check the finished page against this list. Palette: hero sampled as #2052eb, ink text #262320, blush sections #fadbe5, hairlines ink at 10 percent. Type: hero 66px on a wide viewport and 42px at 390px, body 18px, chat text 16px, mono only in developer and metadata spots. Geometry: address field shell radius 16px with a 52px blue button at radius 12px on desktop, stacked 56px button on phones, chat card radius 24px with 40px by 56px padding on desktop. Motion: outline pulse cycles at 2600ms and stops on focus and on mobile; chat messages rise 8px over 350ms; send button opacity transitions over 200ms; end card fades and rises over 400ms; button hover transitions over 150ms; reveal blocks animate 400ms with the strong ease-out curve; caret blinks at 1000ms with steps. Content: fictional names only, no real platform names, no figures presented as facts, placeholders labelled, no currency, no telephone numbers, and the example contact address never ends a sentence. Accessibility: tablist arrow keys work, focus rings visible on blue and white, demonstration hidden from assistive technology with a summary provided, and reduced motion stills the pulse, caret, rises, and reveals while keeping every control usable.
