---
title: Vantara Studio
sourceUrl: https://aurea-templates-free.webflow.io/
siteType: Agency & Studio
author: tole
tags: agency, studio, branding, portfolio, editorial
---

# Vantara Studio

## Role

You are a front-end developer building the website of Vantara Studio, a fictional independent branding and design studio. The build is one self-contained page with two views toggled in place, without a reload: a long home view and a shorter about view. The home view runs, in order, a slim top bar with a wordmark, a static clock line, an about control, and an inert menu button; a split hero with a white text panel on the left and a full-height beige stone-textured placeholder panel on the right; a repeating marquee band; a two-column visions block; a "Building Brands That Resonate" about area; a list of four very large service rows; a portfolio grid of four project cards; a client placeholder row; a founder statement; a three-item statistics row; a three-card story timeline; an eight-person team grid; a four-card achievements row; a three-card article row; and a footer with a name field, contact details, social labels, and a giant wordmark. The about view repeats the top bar, opens with a giant pale-grey "About Us" heading, a studio line with a scroll cue, a short specialism statement, and then the same statistics, story, team, achievements, and footer blocks as the home view. Every photograph, logo, and portrait is a labelled placeholder panel in a flat tone described in words; no real photography, logo file, video, or audio is loaded anywhere.

## Goal

The site should feel light, minimal, and editorial: white and warm off-white grounds, black text and wordmark, beige and tan tones inside the placeholder panels, pale grey for the giant about heading, and mid grey for repeated text revealed on service rows and for secondary labels. Type is one plain, heavy sans-serif character throughout — enormous for the hero wordmark, the service rows, and the footer wordmark; large for section headings; and small and plain for body copy, labels, dates, and captions. Motion is restrained and exactly as recorded: statistic blocks settle in opacity and transform over 400 ms with ease easing, article titles and footer links change colour and outline width over 400 ms with ease easing, and everything else is present in its final state. The marquee band, the service-row reveal, the section headings, and the view toggle carry no built timing, because no duration for them was recorded in rendered observation; the band is static, the reveal is instant on hover or focus, and the headings never sit faded.

## Rules

- Use only the fictional studio, projects, people, clients, statistics, dates, and copy in this prompt. Invent no further projects, clients, team members, articles, awards, prices, or contact details.
- No measured hex colour is specified for this site, so use no hex colour anywhere, including shadows, gradients, borders, and placeholder fills. Every colour is black, white, or a tone described in words — warm off-white, beige, tan, pale grey, mid grey — mixed from black and white at partial opacity where needed.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled in its final state or change it instantly, and never invent a timing, a loop, or a slide to make a section feel livelier.
- The contact button, the "More service" control, the article "Read more" controls, the social labels, and the menu button are inert, because where they lead was never verified. Build no separate blog, portfolio, project, or contact page; the only second view is the about view specified below.
- The footer name field is inert; nothing is ever submitted, validated, stored, or confirmed, and no success message ever appears.
- Every photograph, logo, and portrait area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain. No telephone number appears anywhere.
- The top-bar clock is static text and never ticks, counts, or updates.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width, and no horizontal scrollbar is produced.

# Replica Specification

## §1 Palette and type

No measured hex values are given for this site, and none may be added. The palette is described in words only:

- White — the hero text panel, the top bar, and the lightest section grounds.
- Warm off-white — alternating section grounds behind the visions, portfolio, story, and article blocks, only a breath darker than the white.
- Black — the wordmark in the top bar, hero, and footer; all headings; body text; hairline rules; and the strongest labels.
- Beige and tan — the flat tones of the hero stone panel and the portfolio, team, and story placeholder panels, varied slightly from panel to panel as if cut from the same stone.
- Pale grey — the giant "About Us" heading on the about view and the quietest background panels, mixed from black at low opacity over white.
- Mid grey — the repeated text revealed inside a service row on hover or focus, secondary labels, dates, captions, and the hover colour of article titles and footer links.

Build no gradient anywhere. Placeholder panels are flat fills in the tones above, each carrying a centred caption naming what it stands for, in small black or mid-grey type.

Type has one character with three registers: a plain, heavy, grotesque sans-serif throughout, with no serif or script anywhere. The hero wordmark, the four service names, and the footer wordmark use it enormous, bold, and tightly set, in black. Section headings — "Building Brands That Resonate", "Portfolio", "Meet Our Creative Minds", "Recognized for Creative Brilliance" — use it large and bold with comfortable line-height, and the giant "About Us" heading uses the same weight at an even larger size in pale grey. Body copy, labels, statistics captions, timeline entries, team roles, award details, article dates, and footer text use it small and plain, with labels such as "/ Our Story" and "About area" kept in sentence case exactly as written. No proprietary font name is specified; choose a freely available face with that plain, heavy character and use its regular and bold weights only.

## Top bar

A slim top bar sits on white at the top of both views. At the left is the wordmark "VANTARA" in bold black sans-serif. Toward the centre or right sits the static clock text "10:24 [ GMT +1 ]" in small type; it is plain text, never a live clock, and it does not change while the page is open. Beside it are two controls: a plain text control reading "About", which toggles between the home view and the about view in place, and a hamburger menu button of stacked lines at the far right. The menu button is inert — it opens nothing, because its contents were never verified — and it is rendered as a real, focusable button that simply does nothing when activated. The wordmark returns the visitor to the home view when the about view is showing and otherwise does nothing. No navigation labels, search field, language switcher, or call-to-action button belongs in the top bar, and nothing in the top bar animates on load, scroll, hover, or focus.

## Hero

The hero is split into two halves on a wide screen. The left half is a white text panel carrying, from top to bottom, the small line "Independent Studio", the small line "Studio/", the enormous bold wordmark "VANTARA" filling the width of the panel, the caption "Vantara Branding", and one control reading "Contact for work →". The control is inert and leads nowhere. The right half is a full-height placeholder panel in a flat beige tone, captioned "Photograph: pale stone wall in warm daylight", standing in for a stone photograph that is never loaded. The panel, wordmark, captions, and control are all present in their final visible state on load — no fade, slide, scale, or staggered entrance is built, because no duration for an entrance was recorded. Hovering or focusing the contact control changes nothing about its colour, shape, or position.

## Marquee band

Directly beneath the hero runs a full-width band on the warm off-white ground carrying the repeated line "We are a branding and design studio -" set several times across the width in medium bold type, black on the pale ground. The band is a static repeated line in this build: it does not drift, loop, scroll, or respond to hover, because although a slow sideways drift was seen in observation, no duration for that drift was recorded in rendered capture, so no loop timing is invented here. The repeated text is clipped cleanly at both edges of the band and never produces a horizontal scrollbar, and the band contains no link, button, or image.

## Visions

The visions block sits on warm off-white in two columns. One column carries the heading "Our Visions / 2026" in large bold type. The other carries the lines "VANTARA® Creative Studio" and "Vision 2026®" in large type, one beneath the other. No paragraph, image, statistic, or link accompanies the block; the three lines stand on their own with generous white space around them, present in their final state as the section is reached, with no scroll reveal built.

## Building Brands That Resonate

The about area opens with the small label "About area" and the large bold heading "Building Brands That Resonate". Beneath the heading sits one short paragraph: "We turn early ideas into clear visual stories that people remember, repeat, and trust." The paragraph is complete as written; do not extend it, and do not add a second paragraph, a button, a photograph, or a list of capabilities to this section. The heading and paragraph are simply present, with no fade or slide as they enter the viewport.

## Services

Four service rows follow, each a full-width row separated by a black hairline rule, carrying a small index number and an enormous bold service name: "01 — Brand design", "02 — Art direction", "03 — Interface design", and "04 — Development". Beneath the fourth row sits one inert control reading "More service". On hover or keyboard focus, a row reveals two things instantly, with no transition built: a small beige placeholder panel captioned "Photograph: studio work in progress" appears at the left of the row, and a line of mid-grey repeated text — the service name repeated across the row, for example "Development Development Development" — becomes visible behind or beneath the service name. The repeated text does not slide, loop, or drift; it simply appears, and it disappears again the moment hover or focus leaves the row. The service name itself does not change colour, size, or position during the reveal, the row does not grow taller, and no description, price, deliverable list, or link is attached to any service.

## Portfolio

The portfolio section opens with the heading "Portfolio" in large bold type beside the year "2026" in small type. Four project cards follow in a two-column grid on a wide screen, each card a wide placeholder panel in beige or tan above or beside its title, in this order: "Vantara Branding", captioned "Photograph: identity boards pinned in a bright studio"; "Harbourlight Branding", captioned "Photograph: signage and menus for a harbour café"; "Fieldnote Identity", captioned "Photograph: stationery and notebooks on a pale desk"; and "Portfolio", captioned "Photograph: printed spreads fanned across a table". The cards are inert and open nothing; no project page, case-study text, category label, or client name accompanies them. The grid is static — no card pins, scales, blurs, or parallaxes as the page scrolls — and the panels and titles are present in their final state throughout.

## Our Clients

The clients section carries the heading "Our Clients" in large bold type, repeated once as a smaller echo line "Our Clients" beside or beneath it. Below the headings runs a single row of six labelled empty placeholder panels in pale grey, captioned in order "Client logo placeholder one", "Client logo placeholder two", "Client logo placeholder three", "Client logo placeholder four", "Client logo placeholder five", and "Client logo placeholder six". No real logo, client name, or testimonial appears, the panels are not links, and the row does not scroll, loop, or rotate.

## Founder statement

A single large statement stands on white: "Vantara Is An Independent Design Studio That Operates On A Simple Belief — Small Teams, Clear Ideas, And Work That Outlasts Trends." The statement is set in large bold type across most of the page width, in title case exactly as written, with no attribution line, portrait, signature, or button beneath it. It is present in its final state as the section is reached; no word-by-word reveal, fade, or highlight sweep is built.

## Statistics

The statistics section opens with the small label "/ Numbers don't lie" and three statistics standing in a row on a wide screen, each a very large bold number above a small caption and one short paragraph. The three statistics are: "48 (COUNTRIES)" with the paragraph "Our work travels well: identities and campaigns launched with partners in markets near and far."; "14 (AWARDS)" with the paragraph "Honours collected slowly and deliberately, for work that solved a real problem beautifully."; and "9 (YEARS)" with the paragraph "Nearly a decade of independent practice, still small enough to know every client by name." The numbers are final static values at all times and are never counted up. The one recorded motion in this section belongs to the statistic blocks themselves: as the section is reached, each block settles from transparent to fully opaque while its transform settles to rest, over 400 ms with ease easing and no delay; a height transition of the same 400 ms ease timing was also recorded for these blocks on the wide screen, so the blocks declare transitions on opacity, transform, height, and visibility at that timing, while their layout size does not visibly change. No other element in the section moves.

## Our Story

The story section opens with the small label "/ Our Story" and the large bold heading "The History Of A Nine Year Old Agency". Three timeline cards follow in a row on a wide screen: "2017 — Founded in a one-room studio", "2021 — Harbour office opened", and "2026 — We're still growing". Beneath the cards sits one line: "Vantara is going global with 8 members across 2 countries." Each card is a plain panel on the warm off-white ground with its year and line in bold and small type respectively; no photograph, map, or milestone description is added, and the cards do not animate as they are reached.

## Team

The team section opens with the heading "Meet Our Creative Minds" in large bold type. Eight people follow in a four-column grid on a wide screen, each a beige or tan placeholder panel captioned "Portrait placeholder" above a name in bold type and a role in small type, in this order: "Mara Ellison — Co-founder, Visual designer"; "Jonas Feld — Co-founder, Visual designer"; "Priya Nair — Interface designer"; "Tomas Lindqvist — UX researcher"; "Annette Bouchard — Web designer"; "Jacob Mensah — Co-founder, Art director"; "Floyd Barrett — Project manager"; and "Kristin Voss — Interface design". No biography, social link, email address, or hover effect accompanies any person, the panels load no real portrait, and the grid is present in its final state with no reveal motion.

## Achievements

The achievements section opens with the small label "/ Our achievements" and the large bold heading "Recognized for Creative Brilliance". Four award cards follow in a row on a wide screen, each a plain panel carrying an awarding body in bold type, a category in small type, and a date in small type: "Northlight Design Honours — Site of the day — 14 March, 2025"; "Continental Interface Awards — Site of the year — 30 March, 2022"; "Studio Craft Prize — Top of the month — 18 March, 2024"; and "Harbour Digital Awards — Site of the year — 27 March, 2025". No trophy image, logo, link, or acceptance text appears, and the cards do not move, tilt, or highlight on hover or scroll.

## Articles

The articles section opens with the heading "Our latest articles" in large bold type. Three article cards follow in a row on a wide screen, each a placeholder panel in beige or tan above a date, a title, and a "Read more" control, in this order: "March 10, 2026 — A guide to selecting the right typeface for your brand identity. — Read more", captioned "Photograph: type specimens spread on a studio table"; "February 24, 2026 — What a small studio learns from rebranding itself. — Read more", captioned "Photograph: sketches and logo drafts pinned in rows"; and "February 3, 2026 — Designing signage people can read at a glance. — Read more", captioned "Photograph: wayfinding signs in a bright corridor". The titles and the "Read more" controls are inert and open nothing. On hover or focus, an article title changes colour toward mid grey and its outline width changes, both over 400 ms with ease easing and no delay, exactly as recorded; nothing else about the card changes, and no summary, author line, or category is shown.

## About view

Activating the "About" control in the top bar replaces the home view with the about view in place, instantly and with no transition, because no duration for the change was recorded; activating the wordmark returns to the home view the same way. The about view opens with the giant heading "About Us" in very large bold pale-grey type filling the width of the page. Beneath it sits one line: "VANTARA® Creative Studio — Scroll to Explore — WORK WITH US". Then comes the small label "/ About Us" and one large statement: "We At Vantara® Specialize In Developing Forward-Thinking, Performance-Driven Brand Approaches That Put Clarity First." After the statement, the about view repeats, in the same order and with the same copy, the statistics section, the story section, the team grid, the achievements row, and the footer from the home view. The about view contains no hero panel, marquee band, visions block, services list, portfolio grid, client row, founder statement, or article row, and its giant heading and statement are present in their final state with no entrance motion.

## Footer

The footer sits on white beneath a black hairline rule. It opens with the large bold line "Let's create something meaningful together!" Beside or beneath it sits an inert form with one field labelled "Your Name" and a submit control; the field accepts typing, but nothing is submitted, validated, stored, or confirmed, and activating the submit control does nothing. Below the form stand three small blocks: "Social media — Studio profile, Design journal, Work archive" as plain inert text labels; "Business enquiries — hello@vantara.example" as the only contact address; and "Studio — Harbour District, Example Street 4" as the only address line. No telephone number, map, or opening hours appear. Beneath the blocks, the giant wordmark "VANTARA" fills the width of the footer in enormous bold black type, and the final line reads "© 2026 Vantara Studio". On hover or focus, footer text links change colour toward mid grey and their outline width changes, both over 400 ms with ease easing and no delay, exactly as recorded; the submit control shows no visible change, and nothing else in the footer moves.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Statistic blocks settle | Scroll into view | The three statistic blocks | Opacity settles from transparent to fully opaque while transform settles to rest; height and visibility transitions are declared at the same timing with no visible size change | 400 ms | 0 ms | ease | opacity, transform, height, visibility |
| Article title hover | Hover / focus | The three article titles | Colour shifts toward mid grey and outline width changes; size, position, and card layout stay still | 400 ms | 0 ms | ease | color, outline-width |
| Footer link hover | Hover / focus | Footer text links | Colour shifts toward mid grey and outline width changes; nothing else in the footer moves | 400 ms | 0 ms | ease | color, outline-width |
| Footer submit | Hover / focus | Footer submit control | No visible change is built; only a visibility transition was recorded for this control | 400 ms | 0 ms | ease | visibility |
| Hero entrance | Load | Hero panel, wordmark, captions, contact control | Present in final visible state; no entrance is built | not recorded | not recorded | not recorded | not recorded |
| Marquee drift | None | Marquee band repeated line | The band is static; no drift or loop is built | not recorded | not recorded | not recorded | not recorded |
| Service-row reveal | Hover / focus | Service rows | Placeholder panel and mid-grey repeated text appear instantly and vanish when hover or focus leaves; no slide or loop is built | not recorded | not recorded | not recorded | not recorded |
| Heading scroll reveal | Scroll into view | Section headings | Present in final visible state; headings never sit faded | not recorded | not recorded | not recorded | not recorded |
| Statistics count-up | Scroll into view | The three statistic numbers | Final static values at all times; no count-up exists | not recorded | not recorded | not recorded | not recorded |
| About view toggle | Click "About" or the wordmark | Home view and about view | Views swap instantly in place with no reload | not recorded | not recorded | not recorded | not recorded |
| Top-bar clock | None | Clock text "10:24 [ GMT +1 ]" | Static text; it never ticks or updates | not recorded | not recorded | not recorded | not recorded |
| Portfolio, clients, team, achievements, articles reveal | Scroll into view | Cards, placeholder rows, and grids | Present in final visible state; no pinning, scaling, or parallax is built | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the built timings come from rendered observation at a desktop width of 1,440 by 900 and a phone width of 390 by 844, where 100 animation events started on the wide screen and 92 on the phone screen, and every one of them was a 400 ms ease transition with no delay — on the statistic blocks (opacity, transform, height, and visibility), on the article titles and footer links (colour, outline width, and visibility), and on the footer submit control (visibility only). A handful of shorter interrupted transitions, between roughly 320 ms and 365 ms, were also seen on the wide screen when a transition was cut short; those are the same 400 ms transition interrupted, not separate timings to build. No rendered animation event at all was recorded for the hero entrance, the marquee band, the service rows, the section headings, or the view change, even though a slow marquee drift, a fast service-row reveal, and headings seen mid-fade were noted in earlier visual observation; with no measured duration for any of them, the band stays static, the reveal is instant, and the headings stay settled, rather than any timing being guessed. The statistic numbers themselves never count, and the clock never ticks.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every recorded timing the same across widths. On a wide screen, the top bar holds the wordmark, clock, about control, and menu button in one row; the hero splits into its white text panel and full-height beige panel side by side; the visions block stands in two columns; the portfolio grid runs two across; the client placeholders run six across; the statistics, story cards, achievements, and articles each run in a single row; and the team grid runs four across. On a narrow, phone-width screen, the top bar keeps the wordmark, about control, and menu button in one row and the clock may drop beneath them; the hero stacks with the text panel above the beige panel, which keeps a generous height; the visions columns, statistics, story cards, achievements, and articles stack in one column; the portfolio and team grids run one or two across; the client placeholders wrap to two or three across; the service names scale down whole and stay on one line each, with the hover reveal still available on focus and tap; the giant "About Us" heading and both giant wordmarks scale down to fit the width without wrapping; and the footer form, contact blocks, wordmark, and copyright line stack in order. Nothing gains further animation on the narrow screen, the 400 ms ease timings are identical at both widths, no banner or overlay appears at any width, and the page never scrolls sideways.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No separate blog, portfolio, single-project, or contact page; the only second view is the about view, toggled in place.
- No hero entrance, marquee drift or loop, service-row slide, heading scroll fade, statistics count-up, carousel, ticker, parallax, pinned showcase, or looping ambient motion.
- No live clock; the top-bar time is static text that never changes.
- No menu contents behind the hamburger button; it is inert and opens nothing.
- No working destination behind "Contact for work →", "More service", the article titles, the "Read more" controls, or the social labels; all are inert.
- No form submission, validation, storage, confirmation, or success message of any kind.
- No real client logos, portfolio photography, team portraits, or award imagery; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address and the fictional studio line, and no telephone number or map.
- No hex colour anywhere, and no gradients; every tone is black, white, or described in words.
- No horizontal scrollbar at any width.
- No video, audio, autoplay media, search, account area, shop, or newsletter signup anywhere.
- No invented services descriptions, prices, biographies, testimonials, or article summaries beyond what is specified.

## Build

Build one self-contained page with plain scripting and no page reload: top bar, then the home view — hero, marquee band, visions, about area, services, portfolio, clients, founder statement, statistics, story, team, achievements, articles — then the footer, with the about view held in the same page and swapped in place by the "About" control and the wordmark. Placeholder panels are flat fills in the tones described in words, each with a centred caption naming what it stands for, and they never load real media. Implement the recorded motion exactly: the statistic blocks declare transitions on opacity, transform, height, and visibility over 400 ms with ease easing and no delay, settling from transparent to opaque as the section is reached; article titles and footer links transition colour and outline width over 400 ms with ease easing and no delay on hover and focus; the footer submit control declares a visibility transition at the same timing with no visible change. Everything else is present in its final state from the start, with scripting disabled as well as enabled — the marquee band static, the headings settled, the numbers final, the clock fixed — and under a reduced-motion preference the 400 ms transitions become instant and all content is present at once. The service-row reveal works on hover and on keyboard focus alike and is instant in both cases. Every inert control is a real, focusable element with a visible focus state that simply does nothing when activated, the view controls report which view is showing to assistive technology, and the form field is labelled. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the stylesheet entirely free of hex colours.

## Verify

- The page opens on white with the top bar — "VANTARA", the static clock "10:24 [ GMT +1 ]", the "About" control, and the inert menu button — above the split hero: "Independent Studio", "Studio/", the enormous "VANTARA", "Vantara Branding", and the inert "Contact for work →" on the left, the captioned beige stone panel on the right, all already settled with no entrance motion, and the clock unchanged after a minute.
- The marquee band shows "We are a branding and design studio -" repeated across the width and never moves, and the visions block shows "Our Visions / 2026", "VANTARA® Creative Studio", and "Vision 2026®" with nothing else.
- The about area shows "About area", "Building Brands That Resonate", and its one complete paragraph; the four service rows read "01 — Brand design", "02 — Art direction", "03 — Interface design", and "04 — Development" above the inert "More service", and hovering or focusing a row instantly reveals its placeholder panel and mid-grey repeated service name, which vanish when hover or focus leaves, with no sliding.
- Portfolio shows "Portfolio" and "2026" above the four titled, captioned, inert cards; Our Clients shows its doubled heading above six labelled empty placeholders; and the founder statement stands alone in title case with no attribution.
- The statistics show "/ Numbers don't lie" and "48 (COUNTRIES)", "14 (AWARDS)", and "9 (YEARS)" with their three distinct paragraphs as final values that never count up, while the blocks themselves settle in opacity and transform over 400 ms with ease easing as the section is reached.
- The story shows "/ Our Story", "The History Of A Nine Year Old Agency", the three timeline cards, and the going-global line; the team grid shows "Meet Our Creative Minds" and the eight named people with their roles and portrait placeholders; the achievements show "/ Our achievements", "Recognized for Creative Brilliance", and the four dated award cards.
- The articles show "Our latest articles" and the three dated, titled, captioned cards with inert "Read more" controls, and hovering or focusing a title shifts only its colour and outline width over 400 ms with ease easing.
- Activating "About" swaps instantly to the about view — giant pale-grey "About Us", the studio line with "WORK WITH US", "/ About Us", the specialism statement, then the same statistics, story, team, achievements, and footer — and the wordmark swaps back, with no reload and no transition.
- The footer shows "Let's create something meaningful together!", the inert "Your Name" field and submit control, the social labels as plain text, "hello@vantara.example", the fictional studio line, the giant "VANTARA", and "© 2026 Vantara Studio"; submitting is impossible, and footer links shift colour and outline width over 400 ms with ease easing on hover and focus.
- At a phone width of 390 by 844 the hero, columns, rows, and grids stack as specified and the giant headings fit without wrapping; at 1,440 by 900 the wide layouts hold, with identical 400 ms timings at both widths.
- No banner, form submission, video, ticker, parallax, horizontal scrollbar, real media, hex colour, gradient, telephone number, or invented copy appears anywhere.
