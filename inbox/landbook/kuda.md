---
title: Novera — Money That Moves With Your Life
sourceUrl: https://kuda.com
siteType: Finance
author: tole
tags: digital-bank, fintech, hero-video, phone-slider, comparison-table
---

# Novera — Money That Moves With Your Life

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional digital bank. You care about warm, editorial fintech: cream paper tones instead of cold white, one deep violet brand colour, oversized friendly headlines, real-feeling product moments inside phone frames, and motion that feels choreographed rather than decorative. You reproduce layout, rhythm, hierarchy, and interaction behaviour faithfully, while every word, name, number, and image is invented for this fictional brand.

## Goal

Build one long scrolling homepage for "Novera", a fictional app-only bank. The page must persuade a first-time visitor to download the app: it opens with a staged logo-and-video hero, proves scale with a scrolling trust marquee, shows floating lifestyle imagery around a growing headline, walks through three core actions (send, spend, save) in an auto-advancing phone slider on a dark band, presents a premium tier and extra products as cards, explains bill payments, contrasts the fictional bank against "other banks" in a comparison table, and closes with an app-download call to action and a large structured footer. Everything is one page; there is no account area, no checkout, and no working banking functionality.

## Rules

- Use only the fictional brand name Novera, fictional people, fictional prices, fictional rates, and fictional statistics written in this specification. Do not reuse any real company name, real regulator name, real city address, or real marketing claim.
- Every email address and link target must be a placeholder on an `.example` domain, for example `hello@novera.example` and `https://novera.example/personal`. Store-badge buttons are labelled placeholder boxes, not real store links.
- All photography and video are labelled placeholder boxes with a short caption describing the intended shot, for example "[Placeholder: smiling courier tapping a phone to pay]". Never hotlink or invent image URLs.
- Do not build a cookie banner, consent popup, age gate, newsletter modal, or chat widget. None of those belong on this page.
- Motion timings must follow the motion table exactly where a millisecond value is given. Where the table says "not recorded", use a restrained default of your own and do not present it as measured.
- Respect `prefers-reduced-motion`: when it is set, skip the staged hero sequence, show the final hero state immediately, pause autoplaying placeholder video areas, and stop the marquee.
- Keep the page fully usable with a keyboard: visible focus rings in the violet brand colour, logical tab order, and slider dots that are real buttons with descriptive labels.
- One page only. Navigation links point to `.example` placeholders or to in-page anchors; they must not open real external sites.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used consistently across the whole page:

- Warm paper `#fcf7f2` — the main page background; almost every light section sits on this cream rather than white.
- Deeper cream `#f5efe6` — the hero backdrop and alternating band background; slightly darker and warmer than the page paper.
- Near-black plum `#1b161d` — primary text, the dark slider band, and the footer background family.
- Deep violet `#40196d` — the brand colour: primary buttons, active tab pills, links on hover, focus rings, and the premium accents.
- Warm grey `#827d76` — secondary text, captions, table dividers' labels, and muted footer copy.
- Pale sand `#eee7dd` — card fills, table row striping, chip backgrounds, and hairline borders on cream.
- Bright orchid `#cc77e9` — a sparing highlight only: small badges, the progress ring on slider dots, star ratings, and tiny graphic accents. Never use it for body text or large fills.

Type is set in two sans-serif characters, described by feel rather than by name. Headlines use a rounded, slightly condensed grotesque with tight letter-spacing, large x-height, and soft terminals; it should feel friendly and confident at very large sizes, almost like a display voice. Body copy, navigation, buttons, and table text use a clean neutral grotesque with open apertures and even colour, comfortable at 15–18px. Headline sizes are fluid: the hero headline reaches roughly 72–88px on desktop, section headlines 44–60px, card titles 22–28px, body text 16–18px with 1.5 line-height. Eyebrow labels are small, uppercase, letter-spaced, in warm grey or violet. Numbers in the comparison table use tabular figures so columns align.

Shape language: generous corner radii (cards around 20–28px, buttons fully pill-shaped, phone frames around 40px), soft diffuse shadows only under floating cards and the phone, thin sand-coloured hairlines instead of heavy borders, and wide side margins with a maximum content width near 1280px.

## §2 Announcement bar and header

At the very top sits a slim announcement bar on the deeper cream background: one centred sentence in small type, "Spend-and-Save now pays 7% yearly interest to Plus members. Learn more", with "Learn more" as an underlined violet link to a placeholder. The bar is dismissible in spirit only; do not add a working close button unless it simply hides the bar.

Below it, a sticky header on warm paper. On the left, the Novera wordmark in near-black plum, lowercase, bold, with a small orchid dot over the final letter. In the centre-left, two pill tabs, "Personal" and "Business", inside a sand-coloured track; the active tab is a deep violet pill with cream text, the inactive tab is plain text. On the right: "Help" and "Sign in" as quiet text links, then a violet pill button "Join Novera". On narrow screens the tabs and right links collapse behind a round burger button at the top right; the wordmark stays left and a compact "Join" pill may remain visible.

Hovering or focusing "Personal" or "Business" on desktop opens a mega-menu panel that drops from the header across the content width. The Personal panel has a short intro line, "Novera is the digital bank built for people who want more from life", then two columns. The first column, "Explore products and services", lists six items with a bold title and one-line description: Transfers ("Get 20 free transfers to any bank, every month"), Borrowing ("Access loans and overdrafts when you need them"), Savings ("Save with plans earning up to 14% per year"), Novera Plus ("Unlock cashback, discounts, and priority support"), Novera Card ("Order a physical or virtual card for safe payments"), and Investments ("Invest in global stocks from as little as 15,000 credits"). The second column, "Payments", is a simple list: Airtime, Betting, Cardless payments, Electricity, Gift cards, Internet, Transport, TV. The Business panel mirrors this structure with its own intro, "Novera Business is the all-in-one money manager for growing companies", and items for a card terminal, a business API, payroll, a merchant suite, team banking, and expense accounts, plus grouped payment, collection, reward, and credit links. Panels fade and rise in when opened (see motion table); only one panel is open at a time, and pressing Escape closes it.

## §3 Staged hero

The hero occupies the first viewport on the deeper cream background and plays a short staged introduction on first visit. Sequence: the oversized Novera wordmark letters rise into place one after another near the centre of the screen; the wordmark then shrinks and settles toward its header position while a large rounded video panel scales up beneath it; finally the headline block, supporting copy, download button, and trust row fade and translate into place, and the header becomes fully visible. Returning visitors and reduced-motion users skip straight to the settled state.

Settled hero layout: centred text column. A small eyebrow label reads "The digital bank built for everyday life". The main headline, in the rounded display face across two lines, reads "More from your money, more for your life". Beneath it, one supporting sentence: "Send money fast, spend with confidence, and save automatically with Novera." Then a violet pill button "Download Novera" and, below it, a trust row of three short items separated by dots: "Rated 4.7 stars on the app stores", "Over 6 million customers", "Fully licensed and deposits insured". Behind or below the text, a wide rounded video placeholder panel shows a labelled placeholder box, "[Placeholder video: friends laughing while splitting a dinner bill by phone]", with a small round play/pause toggle button in its corner that swaps its icon and aria-label between "Pause video" and "Play video". The panel has soft corners and a gentle shadow; on mobile it becomes taller and narrower, cropping the placeholder rather than shrinking the text.

## §4 Trust marquee

Directly under the hero, a full-width marquee strip on warm paper with hairline sand borders top and bottom. A single row of short trust phrases scrolls continuously and seamlessly in a loop, separated by small orchid dots: "Join over 6 million customers", "Fully licensed", "Deposits insured", "Rated 4.7 stars", "Awarded Inclusive Financial Product 2025", "Free instant notifications". The row is duplicated enough times that no gap ever shows, it does not pause on hover, it is not draggable, and it has no arrows or pagination. Text is medium weight, near-black plum, around 18–20px. Under reduced motion the strip becomes a static centred row that wraps.

## §5 Floating images and growing headline

A tall scroll section on warm paper. In the centre, a large headline, "6 million customers and counting", starts at roughly half scale and grows smoothly to full size as the visitor scrolls through the section, driven directly by scroll position. Around it, six to eight small rounded placeholder image cards float at varied offsets and slight rotations: "[Placeholder: market vendor smiling at a payment confirmation]", "[Placeholder: student saving toward a laptop]", "[Placeholder: delivery rider checking balance]", "[Placeholder: couple planning a trip]", "[Placeholder: tailor receiving a transfer]", "[Placeholder: grandmother video-calling family]". Each card scales up from slightly small to full size the first time it enters the viewport. On mobile the cards tuck closer to the edges and the headline starts at a larger fraction of its final size so it never feels lost. The section has generous vertical padding so the growth has room to breathe.

## §6 Dark phone slider: send, spend, save

A full-width dark band in near-black plum with cream text, containing an auto-advancing three-slide showcase. Layout on desktop: text content on the left half, a large phone frame on the right half, and a soft photographic placeholder background wash behind the phone that crossfades per slide. Each slide pairs a one-word headline, one sentence, and a pill button:

- "Send" — "Send money fast, schedule payments, and get 20 free transfers every month." Button: "Send money".
- "Spend" — "Scan to pay, get a physical or virtual debit card, and earn Novera Coins as you spend." Button: "Get started".
- "Save" — "Save automatically with Spend-and-Save, set savings goals, and earn up to 14% interest." Button: "Start saving".

The phone frame shows a labelled placeholder video area per slide, for example "[Placeholder video: phone screen sending money in two taps]". Slides advance automatically when each slide's placeholder video would end; in this build, advance on a timer matched to a short clip and loop back to the first slide after the last. Under the text, three navigation dots act as buttons; the active dot carries a thin circular progress ring in orchid that fills as the slide plays, and clicking a dot jumps to that slide and restarts its progress. Text, phone content, and background wash crossfade together per change. The slider only starts when it scrolls into view. On mobile the phone stacks above the text, centred, at about 70% of the viewport width, with dots beneath the text.

## §7 Premium, products, and bill payments

First, a premium section on warm paper headed "Unlock rewards with Novera Plus", with a violet "Explore Plus" button. Three benefit cards in a row on sand fills with rounded corners and a small orchid icon placeholder each: "Earn cashback on bills, and access exclusive rewards", "Get higher savings rates, budgeting, and more features", "Enjoy discounts and perks from popular brands". Below them, a row of three wider product cards, each with a title, one line, and a text link: "Spend above your balance with a Novera Overdraft" ("Explore overdrafts"), "Invest in global stocks from as little as 15,000 credits" ("Explore investments"), and "Get insights to make better money decisions" ("Upgrade to Plus"). Cards lift very slightly on hover; the exact hover timing is not recorded, so keep it subtle.

Next, a key-features area headed "Pay bills with less stress", pairing a fading visual panel with synchronised text. On desktop the section is scroll-driven: as the visitor scrolls through an extended sticky stage, the visual and text fade from one feature to the next, with previous/next arrow buttons also available. The three features are: "Airtime" — "Buy airtime and internet data from any mobile network"; "Electricity" — "Recharge your prepaid meter instantly from all major electricity companies"; "Gift cards" — "Buy gift cards to pay subscriptions and shop around the world". Each visual is a labelled placeholder box. On mobile the sticky scroll behaviour is dropped and the features become a simple stacked list or a swipeable fade carousel with arrows; content must never be hidden behind scroll position on small screens.

## §8 Comparison table

A section on the deeper cream headed "Switch to more rewarding banking", containing a three-column comparison table: a feature column, a highlighted "Novera" column in deep violet with cream text and rounded top corners, and an "Other banks" column in muted warm grey. Rows, with fictional values:

- Alerts: "Free instant notifications" versus "Charge for text alerts".
- Annual savings rates: "Up to 14%" versus "Up to 4%".
- Bill payment fees: "Free" versus "Up to 80 credits per bill".
- Card delivery: "Yes" versus "Not always".
- Card maintenance fees: "Free" versus "Up to 40 credits per quarter".
- Instant reversals: "Yes" versus "—".
- Maintenance fees: "None" versus "Yes".
- Transfer fees: "20 free transfers every month" versus "Up to 40 credits plus tax".

Rows are separated by sand hairlines, the Novera column reads bold and confident, and check-style "Yes" answers may carry a small orchid tick. On mobile the table keeps all three columns but tightens padding and type; it must not scroll horizontally.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured styles, then script literals. Anything not observed is marked "not recorded" and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| First load | Hero wordmark letters | Letters rise into place in stagger | 800ms each | Ease per keyframe; delays stagger across letters |
| First load, after letters | Hero wordmark block | Shrinks and settles toward header position | 800ms | Ease |
| First load, staged | Hero intro text block | Fades in and translates up into place | 800ms | cubic-bezier(0.4, 0, 0.2, 1) |
| First load, staged | Hero media panel | Scales/transforms into final size | 800ms | Ease |
| First load, staged | Header logo wrapper | Margin and visibility settle as header appears | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| First load sequence | Whole hero staging | Timed steps between logo, intro, second step, completion | 500ms, then 300ms, then 1400ms, then 1000ms waits | Script-literal waits between class changes |
| Scroll | Announcement bar / header top | Padding, opacity, background settle when header state changes | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Personal–Business tabs | Background colour change on pill tabs | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Header links and logo mark | Colour change | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Open | Mega-menu panel content | Fades in rising 8px | 300ms after 200ms delay | Measured style; fill forwards |
| Open | Small dropdown panels | Fades in rising 24px | 500ms after 100ms delay | Measured style; fill forwards |
| Continuous | Trust marquee | Seamless horizontal loop, duplicated items, no pause on hover | not recorded | Auto-scroll speed literal 0.8; do not convert to ms |
| Scroll | Growing headline | Scale grows with scroll progress from about 0.5 to 1 on desktop, 0.8 to 1 on mobile | not recorded | Directly scroll-linked, no timed duration |
| Enter viewport | Floating image cards | Scale up to full size once, at half visibility | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Slide change | Phone slider text and button | Opacity and visibility crossfade | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Slide change | Phone slider background wash | Opacity and visibility crossfade | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Slide change | Phone frame content | Opacity and visibility crossfade | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Playing | Active slider dot progress ring | Stroke offset updates continuously | 100ms per step | Linear |
| Scroll / arrows | Key-features visual and text | Fade between features | 600ms | cubic-bezier(0.25, 1, 0.5, 1); script speed literal 600 |
| Hover | Footer wordmark letters | Letter rolls up to reveal a duplicate beneath | 650ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Click | Burger button | Background and icon state change | 500ms background, 300ms icon parts | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Product and benefit cards | Slight lift | not recorded | Keep subtle; no measured value |
| Hover | Primary buttons | Background shade change | not recorded | Keep subtle; no measured value |

## §9 App call to action and footer

A closing call-to-action section on warm paper headed "Download the app", with one sentence: "Join the millions of people who use Novera to spend, save, borrow, and get more from their money every day." Two store-badge placeholder boxes sit side by side, labelled "[Placeholder badge: Download on the app store]" and "[Placeholder badge: Get it on the other store]", plus a square placeholder box for a QR code labelled "[Placeholder: QR code to download]". A phone placeholder image may stand beside the text on desktop.

The footer is near-black plum with cream and warm-grey text. Top area: the oversized Novera wordmark spanning the width, each letter rolling on hover as described in the motion table. Below, five link columns: "Personal banking" (Explore personal, Loan app, Investments, Novera Card, Novera Plus, Savings, Transfers), "Business banking" (Explore business, Card terminal, Business API, Payroll, Merchant suite, Team banking, Business registration), "Help" (Contact us, FAQs, Help centre, Scam awareness, Security, Self help), "Company" (About us, Blog, Careers, Press), and "Transparency" (Cookie policy, Disclaimers, Privacy policy, Terms and conditions, Vulnerability disclosure, Whistleblowing policy). A social row lists Facebook, Instagram, LinkedIn, Medium, X, and YouTube as text links to `.example` placeholders. Contact block: "Email us" with `hello@novera.example`, and "Visit us" with two fictional addresses, "Harbour House, 12 Lantern Street, Northgate" and "4-6 Market Avenue, Old Town". A final small-print paragraph states that Novera is a fictional example bank, licensed in imagination only, with deposits insured by nobody in particular; keep it clearly fictional and reassuring in tone. A persistent violet "Join Novera" pill may appear at the bottom of the mobile viewport after scrolling past the hero.

## Responsive

Breakpoints follow the measured structure: a small breakpoint near 580px, tablet near 768px, desktop near 1024px, and wider refinements near 1280px and above that mostly widen margins and headline sizes. The layout was verified in rendered form at a desktop width of 1440px and a mobile width of 390px; intermediate widths were not individually verified, so interpolate sensibly between those two states rather than inventing new layouts. At desktop, content sits in a centred column near 1280px with multi-column cards, side-by-side phone slider, and the full mega-menu. At mobile, everything stacks in one column: header collapses to wordmark, join pill, and burger; hero text centres above a taller video panel; floating cards tuck to the edges; the phone slider stacks phone over text; benefit and product cards stack; the comparison table tightens but keeps three columns; footer columns wrap two per row, then one. Touch targets stay at least 44px, and no horizontal scrolling occurs at 390px.

## What does not exist

There is no real account opening flow, no login form, no balance dashboard, no transfer form, and no working card ordering. There is no pricing page, no blog index, and no article content beyond footer link labels. There is no cookie or consent banner, no chat bubble, no newsletter signup, no search box, and no language switcher. There are no real photographs, real videos, real store badges, or real QR codes — only labelled placeholder boxes. There are no testimonials with named customers, no press logos, and no partner logo wall beyond the text marquee. Nothing on the page collects personal data.

## Build

Build a single static page with semantic landmarks: header, main with one section per numbered part above, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; do not introduce extra hues. Implement the hero staging with timed class changes matching the waits in the motion table, skipped entirely for reduced-motion and returning-visitor states. Implement the marquee as a duplicated list translated in a seamless loop. Drive the growing headline and floating cards from scroll position and viewport entry respectively. Build the phone slider as three synchronised layers (text, phone content, background wash) with dot buttons and a progress ring, auto-advancing and looping, starting only when visible. Build the key-features fade with scroll-driven steps on desktop and arrows plus stacking on mobile. Keep all copy exactly as fictionalised in this specification, all links on `.example` placeholders, and all media as labelled placeholder boxes with descriptive captions and appropriate alt-style text.

## Verify

Check the finished page against this list: the seven palette colours and no others; hero staging plays once and settles into centred headline, button, trust row, and video placeholder with a working play/pause toggle; reduced-motion shows the settled hero immediately with a static marquee; the marquee loops without gaps and never pauses on hover; the growing headline scales with scroll and floating cards settle at full size; the dark phone slider cycles send, spend, save with crossfades, a filling progress ring, and clickable dots; premium and product cards match the fictional copy; bill-payment features fade in sync on desktop and remain fully readable on mobile; the comparison table shows the violet highlighted column with all eight rows and no horizontal scroll at 390px; the footer wordmark letters roll on hover, all links point to `.example` placeholders, and the contact email uses an `.example` domain; keyboard focus is visible everywhere and Escape closes the mega-menu; no cookie banner, modal, chat widget, real brand name, real address, or real statistic appears anywhere on the page.
