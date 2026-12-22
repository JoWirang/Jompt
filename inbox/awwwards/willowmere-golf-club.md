---
title: Willowmere Golf Club — A Century on the Fairways
sourceUrl: https://www.elmridgecc.com
siteType: Landing Page
author: tole
tags: golf, country-club, heritage, membership, editorial
---

# Willowmere Golf Club — A Century on the Fairways

## Role

You are a senior front-end engineer and editorial art director rebuilding a single long-form landing page for a fictional private golf and country club. Build one self-contained page that feels like a printed club annual brought to the web: deep green panels, warm cream paper, oversized mixed serif-and-script display headlines, full-bleed photographic placeholders, hairline rules, and quiet, confident motion. Every name, place, date, number, and sentence on the page is invented for this build. Do not copy any real club's identity, copy, photography, logo, or contact details.

## Goal

The page must persuade three audiences in one scroll: prospective members who want a home course and a community, couples and companies planning weddings and private events, and invited guests who need etiquette and arrival guidance. It opens with a cinematic hero, tells a hundred-year story, presents two championship courses with counting statistics, explains membership and its three tiers, sells the events setting, celebrates community, sets guest expectations, closes with heritage and a membership call to action, and ends in a footer with contact details, quick links, and a newsletter signup. A marquee and sticky header frame it.

## Rules

- One page only. Navigation items are in-page anchors or clearly inert links; do not build sub-pages, booking flows, member portals, or checkout.
- All copy is the fictional copy supplied in this specification. Do not invent additional real-world claims, real place names, or real people.
- Media is shown as labelled placeholder boxes with descriptive labels and aspect ratios, never as hotlinked photographs and never as blank grey rectangles without a label.
- No cookie banner, consent dialog, privacy pop-up, or tracking notice is built or replicated in any form.
- No proprietary font names in the build. Choose freely available typefaces by character, as described in the palette and type section.
- Contact details use only the fictional details given here, with `.example` addresses and links.
- Motion must respect `prefers-reduced-motion`: when reduced motion is requested, reveals, marquee, counters, and panel transitions settle instantly to their final state.
- The page must remain fully readable with JavaScript disabled: headlines, statistics at their final values, and all body copy visible without any reveal step.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed and nowhere supplemented with invented brand colours:

- Near-black green `#0d1a0f` — deepest panel, footer, and ink colour.
- Deep club green `#213f30` — primary panels, buttons, announcement bar, mobile menu.
- Mid fairway green `#34634f` — secondary surfaces, member-login menu rows, hover states.
- Warm cream `#f3eada` — paper background and light text on green.
- Pale paper `#f5f5f0` — lightest section background.
- Sand `#ead7c3` — accent for rules, labels, and quiet highlights on dark panels.
- Shadow green `#101d11` — gradient depth behind imagery and panel edges.

No gold, navy, or bright accent. The mood is forest, parchment, and stone.

Type is a three-voice system chosen by character, not by brand name:

- Display serif: a high-contrast Didone-style serif with sharp hairlines, used in large uppercase lines with tight leading (line-height around 1.0) and slight negative tracking. Desktop display size steps between roughly 52px and 90px depending on viewport band; the hero headline is the largest text on the page.
- Display script: a flowing calligraphic script, always lowercase-feeling and sentence case, set much larger than the serif line it pairs with — roughly one-and-a-half times the serif size, up to about 140px on wide screens — with line-height between 0.76 and 1.0 so it overlaps and interlocks with the serif line above or below it. Every major headline is this pairing: one or two uppercase serif lines locked together with one script line.
- Brand sans: a clean humanist sans in uppercase for navigation, buttons, labels, and eyebrows, around 14–16px, regular weight, generous letter spacing on small labels.
- Body sans: a friendly geometric-humanist sans at 16px base, line-height about 1.5, for paragraphs. Body copy is never justified; it is left-aligned in measured columns of roughly 55–65 characters.

Buttons are rectangular with square corners (border-radius 0), minimum height about 65px for primary calls to action, padding roughly 20px by 36px, uppercase brand-sans text at 16px. Cards and panels are likewise square-cornered with 1px hairline borders in cream or sand; only small circular elements such as icon discs use a 50% radius. Section padding uses a page gutter of about 32px on desktop, tightening on smaller screens. The announcement bar is about 40px tall; the header about 82px tall.

## §2 Announcement bar and header

At the very top sits a slim deep-green announcement bar, about 40px tall, split into two zones. On the left, a horizontally scrolling marquee repeats one invitation — "Now welcoming new members — come for a visit and see the club for yourself." — as a continuous loop of identical items separated by generous spacing. On the right, a row of small meta items in uppercase brand sans shows club hours ("7 AM – 10 PM"), a temperature ("21°C"), and a wind reading ("12 KM/H NW"), each separated by hairline dividers. On mobile the marquee remains and the meta items compress into a single row beneath or beside it without wrapping awkwardly.

Below it, the header is sticky, about 82px tall, transparent over the hero and settling onto a solid deep-green or cream ground once the page scrolls, with the exact scroll behaviour left unrecorded beyond that state change. Left: the club wordmark as text, "WILLOWMERE", in the brand sans with a small script "golf club" tucked beneath or beside it. Centre or right: primary navigation in uppercase — Our Story, The Courses, Membership, Weddings & Events, Community, Guests, Contact — each link carrying an underline that grows from the left on hover. Far right: a language toggle labelled "FR", a "Member Login" button with a small right-pointing arrow that opens a dropdown of two rows ("Tee Times" and "Clubhouse") on the mid-green surface, and a solid "Inquire Now" button. On narrow screens the navigation collapses behind a hamburger toggle of three uneven horizontal strokes; opening it slides in a full-height deep-green panel occupying the right half of the viewport (about 50vw, full width on the smallest screens) with large stacked links, the member-login and language options, the inquire button, and a close cross in the corner.

## §3 Hero

The hero fills the first viewport. Behind everything is a full-bleed media placeholder labelled "Placeholder — aerial fairways at dawn, slow cinematic pan" with a dark green scrim gradient rising from the bottom so cream text stays legible. If a video is used in the build, it is muted, looping, plays inline, has no controls, and a still placeholder shows until it can play; the placeholder alone is an acceptable final state.

Centred or lower-left over the media, the headline pairing reads, in uppercase serif, "A CENTURY OF GOLF." followed by the script line "A club built for what's next." The script line is dramatically larger and overlaps the serif line's baseline. Beneath, a sub-row spreads three elements across the width: left, "Est. 1928 — Willowmere Valley"; centre or right, a short supporting sentence, "Two championship 18-hole courses, 420 acres, and a hundred years of tradition in the making."; and a contact cluster with "Call us: 555-014-2200" and a primary button "Inquire About Membership" whose arrow slides in on hover. A second, quieter text link, "Our story", sits below with the growing underline treatment. On mobile the headline re-breaks into shorter stacked lines — "A century / of golf. / A club built /" in serif with "for what's next." in script — and the sub-row stacks vertically with the button full width.

## §4 Our story

A cream paper section with a small uppercase eyebrow, "Our story", then the headline pairing: serif "ROOTED IN 1928." and "BUILDING FOR THE" with script "next hundred years." Two columns of body copy follow on desktop, one column on mobile. The fictional copy reads: "Founded in 1928 among the willow-lined lanes of the valley, Willowmere has spent a century becoming one of the region's most storied clubs. In 1962 the club moved to its present grounds, where two championship 18-hole courses now stretch across 420 contiguous acres, framed by dry-stone walls that once marked the old farm boundaries." And: "Today Willowmere is a 36-hole club with a membership that spans generations and a junior academy already shaping its future — proof that a century-old club can still be building for what comes next." A text link "Contact us" with the underline treatment closes the section. A wide placeholder labelled "Placeholder — clubhouse terrace in late light" may sit beneath the copy, full width, in a cinematic ratio.

## §5 The courses

A deep-green panel section. Eyebrow: "The courses". Headline pairing: serif "TWO CHAMPIONSHIP COURSES." with script "One unforgettable setting." Below the headline, a statistics band of five counting numbers, each with a small uppercase label: Established 1928; Total holes 36; Par rating 72; North Course 6,940 YDS; South Course 6,715 YDS. The numbers count up from 1 to their final value when the band scrolls into view, with thousands separators where needed, and they must show their final values immediately if motion is reduced or scripting is unavailable.

Body copy in cream: "Together, our two 18-hole courses offer 36 holes of championship golf across 420 contiguous acres — among the most complete golf experiences in the valley. Historic stone walls frame our fairways and blend heritage with modern excellence. Our greens are kept to a championship standard, and the courses have hosted many of the region's finest players over the decades. Whether you are chasing a low round or simply enjoying the walk, 36 holes rarely matched anywhere await." A second paragraph: "Beyond the fairways, the clubhouse offers a warm lounge and a dining room overlooking the course — home to a team that has spent generations perfecting hospitality, with upgrades to the entrance and gathering spaces already underway." A row of three placeholders follows, labelled "Placeholder — fairway over water", "Placeholder — golfer on the green", and "Placeholder — course landscape detail". Two actions close the section: a solid button "Download scorecards" and a text link "Learn more".

## §6 Membership welcome

A membership stage section in which a text panel and a media panel sit side by side and settle into place with a long, soft slide when the section first becomes ready on screen — the media arriving a fraction after the panel. Eyebrow: "Welcome". Headline pairing reversed in order: script "Membership" first, then serif "AT WILLOWMERE / GOLF CLUB". Copy: "Willowmere welcomes members who want more than a tee time: a home course, lifelong friendships, and a legacy worth passing down. Whether you are new to the valley or have played here for decades, we offer a few different ways to belong." And: "Membership at Willowmere also opens doors beyond our own gates. Members enjoy reciprocal access to partner clubs, so the course is never far from home." A primary button, "Inquire About Membership", sits beneath. The media side is a tall placeholder labelled "Placeholder — member on the first tee at sunrise".

## §7 Membership types

A bordered panel section on cream. Eyebrow: "Membership types". Headline pairing: serif "FLEXIBILITY SHAPED / AROUND YOUR" with script "specific needs." Below, three tier columns separated by hairlines, each with a serif tier name, a short paragraph, and no prices anywhere on the page. Full Membership: "Unlimited access to both championship courses, year-round, with full playing and social privileges. This is membership at Willowmere in its truest form." Limited Play Membership: "A more flexible option for those who want access to the club without a full-time commitment, ideal for members balancing golf with a busy schedule or other priorities." Corporate Membership: "For business professionals looking for a place to build relationships and entertain clients, our corporate memberships offer flexible access built around how you work." A single primary button, "Inquire About Membership", closes the section. On mobile the three columns stack with hairlines between them.

## §8 Weddings and events

A bordered panel section with a media-led layout. Eyebrow: "Weddings & Events". Headline pairing: serif "A SETTING / FEW VENUES" with script "can match." Copy: "Set across 420 acres, Willowmere is an idyllic backdrop for weddings, corporate gatherings, and private celebrations. Say 'I do' in our landscaped outdoor ceremony space, with an elegant indoor option on standby, then celebrate in our dining room and lounge, with our own in-house catering team and licensed bar service, and support on hand for every detail, from planning to last dance. We also host corporate tournaments and private gatherings for groups of every size, and we are expanding our events program in the year ahead to make planning here even easier." Second paragraph: "Planning something for your business specifically — a client appreciation day, executive retreat, or team outing? Our events team will build a package around your group, from golf to dining to full use of the clubhouse." A button, "Request a Quote", follows. Beside or beneath the copy, a small gallery of placeholders labelled "Placeholder — outdoor ceremony setup", "Placeholder — guests celebrating outdoors", "Placeholder — couple on the grounds", and "Placeholder — fountain on the property".

## §9 Community

A bordered panel section. Eyebrow: "Community". Headline pairing: serif "BUILDING A" with script "lasting community." Copy: "For a century, Willowmere has been more than a golf club; it has been a gathering place for families, friends, and generations of valley families. Some of our best moments repeat themselves every year: the same tee times held by the same foursomes, the junior academy graduates who come back as full members, the clubhouse tables where three generations of one family have sat down for the same Sunday round." And: "That is not nostalgia. It is what happens when a club is built to last. Willowmere today is open to anyone who shares the values this club has always stood for, and it is exactly what we are building toward for the next hundred years, one member and one tradition at a time." A text link, "Join the community", closes the section, with a placeholder labelled "Placeholder — three generations at one clubhouse table" alongside.

## §10 Guests

A bordered panel section. Eyebrow: "Guest information". Headline pairing: serif "GOOD GOLF STARTS" with script "with good form." Copy: "Willowmere is a private club, and we are glad to have you. Collared golf shirts are required on the course (no denim, joggers, or cargo wear), and we ask guests to use phones with discretion and to care for the course — replacing divots, repairing ball marks, and raking bunkers as you go. Golf bags stay outside the clubhouse." And: "When you arrive, follow the signs behind the clubhouse to drop off your clubs, or park and take the path beside the pool — the driving range and bag shop are just steps away. On the course, keep pace with the group ahead, play ready golf, and keep carts on the path around tees and greens." A text link, "Contact us", closes the section.

## §11 Heritage and dual call to action

A heritage wrap section, the emotional close of the page. Eyebrow: "Heritage". Headline pairing: serif "WHERE / TRADITIONS" with script "take root." Copy: "At Willowmere, some of our best moments repeat themselves every year — the same tee times held by the same foursomes, the junior academy graduates who come back to play as adults, the clubhouse tables where three generations of one family have sat down for the same Sunday round." And: "That is not nostalgia. It is what happens when a club is built to last — and it is exactly what we are building toward for the next hundred years, one member and one tradition at a time."

Beneath, a dual call-to-action row of two large media cards, each about 375px tall on desktop, with a placeholder image area, a dark scrim, a label, and an arrow that slides in on hover while a deep-green wash fades over the media. Card one is labelled "MEMBERSHIP" with the action "Inquire now"; card two is labelled "LOCATION" with the action "Visit us". On mobile the cards stack full width.

## §12 Footer and newsletter

The footer is a near-black green panel. Its top area carries an enormous wordmark, "WILLOWMERE", set as individual letters that rise and fade into place one by one with staggered timing when the footer first scrolls into view, each letter starting translated down out of a clipped mask. Below the wordmark, columns: Contact — "Mon–Sun, 7am–10pm", "12 Willowmere Lane, Willowmere Valley", "555-014-2200 ext. 201", and the email link "hello@willowmere.example"; Quick Links — Our Story, The Courses, Membership, Weddings & Events, Community, Guests, Contact; Member Login — Tee Times, Clubhouse; Legal — Privacy Policy. A newsletter block carries the script headline "Stay in the loop.", an email field with the label "Email address", supporting text "News, events, and updates from the club.", and a submit button; on submit it swaps in place to a thank-you state headed "Thank you for signing up." with the line "You will receive news, events, and club updates in your inbox." The bottom row shows "© 2026 Willowmere Golf Club. All rights reserved.", social text links "INSTAGRAM", "FACEBOOK", "LINKEDIN" pointing at `https://social.example/willowmere`, and the line "Est. 1928 · Willowmere Valley".

A newsletter modal is also part of the page, opened from a discreet flag or button rather than forced on arrival. It pairs the headline serif "BE PART OF WHAT" with script "comes next", copy reading "For a hundred years, Willowmere has been shaped by the people who show up: the members who return year after year, the junior academy graduates who come back to play as adults, the families who have made this course part of their story. We are entering an exciting new chapter, and we want you along for it. Sign up to hear about membership openings, upcoming events, and what is ahead for the club, straight from us, before anyone else.", an email field, and the note "News, events, and updates from the club." It has a clear close control and closes on backdrop click and on Escape.

## §8A Motion Table

Reconciliation order applied: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed by one of those routes is written as not recorded and must not be invented in the build. Consent-related transitions observed during capture are excluded from this table and from the build entirely.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, continuous | Announcement marquee track | Items translate horizontally in a seamless infinite loop | 28000ms | linear | Rendered capture, mobile; stylesheet agrees |
| Scroll into view, once | Section headline lines (hero, story, courses, membership, types, events, community, guests, heritage, newsletter) | Each line fades in, un-blurs from a soft blur, and rises a short distance; lines stagger | 1125ms per line, 210ms stagger | power2.out character (strong ease-out) | Script literal; trigger at top 92% of viewport, once only |
| Scroll into view, once | Course statistics numbers | Count up from 1 to final value with ease-out quintic character; numbers stagger by index | 3200ms per number, 200ms index stagger plus any per-number delay | ease-out quintic | Script literal; observer threshold 0.35, root margin bottom −10% |
| Section becomes ready | Membership panel and media | Both slide/settle into place via transform; media delayed behind panel | 1250ms, media delay 70ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, both viewports; stylesheet agrees |
| Scroll into view, once | Footer wordmark letters | Each letter rises from below a clipped mask and fades in, staggered per letter | 900ms, per-letter delays observed from 0ms to 945ms | transform cubic-bezier(0.22, 1, 0.32, 1); opacity cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture, both viewports; stylesheet agrees |
| Hover | Navigation and footer links | Underline scales in from the left, transform-origin at left edge | 300ms | not recorded (default) | Stylesheet |
| Hover | Primary buttons | Background and colour shift; arrow expands from zero width and fades in with a small left margin | background/colour 200ms; arrow width, margin, opacity 250ms | not recorded (default) | Stylesheet |
| Hover | Header inquire button and member-login rows | Background shift | 200ms | not recorded (default) | Stylesheet |
| Toggle | Member-login dropdown | Fades and toggles visibility; toggle arrow rotates | 200ms | not recorded (default) | Stylesheet |
| Toggle, mobile | Mobile navigation panel | Slides in from the right; visibility flips with the slide | 450ms; visibility delayed 450ms on close | cubic-bezier(0.22, 1, 0.32, 1) | Stylesheet |
| Hover | Dual call-to-action media cards | Border colour shifts; deep-green wash fades in over media; arrow expands and fades in | border 300ms; wash opacity 350ms; arrow 250ms | not recorded (default) | Stylesheet |
| Page navigation | Striped page-transition overlay | Vertical stripes sweep across in sequence | 600ms per stripe, 30ms stagger | cubic-bezier(0.65, 0, 0.35, 1) | Stylesheet variables; not triggered during capture |
| Load | Hero media | Still placeholder first, video attached after load if present | not recorded | not recorded | Markup observation |
| Scroll | Header ground change, parallax, smooth scrolling feel | State change observed in structure; timing not recorded | not recorded | not recorded | Not measured; do not invent |
| Any | Newsletter modal open/close | Present in page; entrance timing not recorded | not recorded | not recorded | Not triggered during capture |

Reduced-motion behaviour is part of the specification, not an afterthought: the marquee stops, headline lines appear in final state, counters jump to final values, the membership stage and footer letters settle instantly, and the striped page transition is removed.

## Responsive

Measured breakpoint bands in the stylesheet cluster around 640px, 720px, 767/768px, 900/901px, 1199/1200px, 1300px, 1400px, 1425px, and 1439/1440px, with hover-capable pointer queries gating hover treatments and a landscape tablet band between 768px and 1199px. In the build, honour the intent rather than every pixel: below about 768px the page is single-column, headlines use their mobile line breaks with display sizes stepping down through roughly 64px serif / 104px script in the hero to about 31–46px serif / 46–90px script in later sections, the navigation becomes the slide-in panel, the statistics band wraps, tier columns and dual cards stack, and the footer columns collapse into a single stack with the wordmark scaling to fit the width. Between 768px and 1199px, two-column copy narrows, display sizes sit near 52px serif / 102px script, and header padding tightens. At 1200px and above the full editorial layout applies with the widest display sizes. No horizontal scrolling at any width; the marquee and wordmark are the only elements allowed to overflow, and both are clipped by their containers. Touch targets for buttons, toggles, and links are at least about 44px tall on mobile.

## What does not exist

- No cookie or consent banner, preferences dialog, or tracking notice of any kind.
- No prices, dues tables, joining fees, or payment forms anywhere.
- No online booking, tee-time reservation flow, or member portal beyond the two inert dropdown rows.
- No photo gallery lightbox, carousel, slider, or testimonial rotator.
- No blog, news list, event calendar, scorecard viewer, or course map — "Download scorecards" is a single inert action.
- No search box, chat widget, weather widget beyond the three static meta items, or social feed embed.
- No second language version of the page; the "FR" toggle is a label only.
- No sticky bottom bar, exit-intent pop-up, or auto-opening modal on arrival.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per numbered part above, and footer. Use CSS custom properties for the seven palette values, the page gutter, announcement and header heights, and display sizes per breakpoint band. Headline pairings are a reusable component: an uppercase serif stack plus a script line with negative overlap, with separate desktop and mobile line-break variants swapped by breakpoint. Implement the marquee as a duplicated track translating on a 28000ms linear infinite loop, paused under reduced motion. Implement headline reveals, counters, membership stage, and footer letters with an intersection observer matching the triggers in the motion table, adding final-state classes once; content must be visible by default and only enhanced when scripting runs, so a no-script render is complete. The member-login dropdown and mobile panel are button-controlled with `aria-expanded`, Escape closes both, and focus returns to the toggle. The newsletter form validates an email shape client-side, prevents navigation, and swaps to the thank-you state; the modal traps focus while open. Placeholders are figure elements with a labelled caption chip showing the placeholder description, a subtle diagonal texture or gradient in the green family, and fixed aspect ratios so layout never shifts. All links that leave the page point at `.example` addresses; in-page links use section anchors.

## Verify

- Header, announcement marquee, hero, story, courses with five statistics, membership welcome, three tiers, events, community, guests, heritage with dual cards, footer with rising wordmark, and newsletter modal all present in order, with the fictional copy exactly as specified and no real-world names, places, or contact details anywhere.
- Palette uses only the seven listed hex values for brand colour; no proprietary font names appear; buttons and panels are square-cornered.
- Motion matches the table: marquee 28000ms linear; headline lines 1125ms with 210ms stagger; counters 3200ms with 200ms index stagger; membership stage 1250ms with 70ms media delay; footer letters 900ms staggered; hovers at 200–350ms as listed; mobile panel 450ms. Nothing marked not recorded has been given an invented duration.
- With reduced motion enabled, every animated element is in its final state immediately and the marquee is still.
- With scripting disabled, all copy and final statistic values are visible.
- At roughly 390px wide there is no horizontal scroll, headlines use mobile breaks, navigation is the slide-in panel, and all stacks are single-column; at roughly 1440px wide the full editorial layout holds with no stretched placeholder distortion.
- Keyboard only: navigation, dropdown, mobile panel, modal, and forms are reachable and operable, focus is visible, and Escape closes overlays.
- No cookie banner or consent element exists in the DOM.
