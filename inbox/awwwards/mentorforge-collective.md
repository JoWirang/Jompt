---
title: Mentorforge Collective
sourceUrl: https://meetyourlegend.com/
siteType: Education
author: tole
tags: mentorship, vfx-animation, talent-pool, dark-hero, mentor-cards
---

# Mentorforge Collective

## Role

You are a front-end developer building the homepage of Mentorforge Collective, a fictional mentorship and networking platform for people working in visual effects, animation, motion design, and video games. The build is one long homepage in this order: a dark header with a wordmark and a static navigation list, a discipline strip, a hero with a grid of twelve mentor portrait cards and a very large display title, a row of five category chips, a mentorship-and-networking section, an experts-mentoring section, a talent-pool section, a guidance section, an experience section, a view-all-mentors link, a services section with four cards, a partner call to action, a contact call to action, a newsletter strip, and a footer. There is no mentor detail page, no login page, no course page, no conference page, no blog, no booking flow, no form, and no checkout in this build, because none of those destinations or flows were verified as distinct pages; every navigation label and call to action is inert. All photography is shown as labelled placeholder boxes. No real media is loaded, no external assets, fonts, or scripts are fetched, and no live canvas or video element is built; the hero background is a still dark panel.

## Goal

The page should feel like a dark studio wall covered with portrait cards and oversized type. Black grounds carry white text, a strong yellow accent picks out mentor-card details and the newsletter strip, and an orange strip carries the discipline names. Headings are huge, heavy, and tight, set in uppercase display letterforms that fill the width of the screen, while navigation, labels, chips, and body copy stay small, plain, and quiet by contrast. The mentor grid is the visual centre of the first screen: twelve portrait placeholders, each with a name, a craft role, and a small "Meet" label, arranged as a calm static grid rather than a moving slider. Below the hero the rhythm becomes editorial — big uppercase section headings, short paragraphs, four service cards, and two direct calls to action — before the yellow newsletter strip and the footer close the page. Motion is restrained and specific: the discipline strip travels sideways in a continuous linear loop, navigation labels roll upward by a small measured distance with a colour change on hover, and portrait imagery fades in on the mobile viewport. Everything else rests settled and fully readable, with no invented reveals, parallax, or looping decoration.

## Rules

- Use only the fictional brand name, mentor names, roles, headings, and copy written in this prompt. Invent no further mentors, services, prices, statistics, studio names, partner logos, testimonials, dates, addresses, or contact details.
- Keep the palette to the measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone — strong yellow, warm neutrals, muted greys — is set as a named colour word or mixed from the measured colours at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration, delay, easing, or visual property is marked not recorded, keep that element settled in its final readable state with no invented timing and no invented visual change.
- The twelve mentor cards appear once each in a static grid. The grid does not slide, auto-advance, loop, or respond to dragging, and no card opens a profile, because no profile destination was verified.
- The navigation is a static inline list. There is no working menu overlay, drawer, or toggle behaviour in this build, even though a "Menu" label is shown; the label and every navigation item are inert.
- The discipline strip is the one continuously moving element, travelling sideways on the recorded linear timing. The newsletter strip is static; do not give it the discipline strip's motion, because only one travelling strip was confirmed in rendered capture.
- No booking flow, session scheduler, account area, search form, or newsletter submission is built. The "Subscribe" label and every call to action are presentational and submit nothing.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: mentor portrait photograph".
- Respect reduced-motion preferences: under reduced motion the discipline strip stops travelling and rests as a static row, navigation labels do not roll, portrait placeholders are fully opaque from the first frame, and all content rests settled.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values. The measurements did not verify every colour's exact role on the page, so the roles below are the build assignment, matched to the tones described in observation — a black ground, white text, an orange strip, and pale yellow detailing:

- Black #000000: the page ground, the hero panel, header ground, and dark text on yellow and orange surfaces.
- White #ffffff: primary headings and body text on black, and the lightest placeholder detailing.
- Orange #ff8f0c: the discipline strip ground and strong accent details.
- Amber orange #ff9820: a near-twin of the orange above, used for secondary accent surfaces such as chip outlines, small rules, and hover-state colour family where a measured warm tone is needed.
- Pale yellow #fdfabb: the lightest warm tint, for mentor-card text detailing and quiet highlights on black.
- Mid grey #444444: hairline dividers, card borders, and muted placeholder fills on the black ground.
- Light grey #cccccc: secondary text and quiet labels where white would be too strong.

Colour beyond these values is described in words only, because no further hex values are assigned here: strong yellow for the mentor-card accent and the newsletter strip ground, warm off-black for raised card faces, and muted warm grey for placeholder portrait fills. Set those tones as named colour words or as opacity mixes of the measured colours; never write them as new hex values, and never use rgb, rgba, hsl, or hsla notation anywhere in the build.

Typography is described by character only; no proprietary or named font is specified. Display headings use a very large, heavy, wide sans-serif — dense, poster-like letterforms set tight, in uppercase, large enough that the hero title reads as architecture rather than text. Section headings use the same heavy display character at a smaller but still oversized scale, also uppercase. Body text, navigation, chips, and labels use a plain, neutral sans-serif at small sizes with comfortable line height; category and audience labels are small and uppercase with modest letter spacing. Mentor names sit between the two registers: clear and confident, larger than body text but far below the display headings. No serif, script, or monospace face appears anywhere. If a generic stack is needed, use a plain sans-serif stack throughout and let weight, width, case, and size carry the hierarchy.

## §2 Header and navigation

A dark header sits at the top of the page on the black ground. On the left it carries the wordmark "Mentorforge" in white or strong yellow, set in the heavy display character at a modest size; no logo graphic, icon, or badge is built. With it sits the label "Menu", shown as plain text. The navigation itself renders as a static inline list of eight items, in this order: "Mentors", "Talent Pool", "Conferences", "Online Courses", "Offers", "Blog", "Contact", and "Login". A "Close" label belongs to the same navigation group and is shown as inert text with the list, not as a working control. The items are small, plain, and evenly spaced in the body sans-serif. Each item is built as a rolling label: the visible word sits in a clipped one-line window with an identical copy stacked directly below it, so that on hover the pair rolls upward by the recorded distance and changes colour, as specified in the motion table. Every item is inert: clicking navigates nowhere and opens nothing, because no destination was verified, and there is no mentors index, talent-pool page, conference page, course page, offers page, blog, contact page, or login behind them. No search field, account icon, language switcher, or announcement bar is built, because none was verified. On narrow screens keep the wordmark and the navigation list reachable by letting the list wrap beneath the wordmark; do not invent a hamburger button, drawer, or overlay that was not verified as working.

## §3 Discipline strip

Directly below the header, a full-width orange strip carries five discipline names in a single row: "Animation", "2D & 3D", "VFX & CGI", "Motion & Graphic Design", and "FX Artist". The names are set in dark text on the orange ground, in a large plain sans-serif, evenly spaced with generous gaps, and the row is wide enough that it reads as a ticker rather than a menu. This strip travels continuously sideways in a linear loop on the recorded timing in the motion table — about 3407 ms per cycle on the desktop viewport and 3100 ms on the mobile viewport — moving steadily to the left and wrapping seamlessly, with the five names repeated as needed to fill the width without a visible seam. The names are not links and do not respond to hover or click. Under reduced-motion preferences the strip does not travel; the five names rest as a static row. No icons, separators beyond spacing, or additional disciplines are added.

## §4 Hero and mentor grid

The hero is a still, near-black panel filling the first screen below the strip. Its centrepiece is a grid of twelve mentor portrait cards, each card showing a labelled placeholder portrait box — for example "Placeholder: mentor portrait photograph" — with the mentor's name, craft role, and the small label "Meet" beneath or overlaid at the card's lower edge. Mentor-card text uses the strong yellow accent family, with names in white or pale yellow for legibility on black. The twelve fictional mentors, in order, are:

- "Mara Voss" — Animator, Motion Design, Illustrator
- "Theo Lindqvist" — Lighting Technical Director, Compositor
- "June Okafor" — Environment Artist, Supervisor
- "Rafael Duarte" — Compositing
- "Ingrid Halvorsen" — Production
- "Petra Novak" — Lighting Technical Director
- "Hugo Marchand" — Animation
- "Sofia Ricci" — Compositor
- "Lucia Ferrer" — Animator
- "Ben Whitaker" — Character Design
- "Claire Dubois" — Compositor
- "Nina Kessler" — FX Artist

Each mentor appears exactly once. The grid is static: it does not slide sideways, auto-advance, loop, or duplicate its cards, and the "Meet" label on each card is inert text that opens no profile. With or below the grid sits the giant display title "MENTORFORGE COLLECTIVE", set in the heavy wide display character in white, uppercase, spanning the width of the hero. Beneath the title, a heading reads "We lift up talent for lasting creative careers", followed by an introductory paragraph: "Mentorforge Collective pairs creative talent with expert mentors and consulting across visual effects, animation, and video games — for professionals, students, and companies alike." Below the paragraph sit two inert elements: the link label "Discover our Mentors" and the small label "Scroll". Neither navigates anywhere in this build, and "Scroll" is plain text with no animated indicator. No video, live canvas, price, rating, badge, or social-proof strip is built into the hero, because none was verified as a working element. Portrait imagery fades in on the mobile viewport on the recorded timing; on desktop the cards rest settled and fully opaque.

## §5 Category chips

Below the hero, a row of five category chips names the platform's fields: "Animation", "Video Games", "Cinema", "Art", and "VFX". Each chip is a small uppercase label in the plain sans-serif, set inside a thin outline in the amber or grey family on the black ground, with comfortable padding and even gaps between chips. The chips are presentational: they do not filter the mentor grid, toggle an active state, or navigate anywhere, because no filtering behaviour was verified. No additional categories, counts, or icons are added.

## §6 Mentorship and networking

The next section is headed, in the heavy uppercase display character, "TAILORED MENTORSHIP & QUALIFIED NETWORKING", with a short continuation in the same heading block about building a creative career. Below it, a paragraph reads: "Talent grows a rewarding career with a mentor's guidance, while studios with open roles receive profiles that have already been vetted." The section sits on the black ground with white text, generous vertical breathing room, and no image, statistic, logo row, or button, because none was verified for this section. The heading is large enough to dominate the section, and the paragraph stays at a comfortable reading width beneath it.

## §7 Experts mentoring

The following section is headed "TAILORED EXPERTS MENTORING" in the same display character. Its paragraph reads: "Work one to one, online, with seasoned industry mentors, drawing on decades of know-how from studios around the world — for recent graduates, self-taught artists, professionals, and career changers." As with the section above, the build shows the heading and paragraph only: no mentor photographs, session lengths, prices, or booking button are invented, because none was verified here.

## §8 Talent pool

The next section is headed "CREATIVE INDUSTRY TALENT POOL". Its paragraph reads: "Job-seeking talent can join a qualified pool with a detailed, customisable profile, reviewed by professional mentors and shown only to partner studios whose hiring needs fit." No profile mock-up, application form, studio logos, or join button is built in this section, because none was verified; the joining route appears later as a service card label only.

## §9 Guidance and experience

Two shorter editorial sections follow, each a heading and a paragraph on the black ground. The first is headed "Guidance from creative specialists" and its paragraph reads: "As artificial intelligence reshapes the craft, passionate specialists still guide the way, combining industry-best practice with a gift for teaching and a real love of passing knowledge on to new talent." The second is headed "Strength through their experience" and its paragraph reads: "Across every stage and every scale, from independent work to major productions, talent draws on decades of experience from mentors who have worked at the world's leading studios." These two headings use a calmer sentence-case register than the uppercase display headings around them. No portraits, quotations, numbers, or buttons are added to either section.

## §10 View all mentors

After the guidance and experience sections sits a single link label, "View all Mentors", set clearly as a call to action in the accent family. It is inert in this build: it leads to no mentors index page, because no such destination was verified as a working page. No arrow graphic, count, or supporting text is invented around it.

## §11 Services

The services section is headed "The services that await you", in a friendly sentence-case heading register. Below it stand four service cards, evenly spaced, each with an audience label in small uppercase type, a title, a short description, and — where specified — an inert link label. Card faces are a warm off-black tone with mid grey hairline borders on the black ground. The four cards, in order, are:

- Audience "For Job-Seeking Talents"; title "Talent Pool"; description "Become part of a vetted pool of qualified talent and build a detailed, custom profile of your own, which reaches partner studios only when their hiring needs match what you offer."; link label "Become a member".
- Audience "For Companies & Creative Schools"; title "Recruitment and skills testing"; description "Partner with the platform for access to a pool of qualified, mentor-certified profiles, with help picking the profiles that fit and testing future hires against the visual-effects or animation specialty needed."
- Audience "For Talents, Pedagogical Teams & Companies"; title "One-to-one mentoring with an expert"; description "Sit down with renowned industry professionals to sharpen a showreel and portfolio, align with industry standards, get guidance on a project, and shape a hiring strategy. Mentors also guide teaching teams and company technical and artistic teams."
- Audience "For Creative Schools"; title "Creative and teaching support"; description "Schools get steady support and first access to resources so their programs succeed — help designing and timetabling a creative curriculum, putting it into practice, and finding trainers."

Only the first card carries a link label; no prices, durations, feature lists, icons, or buttons are invented for any card, and "Become a member" is inert. On a wide screen the cards form a tidy row or two-by-two arrangement with even gutters; on narrow screens they stack in order.

## §12 Partner and contact calls to action

Two direct calls to action follow the services. The first is headed "Want to partner with us?" with the inert link label "See our offers" beneath it. The second is headed "Reach out to the team" with the inert label "Contact us" beneath it. Both headings use the large display or strong heading register in white on black, with the labels picked out in the accent family. Neither label navigates anywhere, opens a form, or reveals an email address, because no destination or contact detail was verified. No address, phone number, map, or social links are added. If a contact pattern is ever needed elsewhere in the build, the only permitted form is a fictional address on the .example domain, such as hello@mentorforge.example.

## §13 Newsletter strip

Next, a full-width strip in the strong yellow accent carries the line "Join our newsletter" in dark text, with the label "Subscribe" set clearly beside or after it. The strip is static: it does not travel sideways, and it contains no email field, because no field or submission behaviour was verified. "Subscribe" is inert text that submits nothing and shows no success or error state. No privacy note, subscriber count, or incentive copy is added.

## §14 Footer

The page closes with a footer on the black ground. It carries a row of eight inert text links, in this order: "Talent Pool", "Conferences", "Online Courses", "Blog", "FAQ", "Contact", "Studio", and "Credits". The links are small, plain, and evenly spaced, in white or light grey. No copyright line, address, social icons, payment marks, or additional columns are built, because none was verified. Nothing in the footer is interactive in this build.

## §8A Motion Table

Rendered capture is the primary source for every timing below; measured stylesheet values are secondary, and anything neither source recorded is marked not recorded and must not be invented. Two viewports were captured: a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, each scrolled through the page with hover passes at each scroll step. The desktop capture recorded 47 animation-started events and the mobile capture recorded 7. The dominant desktop pattern is the navigation label roll: paired transform and colour transitions on the stacked label copies. The discipline strip's travelling loop was confirmed running in both viewports, which overrides an earlier stylesheet reading in which its duration could not be determined; the rendered durations below are the ones to build. A short opacity transition on a consent-related element was also recorded on mobile, but no consent UI is built, so it is not assigned to any element.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Load / continuous | Discipline strip (desktop) | Travels steadily to the left in a seamless loop, fully opaque throughout; sampled positions moved from 0 to about -83px within the sampling window and kept travelling | 3407 (recorded 3406.7) | 0 | linear | translateX 0 → negative, wrapping; exact wrap distance not recorded |
| Load / continuous | Discipline strip (mobile) | Same leftward travelling loop at the mobile cycle length; sampled positions moved from about -3px to about -362px across the sampling window | 3100 | 0 | linear | translateX 0 → negative, wrapping; exact wrap distance not recorded |
| Hover | Navigation label copies, desktop (first and second stacked copy of each item) | The stacked pair rolls upward inside its clipped one-line window while its colour changes; sampled resting offset reached -13px; recorded 16 times as transform and 16 times as colour across the hover passes | 600 | 0 | cubic-bezier(0.23, 1, 0.32, 1) | translateY 0 → -13px sampled; colour start and end values not recorded |
| Hover | Navigation label copies, mobile | Colour transition recorded twice on the stacked copies; no transform roll was recorded on mobile, so mobile labels change colour only, or rest unchanged if colour values cannot be matched | 600 | 0 | cubic-bezier(0.23, 1, 0.32, 1) | colour only; start and end values not recorded |
| Hover | Navigation label copies, desktop, zero-duration records | Twelve further transform records at 0 ms were captured as already-finished; these are treated as settled-state records, not as a separate animation, and no extra motion is built from them | 0 | 0 | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |
| Load / scroll into view | Portrait imagery, mobile | Fades in from transparent to fully opaque; sampled opacity rose from 0 to 1 with no transform change; recorded twice | 300 | 0 | cubic-bezier(0, 0, 0.2, 1) | opacity 0 → 1 |
| Load | Hero background panel | Still dark panel; no canvas or video motion is built | not recorded | not recorded | not recorded | not recorded |
| Scroll | Mentor grid | Static grid; no sliding, looping, or scroll-driven movement is built | not recorded | not recorded | not recorded | not recorded |
| Hover | Mentor cards and "Meet" labels | No hover change was recorded; cards rest unchanged on hover beyond ordinary cursor affordance | not recorded | not recorded | not recorded | not recorded |
| Click | "Menu" label and navigation items | No overlay opening was verified; the navigation list is static and inert | not recorded | not recorded | not recorded | not recorded |
| Scroll | Section headings, paragraphs, chips, and service cards | No scroll-reveal animation was recorded for these elements; they rest settled and fully opaque as they enter view | not recorded | not recorded | not recorded | not recorded |
| Load / continuous | Newsletter strip | Static strip; no travelling motion was confirmed for it, so it does not move | not recorded | not recorded | not recorded | not recorded |
| Click | Calls to action ("Discover our Mentors", "View all Mentors", "Become a member", "See our offers", "Contact us", "Subscribe") | All inert; no navigation, form, or success motion is built | not recorded | not recorded | not recorded | not recorded |

Measured stylesheet values that could not be mapped to a verified, built element — including form, booking, account, and consent-interface transitions — are not assigned to any row above and must not be applied as general hover or reveal timings. Apart from the discipline strip's continuous loop, every recorded animation ran once and came to rest. Under reduced-motion preferences, the strip stops, the label roll is skipped, portrait placeholders start fully opaque, and every element rests in its final state.

## Responsive

Responsive behaviour was partly verified by rendered capture. The desktop viewport of 1440 by 900 and the mobile viewport of 390 by 844 both rendered the page at a similar overall height, the discipline strip travelled in both with a shorter cycle on mobile (3100 ms against about 3407 ms on desktop), the navigation colour transition appeared in both while the transform roll was recorded on desktop only, and the portrait fade-in was recorded on mobile only. That capture establishes that the page renders and animates at a phone width; it does not establish the exact mobile layout, stacking order, or any breakpoint. So build responsively in the straightforward way the sections imply — the mentor grid reduces from a wide multi-column arrangement to fewer columns and then a single column, the category chips wrap, the four service cards stack in order, the giant display title scales down to fit the screen width without overflowing, and the navigation list wraps beneath the wordmark — while treating those arrangements as build necessities, not verified facts. Do not invent a hamburger menu, drawer, sticky mobile bar, or breakpoint-specific content that was not observed. Text must never overflow its card or strip at phone width, tap targets stay comfortably large, and the motion table timings apply unchanged at both sizes, with the strip using its mobile cycle length on narrow screens.

## What does not exist

- No mentor profile page, mentors index, talent-pool page, conference page, course page, offers page, blog, FAQ page, contact page, login, account area, cart, or checkout exists in this build; every navigation label and call to action is inert, because no destination was verified.
- No banner, popup, chat widget, award badge, or consent prompt of any kind appears anywhere on the page.
- No real photography, video, live canvas, logo graphic, icon set, or external asset is loaded; every portrait is a labelled placeholder box and the hero background is a still panel.
- No working menu overlay, drawer, or toggle behaviour exists; the navigation is a static inline list and the "Menu" and "Close" labels are inert text.
- No sliding, auto-advancing, looping, or draggable mentor slider exists; the twelve cards appear once each in a static grid and never duplicate.
- No booking flow, session scheduler, search form, application form, or newsletter email field exists, and nothing on the page submits.
- No prices, session lengths, statistics, studio logos, partner marks, testimonials, ratings, or review counts exist anywhere.
- No travelling motion exists on the newsletter strip, and no scroll-reveal, parallax, or blur effect exists on any section.
- No footer copyright line, address, social icons, or contact details exist beyond the eight inert footer labels.
- No numbers, dates, or claims exist anywhere beyond the copy written in this prompt. The only email-style contact pattern permitted anywhere in the build is a fictional address on the .example domain, and the only links permitted are inert in-page anchors.

## Build

Build a single self-contained page with no external assets, no web fonts, no audio, and no network requests. Use only the measured hex values from the palette section, plus named colour words and opacity mixes of those values for every other tone; use no rgb, rgba, hsl, or hsla notation, and no hex value beyond the measured ones. Use a generic sans-serif stack throughout, letting weight, width, case, and size separate the heavy uppercase display headings from the small plain labels and body text. Lay the page out in the exact section order specified: header, discipline strip, hero with mentor grid, category chips, mentorship and networking, experts mentoring, talent pool, guidance, experience, view-all link, services, partner call to action, contact call to action, newsletter strip, footer. Every portrait is a labelled placeholder box. Implement the motion table faithfully: the discipline strip travels left in a seamless linear loop of about 3407 ms per cycle on desktop and 3100 ms on mobile; navigation labels roll upward by the sampled 13px with a colour change over 600 ms on the recorded easing on desktop, and change colour only on mobile; portrait placeholders fade from transparent to opaque over 300 ms on the recorded easing on mobile and rest settled on desktop. Nothing else moves: no scroll reveals, no slider, no overlay, no travelling newsletter strip, and no invented hover transformation on cards or buttons. Honour reduced-motion preferences by stopping the strip and presenting every element settled and fully opaque. Keep all copy exactly as written in this prompt, including the twelve fictional mentor names and roles in order.

## Verify

Check the finished page against this list before calling it done. The section order matches the specification exactly, from header to footer, with no extra section added and none missing. The header shows the wordmark, the inert "Menu" label, the eight navigation items, and the inert "Close" label, with no working overlay. The orange discipline strip shows the five discipline names and travels left in a seamless linear loop at the recorded cycle lengths, stopping under reduced motion. The hero shows twelve mentor cards once each, in order, with placeholder portraits, names, roles, and inert "Meet" labels, plus the giant display title, the heading, the introductory paragraph, "Discover our Mentors", and "Scroll", and nothing else. The five category chips are present and inert. The mentorship, experts, talent-pool, guidance, and experience sections show their headings and paragraphs without invented statistics, logos, or buttons. The services section shows the four cards with their audience labels, titles, and descriptions, with "Become a member" on the first card only. The partner and contact calls to action and the static yellow newsletter strip are present and inert, and the footer shows its eight labels. Only the measured hex values appear anywhere in the code, with all other tones as named colour words or opacity mixes, and no rgb, rgba, hsl, or hsla notation appears at all. Motion timings match the table — strip loop about 3407 ms desktop and 3100 ms mobile, label roll 600 ms, mobile portrait fade 300 ms — and no scroll reveal, slider motion, overlay animation, or invented hover effect exists. At a phone width around 390 pixels the page stacks cleanly with no horizontal overflow, and under reduced motion everything rests settled and readable. No banner, popup, or consent prompt appears at any point.
