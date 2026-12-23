---
title: Deepend Sessions — Design Conversations for People Who Keep Learning
sourceUrl: https://www.dive.club/
siteType: Music, Film & Entertainment
author: agot
tags: design podcast, letter-split hero, episode cards, guest topic grid, dark teal palette
---

# Deepend Sessions — Design Conversations for People Who Keep Learning

## Role

You are a senior front-end engineer building a single-page marketing site for Deepend Sessions, a fictional podcast and article series where working designers explain, in plain language, how they actually make decisions. The mood is deep-water dark and editorial: a near-black teal ground, pale mint and warm cream text panels, candy accent colours used sparingly on guest cards, oversized display type whose hero headline is split letter by letter, and dense, generous lists of episodes and dated idea articles. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a slim top navigation with four section links; a hero whose headline is set as individually animated letters across three lines, followed by a short endorsement quote with attribution and a latest-episode panel naming the newest conversation and its guest; a "learn from the best" section pairing a short promise paragraph with six guest cards, each showing a portrait placeholder, an invented guest name, and a topic label; a recent-episodes list of nine rows, each with a thumbnail placeholder, an episode title, and a guest line giving an invented name and role, ending in an all-episodes link; a recent-ideas section with six dated article cards, each carrying a date, a title, a one-line summary, and an author line, ending in an all-ideas link; a newsletter block inviting readers to join a weekly breakdown, with two short reader endorsements; a host introduction block with a portrait placeholder, a first-person paragraph, and a second join prompt; two longer listener testimonials; and a compact footer with a contact address and a copyright line. All copy, names, numbers, and links in your build are invented for Deepend Sessions. Every photograph, portrait, logo, and thumbnail is a labelled placeholder panel, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, podcast name, company name, person name, place name, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every portrait, episode thumbnail, and article image. Guest and host names, roles, episode titles, and article titles are invented; no real designer, studio, tool vendor, or publication may be named anywhere.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@deependsessions.example for guest suggestions. Write every amount in words, with no currency symbol and no currency code anywhere on the page, and include no telephone number anywhere. Audience sizes in the newsletter block are written in words or as plain counts with no currency meaning.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded the page and scrolled in steps, recording the animations the browser actually started. Rows labelled CSS-measured were read from served code and were not triggered in that session, so implement them faithfully and label them untriggered in your own notes.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML of about one point one megabytes with five inline style blocks totalling about two hundred and eighty-two kilobytes, and three script files totalling about forty-nine kilobytes, plus rendered capture sessions. A first capture variant that waited for full page load timed out at sixty seconds and was discarded. A second session that waited for the document and scrolled in steps recorded nine animation events, all of them Web Animations started by the page framework: two at two thousand milliseconds, two at one thousand two hundred and eighty milliseconds, two at one thousand one hundred and twenty milliseconds, two at five hundred milliseconds with a three hundred millisecond delay, and one at ten thousand milliseconds. All nine are genuine page motion; none was a consent, loader, spinner, player, or skeleton artefact, so all nine count. A third, interaction-led session was cut short by its time budget before finishing and contributed no additional events, so hover behaviour beyond the recorded set is described from served code only and labelled as such. Desktop page height was about seven thousand four hundred and thirty-one pixels at a nineteen-twenty by one-thousand viewport. The mobile pass at three hundred and ninety by eight-hundred and forty-four reported no horizontal overflow. No form was submitted, no account was created, and no audio was played during capture.
- The served homepage contains no video element and no video file reference of any kind; the motion on the page is type, cards, and panels only. Do not add a video hero, an embedded player, or an audio player to the build.
- The served inline stylesheets contain no CSS transition declarations and no CSS animation declarations at all; every recorded animation was started from script through the Web Animations API. Implement the motion with the Web Animations API or a small local helper, not with a large animation library, and keep the recorded durations and easings exact.
- Reduced motion is a first-class requirement. The served code does not expose a dedicated reduced-motion block in its inline styles, so the fallbacks in section 8A are your responsibility: final states appear immediately, letter animation is skipped, and every control stays reachable.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Navigation links, episode rows, article cards, and the newsletter prompt are locally interactive only with invented data; nothing is sent anywhere and no subscription can be started.

# Replica Specification

## §1 Palette and type

The palette is a deep teal-black ground with pale mint and warm cream as the two light voices, and a small set of candy accents reserved for guest-card washes and topic labels. Use these exact values, counted from the served inline styles:

- Ground: #091314, the near-black teal page background, the single most repeated colour in the served styles.
- Deep panel: #0E1F21, used for raised panels and card grounds sitting on the page ground.
- Mint light: #DCFAF4, the pale mint used for light text and light panels.
- Cream light: #FFFBD8 with a warmer sibling #FFFAC4 and #FFFBD7, used for the endorsement and newsletter panels.
- Candy accents, one per guest card family: aqua #62D2E0 and #4FCCD2, coral #FF7473 and #FF9673, green #52CC92, blue #6399E1, violet #847FFD and #867EFD with lavender washes #E0DEFA and #BFC6FB, magenta #BC66FD and #BA5288, and a deep indigo #2C2680 for text on lavender.
- Hairlines and quiet fills are translucent white at very low opacity over the dark ground rather than solid greys; keep borders at one pixel and let the ground show through.

Type is a grotesque system with a display cut for headlines and a mono cut for labels. The served styles name a neutral grotesque family for body text, its display sibling for headlines, an extended semi-bold grotesque for the largest display lines, and a mono family for dates, topic labels, and small metadata. In the build, use a locally available grotesque stack for body, a tighter grotesque stack with negative letter spacing for headlines, and a mono stack for labels; do not load web fonts. Measured sizes from the served styles: body text sixteen pixels, small text twelve and eleven pixels, lead paragraphs twenty and twenty-two pixels, section headings twenty-eight, thirty-two, thirty-six, and forty-two pixels, with the hero headline far larger, fluid, and set across three lines with tight leading. Corner radii measured in the served styles: full pills for buttons and labels, sixty-four pixels on the largest panels, thirty pixels on cards, and twenty-four pixels on smaller tiles.

## §2 Navigation

A slim top bar on the dark ground carries a small wordmark placeholder at the left and four text links — episodes, highlights, ideas, and talent — set in the body grotesque at small size. The bar is quiet: no border heavier than a translucent hairline, no background change on scroll is recorded, and no menu button exists on desktop. On narrow viewports the same four links remain reachable in a compact row or wrap beneath the wordmark; the served markup repeats the link set for its responsive variants, so keep one semantic list and restyle it rather than duplicating content for screen readers. Links are local anchors to the matching sections of the single page.

## §3 Hero

The hero is typographic. A three-line headline, set in the extended display grotesque at fluid size, states the show promise in invented words, and every letter is its own inline element so the entrance can stagger across the line. Beneath it, an endorsement quote in cream panel styling carries a short invented praise sentence and an invented attribution name. Beside or below the quote, a latest-episode panel is labelled as the newest episode and names an invented episode title with an invented guest, with a portrait placeholder. The hero has no photograph background, no video, and no call-to-action button pair; the quote and the latest panel do the persuading. Keep generous dark space around the headline so the letter animation reads clearly.

## §4 Learn-from-the-best guest grid

A section heading in display type promises learning from leading practitioners, with a one-sentence supporting paragraph explaining that each episode unlocks working knowledge from designers and leaders at strong teams, in invented words. Below, six guest cards sit in a responsive grid. Each card shows a portrait placeholder panel washed with one candy accent from section 1, an invented guest name in medium grotesque, and a topic label in mono capitals — topics in the spirit of systems, freelancing, branding, tool tactics, the future of the craft, and web design, all reworded. Cards are quiet at rest; any hover lift you add must use the recorded five-hundred-millisecond easing from section 8A and must be labelled in your notes as inferred, because the interaction capture session did not complete.

## §5 Recent episodes

A display heading introduces nine episode rows. Each row is a horizontal unit: a thumbnail placeholder at the left, an episode title in lead size, and a guest line pairing an invented name with an invented role at an invented team. Rows are separated by translucent hairlines on the dark ground, and the whole row is one link. Titles should read like concrete craft conversations — a prototype story, a tooling rebuild, hiring advice, a research trend, brand systems, interface limits, scaling craft, building with automation, and a behind-the-scenes launch — all invented. The section ends with an all-episodes link styled as a pill or underlined text link. No play button, duration badge, or audio control appears on the rows; do not invent a player.

## §6 Recent ideas

A display heading introduces six dated article cards. Each card carries a mono date line, an article title in lead size, a one-sentence summary, and an author line pairing an invented name with an invented role. Dates run newest first across roughly two months. Card grounds alternate between the deep panel tone and a light cream or mint panel so the grid has rhythm on the dark page. The section ends with an all-ideas link matching the all-episodes link style. Cards are links; no category filter, search box, or pagination exists on the reference homepage, so do not add one.

## §7 Newsletter, host, testimonials, and footer

The newsletter block invites the reader to join a counted audience of designers and to receive weekly breakdowns, in invented words, with two short reader endorsements attributed to invented handles. An email field and a join button may be drawn locally, but submitting must do nothing beyond a local confirmation message; nothing is sent. The host block follows: a portrait placeholder, a first-person introduction from an invented host who has built software products for many years and now runs the show for designers who keep learning, a note that weekly takeaways are shared on social channels and by email, a second join prompt with its own audience count, and a line about a related training offer with a learn-more link. Two longer listener testimonials close the page, each a quoted sentence or two with an invented attribution. The footer is compact: a contact address on the example domain, written mid-sentence, and a copyright line with the fictional show name and the current year. No sitemap columns, social icon row, or legal link farm is present; keep the footer to those two elements.

## §8A Motion Table

Trust order for every row: rendered capture first, then CSS-measured values, then script literals. The reference starts all recorded motion from script through the Web Animations API; its inline styles contain zero transition and zero animation declarations, so there are no CSS-measured motion rows to report, and that absence is itself recorded here honestly. Library column: the reference framework drives these through the Web Animations API; the free alternative is the native element animate method with no dependency at all, which is also the recommended build approach. Scroll behaviour: entrance rows fire once when their section first enters the viewport; nothing is scrubbed to scroll position in the recorded set. Reduced motion: every row resolves to its final state immediately, with no letter stagger and no long drift.

| # | Element and trigger | From to | Duration and delay | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Hero headline letters, on load | Letters rise and fade in sequence across the three lines, from transparent and offset below to fully opaque at rest | 2000ms, delay 0ms, recorded twice | cubic-bezier(0.44, 0, 0.56, 1) | Rendered |
| 2 | Hero supporting panel, on load | Panel fades and settles from a slight offset to rest | 500ms, delay 300ms, recorded twice | cubic-bezier(0.44, 0, 0.56, 1) | Rendered |
| 3 | Long linear layer in the hero region, on load | A slow linear drift or progress-style sweep across its layer, from start to end position, played once | 10000ms, delay 0ms, recorded once | linear | Rendered |
| 4 | Section reveal layer A, on scroll into view | Content fades in with a steady linear ramp | 1280ms, delay 0ms, recorded twice | linear | Rendered |
| 5 | Section reveal layer B, on scroll into view | Content fades in with a steady linear ramp, slightly quicker than row 4 | 1120ms, delay 0ms, recorded twice | linear | Rendered |
| 6 | Guest and episode cards, on hover | Card lifts by a few pixels and its accent wash deepens; inferred only, because the interaction session was cut short | 500ms, delay 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Inferred from row 2, label as untriggered |
| 7 | Navigation and pill links, on hover | Text colour shifts from mint toward cream; no timing was recorded | 500ms, delay 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Inferred, label as untriggered |

Filled count: five of seven rows carry a measured duration and easing from the rendered session; rows six and seven are honest inferences reusing the recorded easing and must be labelled untriggered in the build notes. The nine recorded events map to rows one to five exactly: two plus two plus two plus two plus one. No consent banner, loader, spinner, media player, or skeleton animation appeared in the recorded set, and none should be built.

## Responsive

The served styles switch layouts at three bands: a wide band above roughly twelve hundred pixels, a middle band between about eight hundred and ten and eleven hundred and ninety-nine pixels, and a narrow band at eight hundred and nine pixels and below, with additional component breakpoints near thirteen hundred and sixty, one thousand and ten, seven hundred and twenty, and six hundred and forty pixels. In the build: above twelve hundred pixels the guest grid runs three columns and episode rows keep thumbnail, title, and guest line on one row; between eight hundred and ten and eleven hundred and ninety-nine pixels the guest grid runs two columns and the hero quote and latest panel stack; at eight hundred and nine pixels and below everything is single column, the hero headline remains three lines at fluid size, episode rows keep a small thumbnail beside stacked title and guest text, and the navigation links wrap under the wordmark. The rendered mobile pass at three hundred and ninety pixels wide reported no horizontal overflow; your build must match that, with no element wider than the viewport and no horizontal scrollbar at any width. Touch targets for links and rows stay at least forty-four pixels tall.

## What does not exist

- No video element, video hero, embedded player, or audio player anywhere on the page.
- No pricing table, checkout, account system, sign-in, or paywall.
- No search box, category filter, tag cloud, or pagination on the episode or article lists.
- No comment section, like button, share counter, or social feed embed.
- No carousel, slider, marquee of logos, or auto-rotating banner in the recorded structure.
- No cookie or consent banner animation in the recorded motion set.
- No map, office address block, telephone number, or contact form; the footer contact is a single email address only.
- No dark-mode toggle; the page is dark by design at all times.

## Build

Build one self-contained HTML document with inline styles and a small inline script. Structure it semantically: header with navigation, main with hero, guest grid, episodes, ideas, newsletter, host, and testimonials sections, and a footer. Split the hero headline into per-letter spans in script so the markup stays readable, and drive rows one to five of section 8A with the native Web Animations API, using an intersection observer for the scroll-triggered rows and firing each entrance once. Placeholder panels are labelled divs with the accent washes from section 1 and a short text label naming what would sit there. All links are local anchors or example-domain addresses written mid-sentence. The newsletter form prevents default submission and shows a local confirmation line. Respect the reduced-motion media query in both styles and script: when it matches, skip letter splitting animation, set final states immediately, and remove the long linear drift. Keep the whole file free of external requests, tracking, and analytics.

## Verify

- Open the built page at nineteen-twenty by one-thousand and confirm the hero letters animate over two seconds with the recorded easing, the supporting panel follows at five hundred milliseconds after a three-hundred-millisecond delay, and scrolling reveals section layers at one thousand two hundred and eighty and one thousand one hundred and twenty milliseconds linear.
- Confirm the page contains no video or audio element, no external asset request, and no real name, brand, or sentence from any real podcast.
- Confirm every email address uses the example domain and never ends a sentence, no currency symbol or code appears, and no telephone number appears.
- Resize to three hundred and ninety by eight-hundred and forty-four and confirm no horizontal overflow, single-column stacking, and reachable navigation links.
- Enable reduced motion and confirm all content is present immediately with no stagger, drift, or hover lift.
- Tab through the page and confirm visible focus on navigation links, episode rows, article cards, and the newsletter controls, in reading order.
