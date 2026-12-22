---
title: Tamasha Pay
sourceUrl: https://nyatwa.com/
siteType: Landing Page
author: tole
tags: fintech, mobile money, wallet, virtual card, playful
---

# Tamasha Pay

## Role

You are a senior front-end engineer and motion designer rebuilding a playful consumer-fintech landing page as a single self-contained page. Work only from this specification. Every brand, person, handle, balance, price and sentence below is fictional and must stay fictional; do not substitute any real company, real currency code, real payment network or real app-store identity. Media are labelled placeholder boxes, never hotlinked photographs and never copied artwork.

## Goal

Produce one long, scroll-driven marketing page for a fictional mobile-money wallet app. The page sells ease and delight: a violet hero with an oversized condensed display headline and a phone mockup, then a sequence of full-height feature chapters — funding a wallet, sending money, requesting money, airtime top-up, a virtual dollar card told in four beats, and a referral reward — closing with a download call to action and a compact footer. Each chapter pairs a giant letter-spaced display heading with a small phone-screen card and one short paragraph. Motion is the product: headings reveal letter by letter, phone cards drift and tilt on scroll, marquees of repeated headline text slide behind the chapters, and small floating chips orbit the phone. The result must feel bouncy, rounded, saturated and confident, never corporate or minimal-grey.

## Rules

- One page only. Navigation items are in-page anchors or inert labels; do not build separate company, FAQ, terms or privacy pages, and do not link to any real external site. Any unavoidable placeholder link uses a `.example` address such as `https://tamasha-pay.example/app`.
- No consent banner or bar, newsletter modal, chat widget, age gate or pop-up of any kind.
- No real logos, no real store badges drawn from memory, no real card-network marks. Store buttons are plain rounded rectangles labelled with fictional text.
- Use only the seven measured hex values in §1. White is described as white without a hex value. Do not invent additional brand colours; tints are made with opacity over the listed colours.
- Type is described by character only. Do not name or load a proprietary typeface; pick freely available faces that match the described character, or system stacks shaped with weight, tracking and transform.
- Every image, avatar, illustration and phone screen is a labelled placeholder box with a short caption inside it, e.g. `[ phone: wallet balance ]`. Placeholder boxes keep the exact aspect ratios and corner radii specified so layout and motion read correctly without artwork.
- Balances, amounts and handles are the fictional values given here. Do not add real-looking account numbers, phone numbers or card numbers; masked dots only.
- Respect `prefers-reduced-motion`: when set, disable marquees, parallax, letter staggers and looping drift, and show all content in its final state immediately.
- All interactive elements are real buttons or anchors with visible focus rings in the primary violet, and every chapter heading is a real heading element in document order.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Primary violet `#6246EA` — hero field, primary buttons, chapter heading accents, focus rings, the dominant brand colour.
- Deep violet `#453D90` — gradients deepening from the primary, footer field, shadow tint under phone cards.
- Pale mint `#CCFFFC` — airtime and request chapter fields, chip fills, highlight strokes on dark.
- Dark teal `#00322F` — text on mint, deep chapter field behind the virtual-card sequence, footer text accents.
- Amber `#F9A11E` — referral chapter field, reward chips, small celebratory accents; use sparingly so it stays a surprise.
- Lavender-white `#F6F5FA` — page background between chapters, card fills on coloured fields.
- Ink `#1F1F1F` — body text on light fields, phone-screen text, hairline borders at low opacity.

White appears as plain white for phone screens, button text on violet and card surfaces; it carries no hex in this spec. Colour blocking is flat and full-bleed: each chapter owns one saturated field colour edge to edge, with no gradients except a soft violet-to-deep-violet blend in the hero and footer, and no drop shadows except a large soft violet-tinted shadow under floating phone cards.

Type character, three voices:

- Display voice: a heavy, slightly condensed, rounded grotesque with tight apertures and a friendly, poster-like weight, always uppercase, line-height around 0.85–1.0, letter-spacing slightly negative at hero size and widely positive (letters spaced far apart, almost one word per line width) in chapter headings. This is the voice of the hero and every chapter title.
- UI voice: a clean humanist sans with open apertures for navigation, buttons, phone-screen labels and small caps eyebrows; medium weight for labels, semibold for amounts.
- Body voice: the same humanist sans at regular weight, 1.5 line-height, short paragraphs of two to three lines maximum, left-aligned on desktop and centred only inside the download finale.

Scale is fluid and rem-based off a viewport-scaled root: the root font-size is about 0.66vw on desktop (roughly 9.5px at 1440px wide), about 2.56vw on small screens (roughly 10px at 390px wide), and capped by a gentler 0.36vw above 1920px. In practice: hero display type lands near 90–140px on desktop, chapter display headings near 9.6rem (about 91px at 1440px), section card titles near 4.8rem, body copy 1.4–1.6rem (about 13–15px), eyebrows and phone labels 1.1–1.7rem. Because the root scales with width, the whole composition grows and shrinks proportionally like a poster; do not replace this with fixed pixel sizes that break the proportion at 1024px or 1920px.

Corner radii are generous everywhere: phone cards and chapter cards about 1.18rem, large panels about 1.76rem, pills and buttons fully rounded (radius larger than half the height), avatars and icon chips perfect circles. Nothing on the page has a square corner except the full-bleed chapter fields themselves.

## Header and navigation

A slim fixed header sits over the hero, transparent at the top and gaining a lavender-white background with a hairline bottom border once the visitor scrolls past the hero. Left: a circular violet logo placeholder labelled `[ logo ]` beside the wordmark "Tamasha Pay" in semibold UI type. Centre or right: uppercase nav labels HOME, FEATURES, COMPANY, AMBASSADOR PROGRAMME, each about 1.4rem with wide tracking, ink on light and white over the violet hero. A small "Coming Soon." tag sits beside the ambassador item in amber. Rightmost: a pill button "GET THE APP" in primary violet with white text on light, inverted to white with violet text over the hero. On small screens the nav collapses to logo, the app button, and a circular menu button; opening it shows a full-screen violet overlay with the same labels stacked at display size, plus FAQs, TERMS OF USE, PRIVACY POLICY, GET IN TOUCH and SOCIALS as secondary rows, each row separated by a hairline at low white opacity. The overlay closes with the same circular button, now showing a close glyph. Footer-style links live only inside this overlay and the page footer; they are inert labels, not routes.

## Hero — move money, loudly

The hero fills the first viewport on a primary-violet field that deepens toward deep violet at the bottom edge. Behind everything, a very large, low-opacity white display word repeats the product promise in outline or 8%-opacity fill, cropped by the viewport edges. Centre-left, the headline stacks in three lines of display type: "MOVE MONEY" / "LIKE NEVER" / "BEFORE", white, uppercase, line-height about 0.9, each line revealing with a masked rise (see §8A). Under it, one body paragraph in white at 80% opacity: "Send and receive money, pay bills, and top up your day — all from the palm of your hand." Then a white pill button "Get the App" with violet text and a small arrow glyph, and beside it a ghost pill "See how it works" with a white hairline border that scrolls to the funding chapter.

Right of the copy, a tall phone placeholder (aspect about 9:19, radius about 3.6rem, white screen, soft deep-violet shadow) tilted a few degrees, showing a wallet home screen: greeting line "Wallet Balance", a large fictional amount "2,480.50 credits", and two pill actions "Fund Wallet" (violet) and "Withdraw" (lavender-white). Around the phone float three small chips on white cards with circular icon placeholders: "Mobile Money — deposit with your number", "Debit Card — deposit with a card", and a round avatar cluster labelled "+7k joined this week". Chips drift gently on a slow loop and parallax at different rates on scroll. A thin scroll hint — a small mouse outline or downward chevron with the label "Scroll" — sits centred at the hero's bottom edge and fades out after the first scroll.

## Chapter 1 — Fund your wallet your way

Lavender-white field. The chapter heading is the spaced display line "FUND YOUR WALLET YOUR WAY", letters tracked far apart so the line spans nearly the full width, ink coloured, centred, positioned in the upper third; a duplicate of the same line in primary violet at low opacity slides slowly behind it as a marquee (see §8A). Below, a centred phone card (white, radius 1.76rem) repeats the wallet screen: "Wallet Balance", "2,480.50 credits", "Fund Wallet" and "Withdraw" pills. Two option rows flank or sit under the phone: "Mobile Money — deposit using your mobile number" and "Debit Card — deposit using other cards", each row a white pill card with a circular icon placeholder. One paragraph under the composition: "Whether you are a mobile-money regular or a debit-card loyalist, funding your wallet takes a few taps and no queue." The phone rises and settles as the chapter enters; the option rows stagger in from alternating sides.

## Chapter 2 — Send money with ease

Pale-mint field with dark-teal text. Spaced display heading "SEND MONEY WITH EASE" in dark teal, with the mint-on-teal marquee duplicate behind. The phone card shows a send screen: title "Send Money", subtitle "Send money to your friends", and three contact rows with circular avatar placeholders and fictional handles `@zuri.k`, `@tembo.m` and `@nala.p`, each row ending in a small violet "Send" pill. Floating beside the phone, two amount chips read "−120 credits" and "−45 credits" as if payments just left. Paragraph: "Skip the old-school errands. Send money to anyone, anywhere in the country, with a few taps and a little sparkle." Contact rows slide in staggered; the amount chips pop with a slight overshoot when the chapter becomes active.

## Chapter 3 — Get paid for anything

Lavender-white field, ink text, violet accents. Spaced heading "GET PAID FOR ANYTHING". Phone card shows a request screen: title "Request Money", subtitle "Ask a friend for a tip", a large amount field placeholder showing "0 credits" with a numeric keypad grid of pale circular keys beneath it, and a full-width violet pill "Request". A small speech-bubble chip floats off the phone's shoulder: "Pizza split? Request it." Paragraph: "Splitting a pizza bill or chasing a work reimbursement, requesting money is a breeze — polite, instant, and tracked." The keypad keys ripple in sequence on entry; the speech bubble bobs on the same slow drift loop as the hero chips.

## Chapter 4 — Stay fly with airtime top-up

Deep-teal field, pale-mint and white text — the first dark chapter, placed for rhythm. Spaced heading "STAY FLY WITH AIRTIME TOP-UP" in pale mint. Phone card shows a top-up screen: title "Airtime Top Up", subtitle "Never run out of airtime", a row of four amount pills (50, 100, 250, 500 credits) with the 100 pill selected in amber, and a violet "Top Up" pill. Signal-bar and lightning icon placeholders in mint circles float around the phone. Paragraph in white at 85% opacity: "Keep your phone buzzing and your social life alive with effortless airtime top-ups and bill payments." Selected pill pulses once on entry; floating icons drift with parallax.

## Chapter 5 — Virtual dollar card, in four beats

The longest chapter, on a deep-violet field, told as four stacked beats that share one sticky phone. The phone stays pinned centre-stage while four text beats scroll past, and its screen cross-fades to match each beat. Beat headings use the spaced display voice at a slightly smaller size, white, each with a short paragraph:

1. "A CARD FOR ALL YOUR CARTS" — "A virtual dollar card for shopping online anywhere cards are accepted. One tap and you are ready to check out." Phone screen: a violet card placeholder with masked dots, a fictional holder name "A. EXAMPLE", and the label "Virtual Card".
2. "FUND YOUR FUN, SEAMLESSLY" — "Fund your card directly from your wallet. Do not leave those items sitting in the cart." Phone screen: amount chips "−2,000" and "−6,500" moving from wallet to card, shown as fictional credit amounts with arrow glyphs.
3. "WITHDRAW FROM YOUR CARD" — "Cash in on convenience: move card funds back to your wallet in a snap." Phone screen: the same chips reversed, card balance lower, wallet balance higher.
4. "YOUR CARD CAN GET COOLER" — "Need extra control? Freeze your card in a few taps and stop every transaction instantly." Phone screen: the card placeholder desaturated with a large snowflake icon placeholder and a "Frozen" pill; a toggle switch in the on position.

On small screens the sticky behaviour is dropped: the four beats stack as four ordinary blocks, each with its own phone card above its heading. A progress row of four dots under the sticky phone fills in violet-white as beats advance. This chapter must never show a real card number, expiry or security code — masked dots and fictional labels only.

## Chapter 6 — Referral and win

Amber field with ink text — the celebratory chapter. Spaced heading "EARN SOME DOUGH" in ink, marquee duplicate in white at low opacity. Phone card shows the wallet screen again with a referral banner: "Referral & Win — refer a friend and get amazing rewards", a dashed-border code box labelled `[ your invite code ]`, and a violet "Share Invite" pill. Confetti-like placeholder dots and stars in violet, mint and white scatter around the phone at low density; they are flat shapes, not an image. Paragraph: "Tell your friends how good this is and get rewarded for being a financial influencer extraordinaire." The code box has a copy button; pressing it swaps its label to "Copied" for two seconds (timing in §8A) without touching any real clipboard data beyond the fictional code text.

## Download finale and footer

The finale returns to the primary-violet field and mirrors the hero so the page bookends itself: spaced eyebrow "DOWNLOAD THE APP", then the hero headline again at display size, "MOVE MONEY LIKE NEVER BEFORE", centred, white, with the same supporting paragraph and a white "Get the App" pill. Two store placeholder buttons sit under it — dark rounded rectangles labelled `[ store badge: phone ]` and `[ store badge: tablet ]` as inert placeholders, never real badge artwork. The phone mockup reappears smaller, centred below the copy, half-cropped by the footer's top edge.

Footer on deep violet: logo placeholder and wordmark left; columns of inert labels — HOME, FEATURES, COMPANY, AMBASSADOR PROGRAMME (with its "Coming Soon." tag), FAQs, TERMS OF USE, PRIVACY POLICY, GET IN TOUCH; a SOCIALS row of four circular icon placeholders; and a bottom hairline row with a fictional copyright line "© Tamasha Pay — a fictional demo" and the `.example` address `hello@tamasha-pay.example`. Footer text is white at 75% opacity, headings white at full opacity, all at 1.2–1.4rem.

## §8A Motion Table

Motion is scroll-driven and letter-driven. Durations below are the measured values to implement; where a behaviour was not measurable it is marked "not recorded" and must be implemented conservatively (short, eased, interruptible) rather than invented as a precise figure. Consent, loader, preloader, spinner, skeleton and progress artifacts are excluded from this table and from any motion count; none of them are to be built. Zero-duration state flips are not motion.

| # | Trigger | Element | Effect | Duration | Easing |
|---|---------|---------|--------|----------|--------|
| 1 | Page load | Whole app shell | Opacity fade-in from 0 | 500ms | ease-in |
| 2 | Page load | Hero headline lines | Masked rise, line by line, slight stagger | 1000–1500ms per line | power1.inOut character (smooth accelerate–decelerate) |
| 3 | Page load | Hero phone | Rise with a few degrees of tilt settling to rest | 1500ms | power1.inOut character |
| 4 | Loop | Hero floating chips | Gentle vertical bob, offset phases per chip | 5000–6000ms per cycle | sine-like in-out |
| 5 | Scroll | Chapter headings | Letters reveal in sequence, spaced line assembles | 600ms per letter group | power1.inOut character |
| 6 | Scroll (continuous) | Marquee duplicate headings | Slow horizontal slide behind each chapter heading, wrapping | 35000–40000ms per loop | linear |
| 7 | Scroll | Phone cards entering a chapter | Rise 40–80px and fade, settling without bounce | 1000ms | power1.inOut character |
| 8 | Scroll | Option / contact / keypad rows | Staggered slide-and-fade from alternating sides | 500–600ms each | ease-in-out |
| 9 | Chapter active | Amount chips | Scale pop from 0.8 with slight overshoot to 1 | 450–650ms | back-out character |
| 10 | Hover / focus | Buttons, nav labels, pills | Colour, border and fill transitions; arrow glyph nudges | 200ms | ease-in-out |
| 11 | Hover | Phone cards and option rows | Lift a few pixels, shadow deepens | 500ms | ease-in-out |
| 12 | Scroll (sticky) | Virtual-card phone screen | Cross-fade between the four beat screens, dots advance | 500ms cross-fade | ease-in-out |
| 13 | Toggle | Freeze switch | Knob slides, card desaturates | 200ms knob; 500ms desaturation | ease-in-out |
| 14 | Click | Copy invite button | Label swaps to "Copied", reverts after a pause | 200ms swap; 2000ms hold | ease-in-out |
| 15 | Menu open/close | Mobile overlay | Full-screen violet panel fades/slides, links stagger | not recorded | ease-in-out character |
| 16 | Scroll | Parallax chips and icons | Translate at 0.2–0.5× scroll rate, per-element depth | continuous | linear with scroll |
| 17 | First scroll | Scroll hint | Fades out and stops animating | 500ms | ease-in |
| 18 | Long loops | Background display word, confetti dots | Very slow drift / rotation | 65000–115000ms per cycle | linear |

Implementation notes: prefer transform and opacity only; never animate layout properties in scroll handlers. Letter reveals split text into spans but keep the full heading readable by assistive technology via an aria-label on the heading and aria-hidden on the split spans. Marquees duplicate their text node and translate −50% for a seamless wrap. All scroll triggers fire once per chapter entry except parallax and marquees, which are continuous. If a value above conflicts with observed behaviour at build time, the table wins; do not add extra decorative animations beyond this table.

## Responsive

Two layout regimes with a single hard breakpoint. Above 759px: the desktop composition — fixed header with inline nav, hero copy left and phone right, chapter headings as single spaced lines spanning the width, phone cards centred with flanking chips, and the virtual-card chapter using its sticky phone. At 759px and below: the mobile composition — collapsed header with overlay menu, hero copy centred above a centred phone, chapter headings wrapping to two or three centred lines at about 8.4rem, chips tucked closer to the phone or hidden where they would collide, option rows stacked full-width, and the virtual-card beats un-sticked into four stacked blocks. A narrow tablet band between 760px and 1024px keeps the desktop layout with reduced side padding; nothing else changes there. The fluid root font-size (about 0.66vw desktop, 2.56vw mobile, 0.36vw above 1920px) keeps proportions poster-like at every width; verify at 390×844, 768×1024, 1440×900 and 1920×1080 that no heading overflows, no chip covers body copy, and the sticky phone never overlaps its beat text. Honest limits: exact chip coordinates at intermediate widths and the overlay menu's precise timing were not recorded; place chips by the relationships described (orbiting the phone, clear of text) and keep menu motion short and eased.

## What does not exist

- No real account, login, sign-up form, balance lookup or transaction history; every amount is fictional display text.
- No separate pages for company, FAQs, terms, privacy or ambassador programme — those words appear only as inert nav/footer labels.
- No pricing table, blog, testimonial carousel, partner logo wall, map, or contact form.
- No consent banner or dialog, newsletter capture, chat bubble or notification prompt.
- No video, audio, canvas game or 3D scene; all motion is DOM transform/opacity as tabled in §8A.
- No real store badges, card-network marks, flags, currency symbols tied to a real country, or photographs of people.
- No dark-mode toggle; the chapter colour rhythm is the theme.

## Build

Build a single page with semantic landmarks: header, main with one section per chapter, footer. Use CSS custom properties for the seven palette values and the fluid root font-size, with the 759px breakpoint switching layout regimes. Phone mockups are nested placeholder boxes: outer rounded rectangle, inner screen, labelled regions for balance, actions and rows, so the composition reads without artwork. Implement motion with an intersection-observer for chapter entries, a scroll listener (throttled by requestAnimationFrame) for parallax and the sticky-card beat detection, and CSS transitions/keyframes for the tabled durations; a small animation library is acceptable if it reproduces the easing character, but no library is required. Keep total JavaScript modest and dependency-light. Every button must do something visible: scroll to a chapter, toggle the freeze state, copy the fictional invite code label, or open/close the menu. Inert footer labels are spans, not dead links.

## Verify

- Palette audit: search the built files; only the seven hex values from §1 appear, and no real brand, country, currency code, network mark or store name appears anywhere.
- Placeholder audit: every image-like region is a labelled placeholder box; no external image, font or script is hotlinked; placeholder links use `.example` only.
- Motion audit: each §8A row is present with its duration and easing character; no spinner, skeleton, loader or consent element exists; reduced-motion mode shows final states with no marquee or parallax.
- Layout audit at 390×844, 768×1024, 1440×900 and 1920×1080: no horizontal scroll, no heading overflow, chips clear of text, sticky phone behaves on desktop and stacks on mobile, footer columns collapse cleanly.
- Interaction audit: menu opens and closes, freeze toggle desaturates the card, copy button flips and reverts, header gains its background after the hero, focus rings are visible on every interactive element, and heading order is logical with split-letter headings still announced correctly.
