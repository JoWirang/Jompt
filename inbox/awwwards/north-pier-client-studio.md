---
title: North Pier Studio — Client Growth Sites
sourceUrl: https://themeridianbureau.com/
siteType: Agency & Studio
author: tole
tags: agency, landing-page, scroll-animation, portfolio, lead-generation
---

# North Pier Studio — Client Growth Sites

## Role

You are a senior front-end engineer building a single, long, conversion-focused agency homepage. The studio sells websites, small apps, paid search, and search/AI-answer visibility to local service businesses. The page must feel calm, expensive, and almost entirely black-and-white, with one saturated blue reserved for the moments that ask the visitor to act. Every section is a full-width chapter; chapters alternate white and pale grey grounds, and one chapter inverts to black. Motion is the product demonstration: words rotate in the hero, work samples play as silent tours, product mock-ups animate themselves, and blocks ease into place as they enter the viewport — then reset and replay when they leave and return.

## Goal

Recreate the homepage as one self-contained page that a visitor can scroll top to bottom: fixed glass navigation, a giant rotating-word hero, founders, a work tour, reviews, three alternating service chapters (paid search, apps, AI recommendations), a black search-demand chapter with a free-check form, a three-step process, a plain-spoken FAQ, a contact form, and a curtain-reveal footer. All copy, people, clients, and numbers below are fictional placeholders to be used as written. Media are labelled placeholder boxes, never external images.

## Rules

- One page only. Navigation and footer links may point at in-page anchors or at `https://northpier.example/…` paths; never link to a real business.
- Contact email is `hello@northpier.example`. No real email addresses, phone numbers, domains, or client names anywhere.
- No cookie, consent, privacy-banner, newsletter-pop-up, or chat-widget element of any kind.
- No stock photography, no icon fonts, no third-party logos. App/channel icons in the hero are small rounded placeholder tiles with a one- or two-letter monogram.
- Respect `prefers-reduced-motion`: the hero word stops rotating, reveals render in their final state, smooth scrolling is disabled, and looping button animations stop.
- Keyboard focus must reveal any block it lands in immediately, and a skip-to-content link is the first focusable element.
- Timings in the motion table are measured values; reproduce them rather than approximating with generic fades. Anything marked "not recorded" must be built simply and not given an invented duration in comments or documentation.

# Replica Specification

## §1 Palette and type

Palette — exactly these seven measured colours, nothing else:

- Paper white `#ffffff` — page ground, cards on grey chapters, text on black and blue.
- Ink black `#000000` — headlines, body emphasis, the black chapter, primary pill buttons, footer ground.
- Pale grey `#f5f5f7` — alternating chapter ground, quiet cards, input fills on light grounds.
- Mid grey `#6e6e73` — secondary copy, captions, the muted second line of the black chapter headline, placeholder text.
- Signal blue `#0b2bd6` — chapter call-to-action pills, the "see all work" pill, hot search pills' icon, focus accents. Used sparingly; if blue appears more than roughly once per chapter, remove some.
- Charcoal `#1c1c1e` — input fill and raised panels inside the black chapter.
- Slate `#48484a` — tertiary text, hairline-adjacent labels, dim icons on black.

Shadows are soft black at low alpha; the blue pill carries a blue-tinted drop shadow. Hairlines are black or white at low alpha, never a new grey.

Type: one humanist grotesque sans family throughout, light/regular/medium weights only (300/400/500), no bold display face and no serif anywhere. Headlines are medium weight with tight tracking (about -0.04em to -0.055em) and line-height 0.92–1.0. The hero headline is fluid, clamp(60px, 10vw, 168px). Chapter headlines are clamp(40px, 4.6vw, 72px); the black chapter headline is clamp(42px, 5vw, 80px). Body copy is 17–20px, line-height about 1.45–1.5, mostly in mid grey with black lead-ins. Small labels, captions, and footer meta are 13–15px. Buttons are 17–19px medium. Numerals in stat/count-up contexts use tabular figures so lines do not jitter.

Geometry: content column max-width 1280px with side padding clamp(20px, 3vw, 40px). Chapter vertical padding is clamp(64px, 8vw, 120px), the process chapter slightly taller at clamp(72px, 9vw, 140px). Corner radii are generous: 14–28px on cards and media, 999px on pills and search chips, 50% on icon discs, about 30px on hero buttons. Nothing is square-cornered except full-bleed chapter grounds and divider lines.

## §2 Navigation

A fixed top bar, transparent over the hero, gaining a frosted-glass backdrop (blur plus a translucent white or black tint that follows the chapter beneath it) once the page scrolls. Left: the wordmark "North Pier" followed by a small degree-like ring glyph. Centre/right on desktop: Websites, Apps, Paid Search, SEO & AI Answers. Right cluster: a quiet text link "Can people find you online?", a black pill "Book a call", and a compact EN / ES / PT language trio. On narrow screens the links collapse behind a menu button; opening it drops a full-width panel from under the bar with large stacked links, the free-check link, and the call pill. The bar's text and pill invert when a black chapter or the footer passes beneath it, cross-fading rather than snapping. A slim mobile bottom bar with a single "Call" action may appear on small screens only.

## §3 Hero — rotating outcome word

Nearly full viewport height, white ground, everything centred. The headline is two lines: "We bring you" then "more" plus a rotating outcome word, each word paired with a small rounded app-icon tile sitting inline before it, tilted slightly. The rotation cycles through outcomes such as clients, calls, orders, bookings, mentions, leads, visits, messages, chats, sales, clicks, guests, views, and installs — each with its own monogram tile (messages, phone, shop, calendar, assistant, mail, maps, social, chat, payments, search, stays, video, store). The calendar tile shows the current weekday and date. Only one word is visible; the word window animates its width to fit each incoming word while the old word rolls up and fades and the new word rolls in from below. Below, two 52px pills side by side: black "Book a call →" and pale "Can people find you online?". The next chapter begins just below the fold so the hero reads alone. On phones the headline reflows to three centred lines ("We bring you / more / [word]"), sized to the screen width, and the two pills stack at one shared width, max 320px.

## §4 Founders

White chapter, generous top padding so it clears the hero. Headline "Meet the founders" with one short line: "We started North Pier in Port Sable." Two founder cards side by side: a tall portrait placeholder box labelled "Portrait — Mara Quinn", name "Mara Quinn", role "Co-founder"; and "Portrait — Jonah Reyes", name "Jonah Reyes", role "Co-founder". Portraits unveil upward from a slight zoom on entry (see motion table) and drift a few pixels against the scroll on desktop. No bios, no social icons — the restraint is the point.

## §5 Work tour

White chapter. Headline "Sites we built". A large stage shows one client site at a time as a silent, muted, looping tour inside a browser-like frame (desktop frame with a smaller phone frame overlapping), labelled placeholder media: "Tour — Juniper Table (desktop)" and "Tour — Juniper Table (phone)". Under or beside the stage, a list of six fictional clients, each with name, one-line descriptor, and a fake domain on `.example`: Juniper Table — restaurant and bakery; Harborline Finance — mortgage broker; Coral Reef Lab — reef restoration; Fern & Form — interior design studio; Beacon Realty Group — real estate broker; and a mortgage loan officer serving many states. Selecting a name swaps the tour with a cross-fade/zoom; the active name is black, the rest mid grey. Each tour also carries a small caption naming the client. Below the stage, a blue pill "See all our work" with a white circular arrow disc. Tours play only while on screen, pause when scrolled away, and never autoplay with sound.

## §6 Reviews

White chapter. Headline "What clients say", with two quiet badges: "★★★★★ Client reviews" and "Design award nominee". Three review cards in a row (stacking on mobile), pale grey ground, rounded 20–28px, each with a five-star row, a two-to-four-sentence quote in 17–19px, then the reviewer's name and trade: a real-estate broker praising clear communication; an interior designer praising a landing page that matched her vision; a medical-spa owner praising attention to detail. Quotes are fictional and written in plain, specific language — no superlative soup. Cards reveal as one piece so a card never shows empty while its text waits.

## §7 Service chapters — paid search, apps, AI answers

Three alternating two-column chapters; the middle one is flipped (media left, text right) and sits on pale grey while its neighbours sit on white. Each has a clamp(40px, 4.6vw, 72px) headline, one 20px grey paragraph capped near 440px, and a tall 66px blue pill whose label rolls vertically between two phrasings on a loop (for example "See how our ads work" rolling to "See how they bring calls"), with a white circular arrow disc that nudges sideways on the same loop; hovering pauses the roll and slides the arrow. The media side is a large rounded picture card containing a self-animating product mock:

- Paid search — "Want calls this week?" Copy: paid search brings calls now, from people already searching for what you do. Mock: an ads-overview card labelled "Your Business · Overview — Example", a month range, three stats (Clicks 284, Calls 22, Forms 31), "Cost per lead $28.30", and a line chart that draws itself across five date ticks when the card enters.
- Apps — "Have an app idea?" Copy: both phone platforms from one build, designed first, then built and put in the stores. Mock: two phone placeholder frames with a small app home screen, an app name and tagline ("Daily Dose — one small habit a day"), icons springing in one by one.
- AI answers — "Does the assistant recommend your business?" Copy: people now ask AI who to call; find out in about 30 seconds if it names you, with a small "Free. About 30 seconds." note under the pill. Mock: a chat card labelled "Assistant — Example" containing the question "Who's a good dentist near me?", a thinking indicator of three pulsing dots, then a typed answer listing "Your Business — 4.9 stars, new patients seen this week" highlighted above two invented competitors. A blinking caret follows the typing.

## §8 Black chapter — search demand and free check

Full-bleed black chapter, overflow hidden. Behind the text, a wall of search-query pills in three columns, rotated about -6 degrees, extending past the right edge and beyond the top and bottom; columns drift at different rates as the page scrolls. Pills are charcoal with slate text and a small magnifier glyph — "plumber near me", "best tacos in port sable", "dentist open now", "roof repair quote", "hair salon downtown", "family lawyer near me", "ac repair same day", and similar local-intent queries, repeated to fill the wall. A few pills are "hot": white ground, black text, blue icon. Foreground left, max about 640px: headline "Right now, someone is searching for what you sell." with the second line "Do they find you?" in mid grey; lede "Find out in about 30 seconds. Free."; then a free-check form — one charcoal input (business name or website) and a white pill button "Check my business". Under it, a row "Free check on" followed by small text badges: Search, Maps, Assistant, Answers, Chat, and two more assistant names rendered as plain words. A tiny "Example searches" tag sits at the bottom-right. The chapter's top and bottom edges cross-fade into the neighbouring white chapters over a tall gradient rather than a hard seam, and the fixed navigation inverts while this chapter is beneath it.

## §9 How you start — three steps

White chapter, headline "How you start". Three step blocks in a row (stacked on mobile), each pairing a small animated artefact card with "Step 1/2/3", a headline, one sentence, and a quiet reassurance line:

1. "Book a call" — "Tell us what you sell and where. We tell you honestly what makes sense." Reassurance: "A real conversation, not a sales pitch." Artefact: a calendar-invite card, "Call with North Pier — Tuesday · 10:00 AM — Accepted".
2. "Get your plan and quote" — "Scoped to your business, not a package. You see exactly what you get." Reassurance: "Nothing to pay yet." Artefact: a notification card, "Your plan and quote — Here is what we would build for you, and what it costs."
3. "We set it up and keep it running" — "You approve, we set it up and launch. Then we keep improving it." Reassurance: "You pay when you approve." Artefact: three stacked live notifications — website live with inquiries to your inbox, ads live with every call tracked, app live in both stores — cycling so a different one is highlighted every few seconds.

Artefact cards pop in staggered when the chapter enters; the step text follows.

## §10 Straight answers — FAQ

White or pale chapter. Headline "Straight answers". Four question rows, each led by a one-word answer chip — "Quoted.", "Yes.", "Soon.", "No." — then the question in medium black and a one-or-two-sentence grey answer: what it will cost (a clear price before starting), whether the client owns it (yes, site/app/ads account are theirs), how fast results come (ads soon after launch, search builds over time), and whether anyone can promise the top search spot (no honest person can; the promise is the work and a clear monthly report). Rows are separated by hairlines that draw left to right on entry. A closing line: "Still have a question?" linking to the contact chapter.

## §11 Contact

Headline "Let's talk" with the line "Tell us what you do and where. We'll tell you honestly what makes sense for your business." A form with labelled fields — Full name, Email, Phone, Business and city, Message — pale inputs with 14–20px radii, and a black pill "Send message". Under the button, one small grey line: "By sending, you agree we can contact you about your inquiry by phone or email." plus a "Privacy policy" link to `https://northpier.example/privacy`. Submitting shows an inline sent state on the button and disables it briefly; no page reload, no modal. The form reveals as one piece.

## §12 Footer — curtain reveal

The footer sits underneath the page content: as the visitor scrolls past the contact chapter, the page lifts like a curtain and uncovers a black footer pinned at the bottom of the viewport (only when the footer fits the viewport height; otherwise it simply follows in flow). Content: a large line "Websites, apps, and search, built to get you more clients"; the email `hello@northpier.example` as a click-to-copy control with a "Click to copy" tooltip that flips to a confirmation for about 1800ms; a fictional phone number in plain text; "Port Sable. Working everywhere." with a live local clock whose colon blinks; two link columns — Services (Websites, Apps, SEO, AI Answers, Presence) and Studio (Journal, Who AI recommends, Award nominee, Contact, Accessibility); and a legal row: "© 2026 North Pier Studio, Port Sable. Other trademarks belong to their owners. No affiliation or endorsement." plus Privacy and Terms links to `.example` paths. On phones the footer stacks, contact text wraps anywhere, and the page background beyond the footer is black so overscroll never shows a white strip.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are the measured values from those sources; "not recorded" means no timing was observed and none should be invented.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Hero headline line 1, word by word | Each word rises from translateY(110%) inside an overflow-hidden mask | 1100ms per word | cubic-bezier(.7,0,.3,1); delay = word index × 90ms + 100ms |
| Page load | Hero headline lines / whole headline | Fade in from opacity 0, translateY(18px), blur(8px) | 1000ms | cubic-bezier(.22,1,.36,1); second line delayed 100ms |
| Page load | Hero call-to-action row | Same fade/rise/blur entrance | 1000ms, delay 340ms | cubic-bezier(.22,1,.36,1) |
| Page load | Hero app-icon tile | Springs from rotate(-30deg) scale(.2) to rotate(-7deg) | 900ms, delay 120ms | cubic-bezier(.3,1.6,.5,1) overshoot |
| Every 2200ms | Hero rotating word | Old word rolls to translateY(-130%) and fades; new word enters from translateY(130%); window width tweens to the new word | 750ms | cubic-bezier(.7,0,.3,1) for transform; opacity 750ms; old node removed after 800ms |
| Scroll into view (block top within 95% of viewport height) | Headlines (focus tier) | Opacity 0→1, translateY(16px)→0, blur(8px)→0 (blur 4px on phones) | 600ms | cubic-bezier(.22,1,.36,1); same-frame blocks stagger 60ms per step, max 4 steps |
| Scroll into view | Body blocks, cards, steps, FAQ rows (rise tier) | Opacity 0→1, translateY(20px)→0 | 600ms | cubic-bezier(.22,1,.36,1); 60ms stagger steps as above |
| Scroll into view | List items, buttons row, form, footer blocks (fade tier) | Opacity only | 450ms | cubic-bezier(.22,1,.36,1) |
| Scroll into view | Large images / portraits (unveil tier) | Clip-path inset(100% 0 0 0)→inset(0) while scale(1.06)→1 | clip 900ms, transform 1200ms | cubic-bezier(.22,1,.36,1); 60ms stagger steps |
| Scroll, desktop only | Unveiled images | Parallax drift against scroll, up to 16px | continuous | proportional to distance from viewport centre; no duration |
| Scroll into view | Divider hairlines | scaleX(0)→1, origin left | 900ms | cubic-bezier(.22,1,.36,1); 60ms stagger steps |
| Scroll into view | Plain stat numbers | Count up from 0 to final value, tabular figures | 1200ms | cubic ease-out, 1-(1-t)^3; resets to 0 off-screen |
| Scroll out of view | All reveal tiers | Reset to start state so the entrance replays on return | not recorded | reset happens once fully off-screen |
| Wheel scroll, desktop | Whole page | Smooth-scroll glide; wheel delta scaled by 0.48 | settle about 950ms | lerp factor 0.10 per frame; touch scrolling stays native |
| Scroll, desktop | Leaving chapters | Section lags up to 30% of viewport height so the next chapter slides over it | continuous | whole-pixel transforms; disabled on phones, where chapter seams cross-fade instead |
| Chapter boundary | Page ground / seams | Background colour cross-fade as a tagged section's top passes 35% of the viewport | 900ms | cubic-bezier(.65,0,.35,1) |
| Loop | Blue chapter pill label | Two-line label rolls up (translateY(-1.3em) held, then to 0) | 3400ms loop | cubic-bezier(.7,0,.3,1); held for the first 55% of the cycle |
| Loop | Blue pill arrow disc | Nudges translateX(6px) late in the cycle | 3400ms loop | cubic-bezier(.34,1.56,.64,1); nudge peaks near 84% |
| Hover | Blue chapter pill | Background deepens; label roll stops; arrow slides translateX(6px) | 250ms background, 200ms transform | default easing |
| Hover | Hero pills / generic buttons | Background, colour, shadow cross-fade | 300ms | default easing |
| Hover | Work-tour frame / linked image | Image drifts up 6px | 500ms | cubic-bezier(.22,1,.36,1) |
| Scroll into view | Ads-overview mock | Chart line draws; stat numbers count | not recorded | triggered once the card is about 40% visible |
| Scroll into view | App mock icons | Icons spring in one by one | not recorded | triggered once the card is about 40% visible |
| Scroll into view | Assistant chat mock | Thinking dots pulse; answer types with caret; highlighted row underline scales in | dots 1000ms loop, caret 1000ms steps(1) loop, underline 700ms delay 250ms | underline cubic-bezier(.7,0,.3,1); answer lines fade/rise 400ms/500ms cubic-bezier(.2,.8,.2,1); typing speed not recorded |
| Scroll into view | Process artefact cards | Cards pop in staggered; notification highlight cycles | stagger 420ms per card; highlight cycle 3000ms | character-level stagger 22ms after a 650ms offset in one artefact |
| Loop | Footer clock colon | Blinks to opacity .25 at mid-cycle | 2000ms steps(1) loop | clock text refreshes every 10000ms |
| Click | Footer email copy control | Tooltip flips to confirmation, then back | 1800ms | copy feedback only |
| Submit | Contact form button | Sent state; button re-enables after a pause | 1500ms | label swap timing not recorded |
| Menu open (mobile) | Nav panel and links | Panel drops from translateY(-100%); links fade/rise from translateY(-16px); backdrop fades | panel 500ms, links 550ms, backdrop 350ms | cubic-bezier(.2,.8,.2,1) |
| Scroll | Navigation theme | Bar text/pill invert over black chapters and footer | 900ms | cubic-bezier(.65,0,.35,1) ground fade; per-element timing not recorded |

## Responsive

Breakpoints measured in the stylesheet cluster at 479px, 767px, 860px, and 991px, with a 992–1279px intermediate band and small-phone rules near 359px. Above 991px: full nav, two-column chapters, three-across reviews and steps, hero headline at full fluid size. At and below 991px chapter columns narrow and headline clamps take over. At and below 767px: nav collapses to the menu button, the hero becomes three centred lines with stacked full-width pills (max 320px), chapters stack text above media (flipped chapter keeps text first), reviews and steps stack, the black chapter's pill wall moves behind a stronger fade, the footer stacks with two link columns, and chapter-overlap scrolling is replaced by seam cross-fades. At and below 479px type steps down again (body 16px, base headline 32px). Hover-only effects are disabled on coarse pointers. Verification note: layout was checked at one desktop viewport (1440×900) and one phone viewport (390×844); intermediate widths follow the measured breakpoints above but were not individually rendered, so treat exact mid-width behaviour as not verified beyond those rules.

## What does not exist

- No cookie or consent banner, no privacy pop-up, no chat widget, no newsletter modal, no exit-intent overlay.
- No pricing table, no plan comparison, no checkout, no login or account area.
- No blog index, article pages, or case-study detail pages on this homepage; journal and work links are inert `.example` destinations.
- No team grid beyond the two founders, no client logo wall, no partner badges beyond the two quiet review/award labels.
- No video with sound, no hero background video, no canvas or WebGL scene, no custom cursor.
- No dark-mode toggle; black chapters are fixed design, not a theme.
- No map embed, no address block, no opening-hours table.

## Build

Build one static page (semantic sections in the order above) with a single stylesheet and small vanilla scripts: rotating hero word, scroll-reveal tiers with replay, smooth-scroll glide on desktop, chapter overlap/seam handling, self-playing chapter mocks triggered on visibility, work-tour switcher, mobile menu, nav theme inversion, footer curtain, click-to-copy email, and the live footer clock. Use CSS custom properties for the seven palette colours and the shared easings — cubic-bezier(.22,1,.36,1) for entrances, cubic-bezier(.7,0,.3,1) for rolls and masks, cubic-bezier(.65,0,.35,1) for ground fades, cubic-bezier(.34,1.56,.64,1) for springy discs. Media are labelled placeholder boxes with the exact labels given; tours may be animated placeholder frames rather than real video. Keep the whole page usable with scripts disabled: all copy visible, hero resting on the word "clients", forms present. Honour reduced-motion in both CSS and script.

## Verify

- Hero word rotates roughly every 2.2 seconds with the width tween and roll; with reduced motion it rests on "clients".
- Scrolling down and back up replays headline focus, body rise, image unveil, and hairline draw at the table's durations; nothing stays invisible.
- Blue appears only on chapter pills, the work pill, and small accents; the seven palette colours are the only hex values in the stylesheet.
- Black chapter: pill wall rotated and drifting, hot pills white, form usable, nav inverted over it, seams fade instead of cutting.
- Chapter pill labels roll on a 3.4s loop and pause on hover with the arrow slid sideways.
- Work list swaps tours; tours pause off-screen; no audio ever plays.
- Mobile menu drops with staggered links; footer is uncovered by the curtain on tall viewports and stacks cleanly at 390px wide.
- No real names, domains, emails, or phone numbers anywhere; every link is an anchor or a `.example` address; no consent UI exists in the DOM.
