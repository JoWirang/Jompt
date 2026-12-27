---
title: Northgrove — Paycheck Peace, Planned Automatically
sourceUrl: https://www.fruitful.com
siteType: Finance
author: tole
tags: finance, landing-page, money-planning, advisor, automation
---

# Northgrove — Paycheck Peace, Planned Automatically

## Role

You are a senior front-end engineer and product designer rebuilding a long-form consumer-finance marketing homepage as a single self-contained page. Work from this specification only. The company, people, testimonials, awards, prices, rates, and contact details below are fictional placeholders for the replica; do not substitute real organisations, real review platforms, real banks, or real certification bodies. Every photograph, video, logo, chart, card render, and app screen is a labelled placeholder box with a short caption describing what belongs there, never a hot-linked asset.

## Goal

Build a warm, confident, editorial finance landing page for a fictional service called Northgrove. The promise is simple: a visitor answers a few questions, receives a personalised Money Atlas showing where each paycheck should go, refines it one-to-one with a fictional certified planner, then switches on automations that route income toward bills, everyday spending, savings goals, debt, and investing. The page must feel calm rather than salesy: generous whitespace, very large tight headlines, soft cream and pale-green surfaces, deep-green pill buttons, rounded cards, portrait placeholders, small star ratings, and repeated low-pressure calls to action such as "See my Money Atlas" and "Get started". A visitor should understand the offer within the hero, trust it by the awards and testimonial sections, understand the four-step process in the middle, compare the three money products near the end, and finish with pricing reassurance and a seven-question FAQ.

## Rules

- One page only: header, hero, awards ribbon, statement band, goal tabs, press strip, interactive "dream machine" panel, four-step process, testimonials, three product cards, start-free checklist, FAQ, and footer. Do not invent extra pages, dashboards, checkout flows, or account screens.
- Use only the seven measured colours listed in §1. Derive tints and shadows with opacity of those colours rather than introducing new hex values.
- No proprietary font names. Describe and implement type by character only: a clean humanist sans for interface text and a similarly clean, slightly warmer grotesque for display headlines, with an occasional elegant serif italic accent word.
- All copy is fictional. Emails and links use the .example domain only, for example hello@northgrove.example and support@northgrove.example. Never use a real domain for a fictional link.
- Media is always a labelled placeholder box: portrait placeholder, video placeholder, press-logo placeholder, app-screen placeholder, card placeholder, illustration placeholder. Give each box a visible caption and an accessible label.
- Never build a cookie banner, consent wall, newsletter popup, chat bubble, or exit-intent modal. None belongs in this replica.
- Motion must follow the measured table in §8A. Where a duration is marked "not recorded", do not invent a number; either omit that motion or implement it without claiming a measured timing in comments or copy.
- Keep the page usable with keyboard alone: visible focus rings, real buttons for tabs and FAQ toggles, aria-expanded on disclosures, and a skip-to-content link.
- Respect reduced-motion preferences by collapsing transitions and stopping the marquee and background video placeholders from animating.
- Financial copy must include honest fictional disclaimers in the footer: investing involves risk, rates are variable, testimonials do not guarantee outcomes, and the service is a technology company rather than a bank.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Deep grove green `#054f31` — primary buttons, headline accents, footer-adjacent emphasis, active states.
- Leaf green `#61bc76` — secondary button fill, check marks, progress and goal accents, small highlights.
- Pale mint `#d1fadf` — soft section washes, active chip backgrounds, award ribbon tint.
- Warm cream `#fffbf7` — page background and card surfaces that should feel warm rather than clinical.
- Soft peach `#fee9d1` — testimonial and product-card warmth, portrait placeholder backing, gentle callout fills.
- Slate grey `#7a828f` — secondary text, captions, legal copy, inactive tab labels.
- Near-black `#111` — primary headline and body text.

White may be achieved as the lightest surface only through the cream above at full strength; do not add another hex. Borders are near-black or slate at low opacity. Shadows are soft, wide, and low: a large blurred shadow under floating cards, a smaller one under buttons on hover, and none on flat text sections.

Typography by character: display headlines are a medium-weight grotesque sans, very tight line-height around 0.95, slight negative letter-spacing, sentence case, and large enough to wrap into two or three sculptural lines. The largest hero headline should feel like a poster. Section headlines step down but stay bold in presence rather than weight. Body text is a friendly humanist sans at a comfortable reading size with line-height near 1.375. Eyebrow labels are small, uppercase or small-caps in feeling, letter-spaced, slate or deep green. Numbers in ratings, rates, and prices use tabular figures. One or two accent words per major headline may switch to an elegant serif italic for warmth; keep this rare so it reads as a signature, not a theme. Buttons are pill-shaped with medium-weight labels. Corner radius is generous: large cards around 1.25rem to 2rem, hero panels larger still, buttons fully rounded.

Layout rhythm: a centred content column with roughly five percent side padding on desktop, large vertical section padding, and alternating cream, white-feeling cream, pale mint, and peach-tinted bands. Cards sit on the page like paper sheets. Nothing is sharp-cornered except tiny chart marks inside placeholder graphics.

## §2 Header and navigation

A slim sticky header sits over the cream background. On the left, a simple wordmark placeholder reading "Northgrove" beside a small leaf-like geometric mark drawn with CSS shapes. Centre or right navigation contains: Membership, a dropdown trigger; Guides; Log in; and a deep-green pill button, "Get started". The Membership dropdown opens a wide soft card with three large links, each with a bold label and a one-line description: "Guidance — Professional one-to-one advice and support", "Save and Spend — Save more, spend responsibly, score rewards", and "Invest — Smarter investing, set up for you". Below those, three smaller comparison links read "vs Financial Advisors", "vs Banks", and "vs Budgeting Apps". The dropdown is a disclosure, not a hover-only trap: it opens on click, closes on Escape, and returns focus to the trigger. On mobile the header collapses to wordmark, a compact "Get started" pill if space allows, and a menu button that opens a full-width sheet containing Guidance, Save and Spend, Invest, Guides, Member Stories, Sign up, and Log in, followed by small links for Pricing, Disclosures, Careers, Email, and social placeholders. The header background gains a subtle shadow and slightly reduces its top offset once the visitor scrolls; the measured navigation top transition is listed in §8A.

## §3 Hero — start with a person, not a form

The hero is a two-part composition. At the top, a small conversational prompt reads "Start with" followed by a rotating fictional planner first name, for example "Maren", beside a circular portrait placeholder. The main headline, in very large tight type, reads "Turn every paycheck into peace of mind." Beneath it, two short lines of supporting copy: "Get a personalised money system that automatically puts every dollar to work. Bills, spending, saving, investing — all handled." A row of five small circular portrait placeholders with a caption such as "Trusted by thousands of members" sits near the copy, suggesting real people without depicting anyone.

Below or beside the copy is a chat-like starter card. It asks, in effect, what the visitor wants help with, and offers tappable goal chips: "Get organized", "Save more", "Pay off debt", "Invest smarter", and "End the stress". Selecting a chip marks it active with a pale-mint fill and deep-green text; the chip colour change uses the measured 200ms timing in §8A. A circular deep-green arrow button sits at the card's edge as the submit affordance. A hidden success message ("Thank you — your submission has been received.") and an error message ("Oops — something went wrong while submitting the form.") exist in the markup for form states, visually hidden until needed. Behind or beside the card, a large rounded video placeholder box labelled "Video placeholder — member at home, morning light, calm desk" plays the role of ambient footage; it is muted, looping in spirit, and must pause for reduced motion. Do not autoplay sound under any circumstance.

## §4 Awards ribbon and statement band

Directly under the hero, a pale-mint ribbon carries three award blocks separated by thin rules. The first reads "Best Planning Platform" with a small award-badge placeholder. The centre block shows five stars, "Excellent", and "Rated 4.7 / 5", with a caption explaining that the fictional rating is based on member reviews as of a stated fictional date and that reviews may not reflect every member's experience. The third reads "Best Banking Card" with another badge placeholder. A fine-print line under the ribbon notes that third-party awards use their own criteria and do not guarantee outcomes. The ribbon should feel like a trust seal strip, not a banner advertisement: small type, lots of air, deep-green text on mint.

Following the ribbon, a statement band in oversized type declares: "We don't just show you what to do. We make it happen." The second sentence may carry the serif-italic accent. This band is mostly empty space and type; resist adding cards here. It is the emotional pivot between the hero promise and the explanation that follows.

## §5 Never stress again — goal tabs

A section headed "Never stress again." explains that instead of wondering where money went, every paycheck now has a plan, and that the fictional Money Atlas automatically organises each dollar around the life the visitor wants. Four goal tabs sit in a row or a two-by-two grid: "Get organized", "Pay off debt", "Buy a home", and "Grow my wealth", each with a small icon placeholder and a check mark that appears on the active tab. The active tab is deep green or mint-filled; inactive tabs are cream with slate text. Switching tabs swaps a supporting panel: a short paragraph, three illustrative milestones with fictional amounts and dates such as "One month emergency fund — $6,500 in 5 months", "Pay off debt — $12,000 in 9 months", and "Full emergency fund — $19,500 in 14 months", plus a simple line-chart placeholder labelled "Chart placeholder — goals rising over time" and a second labelled "Chart placeholder — debt falling over time", with axis ticks reading Today, 1 yr, 2 yr, 3 yr. A caption states that examples are illustrative only. Tab check and icon visibility changes use the measured 200ms timing; the exact chart drawing animation is not recorded, so the chart may simply cross-fade or appear without a claimed duration. Under the tabs, a press strip headed "Talked about in:" shows four muted press-logo placeholder boxes in a row. Logos are grey, evenly spaced, and clearly labelled as placeholders.

## §6 The financial dream machine

A darker or deep-green-tinted panel introduces "This is your financial dream machine." Inside, a playful prompt asks "What's on your mind?" with three suggestion chips — "Get out of debt", "Create a money system", "Grow my wealth" — and a text field placeholder reading "Type your answer…". This is a visual replica of an interactive prompt; typing need not call any service, but the field must be a real labelled input and the chips real buttons that fill the field.

Three feature columns follow, each with an icon placeholder, a heading, and two sentences. "Built for you" — tailored to finances, goals, and timelines, built in about three fictional minutes and refined on a one-to-one chat with a planner; actual time may vary. "Full picture" — covers the entire financial life, routing money to bills, spending, saving goals, and investing, illustrated by a small diagram placeholder with three labelled streams: Monthly bills, Daily spend, Goals. "Effortless" — automates where money goes each month with clarity about why; progress without stress. A fourth idea, "Goal driven", explains knowing when goals can be expected to land if the system is followed, and may sit as a wide card beneath the three columns with the milestone timeline from §5 echoed in miniature. App-screen placeholder tiles drift in a slow horizontal marquee behind or below this panel: three phone-screen placeholders repeating, labelled "App screen placeholder — balances", "App screen placeholder — goals", and "App screen placeholder — planner chat". The marquee loop timing is measured in §8A; the tiles are decorative and hidden from assistive technology, with the same information available in text.

## §7 Built for you — four steps

A section headed "It's all built for you. Just turn it on, and watch it work." presents four numbered steps in a row on desktop and a vertical stack on mobile. Step one, "Build it": answer a few simple questions and receive a personalised Money Atlas showing where every paycheck should go. Step two, "Refine it": meet one-to-one with a fictional planner who answers questions, fine-tunes the plan, and activates the system. Step three, "Turn it on": accounts are opened, automations are set up, and everything is ready to run — no spreadsheets, no manual transfers. Step four, "Watch it work": link a paycheck and let the system fund bills, spending, savings, investments, and goals automatically. Each step card has a large numeral, a heading, two sentences, and a small illustration or portrait placeholder; step two's card carries a planner portrait placeholder. A deep-green pill button, "Get started", closes the section. Cards lift very slightly on hover; use the measured card-image transform timing in §8A for the placeholder inside the card rather than inventing a separate lift duration.

## §8 Testimonials — people love the calm

A section headed "People love Northgrove." uses a masonry-style wall of review cards in two or three columns. Mix three card types. First, written review cards: five stars, a bold review title, a paragraph of fictional member copy, a "Read more" text link that expands the full text, and a fictional first name with last initial. Example titles: "I finally feel in control", "Transformational personal finances", "Already referred four happy friends", "Over a year in and thrilled", and "Life changing, honestly". The copy should mention a named fictional planner, relief from disorganisation, help with a move, a car, investments, or a child's college fund — all invented, all warm, none copied. Second, video testimonial cards: a tall portrait video placeholder with a play button, a short pull-quote such as "It has given me a lot of peace and clarity around my finances", and a caption "Fictional member". Third, a wide summary card repeating the star rating and a button, "See my Money Atlas". Below the wall, fine print explains that written reviews are fictional placeholders for layout, that ratings do not represent all clients, that no compensation was provided, and that pictured members in a real campaign might be paid — written here as honest replica copy so nobody mistakes the wall for evidence. The play button icon scales on hover with the measured timing in §8A; actual video playback is not recorded and is not required.

## §9 Three money products

A section headed "Powered by better-for-you financial products." shows three large cards. "Spend" — earn up to a fictional 1.5% cash back on spending with the Northgrove Card, never carry a balance or get charged interest, illustrated by a card placeholder box. "Save" — earn up to a fictional 3.60% annual percentage yield on money in cash accounts, illustrated by a savings-jar or balance placeholder. "Invest" — a smarter way to start or scale investing, with tailored portfolios and tailored advice, illustrated by a growth-chart placeholder. Each card has its own soft tint drawn from the palette at low opacity — peach for Spend, mint for Save, cream with leaf accents for Invest — a heading, two lines of copy, and a text link with an animated underline using the measured underline timing in §8A. Rates must be labelled fictional and variable wherever they appear.

## §10 Start free — checklist and pricing reassurance

A closing conversion panel headed "Build your future now. Start for free." lists six check-marked benefits in two columns: about three minutes to get a Money Atlas; no payment required; know exactly where every paycheck should go; automatically fund bills, spending, savings, and goals; one-to-one help from a financial professional; grow money with professional investment management; earn up to the fictional yield on cash; earn up to the fictional cash back on spend. Present them as a tidy checklist with leaf-green checks. A large deep-green pill button reads "See my Money Atlas". A small note under the button repeats that starting costs nothing and that optional premium pricing is explained in the FAQ. Keep this panel bright and uncluttered; it is the last sales moment before the FAQ lowers the temperature.

## §11 FAQ

A section headed "Frequently asked questions" contains seven accordion items, each a full-width row with a question, a circular plus toggle, and an expanding answer. The questions are: What is Northgrove? What is a Money Atlas? How much does Northgrove cost? What is a Northgrove planner? How do I connect with my planner? How do I know I can trust Northgrove? How do I contact Northgrove? Answers are fictional and specific. The cost answer states there is no cost to get started, that the first three fictional months of Premium are included, and that Premium afterwards costs a fictional $840 per year or $220 per quarter, or members may continue at $0 membership while the money system keeps working; Premium adds ongoing planner access, higher rewards, and no investment management fees. The trust answer explains that cash is held at a fictional partner bank, investments are held by a fictional custodian, and planners are fictional certified professionals held to education, experience, and ethics standards. The contact answer gives hello@northgrove.example for general inquiries and support@northgrove.example for member support, with a fictional phone number clearly marked as fictional. Only one answer needs to be open at a time. The toggle background colour change is measured at 200ms; the answer expansion uses the measured grid-rows timing in §8A. An illustration placeholder of hands, coins, and a sunflower sits beside the FAQ on desktop and above it on mobile.

## §12 Footer

The footer opens with the wordmark and four link columns. Explore: Pricing, Save and Spend, Guidance, Invest. Company: Press, Guides, Careers, Legal. Social: three social placeholder links labelled by platform type only, for example "Photo social placeholder", "Professional network placeholder", and "Short-video placeholder", all pointing to .example addresses. Support: Hospitality Desk, with support@northgrove.example. Below the columns, a legal block in small slate type covers, in fictional terms: certification marks belong to their fictional board; investment products are not bank insured, not bank guaranteed, and may lose value; Northgrove is a financial technology company, not a bank; deposit accounts are provided by a fictional partner bank; the card is issued by that partner under licence from a fictional card network; deposit insurance covers failure of the partner bank only, up to a fictional limit; third-party links are for convenience; securities mentions are not recommendations; the fictional yield is variable, may change, requires a minimum fictional balance to earn interest, and fees may reduce earnings; cash-back eligibility depends on membership tier and qualifying direct deposit, otherwise a lower fictional rate applies. Close with a copyright line for a fictional year and "All rights reserved", plus a sentence explaining that the fictional name refers to the fictional parent company and its subsidiaries. Legal copy must remain legible — small, but never below a readable size, and never hidden behind a toggle.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Only measured rows carry millisecond values. Anything else is marked "not recorded".

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Primary pill button background layer | Background layer transform sweeps | 600ms | cubic-bezier(0.77, 0, 0.175, 1) | Rendered capture, desktop |
| Hover | Deep-green button | Background colour and text colour change | 450ms | cubic-bezier(1, 0.007, 1, 0.007) for background; ease for colour | Rendered capture, desktop |
| Hover | Deep-green button, base state | Background colour change | 50ms | cubic-bezier(1, 0.007, 1, 0.007) | Rendered capture, mobile; stylesheet agrees |
| Hover | Leaf-green full-width button | Background colour change | 50ms | cubic-bezier(1, 0.007, 1, 0.007) | Rendered capture, desktop |
| Hover | Leaf-green full-width button | Text colour change | 200ms | ease | Rendered capture, desktop |
| Click / hover | FAQ toggle circle | Background colour change | 200ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered capture, desktop |
| Tab switch | Goal tab check and icon wrapper | Visibility change | 200ms | ease | Rendered capture, desktop |
| Click / hover | Membership dropdown trigger | Opacity change | 200ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture, desktop |
| Click / hover | Hero goal chip | Background colour and text colour change | 200ms | ease | Rendered capture, desktop |
| Hover sweep | Footer and body text links | Transform of link underline layer | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Rendered capture, mobile |
| Scroll | Sticky navigation wrapper | Top offset change | 450ms | cubic-bezier(0.77, 0, 0.175, 1) | Rendered capture, mobile |
| Carousel change | Active pagination bullet | Width change | 450ms | cubic-bezier(0.7, 0, 0.3, 1) | Rendered capture, mobile |
| Ambient loop | App-screen marquee, wide layout | Translate X to -100 percent, linear, infinite | 60000ms | linear | Measured stylesheet |
| Ambient loop | App-screen marquee, small layout | Translate X to -100 percent, linear, infinite | 40000ms | linear | Measured stylesheet |
| Scroll into view | Tracked fade items | Opacity and upward translate settle | 400ms, delays 50ms to 200ms by position | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet |
| Load / reveal | Staggered fade items | Opacity and small upward translate settle | 350ms, delays 300ms, 400ms, 500ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Measured stylesheet |
| Hover | Underline text link | Underline scale X from hidden to full | 735ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| Hover | Grid card portrait placeholder | Image transform | 450ms | cubic-bezier(0.7, 0, 0.3, 1) | Measured stylesheet |
| Expand | Plus-card / FAQ-style expanding region | Grid template rows change | 600ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| Hover | Tooltip | Opacity, visibility, and inner translate/scale settle | 400ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| Step change | Money-flow text card | Opacity and top change; inner transform | 300ms for opacity/top; 400ms for inner transform | Measured custom ease, value not recorded here | Measured stylesheet |
| Hover | Play button icon | Transform scale | 450ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Measured stylesheet |
| Reduced motion | All elements | Animation and transition durations collapse | 0.01ms | not recorded | Measured stylesheet |
| Ambient | Hero video placeholder playback | Muted loop in spirit | not recorded | not recorded | Markup only |
| Autoplay | Testimonial or product carousel advance interval | Slide change | not recorded | not recorded | Not observed |
| Scroll | Chart line drawing in goal panel | Line draw | not recorded | not recorded | Not observed |

Do not add entrance animations beyond the fade rows above. The page should feel like paper settling, not like a product launch film.

## Responsive

Desktop is the reference layout at a wide viewport: multi-column hero, four goal tabs in a row, three feature columns, four steps in a row, masonry testimonials in three columns, three product cards side by side, and a two-column FAQ with illustration. Measured stylesheet breakpoints cluster around 991px, 767px, and 479px, with additional small adjustments near 480px and 410px; use those as the main collapse points. Below the largest breakpoint, steps and product cards stack or pair up, the FAQ illustration moves above the questions, and the header switches to the menu-button sheet. Below the middle breakpoint, the hero becomes a single column with the chat card under the headline, goal tabs become a two-by-two grid, testimonials become one column, the awards ribbon stacks its three blocks with rules between them, and the marquee uses the faster measured small-layout loop. Below the smallest breakpoint, type scales down while keeping tight headline leading, chips wrap, checklist items go single-column, and footer columns stack. The rendered page is very long on both desktop and mobile — roughly thirteen to fourteen thousand pixels tall in capture — so preserve the long-scroll rhythm rather than compressing sections. Touch targets for chips, tabs, toggles, and menu items must stay at least 44px tall. No horizontal scrolling at any width; the marquee is clipped by its container. Mobile capture completed without a timeout, so the mobile layout above is observed rather than guessed; exact intermediate tablet arrangement between breakpoints is not recorded and should follow the nearest measured breakpoint sensibly.

## What does not exist

There is no pricing table with plan columns on this page; pricing appears only as reassurance copy and in the FAQ answer. There is no calculator, slider, or input that computes a real financial outcome; the dream-machine prompt and hero chips are visual starters, not tools. There is no live chat widget, no cookie banner, no newsletter modal, no countdown timer, no stock ticker, and no dark-mode toggle. There are no real logos, real portraits, real review-platform badges, or real bank names anywhere; every such element is a labelled fictional placeholder. There is no account dashboard, no sign-up form beyond the hero starter card, and no checkout. Do not add a blog grid, careers listing, or press article list to this homepage; those are footer links only. If an element is not described in §§2–12, it does not belong in the build.

## Build

Build a single static page with semantic landmarks: header, nav, main, section elements with labelled headings, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere. Implement the dropdown, mobile menu, goal tabs, testimonial read-more expansions, and FAQ accordion with small vanilla scripts and correct aria attributes; everything else is static. Placeholder boxes are styled divs or figure elements with dashed or soft borders, a centred caption, and an aspect ratio matching their role: circular for portraits in the hero row, tall for video testimonials, wide for app screens and press logos, card-shaped for the payment card. Keep the total page self-contained with no external requests. Name classes by component, not by appearance. Comment the motion values in code with their §8A row so a reviewer can trace every millisecond to this specification. Ensure the page works with scripts disabled: all copy visible, FAQ answers readable, tabs showing the first panel, and navigation links present.

## Verify

Check the finished page against this list before calling it done. One: the hero headline, chat card, five chips, and portrait row are present and the chip active state is visible. Two: the awards ribbon shows three blocks with fictional rating copy and fine print. Three: goal tabs switch panels, checks move to the active tab, and illustrative captions are present. Four: the dream-machine panel contains the prompt, three suggestion chips, a real input, three feature columns, and the app-screen marquee that stops under reduced motion. Five: four steps, testimonial wall with three card types, three product cards with fictional rates, start-free checklist, seven FAQ items, and the full legal footer all appear in order. Six: only the seven palette hex values appear in the stylesheet. Seven: every email and link uses the .example domain, and no real brand, bank, review platform, or certification body is named. Eight: every media element is a labelled placeholder box. Nine: motion durations in code match §8A exactly, and nothing marked "not recorded" has been given an invented millisecond value. Ten: at mobile width there is no horizontal scroll, the menu sheet opens and closes with Escape, and tap targets are comfortably sized. Eleven: keyboard-only navigation reaches every interactive element with a visible focus ring. Twelve: with reduced motion enabled, transitions collapse and the marquee rests.
