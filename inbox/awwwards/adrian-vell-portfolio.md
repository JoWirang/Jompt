---
title: Adrian Vell Portfolio
sourceUrl: https://sergetiutyk.com
siteType: Portfolio
author: tole
tags: product-designer, project-cards, testimonial-marquee, availability-pill, gradient-email
---

# Adrian Vell Portfolio

## Role

You are a front-end developer building a one-page portfolio for Adrian Vell, a fictional senior product designer based in the invented city of Port Sable. The page is a single long scrolling document: a slim fixed header, an availability pill above a very large hero statement with a small rounded portrait panel set inline in the type, nine project cards over an oversized pale watermark word, an experience list, a slowly drifting testimonial track, an about section with a row of portrait slide panels, and a footer ending in a huge gradient email address. Navigation is anchor-based only. Add nothing beyond this specification: no blog, no services grid, no pricing, no contact form, and no separate case-study pages.

## Goal

One self-contained page that feels warm, type-led, and quietly confident: a pale lavender-white ground, near-black display type at very large sizes, and colour arriving from project artwork panels and a pink-to-cream gradient accent rather than from chrome. Motion is exact where it was measured in rendered capture: the testimonial track drifts on a long twenty-second linear transform, image loading spinners rotate once per second, project gallery tracks slide at half a second, and small controls answer hover in one to five hundred milliseconds. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional designer name, project names, employers, people, places, and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The green availability dot and the colourful project artwork are described in words only and mixed from the measured colours at partial opacity, or carried by the label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a cursor follower, a scroll reveal, an about-carousel advance, or a show-more reveal.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled at once, stop the testimonial drift and the loading spinners, and make every state change instant.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@adrian-vell.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: mobile banking dashboard screens in violet and cream".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: card surfaces, pill fills, and text on dark panels.
- Pale lavender-white #f4f1f9: the page ground and the oversized watermark word at slightly deeper opacity.
- Black #000: primary text, display type, and the footer email's resting letterforms where the gradient does not cover them.
- Soft pink #ffc8fb: one end of the gradient accent on the availability badge, booking pill, and footer email.
- Pale cream #ffedc1: the other end of that pink-to-cream gradient.
- Mid grey #bcbcbc: hairlines, slider dots at rest, and quiet borders.
- Dark grey #515151: secondary text, descriptions, years, and role lines.

The green of the availability dot and the saturated colours inside project artwork are photographic or accent colour described in words on the placeholder labels; do not introduce green, blue, or orange hex values to paint them. If a cover panel needs a tonal field behind its label, mix the pink, cream, lavender-white, and greys at partial opacity so the nine covers read as nine distinct tones, and let the label carry the colour story.

Typography by character only, never by name. Everything is set in a clean geometric sans-serif; there is no serif and no display face anywhere. The hero statement and project titles are very large, tight, medium-weight display type that scales with viewport width. Navigation, labels, and pill text are small to medium weight with calm tracking. Corners are generously rounded: controls are full pills, cover and gallery panels carry a large radius, and testimonial cards are softly rounded rectangles. The content column is very wide with modest side padding, and sections are separated by generous vertical rhythm.

## Header

A slim header is fixed across the top of the viewport and stays in place while the page scrolls beneath it; that fixing is layout, with no timed entrance recorded. At the left sit a small monogram mark and the name "Adrian Vell". At the right sit four anchor links — "Works" with a small count of nine beside it, "Experience", "About", and "Contacts" — followed by a "CV" link and a small round theme icon button. The theme button's opacity answers hover at the measured 200 ms ease timing; build the light presentation only, so activating it changes nothing beyond its pressed state. Navigation links emphasise on hover with an instant underline: no transition timing was recorded for them, so the underline appears and disappears plainly with no invented duration. Nothing else stands in the header: no search, no social icons, no tagline.

## Hero

Below the header, an availability pill with a small green dot described in words reads "Available for work"; it rests on white with a hairline border and lifts slightly on hover at the measured 200 ms ease timing, and activating it copies the contact address where scripting allows, otherwise it is a plain mail link to hello@adrian-vell.example. Beneath it, the hero statement is set across several lines of very large type, opening "Senior product designer shaping calm tools for money, health, and work", with a small rounded portrait placeholder panel set inline inside the type like a pill, labelled "Placeholder: portrait of the designer smiling against a pale studio wall", and a down-arrow at the end of the statement pointing toward the works. No entrance animation for the hero was recorded in capture, so the statement, pill, and portrait rest in their final readable state from first paint.

## Works

The works area opens over an oversized pale watermark word, "Works", set behind the first cards at a size wider than the column. Nine project cards follow in a single column of large entries. Each card carries a very large title, a short one-line description in dark grey, a wide rounded cover placeholder panel, a "Details" pill control, and the project year. Five cards show first and a "Show 4 more" pill closes the visible grid; the reveal timing for the remaining four was not recorded, so they appear plainly when the control is activated, with no invented duration, and with scripting disabled all nine are simply present. Project cards were reported to reveal on scroll, but no reveal timing was recorded in rendered capture, so every card rests settled and fully readable; do not invent a fade or rise for them.

Opening a card expands its details panel: contribution, outcome, and role text beside a gallery panel with previous and next arrows and a row of dots. The panel expansion is measured in the stylesheet at 200 ms, ease-out opening and ease-in closing, animating height and opacity together. Inside the gallery, the slide track moves at the measured 500 ms ease timing caught in rendered capture, the arrows fade their opacity at 100 ms ease on hover, and the dots shift colour at 200 ms ease, the active dot darkening from mid grey. The nine fictional projects, in order:

1. "Fernbank App" — a savings companion for first-time investors — 2025 — cover labelled "Placeholder: savings app screens in green and cream over a soft chart".
2. "Harbourlight" — safety check-ins for lone workers — 2024 — cover labelled "Placeholder: check-in map and alert cards in deep blue".
3. "Careerpath" — job matching for new graduates — 2024 — cover labelled "Placeholder: job cards and profile screens in coral and white".
4. "Ledgerline Pro" — compliance screening for finance teams — 2023 — cover labelled "Placeholder: risk dashboard tables in violet and grey".
5. "Minttrack" — household budgeting without spreadsheets — 2023 — cover labelled "Placeholder: budget rings and transaction lists in mint tones".
6. "Ledgerline" — the original screening console — 2022 — cover labelled "Placeholder: console screens with flagged transactions in amber".
7. "Clearfield" — identity checks for marketplaces — 2022 — cover labelled "Placeholder: verification flow screens in pale blue".
8. "Brightlab" — lab results explained in plain language — 2021 — cover labelled "Placeholder: results timeline in teal and white".
9. "Privata App" — private messaging for clinics — 2021 — cover labelled "Placeholder: encrypted chat screens in plum and cream".

The first card's details panel may start expanded so the contribution, outcome, and role layout is visible without interaction; the remaining panels start closed. Details text is short and fictional: what was designed, what changed for users, and the designer's role on the team.

## Experience

The experience section pairs a large years figure, "9 yrs", with the heading "Experience" and a list of nine role entries, each a role title, a fictional employer, and a year range, divided by hairlines. A gradient "Download CV" pill sits with the section; its border, colour, and fill answer hover at the measured 200 ms ease timing, and its small arrow icon shifts colour at 300 ms ease. The nine fictional entries, newest first: Lead Product Designer at Fernbank, 2023 to now; Senior Product Designer at Ledgerline, 2021 to 2023; Product Designer at Careerpath, 2020 to 2021; Product Designer at Clearfield, 2019 to 2020; UI Designer at Brightlab, 2018 to 2019; UI Designer at Northwind Studio, 2017 to 2018; Visual Designer at Paperplane Agency, 2016 to 2017; Junior Designer at Halden Digital, 2015 to 2016; Design Intern at Studio Marlow, 2014 to 2015. No entrance timing for the list was recorded, so the entries rest settled.

## Testimonials

Five testimonial cards ride a single horizontal track that drifts continuously: rendered capture caught the track transform running at 20000 ms linear, restarting as it loops, on both desktop and mobile. Build that drift exactly — a slow, even, twenty-second linear travel of the track, with the five cards duplicated once so the loop has no visible seam — and pause it on hover or focus so every quote stays readable, and stop it entirely under reduced motion. Each card holds a short fictional quote, a name, and a role at a fictional company: "Adrian turned a compliance maze into three calm screens." — Priya Nair, Head of Product at Ledgerline; "Our activation doubled after the redesign, and support tickets halved." — Tomas Beck, Founder at Fernbank; "The rare designer who argues with data and wins kindly." — June Okafor, Engineering Lead at Careerpath; "Every review came back clearer than the brief." — Marta Lind, Chief Executive at Clearfield; "He designs like the user is sitting beside him." — Elias Ford, Product Manager at Brightlab. Pagination dots beneath the track shift colour at the measured 200 ms ease timing.

## About

The about section carries the heading "About", two short paragraphs of fictional biography — a designer who came to product work from print, cares about plain language in financial tools, and mentors junior designers in Port Sable — and a row of portrait slide panels showing studio and travel moments, each a labelled placeholder such as "Placeholder: designer sketching wireframes at a studio table". The slide set was reported to move as a carousel, but no advance timing was recorded in capture, so the panels rest as a static row that can be scrolled sideways within itself; do not invent an autoplay duration. Beside the biography sit small details: the invented city, a local clock reading, and the contact address.

## Footer

The footer holds the anchor navigation again, social links named in words, the city and clock details, and a gradient "Book a call" pill whose background position, colour, and outline answer hover at the measured 200 ms ease timing. It closes with the email address hello@adrian-vell.example set huge across the column in the pink-to-cream gradient; on hover the gradient stops shift colour at the measured 500 ms ease timing caught in rendered capture. Social link icons lift and change fill at 200 ms ease on hover. Nothing follows the email: no copyright columns, no newsletter field, no back-to-top button.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 356 started animations and the mobile capture at 390 by 844 recorded 407, on pages roughly ten thousand and seven thousand pixels tall respectively; both captures hit a load timeout while waiting for the full load event, yet the page rendered, scrolled, and animated throughout, and no consent control was ever clicked. The headline findings overturn the older static reading of this page: the testimonial track genuinely drifts on a 20000 ms linear transform, the project gallery track slides at 500 ms, and the footer email gradient shifts at 500 ms, while the reported cursor follower and scroll reveals produced no timed events in either capture and stay not recorded. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Auto | Testimonial track | Track transform drifts evenly and loops; nine starts on desktop, fourteen full-length starts on mobile alongside shorter partial restarts | 20000 ms | linear |
| Load | Image loading spinners | Spinner rotates a full turn inside picture panels while artwork loads; 184 starts on desktop, 231 on mobile, looping | 1000 ms | linear |
| Click | Project gallery track | Slide track travels to the next or previous gallery image; desktop capture | 500 ms | ease |
| Hover | Footer email gradient stops | Gradient stop colours shift across the huge address; desktop capture | 500 ms | ease |
| Click | Project details panel | Panel expands and collapses, height and opacity together; stylesheet value | 200 ms | ease-out open, ease-in close |
| Hover | Availability pill and booking badge | Pill lifts slightly; badge background position, colour, and outline shift; mobile capture for the badge | 200 ms | ease |
| Hover | Gradient and outline buttons | Border, colour, and fill answer hover | 200 ms | ease |
| Hover | Button arrow icon | Icon colour shifts | 300 ms | ease |
| Hover | Theme icon button | Button opacity rises to full | 200 ms | ease |
| Hover | Gallery arrows | Arrow opacity fades | 100 ms | ease |
| State change | Gallery dots and testimonial pagination dots | Dot background and colour shift, active dot darkening | 200 ms | ease |
| Hover | Experience and accordion rows | Row border colours shift as entries are hovered or opened | 200 ms | ease |
| Hover | Social link icons | Icon fill changes and the link lifts | 200 ms | ease |
| Hover | Navigation links | Underline emphasis appears instantly; no transition recorded | not recorded | not recorded |
| Pointer move | Circular cursor follower | Reported in observation but no follower element or timed event in capture; do not build it | not recorded | not recorded |
| Scroll | Project cards | Reported scroll reveal produced no timed events in either capture; cards rest settled | not recorded | not recorded |
| Auto | About slide carousel | No advance timing recorded; panels rest as a static sideways row | not recorded | not recorded |
| Click | Show-more control | Remaining four cards appear plainly; no reveal timing recorded | not recorded | not recorded |
| Scroll | Fixed header | Header stays fixed while the page scrolls; layout, not a timed effect | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, with the page many viewports tall at each. The header keeps the monogram and name at the left and the links, CV, and theme button at the right on wide screens; on narrow screens the links compress to the essentials and every control stays comfortably tappable. Hero and project title type scale down with viewport width so the statement never overflows, and the inline portrait pill shrinks with the type. Project cards, the experience entries, and the about panels stack in one column on narrow screens, the details panel's text and gallery stack vertically, and the footer booking pill stretches full width while the huge email wraps or scales to fit without horizontal scrolling. The testimonial drift runs at the same 20000 ms linear timing at both sizes. Exact breakpoint widths were not recorded as design intent and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal gallery arrows or card details.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No circular cursor follower, despite the earlier observation; capture recorded no such element or timing.
- No scroll-reveal animation on cards or sections; everything rests settled and readable.
- No automatic advance invented for the about slides, and no reveal timing invented for the show-more control.
- No dark theme build; the light presentation only, with the theme button present but inert beyond its hover opacity.
- No blog, services grid, pricing, contact form, or separate case-study pages behind the project cards.
- No further projects, employers, or testimonials beyond the nine, nine, and five listed.
- No addresses other than .example, and no real designer, company, or place names anywhere.

## Build

One self-contained page with semantic landmarks: a fixed header, a main column holding the hero, works, experience, testimonials, and about sections, and a footer closing on the gradient email. Custom properties for the seven measured colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly. The testimonial track duplicates its five cards once and drifts at 20000 ms linear, pausing on hover and focus. Details panels toggle with the 200 ms height-and-opacity transition, gallery tracks slide at 500 ms, and the show-more control reveals the final four cards plainly. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, gallery arrows and dots respond to focus as well as hover, and the page remains fully readable with scripting disabled because all nine cards, the first details panel, every testimonial, and the full experience list are present in their final state.

## Verify

Check the finished page against this prompt: a slim fixed header with monogram, name, four anchor links with the works count, CV link, and theme button whose opacity answers hover at 200 ms; an availability pill with a green dot described in words above a very large hero statement with an inline portrait placeholder pill and down-arrow, resting settled with no entrance timing; an oversized pale "Works" watermark behind nine fictional project cards in the listed order with years, descriptions, labelled cover panels, and Details pills, five showing before a "Show 4 more" control that reveals the rest plainly; details panels expanding at 200 ms ease-out and closing ease-in, gallery tracks sliding at 500 ms ease, arrows fading at 100 ms, and dots shifting at 200 ms; an experience section with the "9 yrs" figure, nine fictional entries, and a gradient CV pill answering hover at 200 ms with its icon at 300 ms; five fictional testimonial cards drifting on a 20000 ms linear track that pauses on hover and focus and stops under reduced motion; an about section with fictional biography and a static row of labelled portrait panels with no invented autoplay; a footer with navigation, socials, city and clock details, a gradient booking pill at 200 ms, and the huge gradient email hello@adrian-vell.example whose stops shift at 500 ms on hover; loading spinners, where shown, rotating at 1000 ms linear; only the seven measured hex values anywhere, with green and artwork colours carried by words on the placeholder labels; no cursor follower, no scroll reveals, no external media, no real names, no addresses other than .example; and reduced-motion mode showing everything settled with no drift, spin, or travel.
