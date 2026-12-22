---
title: Sister Circle Club
sourceUrl: https://www.lesamis.cc/
siteType: Landing Page
author: tole
tags: membership-club, women-community, experiences, pricing, auto-tabs
---

# Sister Circle Club

## Role

You are a front-end developer building a one-page marketing site for Sister Circle Club, a fictional members-only community where women make real friends through curated in-person experiences, one-to-one matching, and a private app. It is a landing page, not a working product: no account, checkout, application form submission, or member area. In order, the page contains: a slim announcement bar with a limited-time joining message and a countdown; a header with a wordmark, navigation links (About, Our story, Reviews, FAQ, Resources, For Partners, For Ambassadors), a "Join now" button and a "Log in" link, collapsing to a menu button on small screens; a hero with a large serif headline, a supporting line, "Join now" and "Get the app" calls to action, and warm photographic placeholder panels of women gathering; a short manifesto paragraph and an "As seen in" press row; an experiences introduction; six experience cards, each with a photographic placeholder, a title, a city label, a poetic description, a member quote with a name and a one-line bio, and a "Join to explore more" link; a "Build your circle" section with four auto-rotating tabs (Create a profile, Explore experiences, Matching, Stay connected) beside a large placeholder panel, with Pause and Play controls; a "How to join" section with three numbered steps; a "Your key to the circle" call-to-action band; a city pricing section where choosing a city swaps a membership card (monthly and quarterly prices, a one-time joining fee, and a benefits list) and a single event-pass card; three member reviews; a closing manifesto band with a "Join now" button; and a footer with navigation, a support address, app links, and legal links. All names, quotes, cities, figures, and prices here are fictional. Links are inert anchors or .example addresses. Add nothing beyond this specification.

## Goal

One page that feels like a warm editorial invitation: floral-white ground, seashell and linen panels, near-black text, a rust accent, and one soft blue used sparingly for pricing highlights. A refined high-contrast serif carries headlines at large sizes; a clean humanist sans carries body copy, labels, and buttons. Motion is calm and measured: the four circle tabs auto-rotate with a 300ms colour fade on the tab labels and a 200ms/400ms opacity crossfade on the panes, links and buttons fade over 300ms ease-in-out, and the mobile menu slides over 400ms. Where a duration is not recorded in §8A, do not invent one. Imagery is represented by labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Build exactly one page with the sections listed in the Role, in that order. Do not add a blog, event detail pages, a checkout, a login flow, or an application form.
- Use only the seven measured hex colours in §1. Every other colour need is described in words and mixed from the palette.
- Type is described by character only: a refined serif for display and headings, a clean humanist sans for everything else. Do not name or load any proprietary typeface.
- All imagery is a labelled placeholder box with a hairline border and a short caption naming what belongs there, for example "Placeholder: friends at a long dinner table". Never embed photographs, icon fonts, or external assets.
- Links point to in-page anchors or addresses ending in .example, for example hello@sistercircle.example. Never use a real domain.
- Motion timings come only from §8A. Anything marked "not recorded" must be implemented without a claimed duration, or left static.
- Respect prefers-reduced-motion: stop the tab auto-rotation, show the first tab statically, and remove fades and the menu slide.
- Header, tabs, city selector, Pause/Play, and all buttons must be fully keyboard reachable, with visible focus rings in the rust accent. The tab list uses proper tab semantics; Pause stops auto-rotation until Play is pressed.
- No consent banner, no pop-up, no chat widget, no autoplaying media, and no tracking scripts.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours only:

- Page ground, floral white: #fcf8f3
- Panel and card surface, seashell: #f1ebe7
- Primary text, near-black: #1b1b1b
- Accent, rust (buttons, links, active tab, focus rings): #a34022
- Secondary text and warm brown details: #68513f
- Soft blue highlight (pricing panels and selected city): #c1dbee
- Inverse surface and on-accent text, white: #ffffff

Buttons are rust with white text, or white/outlined with near-black text. Dividers are 1px lines in the warm brown at low opacity, described in words rather than extra hex values. Cards sit on seashell or white with soft low shadows.

Type character: a refined, high-contrast serif for the hero headline and section headings, regular weight, line-height about 1.2; a clean humanist sans for body, labels, navigation, and buttons. Measured size scale: display 60px and 56px; headings 50px, 44px/42px, 32px/30px, and 24px; body 20px, 19px, and 17px; labels and small text 16px down to 12px. The hero headline uses the 56px display step on desktop and drops toward the 32px heading step on small screens. Eyebrow labels are small sans, letter-spaced, in rust or warm brown.

Radii measured across the page: 8px and 10px on cards and inputs, 20px and 24px on large panels, 100px and fully round on pill buttons and chips. Content is centred with generous side padding; sections breathe with large vertical padding. Breakpoints measured in the stylesheet: 479px, 767px, 991px, 1280px, 1440px, and 1920px.

## Announcement bar and header

A slim bar across the very top carries a centred message such as "Last chance to join this season before prices rise — ends in:" followed by a live countdown readout (days, hours, minutes, seconds) in tabular figures. The countdown ticking behaviour beyond updating once per second is not recorded; do not claim an animation for it.

Below it, the header is floral-white with a hairline bottom border: wordmark left; About, Our story, Reviews, FAQ, Resources, For Partners, and For Ambassadors links centre-right; a rust pill "Join now" button and a plain "Log in" link at the far right. Link colour fades over 300ms ease-in-out on hover. On screens up to 991px the links collapse behind a menu button; opening it slides a nav panel in with a 400ms transform transition, ease (see §8A). The panel lists Our story, Reviews, FAQ, Log in, and Join now stacked large, with a close control and Escape-to-close.

## Hero

The hero is centred, generous vertical padding, on the floral-white ground. A large serif headline reads "Your family of girlfriends", followed by a 20px sans supporting line: "Join a members-only club for ambitious women to connect through meaningful, shared experiences." Two pill buttons sit side by side: rust "Join now" and outlined "Get the app", both with 300ms ease-in-out hover fades.

Below the buttons, a row or collage of warm photographic placeholder panels shows groups of women laughing, dining, and travelling together, each captioned, for example "Placeholder: friends toasting at sunset", "Placeholder: workshop table with handmade objects", and "Placeholder: group walking through an old town". Any entrance animation for the hero is not recorded; present it statically or with the recorded 300ms fade only.

## Manifesto and press row

A centred paragraph at body-large size states the idea in fictional words: a members-only women's community designed for real-life connections and deep friendships, built on the belief that a strong female circle is a key part of a successful, fulfilled life. Under it, a small "As seen in" eyebrow precedes a row of five muted press wordmarks rendered as plain text placeholders, for example "Placeholder: press logo".

## Experiences introduction and cards

A serif heading "Meet friendly souls over exciting experiences" introduces a paragraph about expanding your circle through shared experiences, from thoughtful gatherings to quiet reflection — friendship, reimagined. A "Join now" button and an "Our story" link follow. A second heading, "Experiences designed to inspire and connect", opens the card list.

Six experience cards follow, alternating or gridded, each with: a large photographic placeholder panel with 20px radius; a serif card title; a small city label; a poetic two-to-three-sentence description; a member quote in italic serif; the member's fictional name and one-line bio; and a "Join to explore more" rust link with a 300ms colour fade. The six fictional experiences are:

1. A northern island trip — glaciers, geothermal waters, dinner under a dark sky. Quote from a fictional biotech researcher who loved the adventure-packed days.
2. A gelato-making workshop in a southern city — fresh seasonal ingredients, creamy and a little messy. Quote from a fictional newcomer praising the vibe.
3. A metal jewellery workshop — sawing, soldering, and shaping raw silver into a personal ring. Quote from a fictional marketing manager recommending it.
4. A cable car and sunset dinner — golden hour above the city and a five-course tasting menu. Quote from a fictional member who would repeat it herself.
5. Yoga and brunch — a slow grounding session, then a long vegetarian brunch. Quote from a fictional freelancer who loved the food.
6. A members' picnic in a city park — linen blankets, chilled drinks, ripe fruit, and soft laughter. Quote from a fictional member praising the organisation.

Card hover behaviour beyond the recorded link fade is not recorded; do not invent a lift, zoom, or shadow animation duration.

## Build your circle — auto-rotating tabs

A serif heading "Build your female circle" opens a two-column section: a vertical tab list on one side and a large placeholder panel on the other. The four tabs are:

1. "Create a profile" — let them see the real you: passions, dreams, career path, or a favourite recipe; this is where the spark begins.
2. "Explore experiences" — from pottery to poetry and rooftop evenings to quiet workshops, hosted by vetted partners.
3. "Matching" — every two weeks you are paired with someone new; no swiping, just serendipity, then a chat and a plan.
4. "Stay connected" — keep the conversation flowing in a safe, thoughtful private space with the women you have met.

The tabs auto-rotate: the active tab label changes colour over 300ms ease-in-out, the outgoing pane fades with a 200ms opacity transition and the incoming pane fades in over 400ms, both with a strong ease-out curve (see §8A). Each pane shows its heading, paragraph, and a captioned placeholder panel. "Pause" and "Play" controls under the section stop and resume the rotation. The rotation interval itself is not recorded as a precise value; implement a calm multi-second interval without claiming it was measured, and never rotate while the user is interacting with the tabs or when reduced motion is preferred.

## How to join

A serif heading "How to join" precedes three numbered steps in columns, each with a large serif numeral, a heading, and a paragraph:

1. "Apply to join" — tell us about yourself, what lights you up, and what you are looking for; privacy is paramount and applications are waitlisted.
2. "Get welcomed in" — approved applicants receive a personal email with membership details, upcoming events, and app access; cancel anytime.
3. "Save your spot, show up, and connect" — browse events, RSVP easily, and meet members inside the private app; intimate by design.

## Key to the circle band

A full-width seashell or soft-blue band carries the serif heading "Your key to the circle", a line about curated events, smart matching, and a growing private network across many cities, and two buttons: rust "Join now" and outlined "See pricing" scrolling to the pricing section. A small note reads "Joining is by application only — we keep our community thoughtful and kind."

## City pricing

A heading asks "What city are you applying to?" above a row or dropdown of fictional city chips, for example Harbor City, Northport, Solmar, and Linden. Selecting a city swaps the pricing content below; the swap timing is not recorded, so change it instantly or with the recorded 300ms fade only. The selected chip is highlighted in soft blue.

Two cards sit side by side. The membership card lists benefits: monthly event credits, one-to-one matching based on interests and bio, select members-only trips, events for couples, discounted extra credits, a safe online space, bringing a friend as a plus-one, partner deals, and global access in every city. It shows a monthly price and a lower quarterly price (fictional figures, for example 50 per month monthly or 45 per month quarterly, in a generic currency label), plus a note that a one-time joining fee is added at checkout, and a rust "Join now" button. The event-pass card offers one open event with no membership needed, a single fictional price, and its own "Join now" button. Different cities may show different credit amounts and prices; keep all figures clearly fictional.

## Reviews and closing

Three member review cards, each with a quoted paragraph in serif, a fictional first name, and a job title — for example a clinical specialist who booked more events after a tea ceremony, a recruiter who loved the workshop balance, and a talent partner who praised the aesthetics and kindness. A "More reviews" link follows. Review carousel or reveal timing is not recorded; present them statically.

A closing band repeats the manifesto line about a strong female circle, the headline "Your family of girlfriends", and a rust "Join now" button.

## Footer

The footer is floral-white or seashell with a hairline top border: wordmark, navigation columns (About, Our story, Reviews, FAQ, Blog, Resources, For Partners, For Ambassadors), a "For questions or suggestions" line with the address hello@sistercircle.example, a "Get the app" block with two store-button placeholders, and a bottom row with a fictional copyright line, "Terms of Service", and "Privacy Policy" links. Footer link hovers fade over 300ms ease-in-out.

## §8A Motion Table

Evidence order: live CDP capture first, then measured stylesheet transitions, then script literals. Unobserved motion is marked "not recorded" and must not be given an invented duration. Consent-related interface motion observed during capture is excluded as an artifact and is never replicated.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Circle tab labels, auto-rotation and selection | Colour change between inactive and active tab | 300ms | ease-in-out | CDP, desktop and mobile |
| Circle tab pane, outgoing | Opacity fade out | 200ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP, desktop and mobile |
| Circle tab pane, incoming | Opacity fade in | 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP, desktop and mobile |
| Mobile nav panel, menu button | Transform slide in | 400ms | ease | CDP, mobile |
| Links and navigation items, hover | Colour fade | 300ms | ease-in-out | Stylesheet, consistent with CDP tab colour |
| Buttons, hover | All-property fade (colour/background) | 300ms | ease-in-out | Stylesheet |
| Tab-style links generally, hover/active | Opacity and colour fade | 300ms | ease-in-out | Stylesheet |
| Dropdown links and toggles, hover | Colour fade | 300ms | ease-in-out | Stylesheet |
| Arrow controls, hover | Opacity fade | 300ms | ease-in-out | Stylesheet |
| Form inputs and radio/checkbox states | Background/border fade | 300ms | ease-in-out | Stylesheet |
| Hero entrance, scroll reveals, card hovers, pricing swap, review motion, countdown tick animation | — | not recorded | not recorded | Not observed in capture |
| Tab auto-rotation interval | — | not recorded | — | Rotation observed; exact interval not claimed |

No keyframe animation beyond a generic loading spinner was measured in the homepage stylesheet; do not add looping decorative animation. Script literals on the page concern attribution storage only and define no motion.

## Responsive

- Up to 991px: header links collapse behind the menu button; the sliding nav panel (400ms transform, ease) carries the stacked links; experience cards and pricing cards stack into one column; the circle tabs stack above their pane.
- Up to 767px: hero headline drops from the 56px display step toward the 32px heading step; body sizes step down (20px/19px/17px toward 16px/15px); announcement bar text wraps or truncates gracefully with the countdown kept readable; press wordmarks wrap into two rows.
- Up to 479px: single-column everything, full-width pill buttons, city chips wrap, footer columns stack, and placeholder panels keep a comfortable aspect ratio without horizontal scrolling.
- At 1280px, 1440px, and 1920px the content column widens in steps while type stays on the measured scale; do not scale type fluidly beyond the recorded sizes.

## What does not exist

- No working account, login, checkout, payment, application submission, member directory, chat, or event booking.
- No real photographs, logos, press marks, app-store badges, or external assets of any kind.
- No blog, event detail pages, partner or ambassador portals, or second page.
- No consent banner, pop-up, chat widget, autoplay media, or tracking.
- No looping decorative keyframe animation, parallax, or scroll-jacking; motion is limited to §8A.

## Build

Build one self-contained page with semantic landmarks: header, main sections in the specified order, and footer. Implement the circle tabs with proper tab semantics, auto-rotation with Pause/Play, and the recorded 300ms/200ms/400ms fades. Implement the city selector so choosing a city swaps fictional membership and event-pass figures. Implement the mobile menu with the 400ms slide, Escape-to-close, and focus return. Use only the seven hex colours in §1, describe type by character, caption every placeholder panel, and point every link to an in-page anchor or a .example address. Honour prefers-reduced-motion throughout.

## Verify

- Check the section order matches the Role exactly and nothing extra was added.
- Search the built file: only the seven §1 hex values appear; no real brand or domain words appear anywhere; every external-looking address ends in .example; no typeface is named.
- Confirm tab rotation uses 300ms ease-in-out label colour, 200ms outgoing and 400ms incoming pane opacity with the recorded curve, and that Pause/Play and keyboard tab navigation work.
- Confirm link and button hovers fade over 300ms ease-in-out and the mobile menu slides over 400ms ease.
- Test at 479px, 767px, 991px, and desktop widths: no horizontal scrolling, stacked cards, readable countdown.
- Enable reduced motion: rotation stops, first tab shows statically, fades and slide are removed.
- Confirm there is no consent banner, pop-up, chat widget, autoplay media, or external request.
