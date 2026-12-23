---
title: Velmora — Credit Powered by What You Own
sourceUrl: https://www.yendo.com/
siteType: Tech & SaaS
author: tole
tags: fintech, credit-card, landing-page, scroll-motion, faq
---

# Velmora — Credit Powered by What You Own

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page fintech marketing site for a fictional secured-credit company called Velmora. The page sells one idea with unusual clarity: the things a person already owns — a car, a home, steady everyday spending — can unlock a real credit card even when a conventional credit score says no. Everything on the page serves that argument in a fixed order: promise, proof, products, process, benefits, people, phone, questions, final invitation. Build it as a polished, production-feeling marketing page, not a dashboard and not an application form. There is no working account system behind it; every call to action is a front-end destination that can point at a placeholder route, and every number, name, testimonial, and legal line in this specification is invented for the rebuild.

## Goal

Recreate the structure, visual rhythm, and measured motion of the reference homepage with entirely fictional branding and copy. A visitor should understand within the first viewport that Velmora offers cards backed by a vehicle, by home fixtures, or by everyday rewards behaviour; that checking an offer is quick and does not affect a credit score; and that limits, cashback, and speed of access are the three headline rewards. Scrolling should feel choreographed rather than static: the hero shell changes shape as scrolling begins, the navigation solidifies, product cards stack and settle, a three-step process pins and cross-fades, testimonial tiles expand and contract, and a mobile call-to-action bar appears once the hero is gone. The finished page must read as warm, cream, editorial fintech — closer to a printed annual report than to a neon banking app — with deep navy and burnt orange used sparingly as punctuation.

## Rules

- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, borders, focus rings, and placeholder boxes; derive tints by layering opacity over those colours instead.
- Do not name or load any proprietary typeface. Describe and implement type by character only: a soft editorial serif for display headings, a humanist sans for body copy, and a condensed sans for eyebrows, labels, and statistics.
- All media is a labelled placeholder box. Card artwork, phone screens, portraits, press logos, video posters, and app badges are drawn as bordered rectangles with a centred caption such as `[Placeholder: vehicle card artwork]`. Never hotlink, embed, or imitate real photography, real logos, or real card-network marks.
- Every person, product, price, limit, rating, download count, and quotation is fictional. Contact addresses use the `.example` suffix only, for example `hello@velmora.example`. Never use a real domain for links or email.
- Never build a cookie banner, consent dialog, privacy-preferences panel, or marketing pop-up of any kind. The page begins at the navigation and ends at the footer.
- Motion timings come from the measured evidence in §8A. Where a behaviour is marked "not recorded", implement it without a specified duration claim — either leave it static or use a plainly labelled generic ease — and never invent a millisecond figure for it.
- Respect `prefers-reduced-motion`: marquee loops stop, pinned sequences become ordinary stacked sections, and cross-fades become instant state changes.
- Keep one primary call to action wording, "Check your offer", repeated at every conversion point, always paired with the reassurance line that checking does not affect a credit score.
- The page is a single scrolling document. Dropdown panels, the mobile menu, and the FAQ accordion are the only overlays or disclosures; there are no modals, drawers, carts, or multi-step forms.

# Replica Specification

## §1 Palette and type

The palette is warm cream paper, near-black ink, deep midnight navy, and a single burnt-orange accent, supported by sand, graphite, and a pale aqua used only for small highlights. Measured values, and the only seven permitted in the build:

- Cream paper `#fbf7f0` — page background, hero shell, light section grounds.
- Ink `#141414` — headings, body text, dark buttons, footer ground.
- Midnight navy `#0a0a2d` — deep feature panels, card artwork fields, final call-to-action ground.
- Burnt orange `#fa652c` — primary accent, eyebrow markers, active states, small rules and arrows. Use it like punctuation, never as a large background wash except on one small badge.
- Warm sand `#f1ebe3` — secondary section ground, card wells, accordion rows, placeholder fills.
- Graphite `#4a4645` — secondary text, captions, legal copy, muted labels on cream.
- Pale aqua `#99e7ec` — rare highlight: a rating chip, a progress fill, a small icon disc. If in doubt, leave it out.

Type character. Display headings use a soft, slightly old-style editorial serif with moderate contrast, tight line-height around 1.02–1.08, and sentence-case wording; the hero headline is very large, roughly clamp-sized between phone and desktop, and breaks into two or three balanced lines. Body copy uses a humanist sans at a comfortable reading size with line-height near 1.5, mostly in graphite on cream and cream on navy. Eyebrows, navigation labels, statistics, and step numbers use a condensed sans, uppercase, letter-spaced, small. Buttons use the humanist sans in a medium weight, sentence case, inside fully rounded pills. Numerals in statistics are large condensed figures so limits and percentages read like poster type. Italic serif is reserved for one fine-print reassurance line under the hero call to action and for pull-quote emphasis.

Layout system. Content sits in a centred column with generous side gutters that shrink on smaller screens. Sections alternate cream, sand, and navy grounds with large rounded corners where a coloured panel meets the page edge, giving the page a stacked-cards-of-paper feeling. Cards have large radii, thin borders derived from ink at low opacity, and soft, wide, low-contrast shadows. Spacing is airy: section padding is several times the body text size, and headings are never crowded by the copy beneath them.

## Navigation

A fixed top bar floats over the hero. At rest it is transparent over cream; once the page scrolls it becomes a solid cream bar with a backdrop blur and a hairline bottom border, transitioning background colour and backdrop filter over 300 ms with a plain ease. Left: the wordmark "Velmora" in the serif, with a small orange disc as a full stop. Centre: three dropdown triggers labelled "Credit cards", "Learn", and "About", each with a small chevron. Right: a dark pill button, "Check your offer", and on narrow screens a hamburger button instead of the centre links.

Each dropdown opens a wide cream panel beneath the bar containing rows of destination links. Every row has a small square placeholder thumbnail, a bold title, and a one-line description in graphite: for example "Vehicle Card — a credit card powered by your car", "Vehicle Card + Refinance — refinance your auto loan and get a card", "Homeowner Card — a credit card built for homeowners", "Rewards Card — earn cashback, no vehicle or home needed", plus a "Download the app" row and a calculator row under Credit cards; "How it works", "FAQs", "Blog", "Locations", and a debt-help guide under Learn; "Press", "Reviews", "Careers", and "Work at Velmora" under About. Opening a panel rotates its chevron and fades/slides the panel in over 300 ms ease; link colour changes over 300 ms ease and link opacity over 200 ms ease on hover. Only one panel is open at a time; choosing another trigger cross-fades between them, and the panel closes on outside click or Escape. Under the triggers, a one-line reassurance strip inside the panel reads "Takes about a minute and does not affect your credit score."

On mobile the hamburger toggles a full-width menu sheet listing the same three groups as expandable rows, with the primary button pinned at the bottom. The menu icon morphs between hamburger and close states with a 400 ms transform using cubic-bezier(0.4, 0, 0.2, 1) and a 300 ms opacity ease; the sheet itself fades in over 300 ms ease, and the button background and colour settle over 300 ms ease.

## Hero

The hero occupies the first viewport inside a cream shell whose bottom corners are square at rest and round off once the visitor has scrolled a short distance — specifically, the bottom-left and bottom-right radii transition over 400 ms ease when scroll passes roughly fifty pixels, and square again when returning to the top. This small shape change is the page's signature scroll cue, so implement it exactly: radius only, no scaling, no parallax on the shell itself.

Centre-aligned on desktop, left-aligned-then-centred on small screens, the hero stack reads: a small rating pill ("4.8 average rating · 412k+ downloads" with five orange stars drawn as text glyphs or simple shapes), the serif headline "Credit cards built to move you forward", a short subline "Pre-approval decision in about a minute", then a horizontal row of four numbered proof points separated by hairlines — "1 Credit limits up to $8,500", "2 Access money in 2 minutes", "3 Unlimited 1.5% cashback with autopay", "4 No impact to check your offer". Beneath sits the dark pill "Check your offer" and the italic serif fine print "Checking your offer does not impact your credit score." A large placeholder panel below the copy shows `[Placeholder: three fanned credit cards over a street scene]`, wide and short, with rounded corners, bleeding slightly toward the section edge. Any entrance animation for the headline itself is not recorded; present the hero copy statically on load rather than inventing a staggered reveal.

Below the hero copy, a "Featured in" strip: a small condensed uppercase label followed by a horizontally looping marquee of press-name placeholder boxes, each labelled `[Placeholder: press logo]`. The marquee track translates linearly and infinitely at a constant speed of forty pixels per second, so its loop duration is the track width divided by that speed; it pauses on hover and stops entirely under reduced motion. Duplicate the track content once, mark the duplicate aria-hidden, and remove duplicate links from the tab order.

## Product cards

A sand-ground section headed "Powered by more than just your credit" with the supporting line "Everyone's financial picture is different. One application helps us find the best option that may fit yours." Three large product cards follow. On desktop they behave as a pinned stack: each card sticks near the top of the viewport with a small offset from the previous card, and subsequent cards slide up over earlier ones as the visitor scrolls, driven directly by scroll position with no timed duration. On narrow screens, or under reduced motion, they are simply stacked in order.

Card one, flagged with a small orange "Featured product" badge: "Vehicle Card — a card, with higher limits and lower rates, built for people who have a vehicle." Its stat row shows "$8,500 max credit limit", "1.5% cashback", "2 mins to access credit", each stat a large condensed numeral over a small graphite label, and a text link "Explore the Vehicle Card" with an arrow. Card artwork placeholder on the navy field: `[Placeholder: navy vehicle card, three-quarter view]`. Card two: "Homeowner Card — a card built for homeowners, powered by fixtures within your property, not your home itself", stats "$1,800 max credit limit", "1.5% cashback", "2 mins to access credit", link "Explore the Homeowner Card", artwork placeholder on sand. Card three: "Rewards Card — an everyday credit card designed to meet you where you are", stats "$650 max credit limit", "1.5% cashback", "2 mins to access credit", link "Explore the Rewards Card", artwork placeholder on pale aqua-tinted sand. Card hover behaviour beyond link colour change is not recorded; keep cards still on hover.

After the stack, the primary button repeats, centred, with the reassurance line beneath it. A small payment-calculator card may sit inside this section as an interactive extra: a range slider for an amount, with the amount and an estimated monthly payment updating as it moves. The displayed figures ease toward the slider value each animation frame by closing roughly thirty percent of the remaining gap per frame, settling exactly when within one unit; under reduced motion the figures jump straight to the value. Label it clearly as an estimate with fictional rates, for example "24 months · 19.99% to 29.99% APR (illustrative)".

## How it works — pinned steps

A navy section, cream text, headed by three numbered steps that pin on desktop. The section track is three viewport-heights tall; the visible stage sticks while scrolling cross-fades between steps using a smoothstep curve (opacity follows t²(3−2t) of scroll progress), each step fading in across the middle portion of its scroll segment while the previous step fades out. A matching visual panel on the right cross-fades in sync, and a footer row with the "See how it works" link fades in with the final step. Below the desktop breakpoint, and under reduced motion, the three steps render as a plain vertical list with their visuals inline. There is no timed duration here: opacity is a pure function of scroll position.

Step 01, "Check your offer in under a minute" — "Checking your offer does not affect your credit score." Visual placeholder: `[Placeholder: phone showing an offer amount]`. Step 02, "Get a decision and verify your details" — "Velmora reviews your income, assets, and credit to confirm eligibility and show the best offers for you." Visual: `[Placeholder: phone showing identity verification]`. Step 03, "Start spending" — "Once approved, you receive a virtual card so you can start spending immediately, while your physical card arrives by mail." Visual: `[Placeholder: phone showing a virtual card ready to use]`. Step numbers are large condensed numerals in orange; step titles are serif; body copy is cream at reduced opacity.

## Benefits

A cream section headed "Cards built to give you more", arranged as a bento-like grid of four tiles of unequal widths. Tile one, wide: "Up to $8,500 in credit" — "Your credit limit is based on the value of what you own, your income, and your ability to repay. Limits range from $400 to $8,500." Tile two: "Money in 2 minutes" — "Your virtual card is ready as soon as you are approved and works with major mobile wallets." Tile three: "Unlimited 1.5% cashback" — "Earned as a statement credit on eligible purchases when you are enrolled in autopay." Tile four, wide: "Credit limit increases" — "Your limit can grow with you. We periodically review eligible accounts for increases." Each tile carries a small numbered footnote marker, a simple line icon drawn in ink or orange, and a placeholder image area labelled per tile, for example `[Placeholder: driver handing over keys]`. Tiles sit on sand with large radii; any scroll-reveal timing for individual tiles is not recorded, so present them statically or with a single unlabelled fade.

## Testimonials

A sand section headed "From people who have used it" with the line "Thousands of people have used Velmora. Here's what they have to say." A horizontal row of fourteen portrait testimonial tiles, each a tall rounded rectangle with a poster placeholder `[Placeholder: customer portrait]`, a name caption such as "Marta M.", "Devon P.", "Priya S.", "Tomás R.", and a circular play button centred on the tile. One tile is active and expanded; the rest are narrow. Activating a tile animates its flex-basis and height over 400 ms ease, fades its image overlay out over 400 ms ease, and fades the play button and animated poster layer in over 300 ms ease. Only one tile is expanded at a time, and on mobile the row becomes a swipeable strip with the same expansion behaviour. Beneath the row, a disclosure line in small graphite text: "* Fictional customers shown for illustration; any resemblance to real reviewers is coincidental." A rating summary chip repeats "4.8 average rating · 412k+ downloads". The tiles never actually play video; the play button is decorative and labelled as such for assistive technology.

## App section

A cream section split into two columns. Left: serif heading "Manage everything from your phone", body copy "Check your balance, make payments, and track your cashback, all in one place.", two app-store badge placeholders `[Placeholder: app store badge]` side by side, and a short feature list with orange check marks: "Real-time balance and limit", "Autopay and payment reminders", "Cashback tracker", "Freeze or replace your card in one tap". Right: a tall phone placeholder `[Placeholder: phone showing balance, limit, and cashback]` tilted very slightly, over a sand disc. No timed entrance is recorded for this section; keep it static.

## FAQ

A cream section headed "Questions people ask before they apply". Six accordion rows, each a sand rounded rectangle with a serif question, a plus/minus icon, and an answer that expands beneath. The icon's vertical stroke fades out over 200 ms ease when a row opens. Answer height animation timing is not recorded; use a simple height transition without claiming a measured figure, or toggle instantly under reduced motion. Only one answer needs to be open at a time, and the first row may start open.

Questions and fictional answers: "Is my vehicle at risk?" — you keep driving it; as long as minimum payments are made, the vehicle stays yours, with reminders and autopay to help. "How is this different from a title loan?" — title loans are short-term and high-cost; Velmora is a revolving limit you keep using while keeping your vehicle. "What happens with my title?" — transfer is handled electronically with your state motor-vehicle office, or by mail if preferred. "What if I still owe money on my vehicle?" — you may still qualify by refinancing the existing loan in the same application. "Will this hurt my credit?" — checking is a soft inquiry with no score impact; accepting an offer triggers a full check, and account activity is reported monthly, so on-time payments can help build history. "What if I don't qualify for the full $8,500?" — limits reflect vehicle value, income, and ability to pay; you see the exact number before committing, and increases are reviewed over time.

## Final call to action and footer

A navy panel with large rounded top corners: a rating line "4.8 · 412k+ downloads — as of this spring", the serif heading "Ready to get your card", the line "Pre-approval decision takes about a minute and does not affect your credit score", and a cream pill button "Check your offer" with the reassurance "Does not affect your credit score" beneath. A closing serif line reads "Your new credit card is just around the corner." On mobile, a sticky bottom bar appears once the hero has scrolled away, containing the same button; it fades and toggles visibility over 300 ms ease, and hides again near the final call to action so the two never stack.

The footer is ink-ground with cream text in four link columns — Products (Vehicle Card, Homeowner Card, Vehicle Card + Refinance, Rewards Card, Personal Loan), Learn (How it works, FAQs, Blog, Locations), Company (Reviews, Careers), Legal (Privacy Policy, Terms of Service, Privacy Notice, Accessibility Statement, Virtual Assistant Terms, Licenses, Contact us) — followed by a block of small-print fictional legal copy covering eligibility, illustrative rates, cashback terms, and reporting, each numbered to match the footnote markers used above. Contact line: `hello@velmora.example`. All footer links are placeholder routes.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the behaviour was not observed with a trustworthy duration; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll past ~50px, and back | Hero shell bottom corners | Border radius squares, then rounds | 400 ms | ease | Rendered, both viewports; script literal agrees |
| Page scroll | Navigation bar | Background colour and backdrop filter become solid | 300 ms | ease | Rendered, both viewports |
| Hover / focus | Navigation link | Colour change | 300 ms | ease | Rendered |
| Hover / focus | Navigation link | Opacity change | 200 ms | ease | Rendered |
| Dropdown open/close | Chevron icon | Rotation transform | 300 ms | ease | Rendered |
| Dropdown open/close | Dropdown panel | Transform and opacity in/out | 300 ms; opacity also 200 ms on re-entry | ease | Rendered |
| Menu toggle (mobile) | Menu icon | Morph transform | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, mobile |
| Menu toggle (mobile) | Menu icon and sheet | Opacity | 300 ms | ease | Rendered, mobile |
| Menu toggle (mobile) | Menu button | Background colour and colour | 300 ms | ease | Rendered, mobile |
| Scroll past hero (mobile) | Sticky call-to-action bar | Opacity and visibility | 300 ms | ease | Rendered, mobile |
| Button press/hover (mobile) | Primary button | Opacity | 200 ms | ease | Rendered, mobile |
| Testimonial activation | Active tile | Flex-basis and height expansion | 400 ms | ease | Rendered, desktop |
| Testimonial activation | Image overlay | Opacity fade out | 400 ms | ease | Rendered, both viewports |
| Testimonial activation | Play button and poster layer | Opacity fade in | 300 ms | ease | Rendered, both viewports |
| FAQ open/close | Plus-icon vertical stroke | Opacity | 200 ms | ease | Rendered, both viewports |
| Continuous | Press-logo marquee track | Linear horizontal loop at 40 px/s, pauses on hover | width ÷ 40 px/s per loop; 30000 ms default variable | linear | Script literal |
| Scroll | Product card stack | Cards stick with offset, later cards slide over earlier | Scroll-driven, no timed duration | none (direct mapping) | Script literal |
| Scroll (desktop) | Pinned steps and visuals | Opacity cross-fade, smoothstep of scroll progress | Scroll-driven, no timed duration | smoothstep t²(3−2t) | Script literal |
| Slider input | Calculator figures | Value eases toward target each frame, closing ~30% of gap | Frame-driven, no fixed duration | exponential approach | Script literal |
| Hover | Generic links and buttons | Opacity | 200 ms | default ease | Stylesheet |
| Hover | Filled buttons | Background colour | 400 ms | cubic-bezier(.421,.03,.25,1) | Stylesheet |
| Hover | Outlined buttons | Colour 200 ms, border colour 500 ms | 200 ms / 500 ms | cubic-bezier(.526,-.017,.25,1) / cubic-bezier(.474,.024,.25,1) | Stylesheet |
| State change | Cards and panels | All properties | 500 ms | cubic-bezier(.661,.001,.246,1.019) and variants | Stylesheet |
| State change | Small controls | All properties | 300 ms | ease-in-out | Stylesheet |
| Load | Hero headline entrance | — | not recorded | not recorded | Not observed |
| Scroll into view | Benefit tiles, app section, FAQ rows | Reveal | not recorded | not recorded | Not observed |
| Open/close | FAQ answer height | Height expansion | not recorded | not recorded | Not observed |
| Hover | Product cards | Lift or shadow change | not recorded | not recorded | Not observed |

## Responsive

Verified at a desktop viewport of 1440×900 and a mobile viewport of 390×844; intermediate widths follow the breakpoints below but were not individually captured, so treat exact behaviour between them as inferred from the stylesheet rather than observed. Stylesheet breakpoints sit at 991 px, 767 px, and 479 px maximum widths, with large-screen adjustments from 1280 px upward. At and below 991 px the pinned steps unpin into a vertical list, the product stack stops sticking, and the navigation collapses to the hamburger pattern. At and below 767 px hero copy centres, the four proof points wrap two-by-two, benefit tiles go single-column, and the sticky mobile call-to-action bar becomes available. At and below 479 px type scales down, gutters narrow, testimonial tiles shrink while keeping the expansion behaviour, and footer columns stack. The marquee, calculator, dropdowns (as menu groups), and FAQ work at every width. Nothing on the page requires horizontal scrolling except the testimonial strip and marquee, both intentionally clipped.

## What does not exist

There is no application form, eligibility checker, login, account dashboard, card activation flow, payment flow, or real calculator backend — the calculator is a front-end estimate only. There are no real customer videos, photographs, press logos, card-network marks, or app-store badges; all are labelled placeholders. There is no cookie banner, consent dialog, chat widget, newsletter pop-up, exit-intent overlay, countdown timer, or live-chat bubble. There is no blog, locations directory, careers listing, or legal document behind the footer links; they are placeholder routes. There is no dark-mode toggle, language switcher, search, or breadcrumb trail. Prices, limits, ratings, and download counts are fictional illustration, not offers.

## Build

Build a single static page with semantic landmarks: header navigation, main with one section per heading above, and footer. Implement the hero radius toggle with a passive scroll listener comparing scroll position to a fifty-pixel threshold, applying a 400 ms ease transition on the two bottom radii. Implement dropdowns and the mobile menu with buttons, aria-expanded, Escape-to-close, and focus return. Implement the marquee by duplicating track content once, translating linearly at forty pixels per second, pausing on hover, and disabling under reduced motion. Implement the product stack with sticky positioning and per-card top offsets on desktop only. Implement the pinned steps as a three-viewport-height track with a sticky stage, mapping scroll progress through a smoothstep to step and visual opacities on desktop only. Implement testimonial expansion by toggling an active class that transitions flex-basis, height, overlay opacity, and play-button opacity at the measured durations. Implement the FAQ as buttons controlling regions, fading the plus icon's vertical stroke over 200 ms. Implement the calculator slider with a requestAnimationFrame loop closing thirty percent of the remaining gap per frame. Use only the seven palette colours; derive borders and shadows from ink and navy at low opacity. All imagery is labelled placeholder boxes with descriptive captions and appropriate alt or aria labelling.

## Verify

Check the page at 1440×900 and 390×844: hero radius squares and rounds at the scroll threshold over 400 ms; navigation solidifies over 300 ms; each dropdown opens with a 300 ms chevron rotation and panel fade; the mobile menu icon morphs over 400 ms with the specified cubic-bezier; the sticky mobile bar appears after the hero over 300 ms and hides near the footer call to action. Scroll the product stack and confirm cards stick with offsets and slide over one another without timed easing; scroll the steps and confirm cross-fades track scroll position exactly and reverse cleanly. Activate each testimonial tile and confirm 400 ms expansion and overlay fade with 300 ms play-button fade. Open each FAQ row and confirm the 200 ms icon fade. Drag the calculator slider and confirm figures ease and settle exactly. Confirm the marquee loops seamlessly, pauses on hover, and stops under reduced motion; confirm pinned sections unpin under reduced motion and below the desktop breakpoint. Finally, audit the build: only the seven listed hex values appear, no proprietary font is named or loaded, every image is a labelled placeholder, every address uses `.example`, no consent or pop-up element exists, and all copy, names, and numbers are fictional.
