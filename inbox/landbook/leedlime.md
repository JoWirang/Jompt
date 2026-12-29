---
title: Veriq Verified Prospect Finder
sourceUrl: https://leedlime.com
siteType: Landing Page
author: tole
tags: saas, prospecting, landing page, pricing, faq
---

# Veriq Verified Prospect Finder

## Role

You are a front-end developer recreating, as a fictionalised replica, the homepage of a software-as-a-service product that finds and verifies professional-network profiles matching a customer's ideal customer profile. Build one long, light, editorial marketing page with a sticky header, a centred hero above a detailed product-dashboard mock-up, a scrolling trust strip, a three-step explainer, a six-card feature grid, an accuracy-versus-volume comparison section, an agent-integration section, a founder quote, a three-tier pricing block with a billing-period toggle, an accordion of common questions, an ask-an-assistant panel, a final call to action, and a multi-column footer. Every brand, person, company, price, statistic and sentence in your build is invented for this replica; nothing is copied from any real service.

## Goal

The finished page should feel like a calm, precise, trustworthy prospecting tool rather than a loud growth-hacking product. A visitor should understand within the first viewport that the service takes a company website, works out who the ideal customer is, finds real matching profiles on a professional network, verifies them, and hands over a list that is ready for outreach. The page then earns that promise in order: how it works in three steps, what the platform includes, why accuracy beats volume, how it can be driven by software agents as well as people, what it costs, and answers to the obvious objections. The single conversion action repeated throughout is starting a free trial, supported by secondary actions to book a call and to log in.

## Rules

- Fictionalise everything: the product is called Veriq, people and companies named below are invented, prices are invented, and no real brand, network, customer-relationship tool or assistant product is named anywhere in the visible copy.
- Use only `.example` addresses for any email or external link, for example `hello@veriq.example` and `https://veriq.example/pricing`. Never link to a real service.
- Media is represented by clearly labelled placeholder boxes (for example "Placeholder: dashboard screenshot", "Placeholder: customer logo", "Placeholder: founder portrait") with the aspect ratio and content described in the label. Do not hotlink or invent image URLs.
- Do not build a cookie banner, consent dialog, newsletter popup, chat widget or any other overlay of that kind; none of those belong in the replica.
- Keep the page light and airy: near-white background, near-black warm ink text, one yellow-green accent used sparingly for primary actions, match badges and small status dots, and hairline neutral borders instead of heavy shadows.
- Headings use an editorial serif with moderate contrast; body text, labels and interface mock-ups use a clean humanist sans-serif; small numeric or status details may use a monospace. Do not name or load a proprietary typeface; system serif and sans stacks with the described character are enough.
- Motion must match the evidence in the motion table: only the recorded durations and effects are implemented, everything else is instant or marked not recorded. Never invent a duration.
- The dashboard, message composer, assistant panel and similar product surfaces are static mock-ups built from markup, not screenshots, and their rows, names and statuses are the fictional ones specified below.

# Replica Specification

## §1 Palette and type

Measured colours from the homepage stylesheets, reduced to the seven that carry the design:

- Ink, a warm near-black used for headings, body text and dark buttons: `#161412`.
- Page background, a very light warm grey-white: `#FAFAFA`, with pure white cards sitting on it.
- Accent yellow-green, used for the primary call-to-action fill, match percentages, check marks and pulsing status dots: `#84CC16`.
- Deep green, used for text on pale green chips and for the darkest green surfaces: `#1A2E05`.
- Pale green wash, used behind highlighted rows, badges and soft callout panels: `#F1F9EE`.
- Hairline border grey for card outlines, table rules and dividers: `#E5E7EB`.
- Muted mid grey for secondary copy, captions and inactive labels: `#9CA3AF`.

Status colours inside the mock-ups stay semantic and small: a soft red for a poor match, amber for a pending state, and the accent green for verified or ready states. Do not introduce a second brand hue; the professional-network blue that appears in tiny icon placeholders is represented by a labelled placeholder box, not by a coloured logo.

Type scale: the hero headline is a large editorial serif, roughly 56–72px on desktop with tight line-height and slightly tight letter-spacing, centred, wrapping to two lines. Section headings are the same serif at roughly 36–48px. Card titles switch to the sans-serif at 18–20px semibold. Body copy is sans-serif at 16–18px with generous line height in the muted ink tone. Eyebrow labels above section headings are small sans-serif, uppercase or sentence case, in the accent green or muted grey. Prices use large sans-serif numerals with a smaller currency symbol and a muted per-month suffix. Corner radii are consistently soft: about 8px on small chips and inputs, 14–16px on cards, 20–24px on large panels, and fully rounded pills on badges and toggle controls.

## Header

A sticky top bar on the near-white background with a hairline bottom border. Left: a small square logo placeholder box beside the wordmark "Veriq" in semibold sans. Centre or right-of-centre: three text links, "How it works", "Pricing" and "FAQ", in regular sans with a colour transition on hover. Right: a quiet "Book a Call" text link, a "Log in" text link, and a filled dark or accent pill button "Start free trial". The bar is compact, roughly 64–72px tall, with content constrained to a centred container of about 1200px. On narrow screens the centre links collapse away and only the wordmark, log-in link and trial button remain visible; a menu button may be shown as a labelled placeholder control, but no full-screen menu behaviour is specified beyond that.

## Hero

Centred, generously padded, on the plain near-white background with no gradient hero image. The serif headline reads "Stop guessing who your next customer is" across two lines. Beneath it, a muted sans subheading of two lines explains that Veriq finds, verifies and delivers professional-network profiles of people who actually fit the visitor's ideal customer profile, accurate, current and ready for outreach. Below that, one prominent accent pill button, "Get started for free", followed by a row of two small reassurances with check marks: "No credit card required" and "Cancel anytime". The hero copy column is narrow, about 760px, so the headline wraps tightly and the page feels editorial rather than dashboard-like at first glance.

## Hero dashboard mock-up

Directly under the hero copy sits a wide, white, softly rounded panel with a hairline border and a very soft shadow, representing the product. Its header row shows the label "Extracted Prospects", a small avatar-initials chip, and on the right a summary block reading "Found Matches", "Total Verified: 1,482" and "professional-network profiles", plus an outlined "Export CSV" button. Inside is a table with columns Prospect, Company and Status. Four fictional rows: "Mara Ellison, VP Growth" at "Northwind Studio" with status "New"; "Tomas Reid, Founder" at "Apex Fieldworks" with status "Qualified"; "Priya Nair, Head of Sales" at "Harbourline Group" with status "Contacted"; "Jonas Feld, Chief Executive" at "Quantum Retail Co" with status "Qualified". Each row has an initials avatar placeholder, a small building-icon placeholder before the company name, and a coloured status pill. Overlapping or sitting beneath the main panel is a smaller card titled "Target Profile Search" with a pulsing accent dot, a field labelled "Company Website" containing the fictional value "northwind.example", an "Extracting..." progress label, and a "Search" button. This smaller card is the visual explanation of the input: one website in, verified people out.

## Trust strip

A quiet band labelled "Featured and trusted by" in small muted type, followed by a horizontally scrolling marquee row of customer and award logo placeholder boxes, each labelled "Placeholder: logo". The row is duplicated so the loop is seamless, is desaturated and low-contrast, and pauses or simply continues without interaction; it must never block reading. The marquee movement is specified in the motion table.

## How it works

An eyebrow or plain heading "How it works" and a serif section heading "Three steps between you and your next customer." Three cards in a row on desktop, stacking on mobile, each with a small visual mock-up area on top and text below. Step one, "Enter your website": a browser-chrome placeholder showing a fictional domain, with copy explaining that entering a website lets the service analyse it and identify the ideal customer profile in under a minute. Step two, "We find your ideal customers": two mini profile cards, one with a "98% Match" accent badge and one with a muted "30% Match" badge, with copy stressing real profiles matched against the actual profile rather than a broad category. Step three, "Reach out and convert": a message-composer mock-up with a fictional recipient header, a "Write a message..." field, and quiet "GIF" and "Send" controls, with copy saying the visitor simply reaches out and turns matches into customers. Card visuals are markup mock-ups with placeholder avatar boxes, not images.

## Platform features

A section heading pair: a small label "A complete platform" and the serif heading "Everything you need to find your next customer." with a "Start your free trial" button aligned to the right on desktop. Below, a grid of six feature cards, three across and two down on desktop, each with a small icon placeholder, a sans-serif title, two or three lines of muted copy, and a "Learn more" link with a right arrow. The six fictionalised features are: "Precision Profile Matching" (describe the ideal customer or drop a link and the search parameters are defined for you); "Automated Profile Discovery" (scans current professional-network profiles for exact matches); "Live Email Verification", carrying a small "Coming Soon" pill (mailbox checks on the fly so messages do not bounce and sender reputation is protected); "Relevance Filtering" (every prospect is checked by software agents to confirm they genuinely fit); "Seamless Data Export" (download a spreadsheet file, or push prospects into a customer-relationship tool, marked as coming soon); and "Campaign Management" (track searches, manage several ideal-customer profiles, and organise verified prospects). Cards lift or change border colour subtly on hover using only the recorded transition.

## Accuracy over volume

A two-part section headed "Why Veriq" with the serif heading "Built on accuracy, not volume." and an introductory sentence contrasting large generic, unverified, stale lists with a short list worth contacting; the words "generic, unverified, stale" may be struck through or muted for emphasis. Two larger cards follow. The first, "Tailored, not generic", shows a row of profile-criteria chips with check marks (for example "Software", "50–200 employees", "VP Sales", "Series A") and two scored profile rows, one accepted at 98% and one rejected at 30%, with copy explaining that every profile is matched against the specific ideal-customer profile, not a broad industry filter. The second, "Current, not archived", shows a small synchronisation panel with an "Updating..." label, an "Updated 1s ago" caption, and three fictional people each marked "Ready", with copy explaining that profiles are sourced fresh rather than pulled from an untouched database.

## Agent integration

A section with the serif heading "Built for humans and agents." and copy explaining that Veriq can be connected to an assistant or software agent of the visitor's choice, so plain-language requests can trigger actions such as finding verified prospects, analysing profile data and pushing results into a customer-relationship tool, with no complex integration work. A "Start free trial" button sits under the copy. Beside or below it is a mock assistant window: a header naming the fictional connector, a greeting line, a row of quiet mode labels such as "Create", "Code", "Learn" and "Write", and an empty prompt area. The window is a labelled mock-up; no real assistant product is named and no chat behaviour is implemented.

## Founder quote

A centred, narrow block with a large serif quotation from the fictional founder: "Every other tool out there was expensive, outdated, and overwhelming. So we built something simpler and faster that takes away the entire headache." Attribution beneath: a portrait placeholder box, the name "Daniel Okafor" and the role "Founder, Veriq". The quote is followed by a short prompt, "Sounds relatable?" and a heading "Start finding your ideal customers today", before the pricing section.

## Pricing

A section headed "Simple, transparent pricing" with the subheading "Choose the plan that fits your goal. Switch or cancel anytime." A pill toggle switches between "Monthly" and "Yearly", with a small accent badge on the yearly side reading "2 Months Off". Three pricing cards in a row, the middle one emphasised with an accent border or badge reading "Recommended" and slightly stronger shadow. Fictional tiers: "Starter" at $19 per month billed annually, for getting started, including 100 profiles per month, agent access, one target persona and one seat; "Growth" at $39 per month billed annually, for growing teams, including 250 profiles per month, agent access, three target personas and two seats; "Scale" at $89 per month billed annually, including 1,200 profiles per month, agent access, five target personas, five seats, programmatic access and customer-relationship integrations. Each card has a one-line description, a large price with currency symbol and "/month" suffix, a muted annual-billing caption, a filled "Find Customers Now" button, and a check-marked feature list. Toggling the billing period updates the prices and captions; the exact monthly figures are not recorded, so the toggle may swap between the annual figures above and clearly labelled placeholder monthly figures rather than inventing a discount calculation.

## Questions and answers

A section labelled "FAQ" with the serif heading "Common questions". A single-column accordion of question rows separated by hairlines, each row a button with the question in semibold sans and a plus or chevron indicator on the right. The first item is open by default, showing a two-to-three-sentence answer; the rest are closed. Fictionalised questions cover: how this differs from a large static database (precision and verification rather than scale); how the ideal customer profile is determined; what happens when the free trial ends; whether profiles come from beyond one professional network; whether agent connection is supported; how it compares with a spreadsheet-style enrichment tool; what distinguishes the three plans; whether it complies with the network's terms; whether prospects can be exported to outreach tools; what happens if a prospect does not match; whether company data stays confidential; and whether a subscription can be cancelled at any time. Only the first answer's substance is specified; the remaining answers are short, honest, fictional paragraphs in the same tone, revealed when a row is opened. Opening one row closes the others.

## Ask an assistant and final call to action

A panel headed "Still not sure?" with copy inviting the visitor not to take the product's word for it but to ask a favourite assistant what it thinks. A row of five outlined pill buttons labelled generically, for example "Ask Assistant A" through "Ask Assistant E", plus a "Copy prompt" button and a "Talk to a human" link; all point to `.example` addresses or do nothing beyond a copied-state label. Below, the final call to action: the serif heading "Outreach is now simpler than ever.", a sentence promising a list of verified prospects and outreach under way in under ten minutes, and the accent "Get started for free" button again, centred on the plain background or a pale green wash panel.

## Footer

A multi-column footer on white or the page background with a hairline top border. First column: logo placeholder, wordmark, and the line "Know exactly who to reach out to. Accurate, verified profiles, tailored to your ideal customer." Then link columns: "Product" (How it works, Pricing, FAQ, Browser Extension, Start Free Trial, Profile Preview), "Company" (About, Contact, Blog, Social) and "Legal" (Privacy Policy, Terms of Service, Refund Policy, Extension Privacy). A bottom row carries a fictional copyright line for Veriq and a small crafted-by credit with a green heart symbol and a fictional studio name. All links use `.example` addresses. A slim repeated header-style bar with "Log in" and "Start free trial" may appear at the very bottom on mobile; it is optional and must not cover footer content.

## §8A Motion Table

Evidence note: motion below was measured in a rendered CDP capture at 1440×900 and 390×844 (scroll, hover and non-navigation click passes). Only measured durations and easings are listed; anything not observed is marked not recorded and must be implemented as an instant change, never with an invented duration. Loader/spinner, chat-widget and sign-up-page artifacts seen during capture are excluded and must not be replicated.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Trust-strip logo row, continuous | Horizontal marquee translating across the duplicated row, looping | 60000ms | linear | CDP CSS animation on desktop |
| Pulsing status dots in the search card and sync panel, continuous | Opacity pulse, looping | 2000ms | cubic-bezier(0.4, 0, 0.6, 1) at the midpoint keyframe | CDP CSS animation on desktop and mobile |
| Hero copy block on load | Entrance animation | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP Web Animation on desktop and mobile |
| Hero dashboard panel on load | Entrance animation, delayed | 1000ms, delay 200ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP Web Animation on desktop and mobile |
| Overlapping search card on load | Entrance animation, delayed | 1000ms, delay 2400ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP Web Animation on desktop and mobile |
| Dashboard prospect rows on load | Staggered entrance, one row after another | 500ms each, delays 2900ms, 3050ms, 3200ms and 3350ms | ease-out | CDP Web Animations on desktop and mobile |
| Small status label in the dashboard on load | Entrance animation, delayed | 300ms, delay 1400ms | ease-out | CDP Web Animation on desktop and mobile |
| Small dark button in the dashboard mock-up on load | Entrance animation, delayed | 400ms, delay 1000ms | ease-out | CDP Web Animation on desktop and mobile |
| Section headings and content blocks on scroll into view | Entrance animation, some staggered | 800ms, delays 0ms–300ms | cubic-bezier(0.16, 1, 0.3, 1) or ease-out depending on the block | CDP Web Animations on mobile scroll pass |
| Feature, step and pricing cards on scroll into view | Staggered entrance | 500ms, delays 0ms–550ms in small steps | ease-out | CDP Web Animations on mobile scroll pass |
| Question rows on scroll into view | Entrance animation, staggered | 500ms, delays 0ms–500ms | ease-out | CDP Web Animations on mobile scroll pass |
| Links, buttons, question text and chevrons on hover | Opacity or colour change | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP CSS transitions on mobile hover pass |
| Cards and logo images on hover | Transform, filter or opacity change | 300ms or 500ms depending on the element | cubic-bezier(0.4, 0, 0.2, 1) | CDP CSS transitions on mobile hover pass |
| Primary call-to-action button on hover | Transform change | 200ms | ease-out | CDP CSS transition on desktop and mobile |
| Pricing billing toggle | Price and caption swap with active-pill movement | not recorded | not recorded | Not observed in capture |
| Accordion open and close | Answer reveal, one row open at a time | not recorded | not recorded | Not observed in capture |
| Copy-prompt button feedback | Label changes to a copied state | not recorded | not recorded | Not observed in capture |

## Responsive

Honest limit: rendered verification at 1440×900 and 390×844 was not obtained for this replica, so the stacking behaviour below is specified from the homepage markup structure and standard breakpoint behaviour rather than from observed rendering; treat exact breakpoint widths as not recorded and interpolate sensibly between the two target widths. On desktop, content sits in a centred container of roughly 1200px, the hero headline wraps to two lines, the three steps sit side by side, features form a three-by-two grid, pricing shows three cards in a row with the middle card emphasised, and the footer spreads across four columns. On mobile, everything stacks into one column: header links collapse to wordmark, log-in and trial button; the headline shrinks and wraps to three or four lines; the dashboard mock-up table keeps its three columns but truncates company names, or drops the company column if space runs out; the smaller search card moves below the dashboard instead of overlapping it; steps, features and pricing cards stack full width with the recommended plan still badged; the billing toggle stays centred; accordion rows remain full-width tap targets; and footer columns stack with the brand column first. No horizontal scrolling is allowed at either width, the trust marquee is clipped by its container, and tap targets stay at least about 40px tall.

## What does not exist

There is no cookie or consent banner, no newsletter or exit popup, no live-chat widget, no video, no testimonial carousel, no customer-logo image files (only labelled placeholders), no real dashboard behind the mock-up, no working search, export, messaging or assistant connection, no sign-up form fields on the homepage itself, no dark-mode toggle, and no second page: every section described lives on this single scrolling homepage, and links that would leave it point to `.example` addresses. There are no photographs of people; every avatar and portrait is an initials chip or a labelled placeholder box.

## Build

Build a single static page with semantic landmarks: header, main with one section per area above, and footer. Use one stylesheet with custom properties for the seven palette colours, the serif and sans stacks, radii and spacing, and small inline scripts only for the pricing toggle, the accordion, and the copy-prompt button's copied state. The marquee, pulsing dots and hover transitions are pure stylesheet effects using the recorded durations. Mock-up tables and panels are ordinary markup with placeholder boxes where media would sit. Keep the total page self-contained: no external fonts, images, scripts or trackers, and no network requests at all. Buttons that would start a trial, book a call or log in link to `https://veriq.example/` paths. Respect reduced-motion preferences by disabling the marquee and pulsing animations under that media query, even though that behaviour is an accessibility addition rather than a recorded feature.

## Verify

Check the page at 1440×900 and 390×844: the headline, subheading, primary button and reassurances are visible in the first desktop viewport; the dashboard mock-up shows four rows with status pills and the search card; the trust strip scrolls without causing horizontal page overflow; the three steps, six features, two accuracy cards, agent panel, quote, three pricing cards, accordion, assistant panel, final call to action and footer all appear in order; the billing toggle changes prices and captions and moves its active state; the accordion opens one answer at a time with the first open initially; hover states on links, buttons and cards use only the recorded transition durations; the pulsing status dot and marquee run at the recorded rates; no real brand, person, company or price from any existing service appears anywhere, and every external link and email uses a `.example` address; no cookie banner or popup exists; and with reduced motion enabled the marquee and pulses stop while all content remains readable.
