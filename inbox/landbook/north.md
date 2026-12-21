---
title: Slowpost
sourceUrl: https://www.northmail.app
siteType: Tech & SaaS
author: agot
tags: email, personal app, calm design, early access, mobile
---
# Slowpost — A personal email app designed for taking it easy

## Role
You are a senior front-end engineer rebuilding a single marketing landing page for Slowpost, a fictional personal email app. The page sells calm: email sorted into five life-shaped channels, built on top of the mailbox the visitor already has, private by design, sold through an early-access membership rather than venture-funded growth. Build it as one self-contained page with inline CSS and vanilla JavaScript. No frameworks, no build step, no external fonts, no external images: every visual is CSS, inline SVG, or a labelled placeholder box.

## Goal
Reproduce the layout, section order, warm paper palette, typography scale, day-in-the-life channel story, membership picker, testimonial carousel, feature grid, signoff animation, and measured motion of the reference landing page, with all brand names, people, companies, places, prices, and copy replaced by the fictional material specified here. The finished page must feel slow on purpose: cream and plaster backgrounds, a butter-yellow accent, a serif accent face for italic-feeling asides, generous spacing that scales with viewport width, sticker-like circular badges, phone placeholders resting in lifestyle scenes, and only a handful of gentle animations. A visitor should read the manifesto, walk through one day across the five channels, compare three membership tiers, skim kind words and extra features, and finish at a quiet FAQ.

## Rules
- One HTML file, inline styles and scripts only. No external requests of any kind.
- Every amount is written in words, for example "thirty US dollars" or "three hundred US dollars". Never use a currency symbol and never use a three-letter currency code, including inside receipt mock-ups; a taxi receipt reads "seventeen US dollars and sixty-five cents".
- All people, companies, places, and products named on the page are fictional, exactly as specified below. The mailbox provider is always described generically as "your existing mailbox" or "the mailbox you already use"; never name a real provider, phone platform, chat tool, or app store.
- Media is always a labelled placeholder box or CSS/SVG artwork. Lifestyle scenes are labelled placeholders with captions such as "Placeholder: phone resting on a bed showing the newsletters feed"; never draw or imply a photograph of a person.
- Contact links use the reserved example domain in the middle of a sentence, for example "write to hello@slowpost.example for help" and then continue the sentence; never end a sentence with that domain.
- Motion values in the motion table are measured, not decorative guesses. Implement them at the stated durations, delays, staggers, and easings. Where a row says "not recorded", use the stated fallback and do not invent a more elaborate effect.
- The reference page ships no reduced-motion stylesheet rules; this rebuild must still honour `prefers-reduced-motion: reduce` as specified in the motion section, because calm is the product promise.
- The page must work with JavaScript disabled for reading: all copy visible, FAQ answers expandable through native details elements, membership tiers readable without the picker.

# Replica Specification

## §1 Palette and type
Measured palette, used as CSS custom properties with these exact values:
- Cloud white `#ffffff`, cream `#fffce5`, plaster `#f6f5ee`, putty `#e4e1cd`, butter `#ffffb2`, soot `#1c1b17`.
- Text secondary tones: `#545245`, `#706d5c`, `#8c8973`; accent olive `#857c47`.
- Borders: subtle `#e8e7e3`, strong `#d1d0c7`, overlay tints of soot at low alpha such as `#1c1b170d` and `#1c1b1714`; white overlays `#ffffff26` and `#ffffffa6` for hover sheens on dark buttons.
Type: a humanist sans stack for everything structural ("Avenir Next", "Segoe UI", system sans fallbacks, since no webfont may load) and a serif accent stack ("Iowan Old Style", Georgia, serif) for accent lines, prices-as-words, and asides. A type scale variable multiplies sizes: 0.8 on small screens, 0.9, then 1, then 1.05 on very wide screens. Measured sizes at scale 1: h1 80px desktop and 40px small, h2 52px and 36px, h3 40px and 28px, h4 32px and 26px, body large 21px, body 18px, body small 14px, body tiny 13px; accent sizes run slightly larger, 22px, 19px, 16px, 14px. Line-height is relaxed, roughly 1.15 for headings and 1.5 for body. Layout: page max width 1920px, page margin `100vw / 50` on desktop and a small space token on mobile, twelve-column grid with gutter `100vw / 80`, four columns on small screens. Buttons are pills, radius 40px, vertical padding about 12px scaled, 1px transparent border; primary buttons are soot with cloud text and gain an inset white sheen at 15 percent on hover, secondary buttons gain an inset soot tint at 5 percent. Cards use radius tokens from 4px up to about 24px, pill radius 999px for chips and the membership picker. The two measured easings are `cubic-bezier(.3, 0, 0, 1)` for most movement and `cubic-bezier(0, 0, 0, 1)` for fades and the FAQ; simple colour hovers run 160ms with the browser default easing.

## §2 Navigation bar
A sticky top bar, z-index 10, cloud-white background, vertical padding one space unit, full width. Inside, a grid: on desktop twelve columns with the wordmark cluster left, leading links in columns 1 to 4, trailing links in columns 9 to 12; on mobile a five-part cluster of flexible space, links, gap, links, flexible space across two rows. Links read Overview, Pricing, Features, FAQ, split leading and trailing around a centred Slowpost wordmark with a small circular sticker badge. Link colour transitions over 160ms on hover toward the olive accent. The bar stays pinned while the hero scrolls beneath it; no shrink, shadow, or hide-on-scroll behaviour was recorded, so keep it static and calm. Anchor links scroll to the matching sections; smooth scrolling is allowed only when reduced motion is not requested.

## §3 Hero and manifesto
The hero is a full-bleed media stage. On desktop its aspect ratio is 16/10, width grows from 96 percent to 100 percent and corner radius shrinks to 0 as a scroll-linked expand progress goes 0 to 1; the image placeholder inside is 120 percent tall, offset upward, and translates vertically with a parallax offset variable driven by scroll. On mobile the stage is 9/16, padded by a space unit that shrinks as expansion progresses, media radius shrinking likewise. The placeholder is captioned "Placeholder: blurred gradient with icons for each channel", and five small bubble badges, one per channel, cycle their opacity over it: each bubble is visible for the first 20 percent of a 2000ms linear infinite cycle, then hidden, with delays 0ms, 400ms, 800ms, 1200ms, and 1600ms so exactly one channel bubble shows at a time in rotation. Below the stage, the h1: "A personal email app designed for taking it easy." Then three short privacy lines stacked: "Built on your existing mailbox and private by design." "Our team cannot read your emails." "Nothing is sent to AI services." "Delete the app and we are gone." Then the manifesto paragraph, set large: "Email apps want us to triage faster and search harder. No sleep till zero. It is exhausting. That is why we built Slowpost. Slowpost sorts everything into place. Easy to find when you need it and out of the way when you do not."

## §4 Channels: one day in five spaces
Heading: "Channels designed for life's moments." Subcopy: "Slowpost's five channels were carefully chosen to organize email around your life. Separate spaces allow you to focus on what matters in the moment." The story is a single day told in timestamps, each moment pairing a channel name, a time, a sentence or two, and a lifestyle placeholder. On desktop the moments form a wide carousel-style row of cards whose width is the viewport minus margins; on mobile they stack. The five channels and their moments:
- Newsletters, 9:18am. "The day starts slowly. Newsletters have their own home, presented visually and free from distraction." Placeholder: phone resting on a bed showing the newsletters feed.
- Updates, 9:56am. "Resisting a moment of responsibility. Updates keep you on top of life's admin and the services you use." Placeholder: a quiet morning desk scene, no people.
- Conversations, 1:27pm. "Lunch with Mara at her hotel. Conversations cluster all the messages from friends, family, schools, job offers, and anyone else." Placeholder: cafe table scene, no people. A second Conversations beat at 8:44pm: "Heading into the concert. Plans put every event and reservation in front of you. Ready when you need them without the need to search." Placeholder: phone peeking out of a bag showing the plans screen.
- Shopping, 1:42pm. "What to wear tonight. Shopping shows the latest collections from your favorite brands." Placeholder: hands-free flat lay of folded clothes, captioned as a placeholder.
- Orders, 2:58pm. "A package arrives home. Orders are grouped together and display their delivery status. No need to open or manage a single email." Placeholder: phone on a cafe table showing the orders screen.
- Receipts, 7:05pm. "Taxi to dinner. Receipts help you dig up emails later, or discover subscriptions you may want to cancel." A receipt card inside the moment reads "City Cab, seventeen US dollars and sixty-five cents, 7:02pm". Placeholder: blurred taxi at night, captioned as a placeholder.
- Plans, 8:44pm, as above with the concert beat.
Channel cards carry a hover treatment: a soft hover image layer fades in from opacity 0 over 800ms with `cubic-bezier(0, 0, 0, 1)`, while a soot gradient overlay, transparent at the top to solid soot at 80 percent, slides its transform over 800ms with the same easing. Keep both effects subtle; text must stay readable at rest without hover.

## §5 Principles: easy-going email
Heading: "Easy-going email". Four numbered principles in a grid with a top border, each with a bracketed index, a title, and two or three sentences:
- ( 01 ) Email in your own time. "Check your email when the time feels right, not because it feels required. Unlike other apps, Slowpost keeps things sorted and ready for your return."
- ( 02 ) Make sense of it all. "Your inbox should not feel overwhelming. Slowpost is organized, and organized things are easier to understand."
- ( 03 ) Keeps you on track. "Ever open your email for one thing and get lost in everything else? Slowpost keeps you focused on the moment and pointed in the right direction."
- ( 04 ) Designed for doing less. "You have swiped tens of thousands of emails in your life. While we cannot give you that time back, Slowpost is designed so you do less of the things you should not need to do."
A circular butter-yellow sticker badge, 160px on desktop growing to 180px then 200px at wider breakpoints, sits rotated at the section's top right, offset -56px up and 15 percent from the right, hidden on small screens; its ring text rotates with scroll through a rotation variable, transform origin centre. The sticker is decorative, pointer-events none, and carries the wordmark and the words "email, for life" around its rim as SVG text.

## §6 Membership and early access
Heading: "Get early access. Support small business." On narrow screens the heading breaks as "Get early access. Support small biz." with the long word swapped. An email address field with a submit button sits above the tiers for the waitlist; submitting shows a calm confirmation line and stores nothing. Three tiers, presented with a pill picker on mobile (a sliding cloud-white pill behind the selected label, width one third of the track, translating by selected index over 300ms with `cubic-bezier(.3, 0, 0, 1)`) and as three cards on desktop:
- Supporter, free. "No credit card required." Access to the early release, free two-month subscription at launch, email with our team. Button: "Get early access".
- Member, thirty US dollars, one-time payment. Ongoing access to early releases, free twelve-month subscription at launch, access to our community chat. Button: "Get priority access".
- Partner, three hundred US dollars, one-time payment. Ongoing access to early releases, free lifetime subscription at launch, access to our private community channel, Slowpost-branded merchandise, special acknowledgement. Button: "Get priority access".
Prices are set in the serif accent face, amounts in words, with "One-time payment" as a small caption. The middle tier is visually emphasised with a putty background; the partner tier uses soot with cloud text. No countdowns, no discount badges, no urgency copy anywhere in this section.

## §7 Kind words carousel
Heading: "Nice words we did not force people to say (maybe)". A carousel of four quote cards, each with a small round avatar placeholder (initials only, never a face), a fictional name, and a quote:
- Jennie S. (mum): "I can really feel the benefits now. It is streamlined, organised and pleasant to use. And when I am reading and checking each category, I do not get distracted by unrelated emails."
- Joannae M.: "Slowpost helps me focus on what is really important in my ocean of email. I can respond to actual people easily and find receipts quickly when I need them too."
- Politania A. (mama): "The app puts things in the right place so I do not get as much spam, promotional or social emails. It feels good not getting all those unnecessary emails!"
- Dory L.: "Slowpost takes the stress out of email for me. It is simple, and the smart organization makes it easy to find what I need. My favorite part is having all my newsletters in one tab, so I am not digging through my inbox."
A progress track under the carousel shows position as "1 / 4" style numerals and a fill bar in the olive accent whose width transitions over 300ms with `cubic-bezier(.3, 0, 0, 1)` as the visitor pages through. Cards advance by buttons and by swipe or scroll-snap; no auto-advance was recorded, so do not add one. Avatar placeholders are 20px scaled circles with initials.

## §8 Feature grid
Heading: "A few more features". Twelve small feature cards in a grid, each a title plus one sentence, some marked "(soon)":
Conversations, all threads and files from a sender together in one place. Purchases, delivery updates at a glance and easy-to-find receipts. Plans (soon), everything that is going on, conveniently placed on a calendar. Newsletters, a home for your favorite writers and most-loved brands. Updates, notifications from the products and services you use every day. Search (soon), filter by channel to find it fast, without wading through the junk. Sorting, control where each sender's mail goes, just once or always. Delivery status, follow packages to your door without opening a single email. Unsubscribe, unsubscribe and delete unwanted emails in a tap or two. Quick-reply, respond to emails just like your favorite messaging app. Share, send newsletters anywhere you share. Color themes, designed in our studio and in collaboration with our friends. Dark mode, available for every theme, plus an even darker dark mode. That is thirteen entries as listed; keep all thirteen. Cards are plaster or cream with subtle borders; hover sheen only, colour transition 160ms.

## §9 Signoff, FAQ, and footer
The signoff is a tall centred moment: two stacked title lines, "Email does not need to be work." and "Slowpost is for life.", on a track that translates vertically over 800ms with `cubic-bezier(.3, 0, 0, 1)` as the section enters, the second line fading in over 400ms, and a 1px by 96px vertical divider in the strong border colour scaling from scaleY 0 to 1, origin top, over 600ms with `cubic-bezier(.3, 0, 0, 1)` after a 400ms delay. The sequence plays once when the signoff scrolls into view.
FAQ heading: "FAQ". Six questions as native details rows with a plus/minus icon, 20px, whose opacity and background-colour transition over 220ms and 160ms; the answer shell animates grid-template-rows from 0fr to 1fr over 300ms with `cubic-bezier(0, 0, 0, 1)`, and the answer text fades in, translates up one space unit, and gains top padding over 300ms with the same easing. Questions, fictionalised: Who created Slowpost? (two fictional founders, Priya and Tomas, running a small product studio in a fictional city, building slow products for easy living). Was the app vibecoded? (no; email is too sensitive, two years of building, senior team). Can I trust you with my emails? (no access to mail, built on the mailbox provider's own services, a remote control for the account, nothing stored in the cloud, nothing sent to third-party AI processing, annual independent security review). Will you delete or change anything? (only on explicit action; channels change display, not the inbox; optional auto-read and archive under user control). How can I get access? (email field and survey for the waitlist, or a paid tier for immediate access; personal account recommended; a current phone and English-language email required). How much does Slowpost cost? (free during early access, paid tiers for further access, launch pricing still being worked out, premium pricing supports customers for years, small business not beholden to venture capital).
Footer: a small centred block, "Built in a small studio by the sea", copyright line for the fictional studio "Slowmade Studio LLC" with the year, and Terms of Service and Privacy Policy links separated by an em dash. A 24px icon link transitions colour over 160ms on hover. No social grid, no newsletter form, no sitemap columns.

## §8A Motion Table
Library position: no motion library is required or was verified in the shipped code; all motion is CSS transitions, one CSS keyframe cycle, scroll-driven custom properties for the hero and sticker, and small vanilla scripts using IntersectionObserver and requestAnimationFrame. Free alternative for every row: the same native CSS and vanilla script approach, which is already free; if a builder insists on a library, use the free Motion One or GSAP core equivalents at identical values. Reduced-motion fallback for every row: the reference stylesheet contains no reduced-motion rules, which this rebuild corrects; under `prefers-reduced-motion: reduce`, the bubble cycle stops with the first bubble shown statically, hero parallax and expansion are disabled so the stage rests expanded, the sticker does not rotate, signoff lines and divider appear in final state without travel, FAQ answers open instantly, carousel progress jumps without transition, and smooth scrolling is off. Source labels: CDP rendered means captured from the rendered page, CSS measured means read from the shipped stylesheet, JS literal means a numeric literal in shipped script, not recorded means no trustworthy value was captured and the fallback stated must be used.

| Element / trigger | Property from to | Duration ms | Delay / stagger ms | Easing | Source |
|---|---|---:|---:|---|---|
| Hero channel bubble 1, idle loop | opacity 1 for first 20 percent, then 0 | 2000 | 0, infinite | linear | CDP rendered |
| Hero channel bubble 2, idle loop | opacity 1 for first 20 percent, then 0 | 2000 | 400, infinite | linear | CDP rendered |
| Hero channel bubble 3, idle loop | opacity 1 for first 20 percent, then 0 | 2000 | 800, infinite | linear | CDP rendered |
| Hero channel bubble 4, idle loop | opacity 1 for first 20 percent, then 0 | 2000 | 1200, infinite | linear | CDP rendered |
| Hero channel bubble 5, idle loop | opacity 1 for first 20 percent, then 0 | 2000 | 1600, infinite | linear | CDP rendered |
| Signoff title track, scroll into view | transform translateY travel offset to rest | 800 | 0 | cubic-bezier(.3, 0, 0, 1) | CDP rendered |
| Signoff second line, scroll into view | opacity 0 to 1 | 400 | 0 | browser default | CSS measured |
| Signoff divider, scroll into view | transform scaleY 0 to 1, origin top, 1px by 96px | 600 | 400 | cubic-bezier(.3, 0, 0, 1) | CSS measured |
| Hero stage expansion, scroll | width 96 percent to 100 percent, radius to 0, padding to 0 | scroll-linked, no fixed ms | scrub | not recorded; map scroll progress linearly | CSS measured, easing not recorded |
| Hero image parallax, scroll | translate3d vertical offset variable, image 120 percent tall | scroll-linked, no fixed ms | scrub | not recorded; map scroll progress linearly | CSS measured, easing not recorded |
| Principles sticker ring text, scroll | rotate by scroll-driven variable, origin centre | scroll-linked, no fixed ms | scrub | not recorded; map scroll progress linearly | CSS measured, easing not recorded |
| Channel card hover image, hover | opacity 0 to 1 | 800 | 0 | cubic-bezier(0, 0, 0, 1) | CSS measured |
| Channel card gradient overlay, hover | transform slide | 800 | 0 | cubic-bezier(0, 0, 0, 1) | CSS measured |
| Membership picker pill, tier select | translateX by selected index, width one third of track | 300 | 0 | cubic-bezier(.3, 0, 0, 1) | CSS measured |
| Testimonial progress fill, page change | width to fraction of track | 300 | 0 | cubic-bezier(.3, 0, 0, 1) | CSS measured |
| FAQ answer shell, open and close | grid-template-rows 0fr to 1fr | 300 | 0 | cubic-bezier(0, 0, 0, 1) | CSS measured |
| FAQ answer text, open | opacity 0 to 1, translateY one space unit to 0, padding-top 0 to space | 300 | 0 | cubic-bezier(0, 0, 0, 1) for padding and transform; opacity default | CSS measured |
| FAQ icon, open and close | opacity; background-color | 220; 160 | 0 | browser default | CSS measured |
| Navigation links, hover | colour to olive accent | 160 | 0 | browser default | CSS measured |
| Buttons, hover | inset box-shadow sheen, white 15 percent on dark, soot 5 percent on light | 160 | 0 | browser default | CSS measured |
| Feature cards and footer icon, hover | colour and sheen | 160 | 0 | browser default | CSS measured |
| Section entrance reveals generally | opacity and rise | not recorded; use opacity 800 with cubic-bezier(0, 0, 0, 1) and no travel | 0 | cubic-bezier(0, 0, 0, 1) | not recorded |
| Carousel card travel, page change | horizontal scroll or translate | not recorded; use native scroll-snap, no added easing | 0 | not recorded | not recorded |

Scroll behaviour summary: the hero expansion, hero parallax, and sticker rotation are scroll-scrubbed through custom properties; the signoff plays once on entry; the bubble cycle loops idly; everything else is hover, select, or open state changes. No smooth-scroll library is used; native scrolling only. Mobile capture measured the h1 at 40px in a 390px viewport with no horizontal overflow and a total page height near 7091px, which the rebuild should approximate.

## Responsive
Breakpoints measured in the stylesheet: 481px, 768px, 1025px, 1281px to 1440px, 1441px to 1680px, 1681px to 1920px, 1921px, and 2241px, plus hover-capable queries. Type scale steps 0.8, 0.9, 1, and 1.05 across those ranges, so h1 runs 40px on phones to 80px and beyond on wide screens. Below 481px: four-column grid, page margin one small space token, hero stage 9/16 with padded shrinking frame, navigation in its two-row cluster form, channel moments stacked, membership shown through the pill picker with one tier visible at a time, principles stacked, sticker hidden, feature grid one or two columns. From 481px to 1024px: gutters widen, channel cards form a horizontal row, membership cards sit side by side where width allows, sticker appears at 160px. From 1025px: twelve-column grid, gutter `100vw / 80`, page margin `100vw / 50`, hero 16/10 expanding to full bleed, sticker 180px then 200px at the widest steps, header sticker badge 230px. Above 1920px content caps at the 1920px page max width and centres. Hover treatments apply only under hover-capable queries; touch visitors get the resting state with full text contrast.

## What does not exist
- No video element and no video file anywhere on the page; all motion is CSS and script.
- No app-store badges, download buttons, or platform logos; access is through the email field and membership tiers.
- No feature comparison table; tiers are three cards with short benefit lists.
- No blog, changelog, or press section on this page.
- No dark-mode toggle on the page itself; dark mode is listed as an in-app feature only.
- No cookie banner, chat widget, exit popup, countdown, or discount urgency anywhere.
- No photographs of people; lifestyle scenes and avatars are labelled placeholders or initials.
- No motion library, smooth-scroll library, or carousel library; do not add one.
- No reduced-motion rules in the reference stylesheet; the rebuild adds them as specified rather than copying the omission.

## Build
Build one self-contained HTML file. Structure: sticky navigation, hero stage with bubble cycle, manifesto, channels day story, principles with sticker, membership with email field and picker, kind-words carousel, feature grid, signoff, FAQ with native details, small footer. Implement the palette, type scale variable, grid, and radius tokens with the exact hex and pixel values in section 1. Write all copy from the fictional material specified here, amounts in words, example-domain links only mid-sentence, mailbox provider always generic. Drive hero expansion, hero parallax, and sticker rotation from one scroll listener with requestAnimationFrame writing custom properties; trigger the signoff once with IntersectionObserver; run the bubble cycle purely in CSS with the five measured delays. Keep every animation at its table value; do not add entrance choreography beyond the stated fallback.

## Verify
- Search the finished file for currency symbols and three-letter currency codes: zero hits, including the receipt card.
- Search for any real company, provider, platform, person, or place name: zero hits; only the fictional names in this specification appear.
- Hero bubbles rotate one at a time: 2000ms cycle, delays 0, 400, 800, 1200, 1600ms, each visible for its first 20 percent.
- Signoff track travels over 800ms with cubic-bezier(.3, 0, 0, 1), divider scales over 600ms after 400ms, second line fades over 400ms.
- Membership pill slides over 300ms; testimonial progress fill moves over 300ms; FAQ opens over 300ms with the answer text rising one space unit.
- Channel card hover layers fade and slide over 800ms with cubic-bezier(0, 0, 0, 1), and text is readable without hover.
- At 390px width: h1 near 40px, no horizontal scrolling, hero stage 9/16, membership picker usable, sticker hidden.
- With reduced motion emulated: bubble cycle stopped, hero rests expanded without parallax, sticker still, signoff in final state, FAQ instant, scrolling instant.
- With scripting disabled: all copy readable, FAQ opens natively, tiers readable, carousel cards reachable by scrolling.
