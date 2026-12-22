---
title: Brightmind Alliance
sourceUrl: https://www.youthmentalhealth.global/
siteType: Landing Page
author: tole
tags: nonprofit, youth wellbeing, coalition, playful shapes, scroll animation
---

# Brightmind Alliance

## Role

You are a senior front-end designer and developer building a single, polished marketing homepage for a fictional international coalition that helps young people look after their mental wellbeing. Work like a design-studio developer: generous white space, oversized friendly type, soft organic shapes, sticker-like badges, rounded cards, and calm, purposeful motion. Every name, person, organisation, statistic, story, and line of copy in this specification is fictional and must stay fictional in the build.

## Goal

Build one long, scrollable homepage that persuades three audiences to act: companies and foundations that might fund or join the coalition, partner organisations that might collaborate, and young people and caregivers looking for support. The page should feel hopeful rather than clinical. It opens with a bright hero and a simple promise, proves the need with three large fact cards, states a short manifesto, tells a sequence of human stories, explains four ways the coalition works, shows a playful wall of member logos, promotes one public campaign, surfaces three recent highlights, and closes with three audience pathways, a newsletter signup, and a large colourful footer. The visitor should always know the next step: get in touch, explore the impact, meet the members, or find support.

## Rules

- Fictionalise everything: use only the invented brand, people, places, organisations, and copy given here. Do not use any real charity, company, campaign, or person name, and do not copy real logos or photographs.
- Media are labelled placeholder boxes only. Each placeholder shows a short label describing the intended image, such as "Photo placeholder: teenager laughing with friends outdoors". Never hotlink stock imagery and never leave an empty grey void without a label.
- Links and email addresses use the reserved `.example` suffix only, for example `hello@brightmind.example` and `https://brightmind.example/members`. No other external addresses.
- No cookie banner, consent bar, privacy pop-up, chat widget, or newsletter modal. The only form on the page is the inline newsletter field in the footer area.
- Motion is gentle and purposeful: fades, small rises, soft scale-and-rotate entrances for decorative shapes, and rolling labels on buttons. Nothing bounces aggressively, nothing loops except a slow decorative shape rotation if used at all, and all animation must respect `prefers-reduced-motion` by settling instantly into the final state.
- Keep the layout fully responsive from a narrow phone to a wide desktop. Text must never overlap shapes, cards must never clip their labels, and tap targets stay at least 44px tall on touch screens.
- Accessibility is part of the design: visible focus rings, semantic headings in order, alt-style labels on placeholders, sufficient contrast for body text, and buttons that are real buttons.

# Replica Specification

## §1 Palette and type

Use exactly this measured palette, seven colours and no others as flat fills:

- Warm paper `#fbfbfa` — the page background and the surface of the floating navigation pill.
- Deep ink violet `#17152f` — primary text, headings, and icon strokes.
- Bright sky blue `#0096ff` — the main brand colour: footer field, primary buttons, large background shapes, and link accents.
- Deep harbour blue `#0047bb` — secondary blue for text on pale panels, story markers, and hover states.
- Sprout lime `#cbf36a` — call-to-action highlights, badges, and one family of decorative shapes.
- Marigold orange `#ffad32` — warm accents, small circles and hearts, campaign highlights, and one family of decorative shapes.
- Soft lilac `#c2cdff` — pale panel fills, navigation link pills, borders, and quiet background washes.

Tints may be produced by lowering the opacity of these seven colours over the warm paper background; do not introduce new hues. Pale sections alternate between warm paper, a lilac wash, and a very pale blue wash made from the sky blue at low opacity. The footer is a full-bleed sky-blue field with ink or white text. Error text in the newsletter form uses a plain red described in words only, kept small and functional.

Typography uses one rounded, humanist sans-serif family throughout, in the character of a friendly grotesque: open apertures, even stroke weight, slightly condensed headline proportions, and tabular-feeling numerals for the fact cards. Headlines and body share the family; hierarchy comes from size and weight, not from a second typeface. Measured scale:

- Hero headline: 50px on small screens rising to 56px on desktop, weight 500, line-height 1.2 to 1.3, letter-spacing 0.
- Section headline: 30px rising to 38px, weight 600 then 500 at larger sizes, line-height 1.3 to 1.4.
- Card headline: 24px rising to 32px, weight 600 to 500, line-height 1.3 to 1.6.
- Small headline: 20px rising to 24px; then 16px rising to 18px; then 14px rising to 16px, all weight 600.
- Body: 16px, weight 400, line-height 1.6. Bold body keeps 16px at weight 700.
- Secondary body: 14px, line-height 1.7, in regular and bold.
- Lead paragraph: 18px rising to 20px, line-height 1.7 to 1.8.
- Eyebrow and label text: 10px rising to 12px, weight 600, letter-spacing about 0.01em, often paired with a tiny shape glyph.
- Giant fact numerals: 80px rising to 120px, weight 500, letter-spacing -0.03em, line-height 1.3, used for the "1 in 7" style statistics.

Corners are generously rounded everywhere. Buttons are full pills with a 50px radius. Cards use 35px to 40px radii, large panels 50px to 58px, small chips 12px to 20px, and the navigation pill has one nearly square corner (about 3px) with the other three corners at about 2rem, giving it a distinctive speech-bubble silhouette. Decorative geometry is a recurring vocabulary: semicircles, quarter fans, octagons, plus signs, hearts, small circles, and blob-like unions, always flat-filled from the palette.

## Header and navigation

The header is fixed to the top of the viewport, inset from the edges, with generous top padding of about 40px on desktop and about 15px on small screens. It does not span the full width as a bar; instead the navigation sits inside a floating warm-paper pill with the speech-bubble corner treatment described above. On the left of the pill are two wordmark placeholders side by side: the coalition wordmark, roughly 102px wide and 36px tall, and a partner wordmark of similar height, separated by a hairline. On desktop the pill also carries five text links — About the Alliance, Our Members, Knowledge Hub, Campaign, News and Events — and a pill-shaped Get Involved button. Each link sits on a soft lilac pill background that appears on hover, with a small decorative shape behind the label. Links point to `.example` addresses.

On smaller screens the pill becomes a full-width bar about 60px tall with a thin lilac border, the two wordmarks on the left, and a Menu button on the right outlined in sky blue with a 50px radius. Tapping Menu opens a full-screen overlay panel in warm paper containing three grouped columns: Explore (About the Alliance, What We Do, Our Impact, Members, Knowledge Hub, News and Events), Resources (For Young People, For Parents and Caregivers, For Businesses, Reports and Publications), and Get Involved (Become a Member, Join Our Network, Contact). Each overlay link is large, ink-coloured, and paired with a small shape glyph. A Close control returns to the page. The overlay also contains the newsletter signup described in the footer section, so the menu doubles as a conversion surface. The header pill itself slides down into place on first load and can tuck away while scrolling down, returning when the visitor scrolls up; the exact scroll thresholds are not recorded, so implement a simple, forgiving version of that behaviour.

## Hero

The hero sits on warm paper with top padding of about 150px on mobile and about 229px on desktop, and bottom padding of about 80px rising to 96px. A short eyebrow line reads "Bringing partners together to support young people's wellbeing at scale", preceded by a tiny shape glyph. Below it, the headline reads "Building a brighter future for young people, together" in the 50px to 56px hero size, centred on desktop within a wide measure. Inline inside the headline, one word is replaced or accompanied by a small rounded animated image chip, about 59px square, labelled "Animated placeholder: children smiling and waving", and a flat sky-blue decorative shape sits beside another word. The effect is a sentence with living punctuation.

Under the headline, a lead paragraph reads: "Businesses and organisations working side by side to turn awareness, investment, and partnership into action." Two pill buttons follow: a filled sky-blue "Get in Touch" and an outlined "Explore Our Impact", each with a rolling label on hover, where the text slides up and an identical copy slides in from below. Scattered around the hero are small flat shapes — a semicircle, an orange circle, a heart — positioned like confetti but kept clear of the text. The hero content enters in phases: eyebrow first, then headline words, then the paragraph and buttons, with the decorative backdrop shape scaling up behind them.

## Facts

Directly below the hero, three fact cards sit in a row on desktop and stack on mobile. Each card has a pale tinted background, a 40px radius, a small "Facts" eyebrow with a glyph, a giant numeral, and one sentence. The three fictional facts are:

- "1 in 7" — "teenagers in our fictional survey said worry had stopped them enjoying an ordinary week."
- "1 in 4" — "children in the story world grow up alongside a parent who is finding things hard."
- "1 in 3" — "young adults said they want to help friends cope with stress and feeling overwhelmed."

The numeral uses the 80px to 120px display size in ink or deep blue, and each card carries two or three tiny decorative figures in its corners that pop in with a scale-and-rotate entrance. Behind the row, a wide photographic placeholder strip shows labelled scenes such as "Photo placeholder: mother and baby at a community clinic" at the edges, partially cropped by the section. Cards rise and fade in with a stagger when scrolled into view.

## Why it matters and manifesto

The next section is a rich-text statement block. An eyebrow reads "Why It Matters", followed by the section headline "Because young people's wellbeing shapes the future". A short paragraph explains, in fictional terms, that early support changes school, work, family, and health outcomes for decades. Below, a manifesto panel with a pale lilac wash and a 50px radius carries the eyebrow "Our Manifesto" and the statement "Every young person deserves support that meets them where they are", set at card-headline size, with a pill button "Learn What We Stand For". A row of photographic placeholders with rounded corners — labelled scenes of children laughing, listening to music, blowing bubbles, learning in a classroom, and playing football — forms a gentle carousel or marquee beside or beneath the statement. Images are cover-cropped, corners rounded to about 35px, and each frame carries a slight rotation on hover on devices that support hover. Small shape figures float at the panel corners.

## Our impact and stories

A long storytelling section opens with the eyebrow "Our Impact" and the headline "Scaling meaningful support to connect with young people in real ways." A wide decorative background shape in pale blue runs behind the whole section, different in proportion on mobile and desktop. Six story cards follow, alternating alignment left and right on desktop and stacking on mobile. Each card contains a large photographic placeholder (about a 3:2 crop), a coloured story marker glyph, a name line such as "Mina, 12 — fictional coastal town", a "Read Mina's Story" pill link, and two or three sentences of fictional story copy. Invent six stories with invented names, ages between 9 and 22, and invented places; themes may include peer support at school, a community play kit after a storm, a school counsellor, a family support worker, a child-friendly space, and a young social worker helping others. Keep every detail clearly fictional and warm in tone, ending each story on progress rather than pity.

After the stories, a report banner promotes a fictional publication: "From youth insights to shared action, explore how the Alliance helps support young people where they are", with a pill button "Download the Youth Insights Report" linking to a `.example` address. The banner sits on a lime or lilac wash with a large decorative shape and enters with a soft rise.

## What we do

This section opens with the eyebrow "What We Do", the headline "Turning commitments into action", and the line "Between awareness and action, there is space for change. We unite businesses and foundations to support young people's wellbeing." Four pillar cards follow in a grid, two by two on desktop and stacked on mobile. Each card has a large flat shape icon in its own palette colour, a card headline, and two sentences:

- "Increase Awareness" — using a collective voice to reduce stigma and elevate youth perspectives.
- "Mobilise Investment" — aligning resources so funding reaches support where it is needed most.
- "Drive Collective Action" — bringing diverse partners together into coordinated programmes.
- "Strengthen Support Systems" — connecting communities and services so help is easy to reach.

Cards have 40px radii, pale tinted fills that differ per pillar, and an icon that scales and rotates slightly on hover. The grid enters with a staggered rise; on mobile each card's media shape scales from slightly enlarged to rest as it enters.

## Members

The members section opens with the eyebrow "Meet Our Members" and the headline "Members across sectors unite for a common goal", followed by "Together, Alliance members mobilise resources and action to support young people worldwide" and a pill button "Get to Know Our Members". Below is a playful logo wall: eight to twelve fictional member wordmarks, each a labelled placeholder such as "Logo placeholder: Northwind Toys" or "Logo placeholder: Harbor Bank Foundation", seated inside an irregular frame shape — some rounded rectangles, some pills, some bowtie-like outlines — so the wall feels like a tray of stickers rather than a corporate grid. Frames are outlined in lilac or sky blue, logos sit centred at about 139px by 41px, and each logo slides in from the side with a small overshoot while its marker shape pops in with a rotate-and-settle. Invent every member name; no real company names anywhere.

## Campaign

A campaign panel promotes one fictional public campaign. The eyebrow reads "Campaign", and the headline reads "Our Quiet the Noise campaign helps young people recognise the inner noise that can make it harder to reach out, and offers practical tools to turn it down and turn up connection." A pill button "Explore the Campaign" links to a `.example` address. The panel uses a marigold-tinted wash, a large photographic placeholder labelled "Photo placeholder: teenager with headphones, eyes closed, smiling", and floating shape figures. The panel background fades in first, then the eyebrow, headline, and button rise in sequence with overlapping timing.

## Current highlights

A highlights section opens with the eyebrow "Current Highlights", the headline "See the Alliance in action", and a text link "View News and Events". Three content cards follow in a row on desktop, stacking on mobile. Each card has a photographic placeholder at the top with rounded corners, a small tag row with a tag glyph showing a type and language such as "Report · English", a card headline, and an arrow button in a flat shape at the corner. The three fictional items are a perception report, a recorded virtual event about innovation and creativity, and an article titled "On Our Minds". Cards enter with a pop: rising, fading, and scaling from slightly small with a springy ease, staggered across the row. On hover, the card image scales gently and the arrow shape rotates.

## Make a difference

The closing conversion section opens with the eyebrow "Make a Difference With Us" and the headline "Join a shared movement for youth wellbeing". Three audience cards follow, each with a shape icon, a headline, two sentences, and a pill button:

- "Businesses and Foundations" — "Turn awareness, investment, and partnership into action for children and young people." Button: "Partner With Us".
- "Collaborators" — "Work alongside the Alliance to expand care, resources, and opportunities where they matter most." Button: "Collaborate".
- "Young People and Caregivers" — "Find guidance, community, and support made with and for young people, and the adults beside them." Button: "Explore Support".

Cards use pale washes in lilac, lime tint, and marigold tint respectively, 40px radii, and the same staggered pop entrance as the highlights. Buttons use the rolling-label hover.

## Newsletter and footer

Above the footer, a newsletter block carries the headline "Get the latest in your inbox", an email input with the placeholder "Email address", and a pill "Subscribe" button. Validation messages are part of the design and must be implemented: an empty field shows "Please enter your email address.", a malformed address shows "Please enter a valid email address.", and a simulated failure shows "Something went wrong. Please try again." Messages appear under the field in small text; a successful submit shows a short thank-you line in place of the form. The same block appears inside the mobile menu overlay.

The footer is a full-bleed sky-blue field with overflow clipped. At the top are the two wordmark placeholders at large size, roughly 194px and 206px wide on desktop. Below, three link columns repeat the Explore, Resources, and Get Involved groups from the menu, in white or ink text with rolling-label hovers. A bottom row carries "© Brightmind Alliance", the contact email `hello@brightmind.example`, and small links labelled Contact, Legal, Accessibility, and Credits, all pointing to `.example` addresses. Behind the footer content, oversized flat letterforms and shape glyphs in slightly deeper or paler blue are cropped by the footer's edges, including a green union shape, so the footer feels like a poster. Footer links and columns rise in with a stagger when the footer enters view.

## §8A Motion Table

Timings below are measured values only. Where a behaviour was not measured, it is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Header pill and its items | Slides down from slightly above while fading in; items stagger in | Shell duration not recorded as a single value; 450ms per item, 45ms stagger | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Page load | Hero eyebrow, headline, paragraph, buttons | Phased entrance: eyebrow, then headline words rising, then paragraph and actions | Headline 500ms with 100ms stagger; paragraph and actions 400ms | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Page load | Hero decorative backdrop shape | Scales up and rotates into place behind the headline | 400ms | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Hover | Navigation link shape behind label | Shape scales and rotates in while fading | 560ms | cubic-bezier(0.34, 1.28, 0.64, 1) for transform, cubic-bezier(0.16, 0.84, 0.44, 1) for opacity |
| Hover | Button rolling label | Label column translates up by one line, duplicate label rolls in | 250ms | cubic-bezier(0.48, 0.04, 0.52, 0.96) |
| Hover | Button arrow or badge shape | Rotates and scales up inside the pill | 600ms | cubic-bezier(0.38, 0.02, 0.2, 1) |
| Hover | Wordmark links | Opacity softens | 400ms | cubic-bezier(0.48, 0.04, 0.52, 0.96) |
| Hover | Card background wash and corner radii | Wash colour and corner radius morph between states, some with a 100ms delay | 400ms, delay 0ms or 100ms | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Scroll into view | Section eyebrow, headline lines, paragraph, actions | Rise about 16px and fade, overlapping in sequence; headline words may start in deep blue and settle to ink | 400ms base, stagger about 100ms; slower eyebrow variant not recorded as a single value | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Scroll into view | Headline words, blur variant | Words rise from below with a blur that clears | 850ms, 200ms stagger | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Scroll into view | Headline characters, scrub variant | Characters fade and unblur tied to scroll position | 200ms per character, scrubbed | cubic-bezier(0.48, 0.04, 0.52, 0.96) |
| Scroll into view | Fact cards and pillar cards | Rise about 32px to 60px, scale from about 0.95, fade in, staggered | 400ms, stagger 120ms to 160ms | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Scroll into view | Highlight and audience cards | Pop entrance: rise, fade, scale from about 0.9 with overshoot | 400ms | cubic-bezier(0.34, 1.28, 0.64, 1) |
| Scroll into view | Member marker shapes | Scale from 0.55, overshoot to 1.2 with rotation, settle to 1 | 550ms | cubic-bezier(0.34, 1.28, 0.64, 1) |
| Scroll into view | Member logos | Slide in from 16px to the side, scale overshoot to 1.06, settle to 1 | 500ms | cubic-bezier(0.34, 1.28, 0.64, 1) |
| Scroll into view | Filter or tag icons on cards | Scale from 0.12 while rotating from -90 degrees to rest; reduced-motion variant scales from 0.92 without rotation | 560ms | cubic-bezier(0.34, 1.56, 0.64, 1); reduced variant cubic-bezier(0.16, 0.84, 0.44, 1) |
| Scroll into view | Story and carousel images | Frames scale and rotate slightly into rest; mobile carousel frames transition transform | 400ms | cubic-bezier(0.48, 0.04, 0.52, 0.96) |
| Tap | Mobile menu button and overlay | Overlay panel expands in height while content rises; closing reverses with a softer ease-in | Panel duration not recorded as a single value; content 400ms | cubic-bezier(0.16, 0.84, 0.44, 1) |
| Scroll | Header pill tuck-away | Pill translates up out of view and returns | 400ms | cubic-bezier(0.48, 0.04, 0.52, 0.96) |
| Any | Generic colour, background, border, opacity, and transform transitions | Standard interface feedback | 250ms fast, 400ms base, 600ms slow | cubic-bezier(0.48, 0.04, 0.52, 0.96) or cubic-bezier(0.16, 0.84, 0.44, 1) |
| Any | Decorative shape idle loop | Slow rotation of fan shapes with a pause between cycles | not recorded | not recorded |

Reduced motion: when the visitor prefers reduced motion, entrances are skipped entirely and elements appear in their final state; the one measured exception is the card icon entrance, which keeps a gentle 560ms scale from 0.92 without rotation. Implement that behaviour globally.

## Responsive

Measured breakpoints are 480px, 640px, 768px, 1024px, and 1240px, with the main layout shifts at 768px, 1024px, and 1240px. Below 1024px the header collapses to the bar-plus-overlay pattern, the fact cards, pillar cards, story cards, highlight cards, and audience cards stack in a single column, and the impact section background switches to a taller mobile proportion. Story and carousel imagery is full-width below 1240px and about half-width at and above it. Type steps down at the smaller breakpoints: the hero headline from 56px to 50px, section headlines from 38px to 30px, card headlines from 32px to 24px, lead text from 20px to 18px, labels from 12px to 10px, and fact numerals from 120px to 80px. Hover-only effects, such as image rotation and label rolls, apply only on devices that report hover capability; touch devices get the same content without them. Tablet behaviour between 768px and 1024px is breakpoint-inferred: two-column card grids are acceptable there, but the single-column stack must remain clean, and nothing may rely on hover to be understood. Both a desktop viewport around 1440px wide and a phone viewport around 390px wide were observed; the phone page is much taller because every section stacks, which is expected and correct.

## What does not exist

There is no cookie or consent banner, no account system, no login, no search, no donation checkout, no shopping cart, no comments, no live chat, no video player with sound, no map, no language switcher in the header, and no dark mode. There are no real photographs, real logos, real statistics, or real people; every visual is a labelled placeholder and every name is invented. There is no second page in this build: navigation links point to `.example` addresses and do not need destinations. There is no preloader or splash screen; the hero entrance is the first motion the visitor sees.

## Build

Build a single self-contained page with semantic sections in the order specified: header, hero, facts, why it matters and manifesto, impact stories, report banner, what we do, members, campaign, highlights, make a difference, newsletter, and footer. Use the seven-colour palette as design tokens, the type scale as named styles, and the radius system consistently. Implement entrances with an intersection observer that adds a visible state once per element, using the durations and easings in the motion table; implement the rolling button labels, navigation link shapes, and card hovers in pure CSS transitions. The mobile menu overlay must trap focus while open, close on Escape, and restore focus to the Menu button. The newsletter form validates in the browser and shows the specified messages without sending anything anywhere. Decorative shapes are inline vector graphics filled from the palette, marked decorative for assistive technology. Placeholder boxes carry visible labels and a subtle diagonal pattern or tint so they read as intentional placeholders, not broken images.

## Verify

Check the finished page against this list. The header pill floats, collapses to a bar with a working menu overlay below desktop widths, and every link uses a `.example` address. The hero headline contains the animated image chip and shape, and both buttons roll their labels on hover. The three fact cards show giant numerals and stack cleanly on a phone. Six fictional stories alternate on desktop and stack on mobile, with no real names or places anywhere. The four pillars, member logo wall, campaign panel, three highlights, and three audience cards are all present with invented names only. The newsletter form shows each validation message correctly and a thank-you state on success. The footer is a sky-blue poster with cropped letterforms and the `.example` contact email. Only the seven palette colours appear as flat fills. Motion matches the table, reduced-motion visitors see final states immediately, and no cookie banner, modal, or chat widget appears at any viewport. Finally, resize from wide desktop to a narrow phone and confirm no overlap, no clipped labels, and no horizontal scrolling.
